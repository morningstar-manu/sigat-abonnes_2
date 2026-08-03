"use client";

import { ARMOIRIE } from "@/lib/assets/emblems";

export function Embleme({ size = 44 }) {
  return (
    <img
      src={ARMOIRIE}
      alt="Armoiries de la République Centrafricaine"
      width={size}
      height={size}
      style={{ objectFit: "contain", display: "block" }}
    />
  );
}
