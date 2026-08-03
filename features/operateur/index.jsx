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

export function OpBanner({ user }) {
  const col = OP_COULEUR[user.operateur] || C.steel;
  return (
    <div style={{ background: "#fff", borderLeft: "5px solid " + col, borderRadius: 10, padding: "12px 16px", marginBottom: 16, boxShadow: "0 2px 10px rgba(20,33,61,.05)", display: "flex", alignItems: "center", gap: 12 }}>
      <OperateurLogo op={user.operateur} size={46} chip />
      <div>
        <div style={{ fontWeight: 800, color: C.navy, fontSize: 15 }}>{user.operateur}{user.agence ? " — " + user.agence : ""}</div>
        <div style={{ fontSize: 12, color: C.muted }}>Les abonnés enregistrés ici sont versés à l'annuaire consolidé de la Police Nationale.</div>
      </div>
    </div>
  );
}

export function OpAgences({ users, setUsers, agences, setAgences, user, log, flash }) {
  const col = OP_COULEUR[user.operateur] || C.steel;
  const mesAgences = agences.filter((a) => a.operateur === user.operateur);
  const mesComptes = users.filter((u) => u.operateur === user.operateur && u.id !== user.id);
  const [ag, setAg] = useState({ nom: "", ville: VILLES[0] });
  const [sc, setSc] = useState({ login: "", password: "", nom: "", agence: "", imports: false });

  const addAgence = () => {
    if (!ag.nom.trim()) { flash("Nom de l'agence requis.", "warn"); return; }
    setAgences((p) => [...p, { id: "ag" + Date.now(), operateur: user.operateur, nom: ag.nom.trim(), ville: ag.ville }]);
    log("Administration", "Création de l'agence « " + ag.nom.trim() + " » (" + user.operateur + ")");
    flash("Agence créée."); setAg({ nom: "", ville: VILLES[0] });
  };
  const addCompte = () => {
    if (!sc.login.trim() || !sc.password.trim() || !sc.nom.trim() || !sc.agence) { flash("Identifiant, mot de passe, nom et agence requis.", "warn"); return; }
    if (users.some((u) => u.login.toLowerCase() === sc.login.trim().toLowerCase() && u.departement === user.operateur)) { flash("Cet identifiant existe déjà.", "warn"); return; }
    const pe = pwdError(sc.password); if (pe) { flash(pe, "warn"); return; }
    const perms = ["op_abonnes", "op_saisie", "op_activite"].concat(sc.imports ? ["op_import"] : []);
    const u = { id: "u" + Date.now(), login: sc.login.trim(), pwdHash: hashPwd(sc.password), nom: sc.nom, grade: "Agent — " + sc.agence, role: "OPERATEUR", departement: user.operateur, operateur: user.operateur, agence: sc.agence, perms, actif: true };
    setUsers((p) => [...p, u]);
    log("Administration", "Création du sous-compte « " + sc.login.trim() + " » — agence " + sc.agence + " (" + user.operateur + ")");
    flash("Sous-compte créé."); setSc({ login: "", password: "", nom: "", agence: "", imports: false });
  };
  const toggle = (u) => { if (u.actif && !window.confirm("Désactiver le sous-compte « " + u.login + " » ?")) return; setUsers((p) => p.map((x) => x.id === u.id ? { ...x, actif: !x.actif } : x)); log("Administration", (u.actif ? "Désactivation" : "Activation") + " du sous-compte « " + u.login + " »"); };

  return (
    <div>
      <H title="Agences & sous-comptes" sub={"Réseau d'agences de " + user.operateur + " et comptes de leurs agents"} />
      <OpBanner user={user} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
        <Panel title="Créer une agence">
          <Field label="Nom de l'agence"><input style={inp} value={ag.nom} onChange={(e) => setAg({ ...ag, nom: e.target.value })} placeholder="Agence Bangui-Centre" /></Field>
          <div style={{ marginTop: 10 }}><Field label="Ville"><select style={inp} value={ag.ville} onChange={(e) => setAg({ ...ag, ville: e.target.value })}>{VILLES.map((v) => <option key={v}>{v}</option>)}</select></Field></div>
          <button onClick={addAgence} style={{ ...btn(col), marginTop: 14 }}>+ Ajouter l'agence</button>
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, textTransform: "uppercase", marginBottom: 8 }}>Agences ({mesAgences.length})</div>
            {mesAgences.length === 0 ? <Empty t="Aucune agence." /> : mesAgences.map((a) => (
              <div key={a.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 4px", borderBottom: "1px solid " + C.softgray, fontSize: 13 }}>
                <span style={{ fontWeight: 600 }}>{a.nom}</span><span style={{ color: C.muted, fontSize: 12 }}>{a.ville}</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Créer un sous-compte d'agent">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 10 }}>
            <Field label="Agence de rattachement">
              <select style={inp} value={sc.agence} onChange={(e) => setSc({ ...sc, agence: e.target.value })}>
                <option value="">— Sélectionner —</option>
                {mesAgences.map((a) => <option key={a.id} value={a.nom}>{a.nom}</option>)}
              </select>
            </Field>
            <Field label="Nom de l'agent"><input style={inp} value={sc.nom} onChange={(e) => setSc({ ...sc, nom: e.target.value })} /></Field>
            <Field label="Identifiant"><input style={inp} value={sc.login} onChange={(e) => setSc({ ...sc, login: e.target.value })} /></Field>
            <Field label="Mot de passe (min. 8 car., lettres + chiffres)"><input style={inp} value={sc.password} onChange={(e) => setSc({ ...sc, password: e.target.value })} placeholder="Mot de passe initial" /></Field>
          </div>
          <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12.5, marginTop: 10, cursor: "pointer" }}>
            <input type="checkbox" checked={sc.imports} onChange={(e) => setSc({ ...sc, imports: e.target.checked })} />
            Autoriser l'import de données par lot
          </label>
          <div style={{ fontSize: 11.5, color: C.muted, marginTop: 6 }}>L'agent pourra enregistrer et consulter les abonnés, mais ne pourra ni gérer les agences ni créer de comptes. Il se connecte avec le département <b>{user.operateur}</b>.</div>
          <button onClick={addCompte} style={{ ...btn(C.navy), marginTop: 14 }}>Créer le sous-compte</button>

          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, textTransform: "uppercase", marginBottom: 8 }}>Comptes du réseau ({mesComptes.length})</div>
            {mesComptes.length === 0 ? <Empty t="Aucun sous-compte." /> : (
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
                <thead><tr style={{ textAlign: "left", color: C.muted, fontSize: 11, textTransform: "uppercase" }}>
                  <th style={th}>Identifiant</th><th style={th}>Agent</th><th style={th}>Agence</th><th style={th}>État</th><th style={th}></th>
                </tr></thead>
                <tbody>
                  {mesComptes.map((u) => (
                    <tr key={u.id} style={{ borderTop: "1px solid " + C.softgray }}>
                      <td style={td}><span className="mono">{u.login}</span></td>
                      <td style={td}>{u.nom}</td>
                      <td style={td}>{u.agence || "—"}</td>
                      <td style={td}>{u.actif ? badge("Actif", C.softgreen, C.green) : badge("Désactivé", C.softred, C.red)}</td>
                      <td style={td}><button onClick={() => toggle(u)} style={{ ...btn("#fff"), color: C.ink, border: "1.5px solid " + C.line, padding: "4px 10px" }}>{u.actif ? "Désactiver" : "Activer"}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}

export function OpAbonnes({ subs, setSubs, user, agences, log, flash }) {
  const [q, setQ] = useState("");
  const [fa, setFa] = useState("");
  const [sel, setSel] = useState(null);
  const mesAgences = (agences || []).filter((a) => a.operateur === user.operateur);
  const mine = subs.filter((s) => s.operateur === user.operateur && (!user.agence || s.agence === user.agence));
  const res = mine.filter((s) => (!q || s.numero.replace(/\s/g, "").includes(q.replace(/\s/g, "")) || (s.nom + " " + s.prenom).toLowerCase().includes(q.toLowerCase())) && (!fa || s.agence === fa));
  const setStatut = (s, st) => {
    setSubs((p) => p.map((x) => x.id === s.id ? { ...x, statut: st } : x));
    log("Administration", "Statut de ligne " + s.numero + " → « " + st + " » (opérateur)");
    setSel((d) => d && d.id === s.id ? { ...d, statut: st } : d);
    flash("Statut mis à jour.");
  };
  return (
    <div>
      <H title="Mes abonnés" sub={"Abonnés déclarés par " + user.operateur} />
      <OpBanner user={user} />
      <Panel>
        <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher par numéro ou nom…" style={{ ...inp, flex: 1 }} />
          <select style={{ ...inp, width: 220 }} value={fa} onChange={(e) => setFa(e.target.value)}>
            <option value="">Toutes les agences</option>
            {mesAgences.map((a) => <option key={a.id} value={a.nom}>{a.nom}</option>)}
          </select>
        </div>
        {res.length === 0 ? <Empty t="Aucun abonné." /> : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ textAlign: "left", color: C.muted, fontSize: 11.5, textTransform: "uppercase" }}>
              <th style={th}>Fiche</th><th style={th}>Numéro</th><th style={th}>Identité</th><th style={th}>Agence</th><th style={th}>Ville</th><th style={th}>Statut</th>
            </tr></thead>
            <tbody>
              {res.map((s) => (
                <tr key={s.id} className="row" onClick={() => setSel(s)} style={{ borderTop: "1px solid " + C.softgray, cursor: "pointer" }}>
                  <td style={td}><span className="mono" style={{ fontSize: 12 }}>{s.fiche}</span></td>
                  <td style={td}><span className="mono" style={{ fontWeight: 700 }}>{s.numero}</span></td>
                  <td style={td}>{s.nom} {s.prenom}</td>
                  <td style={{ ...td, fontSize: 12 }}>{s.agence || "—"}</td>
                  <td style={td}>{s.ville}</td>
                  <td style={td}>{statutAbBadge(s.statut)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
      {sel && (
        <Panel title={"Abonné " + sel.fiche} style={{ marginTop: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
            <div>
              <KV k="Numéro" v={sel.numero} mono /><KV k="Nom & prénom" v={sel.nom + " " + sel.prenom} />
              <KV k="Date de naissance" v={sel.naissance} mono /><KV k="Pièce" v={sel.pieceType + " · " + sel.pieceNum} />
            </div>
            <div>
              <KV k="Adresse" v={sel.adresse} /><KV k="Ville" v={sel.ville} />
              <KV k="Date d'activation" v={sel.activation} mono /><KV k="IMEI" v={sel.imei} mono />
            </div>
          </div>
          {sel.restriction && (
            <div style={{ marginTop: 12, background: "#4A0D12", color: "#fff", padding: "9px 13px", borderRadius: 8, fontWeight: 700, fontSize: 12.5 }}>
              ⚑ Ligne sous restriction (signalement police) — {sel.restriction}
            </div>
          )}
          {sel.pieceImage && (
            <div style={{ marginTop: 14 }}>
              <SectT t="Pièce scannée" />
              <img src={sel.pieceImage} alt="Pièce scannée" style={{ maxHeight: 170, maxWidth: "100%", borderRadius: 8, border: "1px solid " + C.line, marginTop: 6 }} />
            </div>
          )}
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid " + C.line }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, marginBottom: 8 }}>STATUT DE LA LIGNE</div>
            <div style={{ display: "flex", gap: 8 }}>
              {STATUTS_AB.map((st) => <button key={st} onClick={() => setStatut(sel, st)} style={{ ...btn(sel.statut === st ? C.navy : "#fff"), color: sel.statut === st ? "#fff" : C.ink, border: "1.5px solid " + C.line }}>{st}</button>)}
            </div>
          </div>
        </Panel>
      )}
    </div>
  );
}

export function OpSaisie({ subs, setSubs, user, agences, log, flash }) {
  const mesAgences = (agences || []).filter((a) => a.operateur === user.operateur);
  const [f, setF] = useState({ numero: "", nom: "", prenom: "", sexe: "M", naissance: "", pieceType: "Passeport", pieceNum: "", adresse: "", ville: VILLES[0], activation: "", statut: "Actif", imei: "", pieceImage: "", nationalite: "", agence: user.agence || (mesAgences[0] ? mesAgences[0].nom : "") });
  const [mrz, setMrz] = useState("");
  const [scanMsg, setScanMsg] = useState(null);

  const onFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = async () => { const img = await compressImage(r.result); setF((p) => ({ ...p, pieceImage: img })); setScanMsg({ ok: true, t: "Image capturée et compressée : " + file.name + ". Saisissez la MRZ pour l'extraction automatique." }); };
    r.readAsDataURL(file);
    log("Import", "Capture du document d'identité (" + f.pieceType + ") — " + user.operateur);
  };
  const lireMrz = () => {
    const res = parseMRZ(mrz);
    if (!res.ok) { setScanMsg({ ok: false, t: res.error }); flash(res.error, "warn"); return; }
    setF((p) => ({ ...p, ...res.fields }));
    setScanMsg({ ok: true, t: "Identité extraite : " + res.fields.nom + " " + res.fields.prenom + " · " + res.fields.pieceType + " n° " + res.fields.pieceNum });
    log("Import", "Lecture MRZ — " + res.fields.pieceType + " n° " + res.fields.pieceNum + " (" + user.operateur + ")");
    flash("Données extraites de la MRZ.");
  };
  const exemple = () => setMrz("P<CAFNGOUMBA<<JEAN<BAPTISTE\nRA02945175CAF8803121M3007151");

  const add = () => {
    if (!f.numero.trim() || !f.nom.trim()) { flash("Numéro et nom obligatoires.", "warn"); return; }
    const prefs = OP_PREFIXES[user.operateur];
    if (prefs && !prefs.includes(f.numero.replace(/\D/g, "").slice(0, 2))) {
      flash("Numéro non valide pour " + user.operateur + " : il doit commencer par " + prefs.join(" ou ") + ".", "warn"); return;
    }
    const ve = valideAbonne(f); if (ve) { flash(ve, "warn"); return; }
    if (numeroExiste(subs, f.numero)) { flash("Ce numéro est déjà enregistré dans l'annuaire.", "warn"); return; }
    const agence = user.agence || f.agence || "";
    const s = { ...f, agence, id: "a" + Date.now(), fiche: genFiche(subs), operateur: user.operateur, enregistrement: new Date().toISOString().slice(0, 10), notes: "", saisiePar: user.operateur + (agence ? " / " + agence : "") + " (" + user.nom + ")" };
    setSubs((p) => [s, ...p]); log("Import", "Enregistrement abonné " + s.numero + " — " + user.operateur + (agence ? " / " + agence : "") + (f.pieceImage ? " [document scanné joint]" : ""));
    flash("Abonné " + s.numero + " enregistré et transmis (" + s.fiche + ").");
    setF({ ...f, numero: "", nom: "", prenom: "", naissance: "", pieceNum: "", adresse: "", imei: "", pieceImage: "", nationalite: "" });
    setMrz(""); setScanMsg(null);
  };

  const col = OP_COULEUR[user.operateur] || C.steel;
  return (
    <div>
      <H title="Enregistrer un nouvel abonné" sub={"Déclaration d'un abonné " + user.operateur} />
      <OpBanner user={user} />

      <Panel title="Scan de la pièce d'identité" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          {["Passeport", "Carte Nationale d'Identité"].map((t) => (
            <button key={t} onClick={() => setF({ ...f, pieceType: t })} style={{ ...btn(f.pieceType === t ? col : "#fff"), color: f.pieceType === t ? "#fff" : C.ink, border: "1.5px solid " + C.line }}>{t}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, marginBottom: 6, textTransform: "uppercase" }}>Capture du document</div>
            <label style={{ display: "block", border: "2px dashed " + C.line, borderRadius: 10, padding: f.pieceImage ? 8 : "26px 14px", textAlign: "center", cursor: "pointer", background: C.softgray }}>
              {f.pieceImage
                ? <img src={f.pieceImage} alt="Document scanné" style={{ maxWidth: "100%", maxHeight: 160, borderRadius: 6 }} />
                : <div style={{ color: C.muted, fontSize: 13 }}><div style={{ fontSize: 30, marginBottom: 4 }}>▣</div>Prendre une photo ou importer<br /><span style={{ fontSize: 11 }}>Passeport ou pièce d'identité</span></div>}
              <input type="file" accept="image/*" capture="environment" onChange={onFile} style={{ display: "none" }} />
            </label>
            {f.pieceImage && <button onClick={() => setF({ ...f, pieceImage: "" })} style={{ ...btn("#fff"), color: C.red, border: "1.5px solid " + C.softred, marginTop: 8, padding: "6px 12px", fontSize: 12.5 }}>Retirer l'image</button>}
          </div>
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, marginBottom: 6, textTransform: "uppercase" }}>Zone de lecture optique (MRZ)</div>
            <textarea value={mrz} onChange={(e) => setMrz(e.target.value)} spellCheck={false}
              placeholder={"Recopiez les lignes MRZ au bas du document\nP<CAF...\n....<<<<<<<<"}
              style={{ ...inp, height: 84, resize: "vertical", fontFamily: "'Consolas',monospace", fontSize: 12.5, letterSpacing: 1 }} />
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button onClick={lireMrz} style={btn(col)}>⌕ Lire la MRZ & pré-remplir</button>
              <button onClick={exemple} style={{ ...btn("#fff"), color: C.steel, border: "1.5px solid " + C.line }}>Insérer un exemple</button>
            </div>
            {scanMsg && <div style={{ marginTop: 10, background: scanMsg.ok ? C.softgreen : C.softred, color: scanMsg.ok ? C.green : C.red, padding: "8px 11px", borderRadius: 7, fontSize: 12.5, fontWeight: 600 }}>{scanMsg.t}</div>}
            <div style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>La MRZ est la double ligne de caractères en bas du passeport (ou triple ligne au dos des cartes d'identité). Sa lecture renseigne automatiquement nom, prénom(s), date de naissance, sexe et n° de pièce.</div>
          </div>
        </div>
      </Panel>

      <Panel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
          <Field label="Opérateur"><input style={{ ...inp, background: C.softgray, color: C.muted }} value={user.operateur} disabled /></Field>
          <Field label="Agence">
            {user.agence
              ? <input style={{ ...inp, background: C.softgray, color: C.muted }} value={user.agence} disabled />
              : <select style={inp} value={f.agence} onChange={(e) => setF({ ...f, agence: e.target.value })}>
                  <option value="">— Aucune / siège —</option>
                  {mesAgences.map((a) => <option key={a.id} value={a.nom}>{a.nom}</option>)}
                </select>}
          </Field>
          <Field label={OP_PREFIXES[user.operateur] ? "Numéro * (préfixe " + OP_PREFIXES[user.operateur].join("/") + ")" : "Numéro *"}><input style={inp} value={f.numero} onChange={(e) => setF({ ...f, numero: e.target.value })} placeholder={(OP_PREFIXES[user.operateur] ? OP_PREFIXES[user.operateur][0] : "75") + " 00 00 00"} /></Field>
          <Field label="Statut"><select style={inp} value={f.statut} onChange={(e) => setF({ ...f, statut: e.target.value })}>{STATUTS_AB.map((o) => <option key={o}>{o}</option>)}</select></Field>
          <Field label="Nom *"><input style={inp} value={f.nom} onChange={(e) => setF({ ...f, nom: e.target.value })} /></Field>
          <Field label="Prénom(s)"><input style={inp} value={f.prenom} onChange={(e) => setF({ ...f, prenom: e.target.value })} /></Field>
          <Field label="Sexe"><select style={inp} value={f.sexe} onChange={(e) => setF({ ...f, sexe: e.target.value })}><option value="M">Masculin</option><option value="F">Féminin</option></select></Field>
          <Field label="Date de naissance"><input type="date" style={inp} value={f.naissance} onChange={(e) => setF({ ...f, naissance: e.target.value })} /></Field>
          <Field label="Nationalité"><input style={inp} value={f.nationalite} onChange={(e) => setF({ ...f, nationalite: e.target.value })} placeholder="CAF" /></Field>
          <Field label="Type de pièce"><select style={inp} value={f.pieceType} onChange={(e) => setF({ ...f, pieceType: e.target.value })}>{PIECES.map((o) => <option key={o}>{o}</option>)}</select></Field>
          <Field label="N° de pièce"><input style={inp} value={f.pieceNum} onChange={(e) => setF({ ...f, pieceNum: e.target.value })} /></Field>
          <Field label="Adresse"><input style={inp} value={f.adresse} onChange={(e) => setF({ ...f, adresse: e.target.value })} /></Field>
          <Field label="Ville"><select style={inp} value={f.ville} onChange={(e) => setF({ ...f, ville: e.target.value })}>{VILLES.map((o) => <option key={o}>{o}</option>)}</select></Field>
          <Field label="Date d'activation"><input type="date" style={inp} value={f.activation} onChange={(e) => setF({ ...f, activation: e.target.value })} /></Field>
          <Field label="IMEI"><input style={inp} value={f.imei} onChange={(e) => setF({ ...f, imei: e.target.value })} /></Field>
        </div>
        <button onClick={add} style={{ ...btn(C.navy), marginTop: 16 }}>Enregistrer et transmettre</button>
      </Panel>
    </div>
  );
}

export function OpSignalements({ signalements, setSignalements, subs, user, log, flash }) {
  const mine = signalements.filter((s) => s.operateur === user.operateur);
  const enAttente = mine.filter((s) => !s.accuse).length;
  const col = OP_COULEUR[user.operateur] || C.steel;
  const [resp, setResp] = useState({});

  const repondre = (s) => {
    const txt = (resp[s.id] !== undefined ? resp[s.id] : (s.observationOp || "")).trim();
    if (!txt) { flash("Saisissez une réponse.", "warn"); return; }
    setSignalements((p) => p.map((x) => x.id === s.id ? { ...x, observationOp: txt, observationOpDate: new Date().toLocaleString("fr-FR"), accuse: x.accuse || new Date().toLocaleString("fr-FR"), statut: x.statut === "Émis" ? "Pris en compte" : x.statut } : x));
    log("Signalement", "Réponse de l'opérateur au signalement sur " + s.numero + " (" + user.operateur + ")");
    flash("Réponse transmise à la police.");
  };

  const accuser = (s) => {
    setSignalements((p) => p.map((x) => x.id === s.id ? { ...x, accuse: new Date().toLocaleString("fr-FR"), statut: x.statut === "Émis" ? "Pris en compte" : x.statut } : x));
    log("Signalement", "Accusé de réception du signalement sur " + s.numero + " (" + user.operateur + ")");
    flash("Accusé de réception transmis à la police.");
  };
  const appliquer = (s) => {
    setSignalements((p) => p.map((x) => x.id === s.id ? { ...x, statut: "Appliqué", accuse: x.accuse || new Date().toLocaleString("fr-FR") } : x));
    log("Signalement", "Mesure appliquée sur " + s.numero + " — " + s.restriction + " (" + user.operateur + ")");
    flash("Mesure marquée comme appliquée.");
  };
  const attach = (s, e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = async () => {
      const data = await compressImage(r.result);
      const pj = { name: file.name, type: file.type, data, date: new Date().toLocaleString("fr-FR"), par: user.nom };
      setSignalements((p) => p.map((x) => x.id === s.id ? { ...x, piecesOp: [...(x.piecesOp || []), pj] } : x));
      log("Signalement", "Pièce jointe transmise à la police pour le signalement sur " + s.numero + " : " + file.name);
      flash("Pièce jointe transmise à la police.");
    };
    r.readAsDataURL(file);
    e.target.value = "";
  };
  const retirer = (s, i) => {
    setSignalements((p) => p.map((x) => x.id === s.id ? { ...x, piecesOp: (x.piecesOp || []).filter((_, k) => k !== i) } : x));
    log("Signalement", "Retrait d'une pièce jointe du signalement sur " + s.numero);
  };

  return (
    <div>
      <H title="Signalements reçus de la police" sub="Mesures de restriction demandées par les services de police sur vos abonnés" />
      <OpBanner user={user} />
      {enAttente > 0 && (
        <div style={{ background: C.softred, color: C.red, borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontWeight: 700, fontSize: 13.5 }}>
          ⚑ {enAttente} signalement(s) en attente d'accusé de réception.
        </div>
      )}
      <Panel title={"Signalements (" + mine.length + ")"}>
        {mine.length === 0 ? <Empty t="Aucun signalement reçu." /> : mine.map((s) => {
          const ab = subs.find((x) => x.numero === s.numero);
          return (
            <div key={s.id} style={{ border: "1px solid " + C.line, borderLeft: "5px solid " + (s.accuse ? C.green : C.red), borderRadius: 10, padding: "13px 16px", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "start", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 4 }}>
                    <span className="mono" style={{ fontWeight: 800, fontSize: 15 }}>{s.numero}</span>
                    {statutSigBadge(s.statut)}
                    {badge(s.restriction, C.softred, C.red)}
                  </div>
                  <div style={{ fontSize: 12.5, color: C.ink }}>{ab ? <b>{ab.nom} {ab.prenom}</b> : <span style={{ color: C.muted }}>Abonné non trouvé dans votre base</span>}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>Motif : {s.motif} · Réf. procédure : <span className="mono">{s.reference}</span></div>
                  <div style={{ fontSize: 11.5, color: C.muted }}>Émis le {s.date} par {s.auteur}{s.accuse ? " · Accusé le " + s.accuse : ""}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {!s.accuse && <button onClick={() => accuser(s)} style={btn(col)}>Accuser réception</button>}
                  {s.statut !== "Appliqué" && s.statut !== "Clôturé" && <button onClick={() => appliquer(s)} style={{ ...btn("#fff"), color: C.green, border: "1.5px solid " + C.softgreen }}>Marquer appliqué</button>}
                </div>
              </div>

              {s.observation && (
                <div style={{ marginTop: 10, background: C.softblue, borderRadius: 8, padding: "9px 12px" }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: C.steel, textTransform: "uppercase", letterSpacing: .4 }}>Observation de la police</div>
                  <div style={{ fontSize: 13, color: C.ink }}>{s.observation}</div>
                </div>
              )}

              <div style={{ marginTop: 10 }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: col, textTransform: "uppercase", letterSpacing: .4, marginBottom: 4 }}>Votre réponse à la police</div>
                <textarea
                  value={resp[s.id] !== undefined ? resp[s.id] : (s.observationOp || "")}
                  onChange={(e) => setResp((p) => ({ ...p, [s.id]: e.target.value }))}
                  placeholder="Répondre à l'observation / rendre compte de la mesure prise…"
                  style={{ ...inp, height: 60, resize: "vertical" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
                  <button onClick={() => repondre(s)} style={{ ...btn(col), fontSize: 12.5 }}>Enregistrer & transmettre la réponse</button>
                  {s.observationOp && <span style={{ fontSize: 11, color: C.green }}>✓ Réponse transmise{s.observationOpDate ? " le " + s.observationOpDate : ""}</span>}
                </div>
              </div>

              <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px dashed " + C.line }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase" }}>Pièces jointes transmises à la police ({(s.piecesOp || []).length})</div>
                  <label style={{ ...btn(C.navy), fontSize: 12.5, cursor: "pointer" }}>
                    ⬆ Importer un fichier
                    <input type="file" accept="application/pdf,image/*" onChange={(e) => attach(s, e)} style={{ display: "none" }} />
                  </label>
                </div>
                {(s.piecesOp || []).map((pj, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "1px solid " + C.softgray, fontSize: 12.5 }}>
                    <span style={{ color: col }}>▣</span>
                    <span style={{ flex: 1 }}>{pj.name} <span style={{ color: C.muted, fontSize: 11 }}>· {pj.date}</span></span>
                    <a href={pj.data} target="_blank" rel="noreferrer" style={{ color: C.steel, fontWeight: 700 }}>Consulter</a>
                    <a href={pj.data} download={pj.name} style={{ color: C.ink, fontWeight: 700 }}>Télécharger</a>
                    <button onClick={() => retirer(s, i)} style={{ background: "none", border: "none", color: C.red, fontWeight: 700 }}>Retirer</button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </Panel>
    </div>
  );
}

export function OpImport({ subs, setSubs, user, log, flash }) {
  const [batch, setBatch] = useState("");
  const run = () => {
    const lines = batch.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) { flash("Aucune ligne à importer.", "warn"); return; }
    const prefs = OP_PREFIXES[user.operateur];
    let rejets = 0, doublons = 0, acc = 0;
    const seen = new Set(subs.map((s) => normNum(s.numero)));
    const added = [];
    lines.forEach((l, i) => {
      const p = l.split(/[;,\t]/).map((x) => x.trim());
      if (p.length < 2) return;
      if (!/^\d{8}$/.test(normNum(p[0]))) { rejets++; return; }
      if (prefs && !prefs.includes(normNum(p[0]).slice(0, 2))) { rejets++; return; }
      if (seen.has(normNum(p[0]))) { doublons++; return; }
      seen.add(normNum(p[0]));
      added.push({ id: "a" + Date.now() + i, fiche: genFiche(subs, acc), numero: p[0], operateur: user.operateur, nom: (p[1] || "").toUpperCase(), prenom: p[2] || "", sexe: p[3] || "M", naissance: p[4] || "", pieceType: p[5] || "Non renseignée", pieceNum: p[6] || "—", adresse: p[7] || "", ville: p[8] || "Bangui", activation: p[9] || "", statut: "Actif", imei: p[10] || "—", enregistrement: new Date().toISOString().slice(0, 10), notes: "", saisiePar: user.operateur + " (import — " + user.nom + ")" });
      acc++;
    });
    setSubs((pr) => [...added, ...pr]);
    const extra = [rejets ? rejets + " rejeté(s) préfixe/format" : "", doublons ? doublons + " doublon(s)" : ""].filter(Boolean).join(" · ");
    log("Import", "Import par lot de " + acc + " abonné(s) par l'opérateur " + user.operateur + (extra ? " ; " + extra : ""));
    flash(acc + " abonné(s) importé(s)" + (extra ? " · " + extra : "") + "."); setBatch("");
  };
  return (
    <div>
      <H title="Importer des données d'abonnés" sub={"Versement en masse au format " + user.operateur} />
      <OpBanner user={user} />
      <Panel title="Import par lot">
        <div style={{ fontSize: 12.5, color: C.muted, marginBottom: 8 }}>
          Une ligne par abonné, champs séparés par « ;» dans l'ordre (l'opérateur est appliqué automatiquement) :<br />
          <span className="mono" style={{ fontSize: 11.5 }}>numéro ; nom ; prénom ; sexe ; naissance ; type_pièce ; n°_pièce ; adresse ; ville ; activation ; imei</span>
        </div>
        <textarea style={{ ...inp, height: 170, resize: "vertical", fontFamily: "'Consolas',monospace", fontSize: 12 }} value={batch} onChange={(e) => setBatch(e.target.value)}
          placeholder={"75 55 00 11 ; NGARO ; Paul ; M ; 1990-01-01 ; Carte Nationale d'Identité ; RCA-CNI-9999 ; Quartier Lakouanga ; Bangui ; 2024-01-01 ; 356000000000000"} />
        <button onClick={run} style={{ ...btn(C.green), marginTop: 12 }}>▼ Importer et transmettre le lot</button>
      </Panel>
    </div>
  );
}

export function OpActivite({ journal, user }) {
  const mine = journal.filter((j) => j.auteur === user.nom);
  return (
    <div>
      <H title="Mon activité" sub="Historique de vos connexions et déclarations" />
      <OpBanner user={user} />
      <Panel>
        {mine.length === 0 ? <Empty t="Aucune activité enregistrée." /> : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
            <thead><tr style={{ textAlign: "left", color: C.muted, fontSize: 11, textTransform: "uppercase" }}>
              <th style={th}>Horodatage</th><th style={th}>Type</th><th style={th}>Détail</th>
            </tr></thead>
            <tbody>
              {mine.map((j) => (
                <tr key={j.id} style={{ borderTop: "1px solid " + C.softgray }}>
                  <td style={{ ...td, whiteSpace: "nowrap" }} className="mono">{j.date}</td>
                  <td style={td}><span style={{ fontWeight: 700, color: C.steel, fontSize: 12 }}>{j.type}</span></td>
                  <td style={td}>{j.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
    </div>
  );
}
