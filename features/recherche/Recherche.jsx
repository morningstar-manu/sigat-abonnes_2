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

export function Recherche({ subs, openSub, log, flash, watch }) {
  const [f, setF] = useState({ q: "", operateur: "", statut: "", ville: "", piece: "" });
  const [done, setDone] = useState(false);
  const [page, setPage] = useState(1);
  const res = useMemo(() => {
    if (!done) return [];
    const q = f.q.trim().toLowerCase();
    return subs.filter((s) => {
      if (q && !(s.numero.replace(/\s/g, "").includes(q.replace(/\s/g, "")) || (s.nom + " " + s.prenom).toLowerCase().includes(q) || s.pieceNum.toLowerCase().includes(q) || s.imei.includes(q))) return false;
      if (f.operateur && s.operateur !== f.operateur) return false;
      if (f.statut && s.statut !== f.statut) return false;
      if (f.ville && s.ville !== f.ville) return false;
      if (f.piece && s.pieceType !== f.piece) return false;
      return true;
    });
  }, [done, f, subs]);
  useEffect(() => setPage(1), [res]);
  const paged = res.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const exportCsv = () => {
    downloadCsv("annuaire_recherche.csv",
      ["Fiche", "Numéro", "Nom", "Prénom", "Sexe", "Naissance", "Opérateur", "Type pièce", "N° pièce", "Adresse", "Ville", "Activation", "Statut", "IMEI"],
      res.map((s) => [s.fiche, s.numero, s.nom, s.prenom, s.sexe, s.naissance, s.operateur, s.pieceType, s.pieceNum, s.adresse, s.ville, s.activation, s.statut, s.imei]));
    log("Export", "Export CSV de la recherche (" + res.length + " abonnés)"); flash("Résultats exportés.");
  };

  const run = () => {
    setDone(true);
    const crit = [f.q && "« " + f.q + " »", f.operateur, f.statut, f.ville, f.piece].filter(Boolean).join(", ") || "tous critères";
    log("Recherche", "Interrogation de la base — " + crit);
  };
  const reset = () => { setF({ q: "", operateur: "", statut: "", ville: "", piece: "" }); setDone(false); };

  return (
    <div>
      <H title="Recherche / Identification d'abonnés" sub="Interrogation de l'annuaire consolidé des opérateurs — identification sur données d'abonnement" />
      <Panel>
        <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
          <input value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} onKeyDown={(e) => e.key === "Enter" && run()}
            placeholder="Numéro, nom & prénom, n° de pièce d'identité ou IMEI…" style={{ ...inp, flex: 1, fontSize: 14 }} />
          <button onClick={run} style={btn(C.navy)}>⌕ Rechercher</button>
          <button onClick={reset} style={btn("#8794a8")}>Réinitialiser</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 10 }}>
          <Sel label="Opérateur" v={f.operateur} set={(v) => setF({ ...f, operateur: v })} opts={OPERATEURS} />
          <Sel label="Statut" v={f.statut} set={(v) => setF({ ...f, statut: v })} opts={STATUTS_AB} />
          <Sel label="Ville" v={f.ville} set={(v) => setF({ ...f, ville: v })} opts={VILLES} />
          <Sel label="Pièce d'identité" v={f.piece} set={(v) => setF({ ...f, piece: v })} opts={PIECES} />
        </div>
      </Panel>

      {done && (
        <Panel title={"Résultats — " + res.length + " abonné(s)"} style={{ marginTop: 16 }}>
          {res.length === 0 ? <Empty t="Aucun abonné ne correspond aux critères." /> : (<>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
              <button onClick={exportCsv} style={{ ...btn(C.steel), fontSize: 12.5 }}>⬇ Exporter CSV</button>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr style={{ textAlign: "left", color: C.muted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: .4 }}>
                <th style={th}>Numéro</th><th style={th}>Identité</th><th style={th}>Opérateur</th><th style={th}>Pièce</th><th style={th}>Ville</th><th style={th}>Statut</th><th style={th}></th>
              </tr></thead>
              <tbody>
                {paged.map((s) => (
                  <tr key={s.id} className="row" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && openSub(s)} onClick={() => openSub(s)} style={{ borderTop: "1px solid " + C.softgray, cursor: "pointer" }}>
                    <td style={td}><span className="mono" style={{ fontWeight: 700 }}>{s.numero}</span>{watch[s.numero] && <span title="Sous surveillance" style={{ color: C.red, marginLeft: 6 }}>⚠</span>}</td>
                    <td style={td}>{s.nom} {s.prenom}</td>
                    <td style={td}><span style={{ color: OP_COULEUR[s.operateur], fontWeight: 600 }}>{s.operateur}</span></td>
                    <td style={{ ...td, fontSize: 12 }}>{s.pieceType === "Non renseignée" ? "—" : <span className="mono">{s.pieceNum}</span>}</td>
                    <td style={td}>{s.ville}</td>
                    <td style={td}>{statutAbBadge(s.statut)}</td>
                    <td style={{ ...td, color: C.steel, fontWeight: 700 }}>Ouvrir →</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pager page={page} setPage={setPage} total={res.length} />
          </>)}
        </Panel>
      )}
    </div>
  );
}

export default Recherche;
