#!/usr/bin/env python3
"""
overlay_kit.py — Reusable HarfBuzz (Pango) + Cairo + FFmpeg compositor for
9:16 Blender Diorama Reels.

Supports any project `timing.json` with:
  - Dynamic VO subtitles (themes: 'night_gold', 'warm_espresso', 'minimal_light')
  - Single-part or multi-part Ornate Parchment Arabic Calligraphy Karaoke Cards (3-state RTL)
  - Outro Title Card + fade-to-black
  - Optional cinematic Dip-to-Black chapter transitions (`chapterDips: [{"frame": 525, "duration": 14}]`)

CLI Usage:
  python3 overlay_kit.py --timing projects/<slug>/timing.json \
    --plate projects/<slug>/renders/plate.mp4 \
    --audio projects/<slug>/audio/master.m4a \
    --out out/<slug>.mp4 [--theme night_gold]
"""

from __future__ import annotations

import argparse
import html
import json
import math
import os
import subprocess

import cairo
import gi

gi.require_version("Pango", "1.0")
gi.require_version("PangoCairo", "1.0")
from gi.repository import Pango, PangoCairo  # noqa: E402


CANVAS_W = 1080
STRIP_H = 560
STRIP_Y = 165

THEMES = {
    "night_gold": {
        "pill_bg": (18 / 255, 22 / 255, 34 / 255, 0.86),
        "pill_border": (224 / 255, 184 / 255, 108 / 255, 0.36),
        "pill_text": (0.98, 0.96, 0.92),
        "outro_label": "#F8E2B4",
    },
    "warm_espresso": {
        "pill_bg": (38 / 255, 30 / 255, 24 / 255, 0.88),
        "pill_border": (210 / 255, 185 / 255, 140 / 255, 0.28),
        "pill_text": (1.0, 1.0, 1.0),
        "outro_label": "#FFFFFF",
    },
    "minimal_light": {
        "pill_bg": (250 / 255, 248 / 255, 244 / 255, 0.92),
        "pill_border": (190 / 255, 182 / 255, 168 / 255, 0.45),
        "pill_text": (0.14, 0.12, 0.10),
        "outro_label": "#2B2118",
    },
}

COLOR_CARD_TOP = (250 / 255, 245 / 255, 232 / 255)
COLOR_CARD_BOT = (239 / 255, 230 / 255, 210 / 255)
COLOR_GOLD_OUTER = (194 / 255, 152 / 255, 74 / 255)
COLOR_GOLD_INNER = (212 / 255, 172 / 255, 92 / 255)
COLOR_ROSETTE = (196 / 255, 174 / 255, 128 / 255)

HEX_UNREAD = "#B8A98E"
HEX_ACTIVE = "#C47D18"
HEX_READ = "#2B2118"


def _ease_out_cubic(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return 1.0 - (1.0 - t) ** 3


def _rounded_rect(ctx, x, y, w, h, r):
    r = min(r, w * 0.5, h * 0.5)
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi * 0.5, 0.0)
    ctx.arc(x + w - r, y + h - r, r, 0.0, math.pi * 0.5)
    ctx.arc(x + r, y + h - r, r, math.pi * 0.5, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, math.pi * 1.5)
    ctx.close_path()


def _draw_soft_shadow(ctx, x, y, w, h, r, alpha):
    for spread, a in ((16, 0.06), (10, 0.10), (5, 0.15)):
        _rounded_rect(ctx, x - spread * 0.35, y + spread * 0.55, w + spread * 0.7, h + spread * 0.7, r + spread * 0.35)
        ctx.set_source_rgba(0.02, 0.04, 0.08, a * alpha)
        ctx.fill()


def _draw_diamond(ctx, cx, cy, size, alpha):
    ctx.save()
    ctx.translate(cx, cy)
    ctx.move_to(0, -size)
    ctx.line_to(size, 0)
    ctx.line_to(0, size)
    ctx.line_to(-size, 0)
    ctx.close_path()
    ctx.set_source_rgba(*COLOR_GOLD_OUTER, alpha)
    ctx.fill()
    ctx.restore()


def _draw_verse_rosette(ctx, cx, cy, radius, numeral, alpha):
    ctx.save()
    ctx.translate(cx, cy)
    for i in range(16):
        ang = (i / 16) * math.tau - math.pi * 0.5
        r = radius if (i % 2 == 0) else radius * 0.80
        px, py = math.cos(ang) * r, math.sin(ang) * r
        if i == 0:
            ctx.move_to(px, py)
        else:
            ctx.line_to(px, py)
    ctx.close_path()
    ctx.set_source_rgba(232 / 255, 221 / 255, 196 / 255, 0.65 * alpha)
    ctx.fill_preserve()
    ctx.set_source_rgba(*COLOR_ROSETTE, alpha)
    ctx.set_line_width(2.0)
    ctx.stroke()

    font_sz = 14 if len(numeral) >= 3 else 17
    layout = PangoCairo.create_layout(ctx)
    layout.set_font_description(Pango.FontDescription(f"Noto Naskh Arabic Bold {font_sz}"))
    layout.set_text(numeral, -1)
    _, ext = layout.get_pixel_extents()
    ctx.move_to(-ext.width * 0.5, -ext.height * 0.5 - 1)
    ctx.set_source_rgba(140 / 255, 114 / 255, 72 / 255, alpha)
    PangoCairo.show_layout(ctx, layout)
    ctx.restore()


def _draw_parchment_card(ctx, x, y, w, h, alpha):
    _draw_soft_shadow(ctx, x, y, w, h, 24.0, alpha)
    pat = cairo.LinearGradient(x, y, x, y + h)
    pat.add_color_stop_rgba(0.0, *COLOR_CARD_TOP, alpha)
    pat.add_color_stop_rgba(1.0, *COLOR_CARD_BOT, alpha)
    _rounded_rect(ctx, x, y, w, h, 24.0)
    ctx.set_source(pat)
    ctx.fill()

    _rounded_rect(ctx, x + 2.0, y + 2.0, w - 4.0, h - 4.0, 22.0)
    ctx.set_source_rgba(*COLOR_GOLD_OUTER, alpha)
    ctx.set_line_width(2.6)
    ctx.stroke()

    inset = 10.0
    _rounded_rect(ctx, x + inset, y + inset, w - inset * 2, h - inset * 2, 15.0)
    ctx.set_source_rgba(*COLOR_GOLD_INNER, 0.90 * alpha)
    ctx.set_line_width(1.7)
    ctx.stroke()

    _draw_diamond(ctx, x + w * 0.5, y + inset, 6.0, alpha)
    _draw_diamond(ctx, x + w * 0.5, y + h - inset, 6.0, alpha)
    _draw_diamond(ctx, x + inset, y + h * 0.5, 6.0, alpha)
    _draw_diamond(ctx, x + w - inset, y + h * 0.5, 6.0, alpha)


def _build_karaoke_markup(words: list[dict], frame: int, break_after: int | None) -> str:
    parts = []
    for idx, w in enumerate(words):
        if frame < w["start"]:
            color = HEX_UNREAD
        elif frame < w["end"]:
            color = HEX_ACTIVE
        else:
            color = HEX_READ
        parts.append(f'<span foreground="{color}">{html.escape(w["text"])}</span>')
        if break_after is not None and idx == break_after:
            parts.append("\n")
        elif idx < len(words) - 1:
            parts.append(" ")
    return "".join(parts)


def render_overlay_strip(frame: int, timing: dict, theme_name: str = "night_gold") -> cairo.ImageSurface:
    theme = THEMES.get(theme_name, THEMES["night_gold"])
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, CANVAS_W, STRIP_H)
    ctx = cairo.Context(surf)
    ctx.set_antialias(cairo.ANTIALIAS_BEST)

    # Support either `qariParts` (list), `verses` (list), or single `qariCard` (dict)
    qari_list = timing.get("qariParts") or timing.get("verses") or ([timing["qariCard"]] if "qariCard" in timing else [])
    active_qari = None
    for qp in qari_list:
        if qp["frameStart"] <= frame <= qp["frameEnd"]:
            active_qari = qp
            break

    if active_qari is not None:
        f_in = (frame - active_qari["frameStart"]) / 9.0
        f_out = (active_qari["frameEnd"] - frame) / 9.0
        alpha = _ease_out_cubic(min(f_in, f_out))
        slide_y = (1.0 - _ease_out_cubic(min(1.0, max(0.0, f_in)))) * 14.0
        if alpha <= 0.005:
            return surf

        ctx.save()
        ctx.translate(0.0, slide_y)

        pill_y = 16.0
        pill_h = 0.0
        if active_qari.get("translation"):
            p_layout = PangoCairo.create_layout(ctx)
            p_layout.set_font_description(Pango.FontDescription("Noto Sans Bold 19"))
            p_layout.set_alignment(Pango.Alignment.CENTER)
            p_layout.set_width(int(820 * Pango.SCALE))
            p_layout.set_wrap(Pango.WrapMode.WORD_CHAR)
            p_layout.set_spacing(int(4 * Pango.SCALE))
            p_layout.set_text(active_qari["translation"], -1)
            _, p_ext = p_layout.get_pixel_extents()

            pill_w = max(420.0, min(920.0, p_ext.width + 64.0))
            pill_h = p_ext.height + 28.0
            pill_x = (CANVAS_W - pill_w) * 0.5

            _draw_soft_shadow(ctx, pill_x, pill_y, pill_w, pill_h, 18.0, alpha * 0.85)
            _rounded_rect(ctx, pill_x, pill_y, pill_w, pill_h, 18.0)
            pb = theme["pill_bg"]
            pbr = theme["pill_border"]
            pt = theme["pill_text"]
            ctx.set_source_rgba(pb[0], pb[1], pb[2], pb[3] * alpha)
            ctx.fill_preserve()
            ctx.set_source_rgba(pbr[0], pbr[1], pbr[2], pbr[3] * alpha)
            ctx.set_line_width(1.6)
            ctx.stroke()

            ctx.set_source_rgba(pt[0], pt[1], pt[2], alpha)
            ctx.move_to((CANVAS_W - 820.0) * 0.5, pill_y + 14.0 - p_ext.y)
            PangoCairo.show_layout(ctx, p_layout)

        a_layout = PangoCairo.create_layout(ctx)
        a_layout.set_font_description(Pango.FontDescription("Noto Naskh Arabic Bold 36"))
        a_layout.set_alignment(Pango.Alignment.CENTER)
        a_layout.set_auto_dir(False)
        a_layout.get_context().set_base_dir(Pango.Direction.RTL)
        a_layout.set_spacing(int(10 * Pango.SCALE))
        words = active_qari["words"]
        break_idx = active_qari.get("breakAfterIndex", 4 if len(words) >= 7 else None)
        a_layout.set_markup(_build_karaoke_markup(words, frame, break_idx), -1)
        _, a_ext = a_layout.get_pixel_extents()

        pad_left = 112.0
        pad_right = 54.0
        card_w = max(620.0, min(940.0, a_ext.width + pad_left + pad_right))
        card_h = max(140.0, a_ext.height + 54.0)
        card_x = (CANVAS_W - card_w) * 0.5
        card_y = pill_y + pill_h + (16.0 if pill_h > 0 else 10.0)

        _draw_parchment_card(ctx, card_x, card_y, card_w, card_h, alpha)
        _draw_verse_rosette(ctx, card_x + 56.0, card_y + card_h * 0.5, 24.0, active_qari.get("numberAr", ""), alpha)

        text_x = card_x + pad_left + ((card_w - pad_left - pad_right) - a_ext.width) * 0.5 - a_ext.x
        text_y = card_y + (card_h - a_ext.height) * 0.5 - a_ext.y - 2.0
        ctx.push_group()
        ctx.move_to(text_x, text_y)
        PangoCairo.show_layout(ctx, a_layout)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(alpha)

        ctx.restore()
        return surf

    outro = timing.get("outroCard")
    if outro and outro["frameStart"] <= frame <= outro["frameEnd"]:
        f_in = (frame - outro["frameStart"]) / 14.0
        alpha = _ease_out_cubic(f_in)
        slide_y = (1.0 - alpha) * 14.0

        ctx.save()
        ctx.translate(0.0, slide_y)

        t_layout = PangoCairo.create_layout(ctx)
        t_layout.set_font_description(Pango.FontDescription("Noto Sans Bold 20"))
        t_layout.set_markup(
            f'<span letter_spacing="4200" foreground="{theme["outro_label"]}">{html.escape(timing.get("titleEn", ""))}</span>',
            -1,
        )
        _, t_ext = t_layout.get_pixel_extents()
        tx = (CANVAS_W - t_ext.width) * 0.5
        ty = 48.0

        ctx.push_group()
        ctx.move_to(tx, ty)
        PangoCairo.show_layout(ctx, t_layout)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(alpha)

        a_layout = PangoCairo.create_layout(ctx)
        a_layout.set_font_description(Pango.FontDescription("Noto Naskh Arabic Bold 48"))
        a_layout.set_auto_dir(False)
        a_layout.get_context().set_base_dir(Pango.Direction.RTL)
        a_layout.set_markup(f'<span foreground="{HEX_READ}">{html.escape(timing.get("titleAr", ""))}</span>', -1)
        _, a_ext = a_layout.get_pixel_extents()

        card_w = max(560.0, a_ext.width + 160.0)
        card_h = max(144.0, a_ext.height + 54.0)
        card_x = (CANVAS_W - card_w) * 0.5
        card_y = ty + t_ext.height + 22.0

        _draw_parchment_card(ctx, card_x, card_y, card_w, card_h, alpha)
        text_x = card_x + (card_w - a_ext.width) * 0.5 - a_ext.x
        text_y = card_y + (card_h - a_ext.height) * 0.5 - a_ext.y - 2.0
        ctx.push_group()
        ctx.move_to(text_x, text_y)
        PangoCairo.show_layout(ctx, a_layout)
        ctx.pop_group_to_source()
        ctx.paint_with_alpha(alpha)

        ctx.restore()
        return surf

    active_sub = None
    for s in timing.get("subtitles", []):
        if s["start"] <= frame <= s["end"]:
            active_sub = s
            break

    if active_sub is not None:
        f_in = (frame - active_sub["start"]) / 7.0
        f_out = (active_sub["end"] - frame) / 7.0
        alpha = _ease_out_cubic(min(f_in, f_out))
        slide_y = (1.0 - _ease_out_cubic(min(1.0, max(0.0, f_in)))) * 10.0
        if alpha <= 0.005:
            return surf

        ctx.save()
        ctx.translate(0.0, slide_y)

        s_layout = PangoCairo.create_layout(ctx)
        s_layout.set_font_description(Pango.FontDescription("Noto Sans Bold 25"))
        s_layout.set_alignment(Pango.Alignment.CENTER)
        s_layout.set_width(int(820 * Pango.SCALE))
        s_layout.set_wrap(Pango.WrapMode.WORD_CHAR)
        s_layout.set_spacing(int(6 * Pango.SCALE))
        s_layout.set_text(active_sub["text"], -1)
        _, s_ext = s_layout.get_pixel_extents()

        pill_w = max(360.0, min(920.0, s_ext.width + 72.0))
        pill_h = s_ext.height + 36.0
        pill_x = (CANVAS_W - pill_w) * 0.5
        pill_y = 60.0

        _draw_soft_shadow(ctx, pill_x, pill_y, pill_w, pill_h, 22.0, alpha * 0.85)
        _rounded_rect(ctx, pill_x, pill_y, pill_w, pill_h, 22.0)
        pb = theme["pill_bg"]
        pbr = theme["pill_border"]
        pt = theme["pill_text"]
        ctx.set_source_rgba(pb[0], pb[1], pb[2], pb[3] * alpha)
        ctx.fill_preserve()
        ctx.set_source_rgba(pbr[0], pbr[1], pbr[2], pbr[3] * alpha)
        ctx.set_line_width(1.6)
        ctx.stroke()

        ctx.set_source_rgba(pt[0], pt[1], pt[2], alpha)
        ctx.move_to((CANVAS_W - 820.0) * 0.5, pill_y + 18.0 - s_ext.y)
        PangoCairo.show_layout(ctx, s_layout)

        ctx.restore()

    return surf


def _build_dip_filter_chain(chapter_dips: list[dict], fps: int) -> str:
    """Build FFmpeg fade-out/fade-in dip-to-black filters for smooth Day->Night chapter cuts."""
    parts = []
    for d in chapter_dips:
        center_s = d["frame"] / float(fps)
        half_s = (d.get("duration", 14) / 2.0) / float(fps)
        t_out = max(0.0, center_s - half_s)
        parts.append(f"fade=t=out:st={t_out:.3f}:d={half_s:.3f},fade=t=in:st={center_s:.3f}:d={half_s:.3f}")
    return ",".join(parts)


def composite_reel(
    plate_mp4: str,
    audio_path: str,
    timing: dict,
    out_mp4: str,
    theme: str = "night_gold",
) -> None:
    fps = timing["fps"]
    total_frames = timing["totalFrames"]
    outro = timing.get("outroCard", {})
    fade_start = outro.get("fadeToBlackStart", total_frames - 24) / float(fps)
    fade_dur = max(0.2, (total_frames - outro.get("fadeToBlackStart", total_frames - 24)) / float(fps))

    dip_chain = _build_dip_filter_chain(timing.get("chapterDips", []), fps)
    bg_chain = f"[0:v]scale={CANVAS_W}:1920:flags=lanczos"
    if dip_chain:
        bg_chain += f",{dip_chain}"
    bg_chain += "[bg]"

    os.makedirs(os.path.dirname(os.path.abspath(out_mp4)), exist_ok=True)
    cmd = [
        "ffmpeg", "-y",
        "-i", plate_mp4,
        "-f", "rawvideo",
        "-pix_fmt", "bgra",
        "-s", f"{CANVAS_W}x{STRIP_H}",
        "-r", str(fps),
        "-i", "-",
        "-i", audio_path,
        "-filter_complex",
        f"{bg_chain};[bg][1:v]overlay=0:{STRIP_Y}:shortest=1,"
        f"fade=t=out:st={fade_start:.3f}:d={fade_dur:.3f}[v]",
        "-map", "[v]",
        "-map", "2:a:0",
        "-c:v", "libx264",
        "-profile:v", "high",
        "-pix_fmt", "yuv420p",
        "-crf", "17",
        "-preset", "medium",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        "-movflags", "+faststart",
        out_mp4,
    ]

    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdin is not None and proc.stderr is not None
    try:
        for fr in range(1, total_frames + 1):
            surf = render_overlay_strip(fr, timing, theme_name=theme)
            proc.stdin.write(surf.get_data())
    except BrokenPipeError:
        pass
    finally:
        if not proc.stdin.closed:
            proc.stdin.close()

    stderr = proc.stderr.read()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError(f"FFmpeg composite failed ({proc.returncode}):\n{stderr.decode(errors='replace')[-1200:]}")
    print(f"OVERLAY_KIT_OK: {out_mp4}")


def main() -> None:
    ap = argparse.ArgumentParser(description="Composite Arabic karaoke + VO subtitles onto a 9:16 Blender plate")
    ap.add_argument("--timing", required=True, help="Path to timing.json")
    ap.add_argument("--plate", required=True, help="Path to Blender plate.mp4")
    ap.add_argument("--audio", required=True, help="Path to master audio file")
    ap.add_argument("--out", required=True, help="Output MP4 path")
    ap.add_argument("--theme", default="night_gold", choices=list(THEMES.keys()))
    args = ap.parse_args()

    with open(args.timing, encoding="utf-8") as f:
        timing = json.load(f)
    composite_reel(args.plate, args.audio, timing, args.out, theme=args.theme)


if __name__ == "__main__":
    main()
