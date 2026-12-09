---
name: local-tool-stack
description: Cara memakai 5 layanan lokal di LAN (SearXNG search, Crawl4AI scrape/markdown, FlareSolverr bypass Cloudflare, Hermes WebUI, VoiceStudio dengan engine OmniVoice untuk TTS/STT). Pakai saat butuh cari web, ambil konten halaman (termasuk yang dilindungi Cloudflare), atau generate/transkripsi suara dari proyek ini.
metadata:
  type: reference
---

# Local Tool Stack

Lima layanan Docker/host di PC `ubuntu-ai` (LAN `192.168.1.17`). Skill ini untuk pemakaian dari proyek video ini.

## Peta akses

| Service | Base URL | Auth | Tanpa token |
|---|---|---|---|
| SearXNG | `http://192.168.1.17:8080` | tidak ada | semua |
| Crawl4AI | `http://192.168.1.17:11235` | `Authorization: Bearer $CRAWL4AI_API_TOKEN` | `/health` saja |
| FlareSolverr | `http://192.168.1.17:8191` | tidak ada | semua (`POST /v1`) |
| Hermes WebUI | `http://192.168.1.17:8787` | tidak ada (LAN) | `/`, `/api/sessions` |
| VoiceStudio (engine OmniVoice) | `http://192.168.1.17:3900` | `Authorization: Bearer $OMNIVOICE_API_KEY` | `/health` saja |

Hanya bisa diakses kalau PC ini di LAN yang sama (atau Tailscale ke host). Kalau semua timeout, cek dulu koneksi jaringan sebelum menyimpulkan service mati.

## Secret: jangan hardcode

Token **tidak** disimpan di skill ini atau di repo. Nama variabel di environment:

- `CRAWL4AI_API_TOKEN` — token Crawl4AI (sumber: `~/hermes/stack/docker-compose.yml`)
- `OMNIVOICE_API_KEY` — satu key untuk **semua** endpoint VoiceStudio (sumber: env container `omnivoice-studio-gpu`). Nama "OmniVoice" di sini adalah nama engine/container di dalam VoiceStudio, bukan service terpisah, jadi tidak ada key kedua yang perlu dicari.

Di PC ini keduanya sudah tersimpan sebagai variabel **User** (`setx`). Terminal yang sudah terbuka sebelum `setx` tidak melihatnya; buka terminal baru. Di PowerShell, baca langsung dari registry User:

```powershell
$CRAWL_TOKEN = [Environment]::GetEnvironmentVariable("CRAWL4AI_API_TOKEN","User")
$VS_KEY      = [Environment]::GetEnvironmentVariable("OMNIVOICE_API_KEY","User")
```

Jangan commit `.env` atau token ke git. Gejala `401 Authentication required` = token kosong/salah. Jangan cetak nilai token ke output.

## 1. SearXNG — pencarian web (JSON)

```bash
curl -s "http://192.168.1.17:8080/search?q=query+anda&format=json" | jq '.results[0:5][] | {engine,title,url}'
```

Parameter berguna: `language=id-ID|en`, `time_range=day|week|month|year`, `categories=news|images|videos`, `engines=bing,brave`, `pageno=2`.

Aturan penting:
- **Selalu `format=json`**, default-nya HTML.
- **Engine yang hidup hanya `bing`, `brave`, `google cse`.** `google`, `duckduckgo`, `qwant` mati (suspended / SSL expired). Jangan andalkan jumlah engine.
- **`brave` ~82% URL rusak** (`http:///go/v1/...`). Filter hasil sebelum dipakai:
  ```python
  results = [r for r in results if r["url"].startswith(("http://", "https://")) and "//go/v1/" not in r["url"]]
  ```
- `bing` relevansinya sering ngawur (hasil geo/cache aneh). Validasi manual.

## 2. Crawl4AI — ambil markdown dari halaman (butuh token)

Set `$C4` dan `$CRAWL4AI_API_TOKEN` dulu.

```bash
# markdown bersih (cara paling sering dipakai)
curl -s -X POST http://192.168.1.17:11235/md \
  -H "Content-Type: application/json" -H "Authorization: Bearer $CRAWL4AI_API_TOKEN" \
  -d '{"url":"https://example.com"}' | jq -r '.markdown'

# hanya bagian relevan dengan query (hemat token)
curl -s -X POST http://192.168.1.17:11235/md \
  -H "Content-Type: application/json" -H "Authorization: Bearer $CRAWL4AI_API_TOKEN" \
  -d '{"url":"https://en.wikipedia.org/wiki/Web_scraping","f":"bm25","q":"legal issues"}' | jq -r '.markdown'
```

Contoh PowerShell (sudah dites 2026-12-08, `success: True`):

```powershell
$t = [Environment]::GetEnvironmentVariable("CRAWL4AI_API_TOKEN","User")
$h = @{Authorization = "Bearer $t"}
$resp = Invoke-WebRequest "http://192.168.1.17:11235/md" -Method Post -Headers $h `
  -ContentType "application/json" -Body '{"url":"https://example.com","f":"fit"}' `
  -UseBasicParsing -TimeoutSec 120
# WAJIB decode sebagai UTF-8: Invoke-RestMethod membaca sebagai Latin-1 -> teks non-Latin (Arab, dll) rusak
$json = [Text.Encoding]::UTF8.GetString($resp.RawContentStream.ToArray()) | ConvertFrom-Json
$json.markdown
```

Mode `f`: `raw` (penuh), `fit` (default, ringkas), `bm25` (dengan `q`).

Endpoint lain: `POST /crawl` (`{"urls":[...]}`, hasil di `.results[]`), `POST /screenshot` (balik JSON dengan `artifact_id`, file di `GET /artifacts/<id>` juga butuh token), `POST /pdf` (balik **JSON base64**, bukan file PDF; decode field `pdf`).

Jebakan:
- **Encoding PowerShell**: `Invoke-RestMethod` mendecode respons sebagai Latin-1 dan merusak teks non-Latin. Pakai `Invoke-WebRequest` + `[Text.Encoding]::UTF8` seperti contoh di atas. Di curl/Python tidak masalah.
- **Request pertama lambat (~10 s cold)**. Pakai `timeout` minimal 30 s.
- `success: true` bisa tetap punya `fit_markdown` kosong. Fallback ke `raw_markdown` sebelum menyimpulkan kosong.
- `/execute_js` **403 disabled by default**. Jangan dipakai.
- Batch paralel maksimal 3–5.
- Artifact screenshot/pdf menumpuk di disk container. Bersihkan berkala.

## 3. FlareSolverr — bypass Cloudflare (tanpa auth)

Protokol JSON-RPC, satu endpoint.

```bash
curl -s -X POST http://192.168.1.17:8191/v1 -H "Content-Type: application/json" \
  -d '{"cmd":"request.get","url":"https://nowsecure.nl","maxTimeout":60000}' \
  | jq '{status, message, len:(.solution.response|length), cookies:(.solution.cookies|length)}'
```

- HTML hasil ada di `.solution.response`. Cookie di `.solution.cookies`, UA di `.solution.userAgent`.
- `status: ok` **belum tentu halaman asli**. Halaman challenge bisa sekitar 2–3 KB. Cek panjang (>20 KB untuk halaman normal) atau string "Just a moment".
- `message: "Challenge not detected!"` berarti aman, bukan error.
- CPU-heavy: jangan paralel lebih dari 2.
- Pola kuat: FlareSolverr dulu, lalu bawa cookie + UA ke Crawl4AI `/md` (lewat `crawler_config`). Lihat contoh di bawah.

## 4. Hermes WebUI — kontrol agent Hermes

```bash
curl -s http://192.168.1.17:8787/api/sessions | jq '.sessions | length'
```

- Untuk health check, pakai `nc -z 192.168.1.17 8787` atau curl ke `/` (JANGAN `/api/sessions`, payload-nya membesar).
- `/api/health`, `/api/chat`, `/healthz` = 404.
- `/api/sessions` terbuka tanpa auth dari LAN. Jangan tampilkan isinya ke pihak luar.
- Proses yang listen 8787 adalah `python3` Hermes di host, bukan container `headroom`.

## 5. VoiceStudio — TTS/STT (OpenAI-compatible)

Auth: header **`Authorization: Bearer`** (bukan `X-API-Key`, itu 401).

```bash
# text-to-speech
curl -s -X POST http://192.168.1.17:3900/v1/audio/speech \
  -H "Authorization: Bearer $OMNIVOICE_API_KEY" -H "Content-Type: application/json" \
  -d '{"model":"tts-1","input":"Halo, ini tes suara.","voice":"alloy"}' \
  -o out.mp3 -w '%{http_code} %{content_type} %{size_download}\n'

# speech-to-text
curl -s -X POST http://192.168.1.17:3900/v1/audio/transcriptions \
  -H "Authorization: Bearer $OMNIVOICE_API_KEY" \
  -F file=@out.mp3 -F model=whisper-1
```

Contoh PowerShell TTS (sudah dites 2026-12-08: `mp3 35372 bytes`):

```powershell
$k = [Environment]::GetEnvironmentVariable("OMNIVOICE_API_KEY","User")
$h = @{Authorization = "Bearer $k"}
$body = @{model="tts-1"; voice="alloy"; input="Halo, ini tes suara."} | ConvertTo-Json
Invoke-WebRequest "http://192.168.1.17:3900/v1/audio/speech" -Method Post -Headers $h `
  -ContentType "application/json" -Body $body -OutFile "$env:USERPROFILE\Desktop\tts.mp3" `
  -UseBasicParsing -TimeoutSec 300
```

Daftar model (`GET /v1/models`, sudah dites): `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts`, `whisper-1`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe`, `omnivoice`, `cosyvoice`, `kittentts`, `voxcpm2`, `omnivoice-subprocess`, `faster-whisper`. Alias OpenAI (`tts-1`, `whisper-1`, dll) memetakan ke engine aktif.

Python: `OpenAI(base_url="http://192.168.1.17:3900/v1", api_key=os.environ["OMNIVOICE_API_KEY"])`.

Jebakan:
- Generate pertama lambat (model load ke VRAM, ~4 s). Berikutnya ~0,2 s.
- `/health` sekarang melapor engine `omnivoice-subprocess` (sebelumnya `omnivoice`). Itu berubah setelah update, bukan error.
- `voice: "alloy"` adalah alias. Voice custom: `GET /gallery/voices` atau `/profiles`.
- Cek model: `GET /model/status` (`ready`/`loaded:true` = sudah warm; `idle` = belum dipakai sejak restart).
- GPU dipakai eksklusif. Kalau OOM, cek `GET /system/logs`.

## Health check semua service

```bash
for p in 8080:search 11235:crawl4ai 8191:flare 8787:webui 3900:voice; do
  port=${p%%:*}; name=${p##*:}
  echo "$name ($port) -> $(curl -s -m 5 -o /dev/null -w '%{http_code}' http://192.168.1.17:$port/)"
done
```

Catatan: root `/` Crawl4AI bisa 307 (redirect), itu normal. Untuk Crawl4AI pakai `/health`.

## Contoh Python (siap pakai)

```python
import os, requests

LAN = "192.168.1.17"
C4 = f"http://{LAN}:11235"
C4_H = {"Authorization": f"Bearer {os.environ['CRAWL4AI_API_TOKEN']}"}
FS = f"http://{LAN}:8191/v1"
SX = f"http://{LAN}:8080/search"

def search(q, lang="en", n=10):
    r = requests.get(SX, params={"q": q, "format": "json", "language": lang}, timeout=30)
    r.raise_for_status()
    res = r.json().get("results", [])
    res = [x for x in res if x["url"].startswith(("http://", "https://")) and "//go/v1/" not in x["url"]]
    return res[:n]

def md(url, query=None, timeout=90):
    body = {"url": url, "f": "bm25" if query else "fit"}
    if query: body["q"] = query
    r = requests.post(f"{C4}/md", json=body, headers=C4_H, timeout=timeout)
    r.raise_for_status()
    return r.json().get("markdown", "")

def hard_md(url):
    """Halaman yang diblokir Cloudflare: solve dulu, lalu ambil lewat Crawl4AI."""
    fs = requests.post(FS, json={"cmd": "request.get", "url": url, "maxTimeout": 90000}, timeout=120).json()
    if fs.get("status") != "ok":
        raise RuntimeError(f"FlareSolverr gagal: {fs.get('message')}")
    sol = fs["solution"]
    cookies = "; ".join(f'{c["name"]}={c["value"]}' for c in sol.get("cookies", []))
    body = {"url": url, "f": "fit", "crawler_config": {"type": "CrawlerRunConfig", "params": {
        "cache_mode": "BYPASS", "user_agent": sol.get("userAgent"),
        "headers": {"Cookie": cookies} if cookies else {}}}}
    r = requests.post(f"{C4}/md", json=body, headers=C4_H, timeout=180)
    return r.json().get("markdown", "")
```

Jalankan dengan `python -I script.py` dan env var sudah di-set.

## Ringkasan jebakan paling sering

1. Lupa `Authorization: Bearer` untuk Crawl4AI/VoiceStudio → 401.
2. SearXNG tanpa `format=json` → HTML, JSON parse error.
3. Hasil `brave` tanpa filter URL → ~82% link rusak.
4. FlareSolverr `ok` tapi isinya halaman challenge.
5. `/execute_js` Crawl4AI → 403.
6. `/pdf` balikin JSON base64, bukan file PDF.
7. Jangan ekspos port 3306 (MariaDB terbuka ke LAN), 8080, 8191 ke internet.

## Sudah diverifikasi (2026-12-08, dari PC Windows di LAN)

- SearXNG: `search?format=json` → 51 hasil.
- Crawl4AI: `/health` ok, `/md` dengan token → markdown example.com terambil.
- FlareSolverr: `request.get` nowsecure.nl → 179 KB HTML.
- VoiceStudio: `/v1/models` dengan `OMNIVOICE_API_KEY` → 12 model; `/v1/audio/speech` `tts-1` → MP3 valid.
- Hermes WebUI: port 8787 merespons (hanya cek halaman, belum tes fitur).

## Belum diverifikasi

- Endpoint VoiceStudio non-OpenAI (`/generate`, `/dub/upload`, dll).
- Rate limit numerik.
- Kondisi setelah restart serentak.
- Akses publik via reverse proxy.
