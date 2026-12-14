#!/usr/bin/env python3
"""
fetch_ayah.py — Download authentic per-ayah Quran audio from EveryAyah.com,
fetch official Arabic text (Uthmani & Imla'ei) from Quran.com API,
detect natural waqaf silence points, and optionally trim/normalize a clean clip.

Examples:
  python3 fetch_ayah.py --list-qaris
  python3 fetch_ayah.py --surah 2 --ayah 186 --qari yasser --out-dir projects/al-baqarah-186/audio
  python3 fetch_ayah.py --surah 2 --ayah 186 --qari yasser --start 0.0 --end 11.85 --out-dir projects/al-baqarah-186/audio
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import urllib.request

QARIS: dict[str, tuple[str, str]] = {
    "yasser": ("Syaikh Yasser Al-Dosari", "Yasser_Ad-Dussary_128kbps"),
    "alafasy": ("Syaikh Mishary Rashid Alafasy", "Alafasy_128kbps"),
    "qatami": ("Syaikh Nasser Al-Qatami", "Nasser_Alqatami_128kbps"),
    "maher": ("Syaikh Maher Al-Muaiqly", "MaherAlMuaiqly128kbps"),
    "ghamdi": ("Syaikh Saad Al-Ghamdi", "Ghamadi_40kbps"),
    "sudais": ("Syaikh Abdurrahman As-Sudais", "Abdurrahmaan_As-Sudais_192kbps"),
    "husary": ("Syaikh Mahmoud Khalil Al-Husary", "Husary_128kbps"),
    "abdulbasit": ("Syaikh Abdul Basit (Murattal)", "Abdul_Basit_Murattal_192kbps"),
}


def fetch_official_arabic_text(surah: int, ayah: int) -> dict:
    """Fetch verified Uthmani & Imla'ei Arabic text from Quran.com public API."""
    url = f"https://api.quran.com/api/v4/verses/by_key/{surah}:{ayah}?fields=text_uthmani,text_imlaei"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            data = json.loads(r.read().decode("utf-8"))
        v = data.get("verse", {})
        return {
            "verse_key": f"{surah}:{ayah}",
            "text_uthmani": v.get("text_uthmani", ""),
            "text_imlaei": v.get("text_imlaei", ""),
            "source": url,
        }
    except Exception as e:
        return {"verse_key": f"{surah}:{ayah}", "error": str(e)}


def detect_silences(audio_path: str, noise_db: str = "-26dB", min_dur: float = 0.25) -> list[dict]:
    """Run ffmpeg silencedetect to locate natural waqaf / breathing pauses."""
    res = subprocess.run(
        [
            "ffmpeg", "-i", audio_path,
            "-af", f"silencedetect=noise={noise_db}:d={min_dur}",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
    )
    silences: list[dict] = []
    cur_start = None
    for line in res.stderr.splitlines():
        m_s = re.search(r"silence_start:\s*([0-9.]+)", line)
        if m_s:
            cur_start = float(m_s.group(1))
        m_e = re.search(r"silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)", line)
        if m_e and cur_start is not None:
            silences.append({
                "start": round(cur_start, 3),
                "end": round(float(m_e.group(1)), 3),
                "duration": round(float(m_e.group(2)), 3),
            })
            cur_start = None
    return silences


def probe_duration(path: str) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path],
        text=True,
    ).strip()
    return float(out)


def main() -> None:
    ap = argparse.ArgumentParser(description="Fetch & clip authentic Quran audio from EveryAyah.com")
    ap.add_argument("--list-qaris", action="store_true", help="List built-in verified Qaris")
    ap.add_argument("--surah", type=int, help="Surah number (1-114)")
    ap.add_argument("--ayah", type=int, help="Ayah number (1-286)")
    ap.add_argument("--qari", default="yasser", help="Qari alias (or raw EveryAyah folder name)")
    ap.add_argument("--out-dir", default=".", help="Output directory")
    ap.add_argument("--start", type=float, default=None, help="Optional trim start in seconds")
    ap.add_argument("--end", type=float, default=None, help="Optional trim end in seconds")
    ap.add_argument("--fade-in", type=float, default=0.10, help="Fade-in seconds (default 0.10)")
    ap.add_argument("--fade-out", type=float, default=0.50, help="Fade-out seconds (default 0.50)")
    ap.add_argument("--lufs", type=float, default=-16.0, help="Target loudness LUFS (default -16)")
    args = ap.parse_args()

    if args.list_qaris:
        for alias, (display, folder) in QARIS.items():
            print(f"  {alias:<12} | {display:<34} | {folder}")
        return

    if not args.surah or not args.ayah:
        ap.error("--surah and --ayah are required (or use --list-qaris)")

    qari_name, folder = QARIS.get(args.qari, (args.qari, args.qari))
    code = f"{args.surah:03d}{args.ayah:03d}"
    url = f"https://everyayah.com/data/{folder}/{code}.mp3"

    os.makedirs(args.out_dir, exist_ok=True)
    full_mp3 = os.path.join(args.out_dir, f"{args.qari}_{code}_full.mp3")

    if not os.path.exists(full_mp3):
        print(f"Downloading {qari_name} ({args.surah}:{args.ayah}) -> {full_mp3}")
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r, open(full_mp3, "wb") as f:
            f.write(r.read())
    else:
        print(f"Using cached full audio: {full_mp3}")

    full_dur = probe_duration(full_mp3)
    silences = detect_silences(full_mp3)

    # Fetch verified Arabic text
    text_info = fetch_official_arabic_text(args.surah, args.ayah)
    text_json = os.path.join(args.out_dir, f"ayah_{args.surah:03d}_{args.ayah:03d}_text.json")
    with open(text_json, "w", encoding="utf-8") as f:
        json.dump(text_info, f, ensure_ascii=False, indent=2)

    result = {
        "qari": qari_name,
        "url": url,
        "full_mp3": full_mp3,
        "full_duration_s": round(full_dur, 3),
        "waqaf_silences": silences,
        "text_json": text_json,
        "text_uthmani": text_info.get("text_uthmani", ""),
    }

    # Optional clean trim + normalize to 48kHz stereo WAV
    if args.start is not None or args.end is not None:
        st = max(0.0, args.start or 0.0)
        en = min(full_dur, args.end if args.end is not None else full_dur)
        dur = max(0.1, en - st)
        fade_out_st = max(0.0, dur - args.fade_out)
        clip_wav = os.path.join(args.out_dir, f"{args.qari}_{code}_clip.wav")

        af = (
            f"afade=t=in:st=0:d={args.fade_in:.2f},"
            f"afade=t=out:st={fade_out_st:.2f}:d={args.fade_out:.2f},"
            f"loudnorm=I={args.lufs}:TP=-1.5:LRA=11"
        )
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", full_mp3,
                "-ss", f"{st:.3f}", "-t", f"{dur:.3f}",
                "-af", af, "-ar", "48000", "-ac", "2", clip_wav,
            ],
            check=True,
            stderr=subprocess.DEVNULL,
        )
        result["clip_wav"] = clip_wav
        result["clip_duration_s"] = round(probe_duration(clip_wav), 3)

    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
