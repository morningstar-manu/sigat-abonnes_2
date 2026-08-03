"use client";

import { C } from "@/lib/theme/colors";

export function FlagBand({ h = 4 }) {
  return (
    <div style={{ display: "flex", height: h, width: "100%" }}>
      {[C.blue, "#fff", C.green, C.yellow].map((c, i) => (
        <div key={i} style={{ flex: 1, background: c }} />
      ))}
      <div style={{ width: "14%", background: C.red }} />
    </div>
  );
}
