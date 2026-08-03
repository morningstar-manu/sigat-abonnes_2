"use client";

import { OP_LOGO } from "@/lib/assets/operator-logos";
import { OP_COULEUR } from "@/lib/constants/operateurs";

export function OperateurLogo({ op, size = 40, chip = false }) {
  const src = OP_LOGO[op];
  const inner = src ? (
    <img
      src={src}
      alt={op}
      width={size}
      height={size}
      style={{ objectFit: "contain", display: "block", borderRadius: 6 }}
    />
  ) : (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 8,
        background: OP_COULEUR[op] || "#1D4E89",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 800,
      }}
    >
      {(op || "?")[0]}
    </div>
  );
  return chip ? (
    <div style={{ background: "#fff", borderRadius: 8, padding: 3, display: "inline-flex" }}>{inner}</div>
  ) : (
    inner
  );
}
