"use client";

import { LOGO_POLICE } from "@/lib/assets/emblems";

export function LogoPolice({ size = 40, chip = false }) {
  const img = (
    <img
      src={LOGO_POLICE}
      alt="Logo Police Nationale"
      width={size}
      height={size}
      style={{ objectFit: "contain", display: "block" }}
    />
  );
  return chip ? (
    <div style={{ background: "#fff", borderRadius: 8, padding: 3, display: "inline-flex" }}>{img}</div>
  ) : (
    img
  );
}
