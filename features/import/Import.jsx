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

export function Import({ subs, setSubs, log, flash }) {
  const [tab, setTab] = useState("manuel");
  const [f, setF] = useState({ numero: "", operateur: OPERATEURS[0], nom: "", prenom: "", sexe: "M", naissance: "", pieceType: PIECES[0], pieceNum: "", adresse: "", ville: VILLES[0], activation: "", statut: "Actif", imei: "" });
  const [batch, setBatch] = useState("");
  const [lotOp, setLotOp] = useState("");

  const addOne = () => {
    if (!f.numero.trim() || !f.nom.trim()) { flash("Numéro et nom obligatoires.", "warn"); return; }
    const prefs = OP_PREFIXES[f.operateur];
    if (prefs && !prefs.includes(normNum(f.numero).slice(0, 2))) { flash("Numéro non valide pour " + f.operateur + " : préfixe attendu " + prefs.join(" ou ") + ".", "warn"); return; }
    const ve = valideAbonne(f); if (ve) { flash(ve, "warn"); return; }
    if (numeroExiste(subs, f.numero)) { flash("Ce numéro est déjà enregistré dans l'annuaire.", "warn"); return; }
    const s = { ...f, id: "a" + Date.now(), fiche: genFiche(subs), enregistrement: new Date().toISOString().slice(0, 10), notes: "", saisiePar: "Police — saisie manuelle" };
    setSubs((p) => [s, ...p]); log("Import", "Ajout manuel — " + s.numero + " (" + s.operateur + ")");
    flash("Abonné " + s.numero + " enregistré (" + s.fiche + ").");
    setF({ ...f, numero: "", nom: "", prenom: "", naissance: "", pieceNum: "", adresse: "", imei: "" });
  };

  const importBatch = () => {
    const lines = batch.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) { flash("Aucune ligne à importer.", "warn"); return; }
    const parCase = !!lotOp;
    const prefs = parCase ? OP_PREFIXES[lotOp] : null;
    let rejets = 0, doublons = 0, acc = 0;
    const seen = new Set(subs.map((s) => normNum(s.numero)));
    const added = [];
    lines.forEach((l, i) => {
      const p = l.split(/[;,\t]/).map((x) => x.trim());
      let numero, operateur, off;
      if (parCase) { if (p.length < 2) return; numero = p[0]; operateur = lotOp; off = 1; }
      else { if (p.length < 3) return; numero = p[0]; operateur = OPERATEURS.includes(p[1]) ? p[1] : f.operateur; off = 2; }
      if (!/^\d{8}$/.test(normNum(numero))) { rejets++; return; }
      if (prefs && !prefs.includes(normNum(numero).slice(0, 2))) { rejets++; return; }
      if (seen.has(normNum(numero))) { doublons++; return; }
      seen.add(normNum(numero));
      added.push({ id: "a" + Date.now() + i, fiche: genFiche(subs, acc), numero, operateur, nom: (p[off] || "").toUpperCase(), prenom: p[off + 1] || "", sexe: p[off + 2] || "M", naissance: p[off + 3] || "", pieceType: p[off + 4] || "Non renseignée", pieceNum: p[off + 5] || "—", adresse: p[off + 6] || "", ville: p[off + 7] || "Bangui", activation: p[off + 8] || "", statut: "Actif", imei: p[off + 9] || "—", enregistrement: new Date().toISOString().slice(0, 10), notes: "", saisiePar: "Police — import lot" });
      acc++;
    });
    setSubs((pr) => [...added, ...pr]);
    const extra = [rejets ? rejets + " rejeté(s) préfixe/format" : "", doublons ? doublons + " doublon(s)" : ""].filter(Boolean).join(" · ");
    log("Import", "Import par lot — " + acc + " abonné(s) " + (parCase ? "(opérateur " + lotOp + ")" : "(opérateur par colonne)") + (extra ? " ; " + extra : ""));
    flash(acc + " abonné(s) importé(s)" + (extra ? " · " + extra : "") + "."); setBatch("");
  };

  return (
    <div>
      <H title="Import des données opérateur" sub="Intégration des annuaires d'abonnés transmis par les opérateurs sur réquisition" />
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {[["manuel", "Saisie manuelle"], ["lot", "Import par lot"]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ ...btn(tab === k ? C.navy : "#fff"), color: tab === k ? "#fff" : C.ink, border: "1.5px solid " + C.line }}>{l}</button>
        ))}
      </div>
      {tab === "manuel" ? (
        <Panel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
            <Field label="Numéro *"><input style={inp} value={f.numero} onChange={(e) => setF({ ...f, numero: e.target.value })} placeholder="75 00 00 00" /></Field>
            <Field label="Opérateur"><select style={inp} value={f.operateur} onChange={(e) => setF({ ...f, operateur: e.target.value })}>{OPERATEURS.map((o) => <option key={o}>{o}</option>)}</select></Field>
            <Field label="Statut"><select style={inp} value={f.statut} onChange={(e) => setF({ ...f, statut: e.target.value })}>{STATUTS_AB.map((o) => <option key={o}>{o}</option>)}</select></Field>
            <Field label="Nom *"><input style={inp} value={f.nom} onChange={(e) => setF({ ...f, nom: e.target.value })} /></Field>
            <Field label="Prénom(s)"><input style={inp} value={f.prenom} onChange={(e) => setF({ ...f, prenom: e.target.value })} /></Field>
            <Field label="Sexe"><select style={inp} value={f.sexe} onChange={(e) => setF({ ...f, sexe: e.target.value })}><option value="M">Masculin</option><option value="F">Féminin</option></select></Field>
            <Field label="Date de naissance"><input type="date" style={inp} value={f.naissance} onChange={(e) => setF({ ...f, naissance: e.target.value })} /></Field>
            <Field label="Type de pièce"><select style={inp} value={f.pieceType} onChange={(e) => setF({ ...f, pieceType: e.target.value })}>{PIECES.map((o) => <option key={o}>{o}</option>)}</select></Field>
            <Field label="N° de pièce"><input style={inp} value={f.pieceNum} onChange={(e) => setF({ ...f, pieceNum: e.target.value })} /></Field>
            <Field label="Adresse"><input style={inp} value={f.adresse} onChange={(e) => setF({ ...f, adresse: e.target.value })} /></Field>
            <Field label="Ville"><select style={inp} value={f.ville} onChange={(e) => setF({ ...f, ville: e.target.value })}>{VILLES.map((o) => <option key={o}>{o}</option>)}</select></Field>
            <Field label="Date d'activation"><input type="date" style={inp} value={f.activation} onChange={(e) => setF({ ...f, activation: e.target.value })} /></Field>
            <Field label="IMEI"><input style={inp} value={f.imei} onChange={(e) => setF({ ...f, imei: e.target.value })} /></Field>
          </div>
          <button onClick={addOne} style={{ ...btn(C.navy), marginTop: 16 }}>Enregistrer l'abonné</button>
        </Panel>
      ) : (
        <Panel title="Import par lot">
          <div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, textTransform: "uppercase", marginBottom: 8 }}>Opérateur du lot</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <button onClick={() => setLotOp("")} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 9, border: "2px solid " + (lotOp === "" ? C.navy : C.line), background: lotOp === "" ? C.softblue : "#fff", color: lotOp === "" ? C.navy : C.ink, fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>▤ Par colonne (fichier)</button>
            {OPERATEURS.map((o) => {
              const sel = lotOp === o; const c = OP_COULEUR[o];
              return (
                <button key={o} onClick={() => setLotOp(o)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 9, border: "2px solid " + (sel ? c : C.line), background: sel ? c + "18" : "#fff", color: sel ? c : C.ink, fontWeight: 700, fontSize: 12.5, cursor: "pointer" }}>
                  <OperateurLogo op={o} size={22} /> {o}
                </button>
              );
            })}
          </div>
          <div style={{ fontSize: 12.5, color: C.muted, marginBottom: 8 }}>
            {lotOp ? (<>Import pour <b style={{ color: OP_COULEUR[lotOp] }}>{lotOp}</b>{OP_PREFIXES[lotOp] ? " — préfixes acceptés : " + OP_PREFIXES[lotOp].join(", ") : ""}. Une ligne par abonné, sans colonne opérateur :<br />
              <span className="mono" style={{ fontSize: 11.5 }}>numéro ; nom ; prénom ; sexe ; naissance ; type_pièce ; n°_pièce ; adresse ; ville ; activation ; imei</span></>)
              : (<>Une ligne par abonné, l'opérateur en 2ᵉ colonne :<br />
              <span className="mono" style={{ fontSize: 11.5 }}>numéro ; opérateur ; nom ; prénom ; sexe ; naissance ; type_pièce ; n°_pièce ; adresse ; ville ; activation ; imei</span></>)}
          </div>
          <textarea style={{ ...inp, height: 160, resize: "vertical", fontFamily: "'Consolas',monospace", fontSize: 12 }} value={batch} onChange={(e) => setBatch(e.target.value)}
            placeholder={lotOp
              ? ((OP_PREFIXES[lotOp] ? OP_PREFIXES[lotOp][0] : "75") + " 55 00 11 ; NGARO ; Paul ; M ; 1990-01-01 ; Carte Nationale d'Identité ; RCA-CNI-9999 ; Quartier Lakouanga ; Bangui ; 2024-01-01 ; 356000000000000")
              : "75 55 00 11 ; Telecel Centrafrique ; NGARO ; Paul ; M ; 1990-01-01 ; Carte Nationale d'Identité ; RCA-CNI-9999 ; Quartier Lakouanga ; Bangui ; 2024-01-01 ; 356000000000000"} />
          <button onClick={importBatch} style={{ ...btn(lotOp ? (OP_COULEUR[lotOp] || C.green) : C.green), marginTop: 12 }}>▼ Importer le lot{lotOp ? " — " + lotOp : ""}</button>
        </Panel>
      )}
    </div>
  );
}

export default Import;
