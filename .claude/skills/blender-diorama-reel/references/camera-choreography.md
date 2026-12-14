# Vertical 9:16 Camera Choreography, Smooth Rig & Physics Shake Guide

Kunci utama mengapa diorama 3D terasa seperti film sinematik (bukan kamera kaku seperti presentasi) ada pada **arsitektur rig kamera berlapis**:
1. **Diorama dibangun utuh lebih dulu** sebagai satu panggung 3D konsisten (desa, Ka'bah, lembah, tebing, langit).
2. **Beberapa kamera sinematik** merekam panggung yang sama dari sudut berbeda lewat *Timeline Markers*.
3. **Gerakan halus (*macro path*), napas kamera (*handheld drift*), dan getaran benturan (*impact shake*)** dipisahkan ke **3 layer node berbeda** supaya bisa ditumpuk secara aditif tanpa saling menimpa!

---

## 1. Arsitektur 4-Node Cinema Rig (`diorama_kit.py`)

```
{Cam}_Base   (TRACK_TO → {Cam}_Target)  ◀── Layer 1: Jalur makro halus (dolly / crane / arc-orbit / whip-push)
  └── {Cam}_Drift                       ◀── Layer 2: Micro-drift / handheld breathing organik
        └── {Cam} (Camera)              ◀── Layer 3: Physics impact shake (translasi + pitch/yaw/roll)
```

Keuntungannya:
- Kamu bisa membuat *crane-up* melengkung super mulus di `_Base`, memberi napas kamera ringan di `_Drift`, lalu menembakkan getaran berat (`collapse` / `footstep`) tepat di frame benturan pada `{Cam}` — **semuanya menyatu natural dan kamera langsung kembali mulus setelah getaran mereda**.

---

## 2. Peta 12 Shot Referensi (`contohvideo1.mp4`)

| # | Waktu (dtk) | Frame (30fps) | Nama Archetype | Focal | DOF (f-stop) | Fungsi Naratif & Gerak Kamera |
|---|---|---|---|---|---|---|
| 1 | `0.0–0.7` | `1–21` | **Opening Whip-Push** | 35 mm | 2.8 | *Hook* cepat: *dolly-in* dengan easing `EXPO` (`EASE_OUT`) + *micro-shake* saat mendarat. |
| 2 | `0.7–2.0` | `22–60` | **Low-Angle Hero Peek** | 40 mm | 1.8 | Kamera rendah di tanah lewat rumput buram menembus kaki gajah + `footstep` shake tiap langkah berat. |
| 3 | `2.0–4.0` | `61–120` | **Elevated Wide March** | 35 mm | 5.6 | *High 3/4 smooth tracking* + *subtle handheld drift* memperlihatkan skala masif pasukan. |
| 4 | `4.0–7.8` | `121–234` | **Side-Profile Hero Beat** | 55 mm | 2.8 | *Side-tracking* mulus gajah pemimpin → berhenti & **berlutut** (`6.5s`, `kneel` shake). |
| 5 | `7.8–9.8` | `235–294` | **Overhead Crane Reveal** | 32 mm | 6.3 | *Arc/waypoint crane-up* mulus melewati pasukan menuju **Ka'bah** di kejauhan. |
| 6 | `9.8–12.0` | `295–360` | **Soldier POV Tilt-Up** | 35 mm | 2.4 | Di belakang bahu prajurit lalu **tilt-up lambat (`BEZIER`)** ke langit badai penuh burung + *handheld drift*. |
| 7 | `12.0–13.8` | `361–414` | **Mid-Air Flock Glide** | 40 mm | 3.2 | Melayang di tengah burung menukik + *handheld drift* agak cepat agar terasa tegang. |
| 8 | `13.8–15.8` | `415–474` | **High-Angle Chaos** | 28 mm | 6.3 | *Top-down oblique* + `chaos_rumble` tremor ringan saat hujan batu *sijjil* & pasukan kocar-kacir. |
| 9 | `15.8–18.5` | `475–555` | **Dramatic Collapse Close-Up** | 50 mm | 2.2 | *Low side shot* gajah roboh → **`collapse` impact shake** (hentakan awal ke bawah + osilasi 3 sumbu + roll meluruh 24 frame!). |
| 10 | `18.5–20.0` | `556–600` | **Wide Aftermath Pan** | 35 mm | 5.6 | *Slow smooth drift* menyapu medan perang yang hening (tanpa shake, kontras emosional!). |
| 11 | `20.0–22.0` | `601–660` | **Foreground Parallax Track** | 50 mm | 2.0 | *Low dolly lateral* super halus di balik rumput & jerami melayang menuju gajah roboh. |
| 12 | `22.0–25.6` | `661–765` | **Sanctuary Crane-Up + Outro** | 38 mm | 4.0 | *Curved arc crane-up* melintasi rumah Mekah menuju Ka'bah bersinar → *fade to black*. |

---

## 3. Resep Kode Kamera Halus & Getaran (`diorama_kit.py`)

### A. Gerakan Halus (Smooth Dolly, Waypoint Curve & Arc-Orbit)
- **Linear / Bezier Smooth Dolly**:
  ```python
  cam, tgt = dk.create_tracked_camera(
      "Cam_04_LeadElephant",
      loc_start=(-2.5, -5.8, 1.35), loc_end=(1.5, -5.8, 1.35),
      target_start=(-1.8, 0.0, 1.85), target_end=(1.8, 0.0, 1.55),
      frame_start=121, frame_end=234,
      lens=55.0, fstop=2.8, interp="BEZIER",
  )
  ```
- **Whip-Push (Cepat di Awal, Mengerem Halus)**:
  Gunakan `interp="EXPO", easing="EASE_OUT"`!
- **Curved Crane / Orbit Melengkung Tanpa Patah**:
  ```python
  cam, tgt = dk.create_arc_orbit_camera(
      "Cam_12_KaabaOutro",
      center=(0.0, 2.0, 1.6),
      radius_start=9.5, radius_end=6.8,
      angle_start_deg=-108.0, angle_end_deg=-78.0,
      z_start=1.4, z_end=4.2,
      target_z_start=1.6, target_z_end=2.4,
      frame_start=661, frame_end=765,
      lens=38.0, fstop=4.0,
  )
  ```
- **Organic Handheld Breathing** (supaya shot tidak terasa "robotik"):
  ```python
  dk.add_handheld_drift(cam, frame_start=121, frame_end=234, pos_amp=0.02, rot_amp_deg=0.35)
  ```
- **Zoom & Focus Aperture Rack**:
  ```python
  dk.animate_lens_and_dof(cam, frame_start=661, frame_end=765, lens_start=35.0, lens_end=45.0, fstop_start=2.8, fstop_end=4.5)
  ```

### B. Physics-Based Camera Shake (Benar-Benar Bergetar & Berbobot!)
Rahasia getaran kamera yang terasa **nyata (bukan sekadar jitter acak)**:
1. **Hentakan awal (frame 0) selalu menendang ke bawah (`-Z`)** untuk mensimulasikan gelombang kejut gravitasi/bobot.
2. **Kombinasi translasi (`X/Y/Z`) + rotasi (`Pitch/Yaw/Roll`)** — mata manusia paling peka menangkap rotasi *roll* (`0.6°–3.0°`) saat benturan!
3. **Peluruhan eksponensial (`exp(-decay * t)`)** yang bersih kembali tepat ke `(0, 0, 0)` sebelum *cut*.

Preset bawaan di `dk.add_camera_shake(cam, impact_frame=..., preset=...)`:
| Preset | Amplitudo Posisi | Rotasi | Durasi (30fps) | Kapan Dipakai |
| :--- | :--- | :--- | :--- | :--- |
| `"footstep"` | `0.035 m` | `0.6°` | 10 frame (0.33 dtk) | Langkah berat gajah di *low-angle* |
| `"kneel"` | `0.085 m` | `1.4°` | 16 frame (0.53 dtk) | Gajah pemimpin berhenti & berlutut |
| `"collapse"` | `0.160 m` | `2.8°` | 24 frame (0.80 dtk) | Gajah roboh menghantam tanah (Shot 9) |
| `"stone_impact"` | `0.060 m` | `1.2°` | 12 frame (0.40 dtk) | Hantaman batu *sijjil* dekat kamera |
| `"chaos_rumble"` | `0.055 m` | `1.1°` | 45 frame (1.50 dtk) | Gemuruh berkelanjutan saat pasukan panik |

Contoh pemakaian (boleh dipanggil berkali-kali di beberapa frame langkah/benturan!):
```python
dk.add_camera_shake(cam, impact_frame=32, preset="footstep", seed=1)
dk.add_camera_shake(cam, impact_frame=50, preset="footstep", seed=2)
dk.add_camera_shake(cam_collapse, impact_frame=505, preset="collapse", seed=9)
```

---

## 4. Aturan Anti-Cacat Kamera 9:16
1. **Zona Aman Sepertiga Atas (`15–31%`)**: Arahkan `target.z` sedikit di atas subjek agar 15–31% atas selalu berupa langit/tebing tenang untuk kartu ayat Remotion.
2. **Anti-Clipping**: Jaga `cam.z >= ground_z + 0.20 m` dan jarak ke objek depan `> 0.15 m`.
3. **Multi-Camera Cut Bersih**: Selalu pakai **1 kamera per shot** + `dk.bind_camera_shot(scene, cam, frame, name)` agar *motion blur* tidak terseret melintasi layar saat pergantian *shot*.
