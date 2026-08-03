"use client";

import { C } from "@/lib/theme/colors";

export function badge(txt, bg, fg) {
  return (
    <span
      style={{
        background: bg,
        color: fg,
        padding: "2px 9px",
        borderRadius: 20,
        fontSize: 11.5,
        fontWeight: 700,
        letterSpacing: 0.3,
        whiteSpace: "nowrap",
      }}
    >
      {txt}
    </span>
  );
}

export const statutAbBadge = (s) =>
  s === "Actif"
    ? badge("Actif", C.softgreen, C.green)
    : s === "Suspendu"
      ? badge("Suspendu", C.softamber, C.amber)
      : badge("Résilié", C.softred, C.red);

export const statutRqBadge = (s) =>
  s === "Traitée"
    ? badge("Traitée", C.softgreen, C.green)
    : s === "Transmise"
      ? badge("Transmise", C.softblue, C.steel)
      : s === "Rejetée"
        ? badge("Rejetée", C.softred, C.red)
        : badge("Brouillon", "#ECEFF4", C.muted);

export const statutSigBadge = (s) =>
  s === "Appliqué"
    ? badge("Appliqué", C.softgreen, C.green)
    : s === "Pris en compte"
      ? badge("Pris en compte", C.softblue, C.steel)
      : s === "Clôturé"
        ? badge("Clôturé", "#ECEFF4", C.muted)
        : badge("Émis", C.softred, C.red);
