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

export function Requisitions({ reqs, setReqs, can, user, log, flash, subs }) {
  const [mode, setMode] = useState("list");
  const [form, setForm] = useState({ autorite: "", fonction: "", operateur: OPERATEURS[0], numeros: "", motif: MOTIFS[0], numero: "", fichier: null });
  const [detail, setDetail] = useState(null);
  const nextRef = genReference(reqs, "PROC");

  const onFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = async () => { const data = await compressImage(r.result); setForm((p) => ({ ...p, fichier: { name: file.name, type: file.type, data } })); };
    r.readAsDataURL(file);
  };

  const create = () => {
    if (!form.autorite) { flash("L'autorité requérante est obligatoire.", "warn"); return; }
    if (!form.numeros.trim() && !form.fichier) { flash("Indiquez au moins un numéro ou joignez le fichier de réquisition.", "warn"); return; }
    const num = (form.numero.trim() || "RQ-2026-" + String(reqs.length + 1).padStart(6, "0"));
    const r = {
      id: "r" + Date.now(), numero: num, date: new Date().toISOString().slice(0, 10),
      autorite: form.autorite, fonction: form.fonction, operateur: form.operateur,
      numeros: form.numeros.split(/[\n,;]+/).map((x) => x.trim()).filter(Boolean),
      motif: form.motif, reference: nextRef, statut: mode === "import" ? "Transmise" : "Brouillon",
      reponse: "", dateReponse: "", auteur: user.nom, fichier: form.fichier,
    };
    setReqs((p) => [r, ...p]);
    log("Réquisition", (mode === "import" ? "Import" : "Création") + " de la réquisition " + num + " — réf. " + nextRef + " — " + form.operateur + (form.fichier ? " [fichier joint : " + form.fichier.name + "]" : ""));
    flash("Réquisition " + num + (mode === "import" ? " importée." : " créée.")); setMode("list");
    setForm({ autorite: "", fonction: "", operateur: OPERATEURS[0], numeros: "", motif: MOTIFS[0], numero: "", fichier: null });
  };
  const setStatut = (r, st) => {
    setReqs((p) => p.map((x) => x.id === r.id ? { ...x, statut: st, dateReponse: st === "Traitée" || st === "Rejetée" ? new Date().toISOString().slice(0, 10) : x.dateReponse } : x));
    log("Réquisition", r.numero + " → statut « " + st + " »");
    setDetail((d) => d && d.id === r.id ? { ...d, statut: st } : d);
  };
  const exportRq = () => {
    downloadCsv("requisitions.csv",
      ["N°", "Date", "Autorité", "Fonction", "Opérateur", "Numéros", "Motif", "Référence", "Statut", "Réponse", "Date réponse", "Auteur"],
      reqs.map((r) => [r.numero, r.date, r.autorite, r.fonction, r.operateur, r.numeros.join(" "), r.motif, r.reference, r.statut, r.reponse, r.dateReponse, r.auteur]));
    log("Export", "Export CSV des réquisitions (" + reqs.length + ")"); flash("Réquisitions exportées.");
  };

  if ((mode === "new" || mode === "import") && can("requisitions")) {
    const imp = mode === "import";
    return (
      <div>
        <H title={imp ? "Importer un fichier de réquisition" : "Nouvelle réquisition"} sub={imp ? "Versement d'une réquisition existante (scan/PDF) pour consultation par les services" : "Demande d'identification adressée à un opérateur dans un cadre judiciaire"} />
        <Panel>
          {imp && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, marginBottom: 6, textTransform: "uppercase" }}>Fichier de la réquisition (PDF ou image)</div>
              <label style={{ display: "block", border: "2px dashed " + C.line, borderRadius: 10, padding: form.fichier ? "12px 14px" : "22px 14px", textAlign: "center", cursor: "pointer", background: C.softgray }}>
                {form.fichier ? <span style={{ fontWeight: 600, color: C.navy }}>▣ {form.fichier.name}</span> : <span style={{ color: C.muted, fontSize: 13 }}>Cliquer pour importer le document de réquisition</span>}
                <input type="file" accept="application/pdf,image/*" onChange={onFile} style={{ display: "none" }} />
              </label>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14 }}>
            {imp && <Field label="N° de réquisition (facultatif)"><input style={inp} value={form.numero} onChange={(e) => setForm({ ...form, numero: e.target.value })} placeholder="RQ-… (auto si vide)" /></Field>}
            <Field label="Autorité requérante *"><input style={inp} value={form.autorite} onChange={(e) => setForm({ ...form, autorite: e.target.value })} placeholder="M. le Procureur de la République…" /></Field>
            <Field label="Fonction / juridiction"><input style={inp} value={form.fonction} onChange={(e) => setForm({ ...form, fonction: e.target.value })} placeholder="Parquet TGI Bangui" /></Field>
            <Field label="Opérateur destinataire"><select style={inp} value={form.operateur} onChange={(e) => setForm({ ...form, operateur: e.target.value })}>{OPERATEURS.map((o) => <option key={o}>{o}</option>)}</select></Field>
            <Field label="Motif légal"><select style={inp} value={form.motif} onChange={(e) => setForm({ ...form, motif: e.target.value })}>{MOTIFS.map((o) => <option key={o}>{o}</option>)}</select></Field>
            <Field label="Référence procédure (générée)"><input style={{ ...inp, background: C.softgray, color: C.ink, fontWeight: 700 }} className="mono" value={nextRef} disabled /></Field>
            <Field label={"Numéro(s) concerné(s)" + (imp ? "" : " *")}><textarea style={{ ...inp, height: 74, resize: "vertical" }} value={form.numeros} onChange={(e) => setForm({ ...form, numeros: e.target.value })} placeholder="Un numéro par ligne (ou séparés par des virgules)" /></Field>
            {!imp && (
              <Field label="Fichier joint (facultatif)">
                <label style={{ display: "block", border: "2px dashed " + C.line, borderRadius: 8, padding: "9px 11px", textAlign: "center", cursor: "pointer", background: C.softgray, fontSize: 12.5 }}>
                  {form.fichier ? <span style={{ fontWeight: 600, color: C.navy }}>▣ {form.fichier.name}</span> : <span style={{ color: C.muted }}>Joindre le scan / PDF</span>}
                  <input type="file" accept="application/pdf,image/*" onChange={onFile} style={{ display: "none" }} />
                </label>
              </Field>
            )}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button onClick={create} style={btn(C.navy)}>{imp ? "Importer la réquisition" : "Enregistrer la réquisition"}</button>
            <button onClick={() => setMode("list")} style={btn("#8794a8")}>Annuler</button>
          </div>
        </Panel>
      </div>
    );
  }

  if (detail) {
    const r = detail;
    return (
      <div>
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <button onClick={() => setDetail(null)} style={btn("#8794a8")}>← Retour</button>
        </div>
        <Panel>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", borderBottom: "1px solid " + C.line, paddingBottom: 12, marginBottom: 12 }}>
            <div>
              <div className="mono" style={{ fontSize: 20, fontWeight: 800, color: C.navy }}>{r.numero}</div>
              <div style={{ color: C.muted, fontSize: 12.5 }}>Émise le {r.date} · par {r.auteur}</div>
            </div>
            {statutRqBadge(r.statut)}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
            <div>
              <KV k="Autorité requérante" v={r.autorite} />
              <KV k="Fonction / juridiction" v={r.fonction} />
              <KV k="Référence procédure" v={r.reference} mono />
              <KV k="Motif légal" v={r.motif} />
            </div>
            <div>
              <KV k="Opérateur destinataire" v={r.operateur} />
              <KV k="Numéros concernés" v={r.numeros.join("  ·  ")} mono />
              <KV k="Réponse opérateur" v={r.reponse} />
              <KV k="Date de réponse" v={r.dateReponse} mono />
            </div>
          </div>
          {r.fichier && (
            <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid " + C.line }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, marginBottom: 8 }}>DOCUMENT DE RÉQUISITION</div>
              {r.fichier.type && r.fichier.type.indexOf("image") === 0
                ? <img src={r.fichier.data} alt={r.fichier.name} style={{ maxHeight: 260, maxWidth: "100%", borderRadius: 8, border: "1px solid " + C.line }} />
                : <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.softgray, borderRadius: 8, padding: "12px 14px" }}>
                    <span style={{ fontSize: 24 }}>▣</span>
                    <span style={{ fontWeight: 600 }}>{r.fichier.name}</span>
                  </div>}
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <a href={r.fichier.data} target="_blank" rel="noreferrer" style={{ ...btn(C.steel), textDecoration: "none", display: "inline-block" }}>Consulter</a>
                <a href={r.fichier.data} download={r.fichier.name} style={{ ...btn("#fff"), color: C.ink, border: "1.5px solid " + C.line, textDecoration: "none", display: "inline-block" }}>Télécharger</a>
              </div>
            </div>
          )}
          {can("requisitions") && (
            <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid " + C.line }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, marginBottom: 8 }}>MODIFIER LE STATUT</div>
              <div style={{ display: "flex", gap: 8 }}>
                {STATUTS_RQ.map((st) => (
                  <button key={st} onClick={() => setStatut(r, st)} style={{ ...btn(r.statut === st ? C.navy : "#fff"), color: r.statut === st ? "#fff" : C.ink, border: "1.5px solid " + C.line }}>{st}</button>
                ))}
              </div>
            </div>
          )}
        </Panel>
      </div>
    );
  }

  return (
    <div>
      <H title="Réquisitions judiciaires" sub="Suivi des demandes d'identification adressées aux opérateurs"
        action={<div style={{ display: "flex", gap: 8 }}>
          <button onClick={exportRq} style={{ ...btn(C.steel), fontSize: 13 }}>⬇ CSV</button>
          {can("requisitions") && <button onClick={() => setMode("import")} style={{ ...btn("#fff"), color: C.navy, border: "1.5px solid " + C.navy }}>⬆ Importer un fichier</button>}
          {can("requisitions") && <button onClick={() => setMode("new")} style={btn(C.navy)}>+ Nouvelle réquisition</button>}
        </div>} />
      <Panel>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead><tr style={{ textAlign: "left", color: C.muted, fontSize: 11.5, textTransform: "uppercase" }}>
            <th style={th}>N°</th><th style={th}>Date</th><th style={th}>Autorité</th><th style={th}>Opérateur</th><th style={th}>Numéros</th><th style={th}>Doc.</th><th style={th}>Statut</th>
          </tr></thead>
          <tbody>
            {reqs.map((r) => (
              <tr key={r.id} className="row" onClick={() => setDetail(r)} style={{ borderTop: "1px solid " + C.softgray, cursor: "pointer" }}>
                <td style={td}><span className="mono" style={{ fontWeight: 700 }}>{r.numero}</span></td>
                <td style={td}>{r.date}</td>
                <td style={{ ...td, maxWidth: 220 }}>{r.autorite}</td>
                <td style={td}>{r.operateur}</td>
                <td style={{ ...td }} className="mono">{r.numeros.length}</td>
                <td style={td}>{r.fichier ? <span title={r.fichier.name} style={{ color: C.steel }}>▣</span> : <span style={{ color: C.line }}>—</span>}</td>
                <td style={td}>{statutRqBadge(r.statut)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

export default Requisitions;
