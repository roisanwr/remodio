"""
diorama_kit.py — Reusable Blender 5.3+ Python toolkit for 9:16 stylized
paper-cutout / miniature diorama Reels.

Usage inside a Blender scene script:
    import sys
    sys.path.insert(0, "/home/rois/projects/remodio/.claude/skills/blender-diorama-reel/scripts")
    import diorama_kit as dk
"""

from __future__ import annotations

import math
import os
import random
from typing import Iterable, Sequence

import bpy
import bmesh
from mathutils import Vector, Euler
from bpy_extras import anim_utils


# ---------------------------------------------------------------------------
# Color helpers
# ---------------------------------------------------------------------------

def hex_to_linear_rgba(hex_color: str, alpha: float = 1.0) -> tuple[float, float, float, float]:
    """Convert #RRGGBB (sRGB) into Blender linear RGBA."""
    s = hex_color.strip().lstrip("#")
    if len(s) != 6:
        raise ValueError(f"Expected 6-digit hex color, got {hex_color!r}")
    r = int(s[0:2], 16) / 255.0
    g = int(s[2:4], 16) / 255.0
    b = int(s[4:6], 16) / 255.0

    def srgb_to_lin(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return (srgb_to_lin(r), srgb_to_lin(g), srgb_to_lin(b), alpha)


# ---------------------------------------------------------------------------
# Scene & collection setup (Blender 5.x safe)
# ---------------------------------------------------------------------------

def clear_scene() -> None:
    """Reset the current scene cleanly without calling read_factory_settings."""
    for obj in list(bpy.data.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    for col in list(bpy.data.collections):
        bpy.data.collections.remove(col)
    for data_block_coll in (
        bpy.data.meshes,
        bpy.data.cameras,
        bpy.data.lights,
        bpy.data.materials,
        bpy.data.curves,
        bpy.data.actions,
        bpy.data.node_groups,
    ):
        for item in list(data_block_coll):
            if item.users == 0:
                data_block_coll.remove(item)
    scene = bpy.context.scene
    scene.timeline_markers.clear()


def ensure_collection(name: str, parent: bpy.types.Collection | None = None) -> bpy.types.Collection:
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        target_parent = parent or bpy.context.scene.collection
        target_parent.children.link(col)
    return col


def link_only_to_collection(obj: bpy.types.Object, col: bpy.types.Collection) -> None:
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)


def setup_reel_scene(
    width: int = 1080,
    height: int = 1920,
    fps: int = 30,
    frame_start: int = 1,
    frame_end: int = 750,
    engine: str = "BLENDER_EEVEE",
    samples: int = 32,
    use_gpu_cycles: bool = True,
    look: str = "AgX - Base Contrast",
) -> bpy.types.Scene:
    """Configure a 9:16 vertical Blender 5.3 scene with AgX color management."""
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0

    scene.frame_start = frame_start
    scene.frame_end = frame_end
    scene.render.fps = fps
    scene.render.fps_base = 1.0

    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100

    # Render engine
    scene.render.engine = engine
    if engine == "BLENDER_EEVEE":
        if hasattr(scene.eevee, "taa_render_samples"):
            scene.eevee.taa_render_samples = samples
        if hasattr(scene.eevee, "use_shadows"):
            scene.eevee.use_shadows = True
        for vl in scene.view_layers:
            if hasattr(vl, "eevee") and hasattr(vl.eevee, "ambient_occlusion_distance"):
                vl.eevee.ambient_occlusion_distance = 0.6
    elif engine == "CYCLES":
        scene.cycles.samples = samples
        scene.cycles.use_adaptive_sampling = True
        scene.cycles.adaptive_threshold = 0.03
        scene.cycles.use_denoising = True
        if use_gpu_cycles:
            _enable_cycles_gpu(scene)

    # Color management (AgX)
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = look
    except TypeError:
        scene.view_settings.look = "None"
    scene.view_settings.exposure = 0.0

    return scene


def _enable_cycles_gpu(scene: bpy.types.Scene) -> None:
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for backend in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
            try:
                prefs.compute_device_type = backend
                prefs.get_devices()
                gpu_found = False
                for dev in prefs.devices:
                    if dev.type == backend:
                        dev.use = True
                        gpu_found = True
                    else:
                        dev.use = False
                if gpu_found:
                    scene.cycles.device = "GPU"
                    return
            except Exception:
                continue
    except Exception:
        pass


def configure_mp4_output(scene: bpy.types.Scene, filepath: str, crf: str = "HIGH") -> None:
    """Configure Blender 5.x video output safely (media_type MUST precede file_format)."""
    os.makedirs(os.path.dirname(os.path.abspath(filepath)), exist_ok=True)
    scene.render.filepath = filepath
    img = scene.render.image_settings
    if hasattr(img, "media_type"):
        img.media_type = "VIDEO"
    img.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = crf
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"
    scene.render.ffmpeg.audio_codec = "NONE"


# ---------------------------------------------------------------------------
# Procedural Paper / Cardstock / Gold Materials (Blender 5.x safe)
# ---------------------------------------------------------------------------

def _find_node(nodes: bpy.types.Nodes, node_type: str) -> bpy.types.Node:
    for n in nodes:
        if n.type == node_type:
            return n
    raise KeyError(f"Node of type {node_type!r} not found")


def make_paper_material(
    name: str,
    hex_color: str,
    roughness: float = 0.88,
    specular: float = 0.18,
    grain_scale: float = 120.0,
    grain_strength: float = 0.07,
    color_variation: float = 0.08,
    metallic: float = 0.0,
) -> bpy.types.Material:
    """Create a matte paper/cardstock/wood procedural PBR material (no external textures)."""
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name=name)
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    out.location = (500, 0)

    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (200, 0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = specular

    tex_coord = nodes.new("ShaderNodeTexCoord")
    tex_coord.location = (-700, 0)

    # Fine fiber bump
    noise_fine = nodes.new("ShaderNodeTexNoise")
    noise_fine.location = (-420, -220)
    noise_fine.inputs["Scale"].default_value = grain_scale
    noise_fine.inputs["Detail"].default_value = 6.0
    noise_fine.inputs["Roughness"].default_value = 0.65

    bump = nodes.new("ShaderNodeBump")
    bump.location = (-80, -220)
    bump.inputs["Strength"].default_value = grain_strength
    bump.inputs["Distance"].default_value = 0.005

    # Subtle blotch / paper tone variation
    noise_macro = nodes.new("ShaderNodeTexNoise")
    noise_macro.location = (-420, 140)
    noise_macro.inputs["Scale"].default_value = 18.0
    noise_macro.inputs["Detail"].default_value = 3.0

    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.location = (-200, 140)
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (0.88, 0.88, 0.88, 1.0)
    ramp.color_ramp.elements[1].position = 0.78
    ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)

    base_rgb = nodes.new("ShaderNodeRGB")
    base_rgb.name = "BaseColorRGB"
    base_rgb.location = (-200, 340)
    base_rgb.outputs[0].default_value = hex_to_linear_rgba(hex_color)

    mix_col = nodes.new("ShaderNodeMix")
    mix_col.data_type = "RGBA"
    mix_col.blend_type = "MULTIPLY"
    mix_col.location = (20, 220)
    mix_col.inputs["Factor"].default_value = color_variation

    links.new(tex_coord.outputs["Object"], noise_fine.inputs["Vector"])
    links.new(tex_coord.outputs["Object"], noise_macro.inputs["Vector"])
    links.new(noise_fine.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    links.new(noise_macro.outputs["Fac"], ramp.inputs["Fac"])
    links.new(base_rgb.outputs[0], mix_col.inputs["A"])
    links.new(ramp.outputs["Color"], mix_col.inputs["B"])
    links.new(mix_col.outputs["Result"], bsdf.inputs["Base Color"])
    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    return mat


def make_gold_material(name: str = "Mat_GoldAccent", hex_color: str = "#D4A43A") -> bpy.types.Material:
    return make_paper_material(
        name=name,
        hex_color=hex_color,
        roughness=0.38,
        specular=0.5,
        grain_scale=160.0,
        grain_strength=0.03,
        color_variation=0.05,
        metallic=0.75,
    )


def make_sunbeam_material(
    name: str = "Mat_Sunbeam",
    hex_color: str = "#FFF0C8",
    strength: float = 1.6,
    alpha: float = 0.22,
) -> bpy.types.Material:
    """Lightweight transparent volumetric light-beam card material."""
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name=name)
    if hasattr(mat, "surface_render_method"):
        mat.surface_render_method = "BLENDED"

    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    out.location = (520, 0)

    mix_s = nodes.new("ShaderNodeMixShader")
    mix_s.location = (280, 0)

    transp = nodes.new("ShaderNodeBsdfTransparent")
    transp.location = (20, 120)

    emiss = nodes.new("ShaderNodeEmission")
    emiss.location = (20, -40)
    emiss.inputs["Color"].default_value = hex_to_linear_rgba(hex_color)
    emiss.inputs["Strength"].default_value = strength

    # Soft vertical & edge fade using UV
    tc = nodes.new("ShaderNodeTexCoord")
    tc.location = (-680, 200)
    sep = nodes.new("ShaderNodeSeparateXYZ")
    sep.location = (-480, 200)

    # Horizontal bell fade: 1 - |2x - 1|
    m_sub = nodes.new("ShaderNodeMath")
    m_sub.operation = "SUBTRACT"
    m_sub.inputs[1].default_value = 0.5
    m_sub.location = (-280, 320)

    m_abs = nodes.new("ShaderNodeMath")
    m_abs.operation = "ABSOLUTE"
    m_abs.location = (-120, 320)

    ramp_x = nodes.new("ShaderNodeValToRGB")
    ramp_x.location = (-280, 120)
    ramp_x.color_ramp.elements[0].position = 0.0
    ramp_x.color_ramp.elements[0].color = (1.0, 1.0, 1.0, 1.0)
    ramp_x.color_ramp.elements[1].position = 0.48
    ramp_x.color_ramp.elements[1].color = (0.0, 0.0, 0.0, 1.0)

    # Vertical fade (stronger at top, fades near ground)
    ramp_y = nodes.new("ShaderNodeValToRGB")
    ramp_y.location = (-280, -80)
    ramp_y.color_ramp.elements[0].position = 0.05
    ramp_y.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    ramp_y.color_ramp.elements[1].position = 0.85
    ramp_y.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)

    m_mul = nodes.new("ShaderNodeMath")
    m_mul.operation = "MULTIPLY"
    m_mul.location = (0, 260)

    m_alpha = nodes.new("ShaderNodeMath")
    m_alpha.operation = "MULTIPLY"
    m_alpha.inputs[1].default_value = alpha
    m_alpha.location = (140, 260)

    links.new(tc.outputs["UV"], sep.inputs["Vector"])
    links.new(sep.outputs["X"], m_sub.inputs[0])
    links.new(m_sub.outputs["Value"], m_abs.inputs[0])
    links.new(m_abs.outputs["Value"], ramp_x.inputs["Fac"])
    links.new(sep.outputs["Y"], ramp_y.inputs["Fac"])
    links.new(ramp_x.outputs["Color"], m_mul.inputs[0])
    links.new(ramp_y.outputs["Color"], m_mul.inputs[1])
    links.new(m_mul.outputs["Value"], m_alpha.inputs[0])
    links.new(m_alpha.outputs["Value"], mix_s.inputs["Fac"])
    links.new(transp.outputs["BSDF"], mix_s.inputs[1])
    links.new(emiss.outputs["Emission"], mix_s.inputs[2])
    links.new(mix_s.outputs["Shader"], out.inputs["Surface"])

    return mat


def keyframe_material_color(mat: bpy.types.Material, hex_color: str, frame: int) -> None:
    """Keyframe the BaseColorRGB node inside a paper material for mood transitions."""
    node = mat.node_tree.nodes.get("BaseColorRGB")
    if node is None:
        raise KeyError(f"Material {mat.name!r} has no BaseColorRGB node (create with make_paper_material).")
    node.outputs[0].default_value = hex_to_linear_rgba(hex_color)
    node.outputs[0].keyframe_insert(data_path="default_value", frame=frame)


# ---------------------------------------------------------------------------
# Procedural Diorama Geometry Builders
# ---------------------------------------------------------------------------

def make_cutout_slab(
    name: str,
    points_2d: Sequence[tuple[float, float]],
    thickness: float = 0.10,
    bevel_width: float = 0.008,
    material: bpy.types.Material | None = None,
    collection: bpy.types.Collection | None = None,
) -> bpy.types.Object:
    """Extrude a 2D (X, Z) silhouette into a centered thick paper/wood-cutout slab along Y."""
    bm = bmesh.new()
    half_t = thickness * 0.5
    front_verts = [bm.verts.new((x, -half_t, z)) for (x, z) in points_2d]
    bm.faces.new(front_verts)
    res = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
    extruded_verts = [e for e in res["geom"] if isinstance(e, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=extruded_verts, vec=(0.0, thickness, 0.0))
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

    if bevel_width > 0.0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=bevel_width,
            segments=1,
            affect="EDGES",
            clamp_overlap=True,
        )

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    target_col = collection or bpy.context.scene.collection
    target_col.objects.link(obj)
    if material:
        obj.data.materials.append(material)
    return obj


def build_ribbed_sky(
    name: str = "Diorama_RibbedSky",
    radius: float = 55.0,
    band_count: int = 10,
    z_bottom: float = 0.5,
    z_top: float = 34.0,
    arc_deg: float = 200.0,
    segments: int = 40,
    colors_hex: Sequence[str] | None = None,
    collection: bpy.types.Collection | None = None,
) -> tuple[list[bpy.types.Object], list[bpy.types.Material]]:
    """
    Build the signature curved ribbed paper-band sky backdrop.
    Each horizontal strip steps slightly outward so subtle shadows form between bands.
    """
    col = collection or ensure_collection("Env_Sky")
    default_warm = [
        "#EBD8B7", "#E6D1AE", "#DFC8A4", "#D8C09B", "#D1B893",
        "#C9B18D", "#C1AA87", "#B8A282", "#B09B7C", "#A89376",
    ]
    palette = list(colors_hex) if colors_hex else default_warm

    band_h = (z_top - z_bottom) / band_count
    arc_rad = math.radians(arc_deg)
    # Centered facing -Y (behind positive Y backdrop)
    start_ang = math.pi * 0.5 - arc_rad * 0.5

    bands: list[bpy.types.Object] = []
    mats: list[bpy.types.Material] = []

    for idx in range(band_count):
        c_hex = palette[min(idx, len(palette) - 1)]
        mat = make_paper_material(
            f"{name}_Mat_{idx:02d}",
            c_hex,
            roughness=0.95,
            specular=0.04,
            grain_scale=60.0,
            grain_strength=0.03,
            color_variation=0.03,
        )
        # Subtle self-illumination keeps sky bands luminous & prevents harsh black band stripes in storm lighting
        bsdf = _find_node(mat.node_tree.nodes, "BSDF_PRINCIPLED")
        base_rgb = mat.node_tree.nodes.get("BaseColorRGB")
        if base_rgb is not None and "Emission Color" in bsdf.inputs:
            mat.node_tree.links.new(base_rgb.outputs[0], bsdf.inputs["Emission Color"])
            bsdf.inputs["Emission Strength"].default_value = 0.42
        mats.append(mat)

        # Curve bands inward toward the zenith (hemisphere taper) so low-angle cameras NEVER see an open sky rim!
        t_bot = idx / band_count
        t_top = (idx + 1) / band_count
        elev_bot = t_bot * (math.pi * 0.48)
        elev_top = t_top * (math.pi * 0.48)
        r_bot = max(1.5, radius * math.cos(elev_bot) - idx * 0.25)
        r_top = max(0.5, radius * math.cos(elev_top) - idx * 0.25)
        z0 = z_bottom + (z_top - z_bottom) * math.sin(elev_bot) - 0.15
        z1 = z_bottom + (z_top - z_bottom) * math.sin(elev_top) + 0.35

        bm = bmesh.new()
        prev_bot = None
        prev_top = None
        for s in range(segments + 1):
            t = s / segments
            ang = start_ang + t * arc_rad
            ca, sa = math.cos(ang), math.sin(ang)
            v_bot = bm.verts.new((ca * r_bot, sa * r_bot, z0))
            v_top = bm.verts.new((ca * r_top, sa * r_top, z1))
            if prev_bot is not None:
                bm.faces.new((prev_bot, v_bot, v_top, prev_top))
            prev_bot, prev_top = v_bot, v_top

        # Slight thickness so bands cast delicate paper-lip shadows without harsh dark bars
        res = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
        ex_verts = [e for e in res["geom"] if isinstance(e, bmesh.types.BMVert)]
        for v in ex_verts:
            radial = Vector((v.co.x, v.co.y, 0.0)).normalized()
            v.co += radial * 0.20
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

        mesh = bpy.data.meshes.new(f"{name}_Band_{idx:02d}")
        bm.to_mesh(mesh)
        bm.free()

        obj = bpy.data.objects.new(f"{name}_Band_{idx:02d}", mesh)
        col.objects.link(obj)
        obj.data.materials.append(mat)
        bands.append(obj)

    # Zenith cap disk sealing the very top of the dome so upward cameras NEVER see outside void!
    bm_cap = bmesh.new()
    bmesh.ops.create_circle(bm_cap, cap_ends=True, cap_tris=False, segments=segments, radius=radius * 0.25)
    for v in bm_cap.verts:
        v.co.z = z_top + 0.20
    bmesh.ops.recalc_face_normals(bm_cap, faces=list(bm_cap.faces))
    m_cap = bpy.data.meshes.new(f"{name}_ZenithCap")
    bm_cap.to_mesh(m_cap)
    bm_cap.free()
    cap_obj = bpy.data.objects.new(f"{name}_ZenithCap", m_cap)
    col.objects.link(cap_obj)
    cap_obj.data.materials.append(mats[-1])
    bands.append(cap_obj)

    return bands, mats


def build_fluted_cliffs(
    name: str = "Diorama_FlutedCliffs",
    x_span: float = 42.0,
    y_pos: float = 22.0,
    flute_count: int = 96,
    max_height: float = 11.0,
    min_height: float = 2.5,
    depth: float = 2.2,
    seed: int = 42,
    hex_color: str = "#8B4C25",
    collection: bpy.types.Collection | None = None,
) -> bpy.types.Object:
    """Build organic mountain silhouettes with fine corrugated/vertical cardboard fluting."""
    rng = random.Random(seed)
    col = collection or ensure_collection("Env_Cliffs")
    mat = make_paper_material(
        f"{name}_Mat",
        hex_color,
        roughness=0.90,
        grain_scale=90.0,
        grain_strength=0.09,
        color_variation=0.14,
    )

    bm = bmesh.new()
    step = x_span / flute_count
    half_x = x_span * 0.5

    def mountain_height(u: float) -> float:
        # Smooth multi-peak desert ridge silhouette (no blocky flat tops)
        peaks = (
            0.55 * math.exp(-((u - 0.22) / 0.16) ** 2)
            + 0.85 * math.exp(-((u - 0.54) / 0.20) ** 2)
            + 0.65 * math.exp(-((u - 0.82) / 0.17) ** 2)
        )
        jagged = 0.08 * math.sin(u * math.pi * 17.0 + seed) + 0.05 * math.sin(u * math.pi * 31.0)
        e = max(0.05, min(1.0, peaks + jagged))
        return min_height + (max_height - min_height) * e

    for i in range(flute_count):
        t0 = i / flute_count
        t1 = (i + 1) / flute_count
        tm = (t0 + t1) * 0.5

        x0 = -half_x + t0 * x_span
        x1 = -half_x + t1 * x_span
        xm = (x0 + x1) * 0.5

        h_left = mountain_height(t0)
        h_right = mountain_height(t1)
        h_mid = mountain_height(tm) + rng.uniform(-0.12, 0.18)

        # Corrugated vertical flute: forward crest at xm, recessed valleys at x0/x1
        y_base = y_pos + math.sin(tm * math.pi) * -2.2
        flute_amp = 0.35 + rng.uniform(0.0, 0.22)
        y_valley = y_base + flute_amp
        y_crest = y_base - flute_amp
        y_back = y_base + depth

        # Build a clean prism wedge per vertical flute
        v_bl = bm.verts.new((x0, y_valley, 0.0))
        v_bm = bm.verts.new((xm, y_crest, 0.0))
        v_br = bm.verts.new((x1, y_valley, 0.0))
        v_tl = bm.verts.new((x0, y_valley, h_left))
        v_tm = bm.verts.new((xm, y_crest, h_mid))
        v_tr = bm.verts.new((x1, y_valley, h_right))
        v_bkl = bm.verts.new((x0, y_back, 0.0))
        v_bkr = bm.verts.new((x1, y_back, 0.0))
        v_tkl = bm.verts.new((x0, y_back, h_left * 0.96))
        v_tkr = bm.verts.new((x1, y_back, h_right * 0.96))

        bm.faces.new((v_bl, v_bm, v_tm, v_tl))
        bm.faces.new((v_bm, v_br, v_tr, v_tm))
        bm.faces.new((v_tl, v_tm, v_tkl))
        bm.faces.new((v_tm, v_tr, v_tkr))
        bm.faces.new((v_tm, v_tkr, v_tkl))
        bm.faces.new((v_bkr, v_bkl, v_tkl, v_tkr))

    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    col.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def _trs_matrix(loc: tuple[float, float, float], scale: tuple[float, float, float]):
    from mathutils import Matrix
    return Matrix.Translation(loc) @ Matrix.Diagonal((scale[0], scale[1], scale[2], 1.0))


def build_desert_ground(
    name: str = "Diorama_Ground",
    size: float = 90.0,
    subdivisions: int = 36,
    undulation: float = 0.08,
    seed: int = 7,
    hex_color: str = "#D7BE94",
    collection: bpy.types.Collection | None = None,
) -> bpy.types.Object:
    """Create a subtly undulating matte sand diorama floor at Z ≈ 0."""
    rng = random.Random(seed)
    col = collection or ensure_collection("Env_Ground")
    mat = make_paper_material(
        f"{name}_Mat",
        hex_color,
        roughness=0.92,
        grain_scale=140.0,
        grain_strength=0.08,
        color_variation=0.10,
    )

    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=subdivisions, y_segments=subdivisions, size=size * 0.5)
    for v in bm.verts:
        # Keep center hero lane relatively flat so feet never float/clip
        dist = math.hypot(v.co.x, v.co.y)
        weight = min(1.0, max(0.0, (dist - 4.0) / 14.0))
        v.co.z = (
            math.sin(v.co.x * 0.25 + seed) * math.cos(v.co.y * 0.22) * undulation * weight
            + rng.uniform(-0.015, 0.015) * weight
        )
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    col.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def spawn_grass_tuft(
    name: str,
    location: tuple[float, float, float],
    scale: float = 1.0,
    blades: int = 7,
    seed: int = 1,
    material: bpy.types.Material | None = None,
    collection: bpy.types.Collection | None = None,
) -> bpy.types.Object:
    """Create a stylized paper-blade desert grass tuft (great for foreground DOF framing)."""
    rng = random.Random(seed)
    col = collection or ensure_collection("Env_Props")
    mat = material or make_paper_material("Mat_GrassTuft", "#5A6533", roughness=0.90)

    bm = bmesh.new()
    for i in range(blades):
        ang = (i / blades) * math.tau + rng.uniform(-0.25, 0.25)
        h = rng.uniform(0.28, 0.52) * scale
        lean = rng.uniform(0.08, 0.24) * scale
        w = rng.uniform(0.025, 0.045) * scale

        dx, dy = math.cos(ang), math.sin(ang)
        px, py = -dy * w, dx * w

        v0 = bm.verts.new((-px, -py, 0.0))
        v1 = bm.verts.new((px, py, 0.0))
        v2 = bm.verts.new((dx * lean, dy * lean, h))
        bm.faces.new((v0, v1, v2))

    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    obj.location = location
    col.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


# ---------------------------------------------------------------------------
# Lighting & Sunbeam Helpers
# ---------------------------------------------------------------------------

def setup_diorama_lighting(
    sun_energy: float = 3.2,
    sun_hex: str = "#FFF1D6",
    sun_rot_deg: tuple[float, float, float] = (52.0, 12.0, -34.0),
    sun_angle_deg: float = 6.0,
    world_hex: str = "#D8C4A0",
    world_strength: float = 0.55,
    collection: bpy.types.Collection | None = None,
) -> bpy.types.Object:
    """Set up soft tabletop diorama sun + ambient world fill."""
    col = collection or ensure_collection("Lighting")

    sun_data = bpy.data.lights.new("Sun_Key", type="SUN")
    sun_data.energy = sun_energy
    sun_data.color = hex_to_linear_rgba(sun_hex)[:3]
    sun_data.angle = math.radians(sun_angle_deg)
    sun_obj = bpy.data.objects.new("Sun_Key", sun_data)
    sun_obj.rotation_euler = Euler(tuple(math.radians(a) for a in sun_rot_deg), "XYZ")
    col.objects.link(sun_obj)

    world = bpy.context.scene.world
    if world is None:
        world = bpy.data.worlds.new("Diorama_World")
        bpy.context.scene.world = world
    bg = _find_node(world.node_tree.nodes, "BACKGROUND")
    bg.inputs["Color"].default_value = hex_to_linear_rgba(world_hex)
    bg.inputs["Strength"].default_value = world_strength

    return sun_obj


def add_sunbeam_cards(
    target_pos: tuple[float, float, float] = (0.0, 0.0, 2.5),
    count: int = 3,
    tilt_deg: float = -28.0,
    collection: bpy.types.Collection | None = None,
) -> list[bpy.types.Object]:
    """Add diagonal translucent golden light-beam cards (fast & clean in EEVEE/Cycles)."""
    col = collection or ensure_collection("Lighting")
    mat = make_sunbeam_material()
    beams: list[bpy.types.Object] = []

    for i in range(count):
        bm = bmesh.new()
        bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=1.0)
        uv_layer = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for loop in f.loops:
                loop[uv_layer].uv = (
                    (loop.vert.co.x + 1.0) * 0.5,
                    (loop.vert.co.y + 1.0) * 0.5,
                )
        mesh = bpy.data.meshes.new(f"Sunbeam_{i:02d}")
        bm.to_mesh(mesh)
        bm.free()

        obj = bpy.data.objects.new(f"Sunbeam_{i:02d}", mesh)
        offset_x = (i - (count - 1) * 0.5) * 2.4
        obj.location = (target_pos[0] + offset_x, target_pos[1] - 0.5 + i * 0.6, target_pos[2] + 3.5)
        obj.scale = (1.1 + i * 0.25, 6.5, 1.0)
        obj.rotation_euler = Euler((math.radians(90.0), math.radians(tilt_deg), 0.0), "XYZ")
        obj.visible_shadow = False
        col.objects.link(obj)
        obj.data.materials.append(mat)
        beams.append(obj)

    return beams


# ---------------------------------------------------------------------------
# Camera Choreography, Smooth Motion & Physics-Based Shake (Blender 5.x)
# ---------------------------------------------------------------------------

def _get_channelbag(id_block: bpy.types.ID):
    """Return the Blender 5.x channelbag for an animated ID block, if present."""
    ad = getattr(id_block, "animation_data", None)
    if not ad or not ad.action:
        return None
    action = ad.action
    slot = ad.action_slot
    if slot is not None and hasattr(anim_utils, "action_get_channelbag_for_slot"):
        return anim_utils.action_get_channelbag_for_slot(action, slot)
    return None


def set_all_fcurves_interpolation(
    id_block: bpy.types.ID,
    interp: str = "BEZIER",
    easing: str = "AUTO",
    handle_type: str = "AUTO_CLAMPED",
) -> None:
    """
    Blender 5.x channelbag-safe interpolation & easing setter.
    Common interp values: 'LINEAR', 'BEZIER', 'SINE', 'QUAD', 'CUBIC', 'QUART', 'QUINT', 'EXPO'.
    Common easing values: 'AUTO', 'EASE_IN', 'EASE_OUT', 'EASE_IN_OUT'.
    """
    cb = _get_channelbag(id_block)
    if not cb:
        return
    for fc in cb.fcurves:
        for kp in fc.keyframe_points:
            kp.interpolation = interp
            if interp == "BEZIER":
                kp.handle_left_type = handle_type
                kp.handle_right_type = handle_type
            elif interp != "LINEAR":
                kp.easing = easing


def _build_camera_rig(
    name: str,
    lens: float = 40.0,
    fstop: float = 2.8,
    use_dof: bool = True,
    collection: bpy.types.Collection | None = None,
) -> tuple[bpy.types.Object, bpy.types.Object, bpy.types.Object]:
    """
    Create a 4-node cinema camera rig so smooth paths, handheld drift, and impact shake
    compose additively in 3D space without EVER overwriting each other:
      1. `{name}_Base`   (Empty, TRACK_TO Target) — Smooth macro path (dolly/crane/orbit).
      2. `{name}_Drift`  (Empty, child of Base)   — Subtle organic handheld breathing/drift.
      3. `{name}`        (Camera, child of Drift) — Physics-based impact shake & Dutch roll.
      4. `{name}_Target` (Empty)                  — Look-At & DOF focus object.
    """
    col = collection or ensure_collection("Cameras")

    base = bpy.data.objects.new(f"{name}_Base", None)
    base.empty_display_type = "ARROWS"
    base.empty_display_size = 0.4
    col.objects.link(base)

    drift = bpy.data.objects.new(f"{name}_Drift", None)
    drift.empty_display_type = "SPHERE"
    drift.empty_display_size = 0.25
    drift.parent = base
    drift.location = (0.0, 0.0, 0.0)
    col.objects.link(drift)

    tgt = bpy.data.objects.new(f"{name}_Target", None)
    tgt.empty_display_type = "PLAIN_AXES"
    tgt.empty_display_size = 0.35
    col.objects.link(tgt)

    cam_data = bpy.data.cameras.new(name)
    cam_data.lens = lens
    cam_data.clip_start = 0.1
    cam_data.clip_end = 250.0
    cam_data.dof.use_dof = use_dof
    cam_data.dof.focus_object = tgt
    cam_data.dof.aperture_fstop = fstop

    cam = bpy.data.objects.new(name, cam_data)
    cam.parent = drift
    cam.location = (0.0, 0.0, 0.0)
    col.objects.link(cam)

    # Track the base to target so Drift & Camera local transforms stay free for drift & shake!
    con = base.constraints.new(type="TRACK_TO")
    con.target = tgt
    con.track_axis = "TRACK_NEGATIVE_Z"
    con.up_axis = "UP_Y"

    return cam, tgt, base


def create_tracked_camera(
    name: str,
    loc_start: tuple[float, float, float],
    loc_end: tuple[float, float, float],
    target_start: tuple[float, float, float],
    target_end: tuple[float, float, float],
    frame_start: int,
    frame_end: int,
    lens: float = 40.0,
    fstop: float = 2.8,
    use_dof: bool = True,
    interp: str = "BEZIER",
    easing: str = "EASE_IN_OUT",
    collection: bpy.types.Collection | None = None,
) -> tuple[bpy.types.Object, bpy.types.Object]:
    """
    Create a 3-layer Look-At tracked camera with smooth dolly/pan and DOF.
    Motion goes on the parent `_Base` rig so `add_camera_shake` and `add_handheld_drift`
    layer cleanly onto `cam` without overwriting the macro path.
    """
    cam, tgt, base = _build_camera_rig(name, lens=lens, fstop=fstop, use_dof=use_dof, collection=collection)

    base.location = loc_start
    base.keyframe_insert(data_path="location", frame=frame_start)
    base.location = loc_end
    base.keyframe_insert(data_path="location", frame=frame_end)

    tgt.location = target_start
    tgt.keyframe_insert(data_path="location", frame=frame_start)
    tgt.location = target_end
    tgt.keyframe_insert(data_path="location", frame=frame_end)

    set_all_fcurves_interpolation(base, interp=interp, easing=easing)
    set_all_fcurves_interpolation(tgt, interp=interp, easing=easing)

    return cam, tgt


def create_waypoint_camera(
    name: str,
    cam_waypoints: Sequence[tuple[int, tuple[float, float, float]]],
    target_waypoints: Sequence[tuple[int, tuple[float, float, float]]],
    lens: float = 40.0,
    fstop: float = 2.8,
    use_dof: bool = True,
    interp: str = "BEZIER",
    easing: str = "EASE_IN_OUT",
    collection: bpy.types.Collection | None = None,
) -> tuple[bpy.types.Object, bpy.types.Object]:
    """
    Create a multi-waypoint smooth camera (ideal for curved cranes, orbits, reveal rises,
    and speed-ramped whip-pushes where 2 points aren't enough).
    Each waypoint is `(frame, (x, y, z))`.
    """
    cam, tgt, base = _build_camera_rig(name, lens=lens, fstop=fstop, use_dof=use_dof, collection=collection)

    for frame, pos in cam_waypoints:
        base.location = pos
        base.keyframe_insert(data_path="location", frame=int(frame))

    for frame, pos in target_waypoints:
        tgt.location = pos
        tgt.keyframe_insert(data_path="location", frame=int(frame))

    set_all_fcurves_interpolation(base, interp=interp, easing=easing)
    set_all_fcurves_interpolation(tgt, interp=interp, easing=easing)

    return cam, tgt


def create_arc_orbit_camera(
    name: str,
    center: tuple[float, float, float],
    radius_start: float,
    radius_end: float,
    angle_start_deg: float,
    angle_end_deg: float,
    z_start: float,
    z_end: float,
    frame_start: int,
    frame_end: int,
    target_z_start: float | None = None,
    target_z_end: float | None = None,
    steps: int = 8,
    lens: float = 38.0,
    fstop: float = 3.2,
    use_dof: bool = True,
    collection: bpy.types.Collection | None = None,
) -> tuple[bpy.types.Object, bpy.types.Object]:
    """Smooth circular/spiral crane-orbit around `center` (zero straight-line chord sag)."""
    cx, cy, cz = center
    tz0 = cz if target_z_start is None else target_z_start
    tz1 = cz if target_z_end is None else target_z_end

    cam_wps: list[tuple[int, tuple[float, float, float]]] = []
    tgt_wps: list[tuple[int, tuple[float, float, float]]] = []
    for i in range(steps + 1):
        u = i / steps
        # Smoothstep easing on parameter u for natural start/stop inertia
        s = u * u * (3.0 - 2.0 * u)
        fr = round(frame_start + (frame_end - frame_start) * u)
        r = radius_start + (radius_end - radius_start) * s
        ang = math.radians(angle_start_deg + (angle_end_deg - angle_start_deg) * s)
        z = z_start + (z_end - z_start) * s
        tz = tz0 + (tz1 - tz0) * s
        cam_wps.append((fr, (cx + math.cos(ang) * r, cy + math.sin(ang) * r, z)))
        tgt_wps.append((fr, (cx, cy, tz)))

    return create_waypoint_camera(
        name,
        cam_waypoints=cam_wps,
        target_waypoints=tgt_wps,
        lens=lens,
        fstop=fstop,
        use_dof=use_dof,
        interp="BEZIER",
        collection=collection,
    )


def animate_lens_and_dof(
    cam: bpy.types.Object,
    frame_start: int,
    frame_end: int,
    lens_start: float | None = None,
    lens_end: float | None = None,
    fstop_start: float | None = None,
    fstop_end: float | None = None,
    interp: str = "BEZIER",
) -> None:
    """Smoothly animate zoom (focal length) and/or aperture f-stop rack."""
    if lens_start is not None and lens_end is not None:
        cam.data.lens = lens_start
        cam.data.keyframe_insert(data_path="lens", frame=frame_start)
        cam.data.lens = lens_end
        cam.data.keyframe_insert(data_path="lens", frame=frame_end)
    if fstop_start is not None and fstop_end is not None:
        cam.data.dof.aperture_fstop = fstop_start
        cam.data.dof.keyframe_insert(data_path="aperture_fstop", frame=frame_start)
        cam.data.dof.aperture_fstop = fstop_end
        cam.data.dof.keyframe_insert(data_path="aperture_fstop", frame=frame_end)
    set_all_fcurves_interpolation(cam.data, interp=interp)


def add_handheld_drift(
    cam: bpy.types.Object,
    frame_start: int,
    frame_end: int,
    pos_amp: float = 0.025,
    rot_amp_deg: float = 0.45,
    freq: float = 0.08,
    seed: int = 11,
) -> None:
    """
    Layer subtle, organic handheld breathing/micro-drift onto the camera's `_Drift` node
    (so macro path on `_Base` AND impact shake on `cam` stack cleanly without conflict!).
    Uses layered irrational-ratio sine waves so motion never looks mechanical/looped.
    """
    target_obj = cam.parent if (cam.parent and cam.parent.name.endswith("_Drift")) else cam
    rng = random.Random(seed)
    p = [rng.uniform(0.0, math.tau) for _ in range(12)]
    rot_rad = math.radians(rot_amp_deg)

    for fr in range(frame_start, frame_end + 1, 2):
        t = (fr - frame_start) * freq
        dx = pos_amp * (0.65 * math.sin(t * 1.00 + p[0]) + 0.35 * math.sin(t * 2.31 + p[1]))
        dy = pos_amp * 0.4 * (0.60 * math.sin(t * 0.77 + p[2]) + 0.40 * math.sin(t * 1.89 + p[3]))
        dz = pos_amp * (0.70 * math.sin(t * 1.23 + p[4]) + 0.30 * math.sin(t * 2.71 + p[5]))

        rx = rot_rad * (0.7 * math.sin(t * 0.91 + p[6]) + 0.3 * math.sin(t * 2.13 + p[7]))
        ry = rot_rad * 0.5 * (0.7 * math.sin(t * 0.67 + p[8]) + 0.3 * math.sin(t * 1.77 + p[9]))
        rz = rot_rad * 0.8 * (0.7 * math.sin(t * 0.83 + p[10]) + 0.3 * math.sin(t * 1.97 + p[11]))

        target_obj.location = (dx, dy, dz)
        target_obj.rotation_euler = (rx, ry, rz)
        target_obj.keyframe_insert(data_path="location", frame=fr)
        target_obj.keyframe_insert(data_path="rotation_euler", frame=fr)

    target_obj.location = (0.0, 0.0, 0.0)
    target_obj.rotation_euler = (0.0, 0.0, 0.0)
    set_all_fcurves_interpolation(target_obj, interp="BEZIER")


# Built-in physical shake presets: (pos_amp_m, rot_amp_deg, duration_frames, decay_rate, freq_hz)
SHAKE_PRESETS: dict[str, tuple[float, float, int, float, float]] = {
    "footstep": (0.035, 0.6, 10, 0.32, 11.0),         # Heavy elephant stomp micro-thump
    "kneel": (0.085, 1.4, 16, 0.22, 13.0),            # Lead elephant kneeling thud
    "collapse": (0.160, 2.8, 24, 0.16, 15.0),         # Dramatic elephant/structure collapse
    "stone_impact": (0.060, 1.2, 12, 0.28, 18.0),     # Sharp sijjil stone impact jolt
    "chaos_rumble": (0.055, 1.1, 45, 0.025, 14.0),    # Sustained tremor during army panic
}


def add_camera_shake(
    cam: bpy.types.Object,
    impact_frame: int,
    preset: str | None = "collapse",
    pos_amp: float | None = None,
    rot_amp_deg: float | None = None,
    duration_frames: int | None = None,
    decay: float | None = None,
    freq_hz: float | None = None,
    fps: int = 30,
    seed: int = 77,
) -> None:
    """
    Inject realistic physics-based camera shake onto `cam`'s local location + rotation
    (fast 1-frame attack + multi-axis damped harmonic/chaotic decay, returning cleanly to 0).
    Presets: 'footstep', 'kneel', 'collapse', 'stone_impact', 'chaos_rumble'.
    """
    p_amp, r_deg, dur, dec, hz = SHAKE_PRESETS.get(preset or "collapse", SHAKE_PRESETS["collapse"])
    p_amp = p_amp if pos_amp is None else pos_amp
    r_deg = r_deg if rot_amp_deg is None else rot_amp_deg
    dur = dur if duration_frames is None else duration_frames
    dec = dec if decay is None else decay
    hz = hz if freq_hz is None else freq_hz

    rng = random.Random(seed)
    rot_rad = math.radians(r_deg)
    omega = math.tau * hz / float(fps)
    ph = [rng.uniform(0.0, math.tau) for _ in range(6)]

    # Anchor clean zero 1 frame before impact so shake doesn't bleed backward
    cam.location = (0.0, 0.0, 0.0)
    cam.rotation_euler = (0.0, 0.0, 0.0)
    cam.keyframe_insert(data_path="location", frame=max(1, impact_frame - 1))
    cam.keyframe_insert(data_path="rotation_euler", frame=max(1, impact_frame - 1))

    for step in range(dur + 1):
        fr = impact_frame + step
        if step == dur:
            env = 0.0
        else:
            # Fast attack (peak at step 0–1) + exponential decay + smooth tail taper
            tail = max(0.0, 1.0 - (step / dur) ** 3)
            env = math.exp(-dec * step) * tail

        # Strongest vertical jolt on impact + secondary lateral/roll chaos
        sx = (0.7 * math.sin(omega * step * 1.13 + ph[0]) + 0.3 * rng.uniform(-1.0, 1.0)) * p_amp * 0.75 * env
        sy = (0.6 * math.sin(omega * step * 0.87 + ph[1]) + 0.4 * rng.uniform(-1.0, 1.0)) * p_amp * 0.35 * env
        # First frame always kicks downward slightly to feel physical weight/gravity!
        sz_kick = -1.0 if step == 0 else (0.75 * math.cos(omega * step * 1.37 + ph[2]) + 0.25 * rng.uniform(-1.0, 1.0))
        sz = sz_kick * p_amp * 1.25 * env

        rx = (0.7 * math.sin(omega * step * 1.21 + ph[3]) + 0.3 * rng.uniform(-1.0, 1.0)) * rot_rad * env
        ry = (0.7 * math.sin(omega * step * 0.95 + ph[4]) + 0.3 * rng.uniform(-1.0, 1.0)) * rot_rad * 0.65 * env
        rz = (0.7 * math.sin(omega * step * 1.07 + ph[5]) + 0.3 * rng.uniform(-1.0, 1.0)) * rot_rad * 1.15 * env

        cam.location = (sx, sy, sz)
        cam.rotation_euler = (rx, ry, rz)
        cam.keyframe_insert(data_path="location", frame=fr)
        cam.keyframe_insert(data_path="rotation_euler", frame=fr)

    # Restore zero rest state
    cam.location = (0.0, 0.0, 0.0)
    cam.rotation_euler = (0.0, 0.0, 0.0)
    set_all_fcurves_interpolation(cam, interp="LINEAR")


def bind_camera_shot(
    scene: bpy.types.Scene,
    camera: bpy.types.Object,
    frame: int,
    marker_name: str | None = None,
) -> bpy.types.TimelineMarker:
    """Bind a camera to a timeline marker for clean multi-camera cuts."""
    m = scene.timeline_markers.new(marker_name or camera.name, frame=frame)
    m.camera = camera
    if scene.camera is None:
        scene.camera = camera
    return m


# ---------------------------------------------------------------------------
# Fast QA Contact-Sheet / Still Preview Renderer
# ---------------------------------------------------------------------------

def render_shot_previews(
    scene: bpy.types.Scene,
    frames: Iterable[int],
    out_dir: str,
    width: int = 360,
    height: int = 640,
    eevee_samples: int = 16,
) -> list[str]:
    """Render fast draft stills for every key shot so the agent can visually inspect before full render."""
    os.makedirs(out_dir, exist_ok=True)
    orig = (
        scene.render.engine,
        scene.render.resolution_x,
        scene.render.resolution_y,
        scene.render.image_settings.file_format,
        getattr(scene.render.image_settings, "media_type", None),
        scene.render.filepath,
        getattr(scene.eevee, "taa_render_samples", 32),
    )

    written: list[str] = []
    try:
        scene.render.engine = "BLENDER_EEVEE"
        scene.render.resolution_x = width
        scene.render.resolution_y = height
        if hasattr(scene.eevee, "taa_render_samples"):
            scene.eevee.taa_render_samples = eevee_samples
        if hasattr(scene.render.image_settings, "media_type"):
            scene.render.image_settings.media_type = "IMAGE"
        scene.render.image_settings.file_format = "PNG"

        for f in frames:
            scene.frame_set(int(f))
            out_path = os.path.join(out_dir, f"preview_f{int(f):04d}.png")
            scene.render.filepath = out_path
            bpy.ops.render.render(write_still=True)
            written.append(out_path)
    finally:
        scene.render.engine = orig[0]
        scene.render.resolution_x = orig[1]
        scene.render.resolution_y = orig[2]
        if orig[4] is not None and hasattr(scene.render.image_settings, "media_type"):
            scene.render.image_settings.media_type = orig[4]
        scene.render.image_settings.file_format = orig[3]
        scene.render.filepath = orig[5]
        if hasattr(scene.eevee, "taa_render_samples"):
            scene.eevee.taa_render_samples = orig[6]

    return written
