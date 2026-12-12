import React from "react";
import { Img, staticFile } from "remotion";
import {
  Building2,
  CheckCircle2,
  Dumbbell,
  QrCode,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { MEMBERA } from "../design-system/brand-membera";

export type ScreenUiPreset =
  | "qr-pass"
  | "frontdesk-scan"
  | "owner-dashboard"
  | "staff-roles"
  | "pt-quota"
  | "whitelabel-amber"
  | "whitelabel-crimson"
  | "branch-switcher";

export type ScreenSpec =
  | { type: "image"; src: string; fit?: "cover" | "contain"; position?: string }
  | { type: "ui"; preset: ScreenUiPreset }
  | { type: "placeholder"; label?: string; ratio?: string };

const FONT = "Plus Jakarta Sans, system-ui, sans-serif";

/** Mini-UI 1: Kartu QR Pass Member di HP */
const UiQrPass: React.FC = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: "linear-gradient(180deg, #072725 0%, #051A19 100%)",
      color: MEMBERA.cream,
      fontFamily: FONT,
      padding: "16% 8% 8%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      boxSizing: "border-box",
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 10, height: 10, borderRadius: 5, background: MEMBERA.mint }} />
        <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: "-0.01em" }}>Membera Pass</span>
      </div>
      <span
        style={{
          fontSize: 10,
          fontWeight: 800,
          padding: "4px 10px",
          borderRadius: 99,
          background: "rgba(13,208,142,0.16)",
          color: MEMBERA.mint,
        }}
      >
        AKTIF
      </span>
    </div>

    <div
      style={{
        background: "#0B3331",
        border: "1.5px solid #155B56",
        borderRadius: 22,
        padding: "16px 14px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 16, fontWeight: 800 }}>Raka Pratama</div>
        <div style={{ fontSize: 11, color: "#9CC7BA", marginTop: 2 }}>Paket Growth · Cabang BSD</div>
      </div>

      {/* Kartu QR putih kontras tinggi agar mudah di-scan */}
      <div
        style={{
          background: MEMBERA.white,
          padding: 14,
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <QrCode size={136} color={MEMBERA.ink} strokeWidth={1.9} />
      </div>

      <div style={{ fontSize: 11, fontFamily: "monospace", color: "#9CC7BA", letterSpacing: "0.1em" }}>
        MBR-2026-0841
      </div>
    </div>

    <div
      style={{
        background: "#092B29",
        border: "1px solid #13534F",
        borderRadius: 16,
        padding: "12px 14px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700 }}>
        <span style={{ color: "#9CC7BA" }}>Sisa Sesi PT</span>
        <span style={{ color: MEMBERA.amber }}>7 / 10 sesi</span>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 7,
              borderRadius: 4,
              background: i < 7 ? MEMBERA.mint : "#154F4B",
            }}
          />
        ))}
      </div>
    </div>
  </div>
);

/** Mini-UI 2: Layar Scanner Frontdesk (cocok di Tablet & HP) */
const UiFrontdeskScan: React.FC = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: "#061E1D",
      color: MEMBERA.cream,
      fontFamily: FONT,
      padding: "7% 6%",
      display: "flex",
      flexDirection: "column",
      gap: 14,
      boxSizing: "border-box",
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <ScanLine size={18} color={MEMBERA.mint} />
        <span style={{ fontSize: 14, fontWeight: 800 }}>Frontdesk Check-In</span>
      </div>
      <span style={{ fontSize: 11, color: "#8FB9AC", fontWeight: 600 }}>Cabang Kemang</span>
    </div>

    <div style={{ flex: 1, display: "flex", gap: 14, minHeight: 0 }}>
      {/* Area viewfinder scan */}
      <div
        style={{
          flex: 1.15,
          background: "radial-gradient(circle at center, #0D423F 0%, #051B1A 100%)",
          border: "1.5px solid #175C57",
          borderRadius: 18,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 18,
            border: `2.5px dashed ${MEMBERA.mint}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(13,208,142,0.08)",
          }}
        >
          <QrCode size={64} color={MEMBERA.mint} strokeWidth={1.8} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, color: MEMBERA.mint }}>QR Terbaca · 0,3 detik</span>
      </div>

      {/* Kartu hasil verifikasi */}
      <div
        style={{
          flex: 1,
          background: "#0B312F",
          border: "1.5px solid #17615C",
          borderRadius: 18,
          padding: 14,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <CheckCircle2 size={20} color={MEMBERA.mint} />
          <span style={{ fontSize: 12, fontWeight: 800, color: MEMBERA.mint }}>Check-in Berhasil</span>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800 }}>Dina Kusuma</div>
          <div style={{ fontSize: 11, color: "#9CC7BA", marginTop: 2 }}>All-Access + 10 Sesi PT</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
            <span style={{ color: "#8FB9AC" }}>Masa aktif</span>
            <span style={{ fontWeight: 700 }}>24 hari lagi</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
            <span style={{ color: "#8FB9AC" }}>Kuota PT</span>
            <span style={{ fontWeight: 700, color: MEMBERA.amber }}>6 tersisa</span>
          </div>
        </div>
        <div
          style={{
            background: MEMBERA.amber,
            color: MEMBERA.ink,
            fontSize: 11,
            fontWeight: 800,
            textAlign: "center",
            padding: "8px 10px",
            borderRadius: 10,
          }}
        >
          Konfirmasi Masuk
        </div>
      </div>
    </div>
  </div>
);

/** Mini-UI 3: Dashboard Owner (Laptop & Tablet Landscape) */
const UiOwnerDashboard: React.FC = () => {
  const bars = [42, 68, 55, 84, 72, 95, 78, 88, 64, 92];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#051918",
        color: MEMBERA.cream,
        fontFamily: FONT,
        display: "flex",
        boxSizing: "border-box",
      }}
    >
      {/* Sidebar ringkas */}
      <div
        style={{
          width: "21%",
          background: "#072322",
          borderRight: "1px solid #114744",
          padding: "16px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: 3, background: MEMBERA.mint }} />
          <span style={{ fontSize: 12, fontWeight: 800 }}>Membera</span>
        </div>
        {["Ringkasan", "Member", "Check-in", "Sesi PT", "Staf & Izin", "Cabang"].map((nav, i) => (
          <div
            key={nav}
            style={{
              fontSize: 10,
              fontWeight: i === 0 ? 800 : 600,
              padding: "6px 8px",
              borderRadius: 8,
              background: i === 0 ? "rgba(13,208,142,0.16)" : "transparent",
              color: i === 0 ? MEMBERA.mint : "#87B1A5",
            }}
          >
            {nav}
          </div>
        ))}
      </div>

      {/* Konten utama */}
      <div style={{ flex: 1, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800 }}>Ringkasan Operasional</div>
            <div style={{ fontSize: 10, color: "#87B1A5" }}>Semua Cabang (3 aktif) · Contoh tampilan</div>
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              padding: "5px 10px",
              borderRadius: 99,
              background: MEMBERA.amber,
              color: MEMBERA.ink,
            }}
          >
            + Tambah Member
          </span>
        </div>

        {/* 3 kartu ringkas */}
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { label: "Check-in Hari Ini", val: "148", sub: "Kemang · BSD · Senopati", accent: MEMBERA.mint },
            { label: "Member Aktif", val: "1.240", sub: "3 cabang tersinkron", accent: MEMBERA.cream },
            { label: "Sesi PT Terpakai", val: "38", sub: "Potong otomatis FIFO", accent: MEMBERA.amber },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                background: "#092C2A",
                border: "1px solid #13534F",
                borderRadius: 12,
                padding: "10px 12px",
              }}
            >
              <div style={{ fontSize: 9, color: "#87B1A5", fontWeight: 600 }}>{stat.label}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: stat.accent, marginTop: 2 }}>{stat.val}</div>
              <div style={{ fontSize: 9, color: "#76A195", marginTop: 2 }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Grafik batang kunjungan */}
        <div
          style={{
            flex: 1,
            background: "#092C2A",
            border: "1px solid #13534F",
            borderRadius: 12,
            padding: "12px 14px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 700 }}>
            <span>Kunjungan Per Jam</span>
            <span style={{ color: MEMBERA.mint }}>Puncak 18:00–20:00</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: "72%" }}>
            {bars.map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${h}%`,
                  borderRadius: "5px 5px 2px 2px",
                  background: i === 5 ? MEMBERA.amber : i > 6 ? MEMBERA.mint : "#0E6B5C",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/** Mini-UI 4: Kontrol Hak Akses Staf */
const UiStaffRoles: React.FC = () => {
  const rows = [
    { role: "Frontdesk", desc: "Scan QR & pendaftaran baru", on: true },
    { role: "Trainer PT", desc: "Catat sesi & jadwal klien", on: true },
    { role: "Akses Laporan Omzet", desc: "Khusus Owner & Manager", on: false },
    { role: "Edit Harga Paket", desc: "Terkunci untuk staf biasa", on: false },
  ];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#061F1E",
        color: MEMBERA.cream,
        fontFamily: FONT,
        padding: "12% 7% 7%",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <ShieldCheck size={18} color={MEMBERA.mint} />
        <span style={{ fontSize: 14, fontWeight: 800 }}>Kontrol Izin Staf</span>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {rows.map((r) => (
          <div
            key={r.role}
            style={{
              background: "#0A2F2D",
              border: "1px solid #155652",
              borderRadius: 14,
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <div>
              <div style={{ fontSize: 12, fontWeight: 800 }}>{r.role}</div>
              <div style={{ fontSize: 10, color: "#8FB9AC", marginTop: 2 }}>{r.desc}</div>
            </div>
            <div
              style={{
                width: 40,
                height: 22,
                borderRadius: 11,
                background: r.on ? MEMBERA.mint : "#154643",
                padding: 3,
                display: "flex",
                justifyContent: r.on ? "flex-end" : "flex-start",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <div style={{ width: 16, height: 16, borderRadius: 8, background: r.on ? MEMBERA.ink : "#6E9A8E" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Mini-UI 5: Potong Kuota Sesi PT Otomatis (FIFO) */
const UiPtQuota: React.FC = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: "#061F1E",
      color: MEMBERA.cream,
      fontFamily: FONT,
      padding: "15% 7% 7%",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      boxSizing: "border-box",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Dumbbell size={18} color={MEMBERA.amber} />
      <span style={{ fontSize: 14, fontWeight: 800 }}>Urutan Kuota PT</span>
    </div>
    <div
      style={{
        background: "#0C3836",
        border: `1.5px solid ${MEMBERA.mint}`,
        borderRadius: 16,
        padding: 14,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 12, fontWeight: 800 }}>Paket PT Januari</span>
        <span
          style={{
            fontSize: 9,
            fontWeight: 800,
            padding: "3px 8px",
            borderRadius: 99,
            background: MEMBERA.amber,
            color: MEMBERA.ink,
          }}
        >
          DIPAKAI DULUAN
        </span>
      </div>
      <div style={{ fontSize: 10, color: "#9CC7BA" }}>Kedaluwarsa dalam 6 hari · 2 / 10 sesi tersisa</div>
      <div style={{ height: 8, borderRadius: 4, background: "#144E4A", overflow: "hidden" }}>
        <div style={{ width: "22%", height: "100%", background: MEMBERA.amber }} />
      </div>
    </div>

    <div
      style={{
        background: "#092A28",
        border: "1px solid #144F4B",
        borderRadius: 16,
        padding: 14,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 12, fontWeight: 800 }}>Paket PT Baru</span>
        <span style={{ fontSize: 10, fontWeight: 700, color: MEMBERA.mint }}>AMAN</span>
      </div>
      <div style={{ fontSize: 10, color: "#87B1A5" }}>Berlaku 45 hari lagi · 10 / 10 sesi utuh</div>
      <div style={{ height: 8, borderRadius: 4, background: "#144E4A", overflow: "hidden" }}>
        <div style={{ width: "100%", height: "100%", background: MEMBERA.mint }} />
      </div>
    </div>
  </div>
);

/** Mini-UI 6 & 7: Preview White-Label Brand Gym Sendiri */
const UiWhiteLabel: React.FC<{ brandName: string; accent: string; bg: string }> = ({
  brandName,
  accent,
  bg,
}) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: bg,
      color: "#F8FAFC",
      fontFamily: FONT,
      padding: "16% 8% 8%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      boxSizing: "border-box",
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 13, fontWeight: 900, letterSpacing: "0.04em", color: accent }}>{brandName}</span>
      <Sparkles size={16} color={accent} />
    </div>
    <div
      style={{
        background: "rgba(255,255,255,0.06)",
        border: `1.5px solid ${accent}`,
        borderRadius: 20,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ fontSize: 11, opacity: 0.72 }}>Kartu Member Resmi</div>
      <div style={{ fontSize: 18, fontWeight: 800 }}>Halo, Dimas!</div>
      <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
        <div style={{ flex: 1, height: 48, borderRadius: 12, background: accent, opacity: 0.9 }} />
        <div style={{ flex: 1, height: 48, borderRadius: 12, background: "rgba(255,255,255,0.1)" }} />
      </div>
    </div>
    <div
      style={{
        background: accent,
        color: "#090B0E",
        fontSize: 12,
        fontWeight: 800,
        textAlign: "center",
        padding: "11px 12px",
        borderRadius: 14,
      }}
    >
      Buka QR Check-in
    </div>
  </div>
);

/** Mini-UI 8: Switch Multi-Cabang */
const UiBranchSwitcher: React.FC = () => {
  const branches = [
    { name: "Cabang Kemang", members: "480 member", tags: ["Turnstile", "Zona PT"], active: true },
    { name: "Cabang BSD City", members: "520 member", tags: ["Smart Locker", "QR Gate"], active: false },
    { name: "Cabang Senopati", members: "240 member", tags: ["Studio Kelas"], active: false },
  ];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#061F1E",
        color: MEMBERA.cream,
        fontFamily: FONT,
        padding: "9% 6% 6%",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Building2 size={17} color={MEMBERA.mint} />
          <span style={{ fontSize: 14, fontWeight: 800 }}>Multi-Cabang</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, color: "#9CC7BA" }}>
          <Users size={13} /> 3 lokasi aktif
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
        {branches.map((b) => (
          <div
            key={b.name}
            style={{
              background: b.active ? "#0D3D3A" : "#092A28",
              border: b.active ? `1.5px solid ${MEMBERA.mint}` : "1px solid #14504C",
              borderRadius: 14,
              padding: "11px 14px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 800 }}>{b.name}</div>
              <div style={{ fontSize: 10, color: "#8FB9AC", marginTop: 2 }}>{b.members}</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {b.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    padding: "4px 8px",
                    borderRadius: 99,
                    background: b.active ? "rgba(13,208,142,0.18)" : "rgba(255,255,255,0.06)",
                    color: b.active ? MEMBERA.mint : "#9CC7BA",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Slot Wireframe Bersih untuk Template Polos / Siap Isi Sendiri */
const UiPlaceholder: React.FC<{ label?: string; ratio?: string }> = ({
  label = "SLOT LAYAR SISTEM",
  ratio,
}) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      background: "linear-gradient(155deg, #0A2E2C 0%, #051A19 100%)",
      color: MEMBERA.cream,
      fontFamily: FONT,
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      overflow: "hidden",
    }}
  >
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.22 }}
    >
      <line x1="0" y1="0" x2="100" y2="100" stroke={MEMBERA.mint} strokeWidth="0.4" />
      <line x1="100" y1="0" x2="0" y2="100" stroke={MEMBERA.mint} strokeWidth="0.4" />
    </svg>
    <div
      style={{
        padding: "6px 14px",
        borderRadius: 99,
        border: `1.5px solid ${MEMBERA.mint}`,
        background: "rgba(6,32,30,0.85)",
        color: MEMBERA.mint,
        fontSize: 11,
        fontWeight: 800,
        letterSpacing: "0.08em",
        position: "relative",
      }}
    >
      {label}
    </div>
    {ratio ? (
      <div style={{ fontSize: 10, fontFamily: "monospace", color: "#8FB9AC", position: "relative" }}>
        {ratio}
      </div>
    ) : null}
  </div>
);

export const ScreenContent: React.FC<{ spec?: ScreenSpec; defaultUi?: ScreenUiPreset }> = ({
  spec,
  defaultUi = "qr-pass",
}) => {
  const active: ScreenSpec = spec ?? { type: "ui", preset: defaultUi };

  if (active.type === "image") {
    return (
      <Img
        src={staticFile(active.src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: active.fit ?? "cover",
          objectPosition: active.position ?? "center top",
          display: "block",
        }}
      />
    );
  }

  if (active.type === "placeholder") {
    return <UiPlaceholder label={active.label} ratio={active.ratio} />;
  }

  switch (active.preset) {
    case "qr-pass":
      return <UiQrPass />;
    case "frontdesk-scan":
      return <UiFrontdeskScan />;
    case "owner-dashboard":
      return <UiOwnerDashboard />;
    case "staff-roles":
      return <UiStaffRoles />;
    case "pt-quota":
      return <UiPtQuota />;
    case "whitelabel-amber":
      return <UiWhiteLabel brandName="IRON HOUSE" accent="#F5B83D" bg="linear-gradient(180deg, #1E170B 0%, #0F0C07 100%)" />;
    case "whitelabel-crimson":
      return <UiWhiteLabel brandName="APEX STUDIO" accent="#F43F5E" bg="linear-gradient(180deg, #210B12 0%, #100609 100%)" />;
    case "branch-switcher":
      return <UiBranchSwitcher />;
  }
};
