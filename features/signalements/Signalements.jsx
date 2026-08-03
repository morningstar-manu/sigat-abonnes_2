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

export function Signalements({ signalements, setSignalements, subs, setSubs, user, log, flash }) {
  const [f, setF] = useState({ numero: "", restriction: RESTRICTIONS[0], motif: MOTIFS[0], observation: "" });
  const [openId, setOpenId] = useState(null);
  const ab = subs.find((s) => s.numero === f.numero.trim());
  const opPrev = ab ? ab.operateur : operateurParNumero(f.numero.trim());
  const nextRef = genReference(signalements, "PROC");

  const create = () => {
    if (!f.numero.trim()) { flash("Le numéro de l'abonné est obligatoire.", "warn"); return; }
    const cible = subs.find((s) => s.numero === f.numero.trim());
    const operateur = cible ? cible.operateur : operateurParNumero(f.numero.trim());
    if (!operateur) { flash("Opérateur non identifiable pour ce numéro — préfixe inconnu (Orange 72/73/74, Telecel 75/76, Moov 70).", "warn"); return; }
    const sig = { id: "s" + Date.now(), numero: f.numero.trim(), operateur, restriction: f.restriction, motif: f.motif, reference: nextRef, observation: f.observation.trim(), date: new Date().toISOString().slice(0, 10), auteur: user.nom, statut: "Émis", accuse: "", piecesOp: [] };
    setSignalements((p) => [sig, ...p]);
    if (cible) setSubs((p) => p.map((x) => x.id === cible.id ? { ...x, restriction: f.restriction } : x));
    log("Signalement", "Signalement " + nextRef + " émis sur " + f.numero.trim() + " → " + operateur + " · " + f.restriction);
    flash("Signalement " + nextRef + " transmis à " + operateur + ".");
    setF({ numero: "", restriction: RESTRICTIONS[0], motif: MOTIFS[0], observation: "" });
  };
  const lever = (s) => {
    if (!window.confirm("Lever la restriction et clôturer le signalement sur " + s.numero + " ?")) return;
    setSignalements((p) => p.map((x) => x.id === s.id ? { ...x, statut: "Clôturé" } : x));
    const encore = signalements.some((x) => x.numero === s.numero && x.id !== s.id && x.statut !== "Clôturé");
    if (!encore) setSubs((p) => p.map((x) => x.numero === s.numero ? { ...x, restriction: "" } : x));
    log("Signalement", "Levée de la restriction sur " + s.numero + " (" + s.operateur + ")" + (encore ? " — d'autres signalements restent actifs" : ""));
    flash(encore ? "Signalement clôturé (restriction maintenue par un autre signalement)." : "Restriction levée et signalement clôturé.");
  };

  return (
    <div>
      <H title="Signalements & restrictions" sub="Émission d'un signalement et d'une mesure de restriction sur une ligne, transmis à l'opérateur concerné"
        action={<button onClick={() => { downloadCsv("signalements.csv", ["Numéro", "Opérateur", "Restriction", "Motif", "Référence", "Observation", "Date", "Auteur", "Statut", "Accusé", "Réponse opérateur", "Pièces jointes"], signalements.map((s) => [s.numero, s.operateur, s.restriction, s.motif, s.reference, s.observation, s.date, s.auteur, s.statut, s.accuse, s.observationOp || "", (s.piecesOp || []).length])); log("Export", "Export CSV des signalements (" + signalements.length + ")"); flash("Signalements exportés."); }} style={{ ...btn(C.steel), fontSize: 13 }}>⬇ CSV</button>} />
      <Panel title="Émettre un signalement" style={{ marginBottom: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14 }}>
          <Field label="Numéro de l'abonné *">
            <input list="signums" style={inp} value={f.numero} onChange={(e) => setF({ ...f, numero: e.target.value })} placeholder="75 00 00 00" />
            <datalist id="signums">{subs.map((s) => <option key={s.id} value={s.numero}>{s.nom} {s.prenom} — {s.operateur}</option>)}</datalist>
          </Field>
          <Field label="Opérateur destinataire">
            <input style={{ ...inp, background: C.softgray, color: opPrev ? C.ink : C.muted }} value={opPrev || "— identifié d'après le préfixe —"} disabled />
          </Field>
          <Field label="Mesure de restriction"><select style={inp} value={f.restriction} onChange={(e) => setF({ ...f, restriction: e.target.value })}>{RESTRICTIONS.map((r) => <option key={r}>{r}</option>)}</select></Field>
          <Field label="Motif légal"><select style={inp} value={f.motif} onChange={(e) => setF({ ...f, motif: e.target.value })}>{MOTIFS.map((m) => <option key={m}>{m}</option>)}</select></Field>
          <Field label="Référence procédure (générée)"><input style={{ ...inp, background: C.softgray, color: C.ink, fontWeight: 700 }} className="mono" value={nextRef} disabled /></Field>
          <Field label="Observation / message complémentaire"><textarea style={{ ...inp, height: 66, resize: "vertical" }} value={f.observation} onChange={(e) => setF({ ...f, observation: e.target.value })} placeholder="Précisions à l'attention de l'opérateur (facultatif)" /></Field>
        </div>
        {ab && <div style={{ marginTop: 10, background: C.softblue, color: C.steel, padding: "8px 11px", borderRadius: 7, fontSize: 12 }}>Cible : <b>{ab.nom} {ab.prenom}</b> — {ab.operateur}. La mesure sera notifiée au correspondant de l'opérateur.</div>}
        <button onClick={create} style={{ ...btn(C.red), marginTop: 14 }}>⚑ Émettre et transmettre</button>
      </Panel>

      <Panel title={"Signalements émis (" + signalements.length + ")"}>
        {signalements.length === 0 ? <Empty t="Aucun signalement." /> : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ textAlign: "left", color: C.muted, fontSize: 11.5, textTransform: "uppercase" }}>
              <th style={th}>Numéro</th><th style={th}>Opérateur</th><th style={th}>Restriction</th><th style={th}>Statut</th><th style={th}>Accusé</th><th style={th}>Pièces</th><th style={th}></th>
            </tr></thead>
            <tbody>
              {signalements.map((s) => (
                <React.Fragment key={s.id}>
                  <tr className="row" onClick={() => setOpenId(openId === s.id ? null : s.id)} style={{ borderTop: "1px solid " + C.softgray, cursor: "pointer" }}>
                    <td style={td}><span className="mono" style={{ fontWeight: 700 }}>{s.numero}</span></td>
                    <td style={td}>{s.operateur}</td>
                    <td style={{ ...td, fontSize: 12.5 }}>{s.restriction}</td>
                    <td style={td}>{statutSigBadge(s.statut)}</td>
                    <td style={{ ...td, fontSize: 12 }}>{s.accuse ? <span style={{ color: C.green }}>✓</span> : <span style={{ color: C.muted }}>—</span>}</td>
                    <td style={td}><span className="mono" style={{ fontWeight: 700, color: (s.piecesOp && s.piecesOp.length) ? C.steel : C.line }}>{(s.piecesOp || []).length}</span></td>
                    <td style={{ ...td, color: C.steel, fontWeight: 700 }}>{openId === s.id ? "Fermer" : "Détails"}</td>
                  </tr>
                  {openId === s.id && (
                    <tr style={{ background: C.softgray }}>
                      <td colSpan={7} style={{ padding: "14px 16px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
                          <div>
                            <KV k="Motif légal" v={s.motif} />
                            <KV k="Référence procédure" v={s.reference} mono />
                            <KV k="Émis le" v={s.date + " · " + s.auteur} />
                            <KV k="Accusé opérateur" v={s.accuse || "En attente"} />
                          </div>
                          <div>
                            <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase" }}>Observation (police)</div>
                            <div style={{ fontSize: 13, marginBottom: 12 }}>{s.observation || "—"}</div>
                            <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase" }}>Réponse de l'opérateur</div>
                            <div style={{ fontSize: 13, marginBottom: 12, color: s.observationOp ? C.ink : C.muted }}>{s.observationOp ? s.observationOp : "En attente de réponse"}{s.observationOp && s.observationOpDate ? <span style={{ color: C.muted, fontSize: 11 }}> · {s.observationOpDate}</span> : null}</div>
                            <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase" }}>Pièces jointes de l'opérateur</div>
                            {(s.piecesOp || []).length === 0 ? <div style={{ fontSize: 12.5, color: C.muted }}>Aucune pièce transmise.</div> :
                              (s.piecesOp || []).map((pj, i) => (
                                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}>
                                  <span style={{ color: C.steel }}>▣</span>
                                  <span style={{ flex: 1, fontSize: 12.5 }}>{pj.name} <span style={{ color: C.muted, fontSize: 11 }}>· {pj.date}</span></span>
                                  <a href={pj.data} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: C.steel, fontWeight: 700 }}>Consulter</a>
                                  <a href={pj.data} download={pj.name} style={{ fontSize: 12, color: C.ink, fontWeight: 700 }}>Télécharger</a>
                                </div>
                              ))}
                          </div>
                        </div>
                        {s.statut !== "Clôturé" && <button onClick={() => lever(s)} style={{ ...btn("#fff"), color: C.red, border: "1.5px solid " + C.softred, marginTop: 12 }}>Lever la restriction</button>}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
    </div>
  );
}

export default Signalements;
