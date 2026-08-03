"use client";

import { C } from "@/lib/theme/colors";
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
import { useState, useMemo, useEffect, useRef } from "react";

export function JournalView({ journal, flash, log }) {
  const [ft, setFt] = useState(""); const [fc, setFc] = useState(""); const [fq, setFq] = useState("");
  const acct = (j) => j.compte || j.login || "—";
  const types = ["Connexion", "Déconnexion", "Recherche", "Consultation", "Réquisition", "Signalement", "Import", "Export", "Surveillance", "Synchronisation", "Administration"];
  const comptes = Array.from(new Set(journal.map(acct).filter((x) => x && x !== "—"))).sort();
  const filt = journal.filter((j) =>
    (!ft || j.type === ft) &&
    (!fc || acct(j) === fc) &&
    (!fq || (j.detail + " " + j.auteur + " " + acct(j) + " " + (j.departement || "")).toLowerCase().includes(fq.toLowerCase())));
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [ft, fc, fq, journal.length]);
  const paged = filt.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const exportCsv = () => {
    downloadCsv("journal_sigat.csv",
      ["Date", "Compte", "Auteur", "Rôle", "Département", "Type", "Détail"],
      filt.map((j) => [j.date, acct(j), j.auteur, j.role, j.departement || "", j.type, j.detail]));
    log("Export", "Export CSV du journal (" + filt.length + " lignes)"); flash("Journal exporté.");
  };
  const col = { Connexion: C.green, Déconnexion: C.muted, Recherche: C.steel, Consultation: C.navy, Réquisition: C.amber, Signalement: "#8E44AD", Import: C.green, Export: C.steel, Surveillance: C.red, Synchronisation: "#0E7C86", Administration: C.ink };
  return (
    <div>
      <H title="Journal d'audit" sub={"Réservé à l'administrateur — traçabilité horodatée de toutes les activités de l'ensemble des comptes (police et opérateurs) — " + journal.length + " entrée(s)"}
        action={<button onClick={exportCsv} style={btn(C.steel)}>⬇ Exporter CSV</button>} />
      <Panel>
        <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
          <select style={{ ...inp, width: 180 }} value={ft} onChange={(e) => setFt(e.target.value)}><option value="">Tous les types</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
          <select style={{ ...inp, width: 180 }} value={fc} onChange={(e) => setFc(e.target.value)}><option value="">Tous les comptes</option>{comptes.map((c) => <option key={c}>{c}</option>)}</select>
          <input style={{ ...inp, flex: 1, minWidth: 180 }} value={fq} onChange={(e) => setFq(e.target.value)} placeholder="Rechercher (compte, auteur, département, détail)…" />
        </div>
        {filt.length === 0 ? <Empty t="Aucune entrée." /> : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead><tr style={{ textAlign: "left", color: C.muted, fontSize: 11, textTransform: "uppercase" }}>
              <th style={th}>Horodatage</th><th style={th}>Compte</th><th style={th}>Auteur</th><th style={th}>Type</th><th style={th}>Détail</th>
            </tr></thead>
            <tbody>
              {paged.map((j) => (
                <tr key={j.id} style={{ borderTop: "1px solid " + C.softgray }}>
                  <td style={{ ...td, whiteSpace: "nowrap" }} className="mono">{j.date}</td>
                  <td style={td}><span className="mono" style={{ fontWeight: 700 }}>{acct(j)}</span><div style={{ fontSize: 10.5, color: C.muted }}>{j.departement || ""}</div></td>
                  <td style={td}>{j.auteur}<div style={{ fontSize: 10.5, color: C.muted }}>{j.role}</div></td>
                  <td style={td}><span style={{ color: col[j.type] || C.ink, fontWeight: 700, fontSize: 12 }}>{j.type}</span></td>
                  <td style={td}>{j.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <Pager page={page} setPage={setPage} total={filt.length} />
      </Panel>
    </div>
  );
}

export default JournalView;
