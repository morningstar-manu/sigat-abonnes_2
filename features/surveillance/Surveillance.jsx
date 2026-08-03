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

export function Surveillance({ subs, watch, setWatch, can, log, flash, openSub }) {
  const [num, setNum] = useState(""); const [motif, setMotif] = useState("");
  const add = () => {
    if (!num.trim() || !motif.trim()) { flash("Numéro et motif requis.", "warn"); return; }
    setWatch((w) => ({ ...w, [num.trim()]: motif.trim() }));
    log("Surveillance", "Mise sous surveillance du numéro " + num.trim() + " — " + motif.trim());
    flash("Numéro " + num.trim() + " placé sous surveillance."); setNum(""); setMotif("");
  };
  const remove = (k) => { setWatch((w) => { const c = { ...w }; delete c[k]; return c; }); log("Surveillance", "Levée de surveillance — " + k); flash("Surveillance levée."); };
  return (
    <div>
      <H title="Surveillance des numéros" sub="Numéros marqués — une alerte est générée à chaque consultation de la fiche correspondante" />
      {can("surveillance") && (
        <Panel title="Placer un numéro sous surveillance" style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <input list="subnums" style={{ ...inp, width: 200 }} value={num} onChange={(e) => setNum(e.target.value)} placeholder="Numéro" />
            <datalist id="subnums">{subs.map((s) => <option key={s.id} value={s.numero}>{s.nom} {s.prenom}</option>)}</datalist>
            <input style={{ ...inp, flex: 1 }} value={motif} onChange={(e) => setMotif(e.target.value)} placeholder="Motif / référence de la procédure" />
            <button onClick={add} style={btn(C.red)}>⚠ Placer sous surveillance</button>
          </div>
        </Panel>
      )}
      <Panel title={"Numéros surveillés (" + Object.keys(watch).length + ")"}>
        {Object.keys(watch).length === 0 ? <Empty t="Aucun numéro sous surveillance." /> :
          Object.entries(watch).map(([k, v]) => {
            const s = subs.find((x) => x.numero === k);
            return (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 4px", borderBottom: "1px solid " + C.softgray }}>
                <span style={{ color: C.red, fontSize: 18 }}>⚠</span>
                <div style={{ flex: 1, cursor: s ? "pointer" : "default" }} onClick={() => s && openSub(s)}>
                  <div className="mono" style={{ fontWeight: 700 }}>{k} {s && <span style={{ fontFamily: "inherit", color: C.muted, fontWeight: 500 }}>— {s.nom} {s.prenom}</span>}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>{v}</div>
                </div>
                {can("surveillance") && <button onClick={() => remove(k)} style={{ ...btn("#fff"), color: C.red, border: "1.5px solid " + C.softred, padding: "6px 12px" }}>Lever</button>}
              </div>
            );
          })}
      </Panel>
    </div>
  );
}

export default Surveillance;
