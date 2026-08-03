/**
 * Découpe le monolithe SIGAT en modules Next.js scalables.
 * Source : scripts/sigat-abonnes_2.source.jsx
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(__dirname, "sigat-abonnes_2.source.jsx");

const raw = fs.readFileSync(SRC, "utf8");
const lines = raw.split(/\r?\n/);

function slice(start, end) {
  return lines.slice(start - 1, end).join("\n");
}

function write(rel, content) {
  const full = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\n+$/, "") + "\n", "utf8");
  console.log("✓", rel);
}

// ---- lib/theme/colors.js (ligne 11-18) ----
write(
  "lib/theme/colors.js",
  `/** Palette SIGAT — Police Nationale RCA */\nexport ${slice(11, 18).replace(/^const C = /, "const C = ")}\nexport default C;\n`
);

// ---- lib/constants/operateurs.js ----
write(
  "lib/constants/operateurs.js",
  `export ${slice(20, 20).replace(/^const /, "const ")}\nexport ${slice(21, 24).replace(/^const /, "const ")}\nexport ${slice(30, 34).replace(/^const /, "const ")}\n\nexport const operateurParNumero = (num) => {\n  const p = (num || "").replace(/\\D/g, "").slice(0, 2);\n  for (const op in OP_PREFIXES) if (OP_PREFIXES[op].includes(p)) return op;\n  return "";\n};\n\nexport const estOperateur = (dep) => OPERATEURS.includes(dep);\n`
);

write(
  "lib/assets/operator-logos.js",
  `/** Logos opérateurs (data-URI — à migrer vers /public/logos si besoin) */\nexport ${slice(25, 29).replace(/^const /, "const ")}\n`
);

// ---- lib/constants/domain.js ----
write(
  "lib/constants/domain.js",
  `${slice(40, 44).replace(/^const /gm, "export const ")}\n\n${slice(46, 51).replace(/^const /, "export const ")}\n\n${slice(113, 114).replace(/^const /gm, "export const ")}\n\nexport const PER_PAGE = 12;\n`
);

// ---- lib/constants/roles.js ----
write(
  "lib/constants/roles.js",
  `${slice(90, 111).replace(/^const /gm, "export const ")}\n`
);

// ---- lib/utils/auth.js ----
write(
  "lib/utils/auth.js",
  `export ${slice(56, 56).replace(/^const /, "const ")}\nexport ${slice(57, 61).replace(/^const /, "const ")}\n`
);

// ---- lib/utils/csv.js ----
write(
  "lib/utils/csv.js",
  `export ${slice(63, 67).replace(/^const /, "const ")}\nexport ${slice(68, 72).replace(/^const /, "const ")}\n`
);

// ---- lib/utils/image.js ----
write(
  "lib/utils/image.js",
  `"use client";\n\nexport ${slice(74, 88).replace(/^const /, "const ")}\n`
);

// ---- lib/utils/mrz.js ----
write(
  "lib/utils/mrz.js",
  `${slice(215, 221).replace(/^const /gm, "export const ")}\n\nexport ${slice(222, 246).replace(/^function /, "function ")}\n`
);

// ---- lib/utils/abonne.js ----
write(
  "lib/utils/abonne.js",
  `export ${slice(177, 203).replace(/^const /gm, "const ").replace(/^const genReference/, "const genReference").split("\n").map((l, i, arr) => {
    // already handled below
    return l;
  }).join("\n")}\n`.replace(
    /^(const (genReference|ficheMax|genFiche|normNum|numeroExiste|valideAbonne))/gm,
    "export $1"
  )
);

// Fix abonne - rewrite cleanly from slice
write(
  "lib/utils/abonne.js",
  slice(177, 203)
    .replace(/^const /gm, "export const ")
);

// ---- lib/seed ----
write(
  "lib/seed/users.js",
  `import { hashPwd } from "@/lib/utils/auth";\n\nexport ${slice(116, 123).replace(/^const /, "const ")}\n`
);

write(
  "lib/seed/abonnes.js",
  `export ${slice(125, 149).replace(/^const /, "const ")}\n`
);

write(
  "lib/seed/requisitions.js",
  `export ${slice(151, 154).replace(/^const /, "const ")}\n`
);

write(
  "lib/seed/signalements.js",
  `export ${slice(156, 158).replace(/^const /, "const ")}\n`
);

write(
  "lib/seed/journal.js",
  `export ${slice(160, 175).replace(/^const /, "const ")}\n`
);

write(
  "lib/seed/index.js",
  `export { SEED_USERS } from "./users";\nexport { seedAb } from "./abonnes";\nexport { seedRq } from "./requisitions";\nexport { seedSig } from "./signalements";\nexport { seedJournal } from "./journal";\n`
);

// ---- components/badges ----
write(
  "components/badges/index.js",
  `"use client";\n\nimport { C } from "@/lib/theme/colors";\n\nexport ${slice(205, 208).replace(/^function /, "function ")}\n\nexport ${slice(210, 212).replace(/^const /gm, "const ")}\n`
);

// ---- brand assets ----
write(
  "lib/assets/emblems.js",
  `export ${slice(248, 248).replace(/^const /, "const ")}\nexport ${slice(252, 252).replace(/^const /, "const ")}\n`
);

write(
  "components/brand/Embleme.jsx",
  `"use client";\n\nimport { ARMOIRIE } from "@/lib/assets/emblems";\n\nexport ${slice(249, 250).replace(/^const Embleme = /, "function Embleme ")}\n`
);

write(
  "components/brand/LogoPolice.jsx",
  `"use client";\n\nimport { LOGO_POLICE } from "@/lib/assets/emblems";\n\nexport ${slice(253, 254).replace(/^const LogoPolice = /, "function LogoPolice ")}\n`
);

write(
  "components/brand/OperateurLogo.jsx",
  `"use client";\n\nimport { OP_LOGO } from "@/lib/assets/operator-logos";\n\nexport ${slice(256, 262).replace(/^const OperateurLogo = /, "function OperateurLogo ")}\n`
);

write(
  "components/brand/FlagBand.jsx",
  `"use client";\n\nimport { C } from "@/lib/theme/colors";\n\nexport ${slice(264, 271).replace(/^const FlagBand = /, "function FlagBand ")}\n`
);

write(
  "components/brand/index.js",
  `export { Embleme } from "./Embleme";\nexport { LogoPolice } from "./LogoPolice";\nexport { OperateurLogo } from "./OperateurLogo";\nexport { FlagBand } from "./FlagBand";\n`
);

// ---- UI primitives ----
const uiBody = slice(2134, 2183)
  .replace(/^const inp = /, "export const inp = ")
  .replace(/^const th = /, "export const th = ")
  .replace(/^const td = /, "export const td = ")
  .replace(/^const btn = /, "export const btn = ")
  .replace(/^const H = /, "export function H ")
  .replace(/^const Panel = /, "export function Panel ")
  .replace(/^const Field = /, "export function Field ")
  .replace(/^const Sel = /, "export function Sel ")
  .replace(/^const KV = /, "export function KV ")
  .replace(/^const SectT = /, "export function SectT ")
  .replace(/^const Empty = /, "export function Empty ")
  .replace(/^const Pager = /, "export function Pager ")
  .replace(/^const Bar = /, "export function Bar ");

write(
  "components/ui/index.jsx",
  `"use client";\n\nimport { C } from "@/lib/theme/colors";\nimport { PER_PAGE } from "@/lib/constants/domain";\n\n${uiBody}\n`
);

// Helper to wrap a feature component
function feature(rel, start, end, name, imports) {
  let body = slice(start, end);
  // promote function/const to export
  body = body
    .replace(new RegExp(`^function ${name}\\b`, "m"), `export function ${name}`)
    .replace(new RegExp(`^const ${name} = `, "m"), `export function ${name} `)
    .replace(/^const PermChecks = /, "function PermChecks ");
  write(rel, `"use client";\n\n${imports}\n\n${body}\n`);
}

const commonUi = `import { C } from "@/lib/theme/colors";
import { OPERATEURS, OP_COULEUR, OP_PREFIXES, operateurParNumero, estOperateur } from "@/lib/constants/operateurs";
import { PIECES, VILLES, MOTIFS, STATUTS_AB, STATUTS_RQ, RESTRICTIONS, STATUTS_SIG, PER_PAGE, DEPARTEMENTS_POLICE } from "@/lib/constants/domain";
import { ROLES, PERM, PERM_LABELS, POLICE_PERMS, OP_PERMS } from "@/lib/constants/roles";
import { hashPwd, pwdError } from "@/lib/utils/auth";
import { downloadCsv } from "@/lib/utils/csv";
import { compressImage } from "@/lib/utils/image";
import { parseMRZ } from "@/lib/utils/mrz";
import { genReference, genFiche, normNum, numeroExiste, valideAbonne } from "@/lib/utils/abonne";
import { badge, statutAbBadge, statutRqBadge, statutSigBadge } from "@/components/badges";
import { Embleme, LogoPolice, OperateurLogo, FlagBand } from "@/components/brand";
import { inp, th, td, btn, H, Panel, Field, Sel, KV, SectT, Empty, Pager, Bar } from "@/components/ui";
import { useState, useMemo, useEffect, useRef } from "react";`;

feature("features/auth/Login.jsx", 627, 773, "Login", commonUi);
feature("features/dashboard/Dash.jsx", 776, 840, "Dash", commonUi);
feature("features/recherche/Recherche.jsx", 843, 923, "Recherche", commonUi);
feature("features/fiche/Fiche.jsx", 926, 1015, "Fiche", commonUi);
feature("features/requisitions/Requisitions.jsx", 1018, 1190, "Requisitions", commonUi);
feature("features/signalements/Signalements.jsx", 1193, 1300, "Signalements", commonUi);
feature("features/import/Import.jsx", 1303, 1403, "Import", commonUi);
feature("features/surveillance/Surveillance.jsx", 1406, 1446, "Surveillance", commonUi);
feature("features/journal/JournalView.jsx", 1449, 1500, "JournalView", commonUi);
feature("features/rapports/Rapports.jsx", 1503, 1537, "Rapports", commonUi);
feature("features/admin/Admin.jsx", 1540, 1649, "Admin", commonUi);

// Opérateur: multiple exports in one file + OpBanner
{
  let body = slice(1652, 2131)
    .replace(/^function OpBanner/, "export function OpBanner")
    .replace(/^function OpAgences/, "export function OpAgences")
    .replace(/^function OpAbonnes/, "export function OpAbonnes")
    .replace(/^function OpSaisie/, "export function OpSaisie")
    .replace(/^function OpSignalements/, "export function OpSignalements")
    .replace(/^function OpImport/, "export function OpImport")
    .replace(/^function OpActivite/, "export function OpActivite");
  write(
    "features/operateur/index.jsx",
    `"use client";\n\n${commonUi}\n\n${body}\n`
  );
}

// ---- App shell ----
{
  let body = slice(273, 624)
    .replace(/^export default function App/, "export default function SigatApp");
  write(
    "app-shell/SigatApp.jsx",
    `"use client";\n\nimport { useState, useEffect, useRef } from "react";
import { C } from "@/lib/theme/colors";
import { OP_COULEUR } from "@/lib/constants/operateurs";
import { ROLES, PERM } from "@/lib/constants/roles";
import { SEED_USERS, seedAb, seedRq, seedSig, seedJournal } from "@/lib/seed";
import { Embleme, LogoPolice, OperateurLogo, FlagBand } from "@/components/brand";
import Login from "@/features/auth/Login";
import Dash from "@/features/dashboard/Dash";
import Recherche from "@/features/recherche/Recherche";
import Fiche from "@/features/fiche/Fiche";
import Requisitions from "@/features/requisitions/Requisitions";
import Signalements from "@/features/signalements/Signalements";
import Import from "@/features/import/Import";
import Surveillance from "@/features/surveillance/Surveillance";
import JournalView from "@/features/journal/JournalView";
import Rapports from "@/features/rapports/Rapports";
import Admin from "@/features/admin/Admin";
import { OpAbonnes, OpSaisie, OpImport, OpSignalements, OpAgences, OpActivite } from "@/features/operateur";

${body}
`
  );
}

// Fix named vs default exports for features that use "export function X"
// Convert Login etc. to also have default export
const features = [
  ["features/auth/Login.jsx", "Login"],
  ["features/dashboard/Dash.jsx", "Dash"],
  ["features/recherche/Recherche.jsx", "Recherche"],
  ["features/fiche/Fiche.jsx", "Fiche"],
  ["features/requisitions/Requisitions.jsx", "Requisitions"],
  ["features/signalements/Signalements.jsx", "Signalements"],
  ["features/import/Import.jsx", "Import"],
  ["features/surveillance/Surveillance.jsx", "Surveillance"],
  ["features/journal/JournalView.jsx", "JournalView"],
  ["features/rapports/Rapports.jsx", "Rapports"],
  ["features/admin/Admin.jsx", "Admin"],
];

for (const [rel, name] of features) {
  const full = path.join(ROOT, rel);
  let t = fs.readFileSync(full, "utf8");
  if (!t.includes(`export default ${name}`)) {
    t = t.replace(/\n$/, "") + `\n\nexport default ${name};\n`;
    fs.writeFileSync(full, t, "utf8");
  }
}

console.log("\nModules générés.");
