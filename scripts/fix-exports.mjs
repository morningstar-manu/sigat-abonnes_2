import fs from "node:fs";

const op = "features/operateur/index.jsx";
let t = fs.readFileSync(op, "utf8");
t = t.replace(/^function (Op\w+)/gm, "export function $1");
fs.writeFileSync(op, t);
console.log("operateur exports fixed");

const admin = "features/admin/Admin.jsx";
let x = fs.readFileSync(admin, "utf8");
x = x.replace(
  /function PermChecks \(\{ keys, selected, onToggle \}\) => \([\s\S]*?\);/,
  `function PermChecks({ keys, selected, onToggle }) {
  return (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "6px 16px" }}>
    {keys.map((k) => (
      <label key={k} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12.5, cursor: "pointer" }}>
        <input type="checkbox" checked={selected.includes(k)} onChange={() => onToggle(k)} />
        {PERM_LABELS[k]}
      </label>
    ))}
  </div>
  );
}`
);
if (!x.includes("import React")) {
  x = x.replace("import { useState", "import React, { useState");
}
fs.writeFileSync(admin, x);
console.log("admin fixed");
