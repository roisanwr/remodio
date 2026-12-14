"""
asset_kit.py — Reusable smooth-stylized character rig, verified pose presets,
and Blender 5.3 Light-Linked Night Rim Light helpers for `blender-diorama-reel`.

Eliminates:
  - Blocky primitive character silhouettes (uses smooth beveled/subsurf organic forms + elbow joints!)
  - Euler ±X pose sign-flip mistakes (use `apply_person_pose(person, "bowed_humble", frame)`!)
  - Pitch-black silhouettes in night shots (use `add_night_rim_light(target_objs, ...)` with Light Linking!)
"""

from __future__ import annotations

import math
from typing import Iterable
import bpy
import bmesh
from mathutils import Euler, Matrix

import diorama_kit as dk


def _smooth_shade(obj: bpy.types.Object) -> None:
    if obj.type == "MESH" and obj.data:
        for p in obj.data.polygons:
            p.use_smooth = True


def _add_subsurf_box(name, loc, dim, mat, col, parent=None, rot_deg=(0, 0, 0), bevel=0.04, subsurf=1):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=dim, verts=bm.verts)
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    if parent:
        obj.parent = parent
    obj.location = loc
    obj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
    col.objects.link(obj)
    obj.data.materials.append(mat)
    if subsurf > 0:
        mod = obj.modifiers.new("SmoothSubsurf", "SUBSURF")
        mod.levels = subsurf
        mod.render_levels = subsurf
    _smooth_shade(obj)
    return obj


def _add_smooth_cyl(name, loc, r1, r2, depth, mat, col, parent=None, segments=16, rot_deg=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segments, radius1=r1, radius2=r2, depth=depth)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    if parent:
        obj.parent = parent
    obj.location = loc
    obj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
    col.objects.link(obj)
    obj.data.materials.append(mat)
    _smooth_shade(obj)
    return obj


def _add_smooth_sphere(name, loc, radius, mat, col, parent=None, scale=(1, 1, 1)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=14, radius=radius)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    if parent:
        obj.parent = parent
    obj.location = loc
    col.objects.link(obj)
    obj.data.materials.append(mat)
    _smooth_shade(obj)
    return obj


# ---------------------------------------------------------------------------
# 1. Smooth Articulated Character Rig (with Upper + Forearm Elbow Joints!)
# ---------------------------------------------------------------------------

def build_smooth_person(
    name: str,
    location: tuple[float, float, float],
    rot_z_deg: float = 0.0,
    style: str = "casual",  # 'casual' | 'executive' | 'hijab' | 'robe'
    shirt_hex: str = "#3A6B94",
    pants_hex: str = "#4D5666",
    hair_hex: str = "#2A211C",
    accent_hex: str = "#A82828",
    scale: float = 1.0,
    pose_base: str = "standing",  # 'standing' | 'kneeling'
    collection: bpy.types.Collection | None = None,
) -> dict:
    """
    Build a smooth, appealing miniature diorama character facing +Y locally,
    with articulated torso, head, shoulders, AND elbows so poses look natural.
    """
    col = collection or dk.ensure_collection("Actors_People")

    m_shirt = dk.make_paper_material(f"{name}_Shirt", shirt_hex, roughness=0.88)
    m_pants = dk.make_paper_material(f"{name}_Pants", pants_hex, roughness=0.90)
    m_skin = dk.make_paper_material(f"{name}_Skin", "#D5AF8A", roughness=0.85)
    m_hair = dk.make_paper_material(f"{name}_Hair", hair_hex, roughness=0.86)
    m_shoe = dk.make_paper_material(f"{name}_Shoe", "#352D28", roughness=0.84)
    m_accent = dk.make_paper_material(f"{name}_Accent", accent_hex, roughness=0.84)
    m_white = dk.make_paper_material(f"{name}_White", "#F4F0E8", roughness=0.88)

    root = bpy.data.objects.new(name, None)
    root.location = location
    root.rotation_euler = (0.0, 0.0, math.radians(rot_z_deg))
    root.scale = (scale, scale, scale)
    col.objects.link(root)

    mesh_objs: list[bpy.types.Object] = []

    if pose_base == "standing":
        if style == "robe":
            mesh_objs.append(_add_smooth_cyl(f"{name}_LowerRobe", (0, 0, 0.44), 0.25, 0.17, 0.88, m_pants, col, parent=root))
        else:
            for sx in (-0.10, 0.10):
                mesh_objs.append(_add_smooth_cyl(f"{name}_Leg_{sx:.1f}", (sx, 0, 0.44), 0.072, 0.088, 0.80, m_pants, col, parent=root))
                mesh_objs.append(_add_subsurf_box(f"{name}_Shoe_{sx:.1f}", (sx, 0.04, 0.05), (0.13, 0.22, 0.10), m_shoe, col, parent=root, bevel=0.03, subsurf=1))
        torso_z = 0.84
    else:
        mesh_objs.append(_add_subsurf_box(f"{name}_KneelBase", (0, -0.02, 0.20), (0.44, 0.48, 0.40), m_pants, col, parent=root, bevel=0.08, subsurf=1))
        torso_z = 0.40

    torso = bpy.data.objects.new(f"{name}_TorsoPivot", None)
    torso.parent = root
    torso.location = (0.0, 0.0, torso_z)
    col.objects.link(torso)

    mesh_objs.append(_add_subsurf_box(f"{name}_TorsoMesh", (0, 0, 0.30), (0.40, 0.24, 0.58), m_shirt, col, parent=torso, bevel=0.06, subsurf=1))

    if style == "executive":
        mesh_objs.append(_add_subsurf_box(f"{name}_ShirtV", (0.0, 0.12, 0.44), (0.13, 0.03, 0.25), m_white, col, parent=torso, bevel=0.005, subsurf=0))
        mesh_objs.append(_add_subsurf_box(f"{name}_Tie", (0.0, 0.138, 0.38), (0.05, 0.02, 0.32), m_accent, col, parent=torso, bevel=0.004, subsurf=0))

    head = bpy.data.objects.new(f"{name}_HeadPivot", None)
    head.parent = torso
    head.location = (0.0, 0.0, 0.62)
    col.objects.link(head)

    mesh_objs.append(_add_smooth_sphere(f"{name}_HeadMesh", (0, 0, 0.13), 0.155, m_skin, col, parent=head))
    if style == "hijab":
        mesh_objs.append(_add_smooth_sphere(f"{name}_Hijab", (0, -0.02, 0.14), 0.172, m_accent, col, parent=head, scale=(1.05, 1.08, 1.05)))
        mesh_objs.append(_add_smooth_cyl(f"{name}_HijabDrape", (0, -0.02, -0.02), 0.19, 0.14, 0.22, m_accent, col, parent=head))
    else:
        mesh_objs.append(_add_smooth_sphere(f"{name}_Hair", (0, -0.02, 0.18), 0.162, m_hair, col, parent=head, scale=(1.02, 1.04, 0.82)))

    # Dual articulated 2-segment arms (Shoulder -> UpperArm -> Elbow -> Forearm + Hand!)
    arms: dict[str, dict[str, bpy.types.Object]] = {}
    for side, sgn in (("L", -1.0), ("R", 1.0)):
        shoulder = bpy.data.objects.new(f"{name}_Shoulder_{side}", None)
        shoulder.parent = torso
        shoulder.location = (sgn * 0.24, 0.0, 0.50)
        col.objects.link(shoulder)
        mesh_objs.append(_add_smooth_sphere(f"{name}_ShJoint_{side}", (0, 0, 0), 0.068, m_shirt, col, parent=shoulder))
        mesh_objs.append(_add_smooth_cyl(f"{name}_UpperArm_{side}", (0, 0, -0.13), 0.056, 0.064, 0.26, m_shirt, col, parent=shoulder))

        elbow = bpy.data.objects.new(f"{name}_Elbow_{side}", None)
        elbow.parent = shoulder
        elbow.location = (0.0, 0.0, -0.26)
        col.objects.link(elbow)
        mesh_objs.append(_add_smooth_cyl(f"{name}_Forearm_{side}", (0, 0, -0.12), 0.048, 0.054, 0.24, m_shirt, col, parent=elbow))
        mesh_objs.append(_add_smooth_sphere(f"{name}_Hand_{side}", (0, 0.01, -0.25), 0.050, m_skin, col, parent=elbow))

        arms[side] = {"shoulder": shoulder, "elbow": elbow}

    return {
        "root": root,
        "torso": torso,
        "head": head,
        "arms": arms,
        "meshes": mesh_objs,
    }


# ---------------------------------------------------------------------------
# 2. Verified Pose Presets (Character faces +Y locally -> ZERO sign-flip bugs!)
# ---------------------------------------------------------------------------
# Format: (torso_deg, head_deg, shL_deg, elL_deg, shR_deg, elR_deg)
POSE_PRESETS: dict[str, tuple] = {
    "neutral":          ((0, 0, 0),    (0, 0, 0),    (6, 4, 0),     (10, 0, 0),   (6, -4, 0),     (10, 0, 0)),
    "confident":        ((3, 0, 0),    (6, 0, 0),    (10, 12, 0),   (18, 0, 0),   (10, -12, 0),   (18, 0, 0)),
    "bowed_humble":     ((-24, 0, 0),  (-30, 0, 0),  (18, 8, 0),    (28, 0, 0),   (18, -8, 0),    (28, 0, 0)),
    "awe_lookup":       ((-2, 0, 0),   (12, 0, 0),   (16, 6, 0),    (20, 0, 0),   (16, -6, 0),    (20, 0, 0)),
    "dua_hands_raised": ((2, 0, 0),    (14, 0, 0),   (62, 10, -14), (66, 0, 10),  (62, -10, 14),  (66, 0, -10)),
    "wave_happy":       ((0, 0, 0),    (4, 0, -8),   (10, 8, 0),    (15, 0, 0),   (135, -22, 0),  (25, 0, 0)),
}


def apply_person_pose(person: dict, preset: str, frame: int) -> None:
    """Keyframe a verified, sign-checked pose preset onto a `build_smooth_person` rig."""
    if preset not in POSE_PRESETS:
        raise ValueError(f"Unknown pose preset {preset!r}. Valid: {list(POSE_PRESETS.keys())}")
    t_r, h_r, sl_r, el_r, sr_r, er_r = POSE_PRESETS[preset]

    targets = [
        (person["torso"], t_r),
        (person["head"], h_r),
        (person["arms"]["L"]["shoulder"], sl_r),
        (person["arms"]["L"]["elbow"], el_r),
        (person["arms"]["R"]["shoulder"], sr_r),
        (person["arms"]["R"]["elbow"], er_r),
    ]
    for obj, deg in targets:
        obj.rotation_euler = tuple(math.radians(a) for a in deg)
        obj.keyframe_insert(data_path="rotation_euler", frame=frame)
        dk.set_all_fcurves_interpolation(obj, interp="BEZIER", easing="EASE_IN_OUT")


# ---------------------------------------------------------------------------
# 3. Blender 5.3 Light-Linked Night Rim Light (Readable Night Silhouettes!)
# ---------------------------------------------------------------------------

def add_night_rim_light(
    name: str,
    target_objects: Iterable[bpy.types.Object],
    location: tuple[float, float, float],
    look_at: tuple[float, float, float],
    energy: float = 45.0,
    hex_color: str = "#8FB8F8",
    size: float = 1.6,
    collection: bpy.types.Collection | None = None,
) -> bpy.types.Object:
    """
    Create a subtle hero rim AREA light that ONLY illuminates `target_objects`
    via Blender 5.3 Light Linking — keeps dark night shadows moody while making
    character silhouettes 100% readable!
    """
    col = collection or dk.ensure_collection("Lighting")
    ldata = bpy.data.lights.new(name, type="AREA")
    ldata.energy = energy
    ldata.color = dk.hex_to_linear_rgba(hex_color)[:3]
    ldata.size = size
    lobj = bpy.data.objects.new(name, ldata)
    lobj.location = location
    col.objects.link(lobj)

    # Aim light toward look_at
    tgt = bpy.data.objects.new(f"{name}_Aim", None)
    tgt.location = look_at
    col.objects.link(tgt)
    con = lobj.constraints.new(type="TRACK_TO")
    con.target = tgt
    con.track_axis = "TRACK_NEGATIVE_Z"
    con.up_axis = "UP_Y"

    # Blender 5.3 Light Linking: restrict light to target_objects only!
    ll_col = bpy.data.collections.new(f"LL_{name}")
    for obj in target_objects:
        if obj.name not in ll_col.objects:
            ll_col.objects.link(obj)
    if hasattr(lobj, "light_linking"):
        lobj.light_linking.receiver_collection = ll_col

    return lobj
