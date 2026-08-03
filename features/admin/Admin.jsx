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
import React, { useState, useMemo, useEffect, useRef } from "react";

function PermChecks({ keys, selected, onToggle }) {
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
}

export function Admin({ users, setUsers, log, flash, resetData }) {
  const defPerms = (dep, role) => estOperateur(dep) ? [...OP_PERMS] : [...PERM[role]];
  const [f, setF] = useState({ login: "", password: "", nom: "", grade: "", role: "OPJ", departement: DEPARTEMENTS_POLICE[0], perms: [...PERM.OPJ] });
  const opDep = estOperateur(f.departement);
  const keys = opDep ? OP_PERMS : POLICE_PERMS;
  const setDep = (dep) => setF({ ...f, departement: dep, perms: defPerms(dep, f.role) });
  const setRole = (role) => setF({ ...f, role, perms: defPerms(f.departement, role) });
  const togglePerm = (k) => setF({ ...f, perms: f.perms.includes(k) ? f.perms.filter((x) => x !== k) : [...f.perms, k] });

  const [editId, setEditId] = useState(null);
  const [editPerms, setEditPerms] = useState([]);
  const openEdit = (u) => { if (editId === u.id) { setEditId(null); return; } setEditId(u.id); setEditPerms([...(u.perms || PERM[u.role])]); };
  const toggleEdit = (k) => setEditPerms((p) => p.includes(k) ? p.filter((x) => x !== k) : [...p, k]);
  const saveEdit = (u) => { setUsers((p) => p.map((x) => x.id === u.id ? { ...x, perms: editPerms } : x)); log("Administration", "Modification des autorisations de « " + u.login + " » (" + editPerms.length + " droit(s))"); flash("Autorisations mises à jour."); setEditId(null); };

  const add = () => {
    if (!f.login.trim() || !f.nom.trim() || !f.password.trim()) { flash("Identifiant, mot de passe et nom requis.", "warn"); return; }
    if (users.some((u) => u.login.toLowerCase() === f.login.trim().toLowerCase() && u.departement === f.departement)) { flash("Cet identifiant existe déjà dans ce département.", "warn"); return; }
    const pe = pwdError(f.password); if (pe) { flash(pe, "warn"); return; }
    const role = opDep ? "OPERATEUR" : f.role;
    const u = { id: "u" + Date.now(), login: f.login.trim(), pwdHash: hashPwd(f.password), nom: f.nom, grade: f.grade || (opDep ? "Correspondant opérateur" : ""), role, departement: f.departement, perms: [...f.perms], actif: true };
    if (opDep) u.operateur = f.departement;
    setUsers((p) => [...p, u]); log("Administration", "Création du compte « " + f.login + " » — " + ROLES[role].label + " · " + f.departement + " (" + f.perms.length + " droit(s))");
    flash("Compte créé."); setF({ login: "", password: "", nom: "", grade: "", role: "OPJ", departement: DEPARTEMENTS_POLICE[0], perms: [...PERM.OPJ] });
  };
  const toggle = (u) => { if (u.actif && !window.confirm("Désactiver le compte « " + u.login + " » ? L'utilisateur ne pourra plus se connecter.")) return; setUsers((p) => p.map((x) => x.id === u.id ? { ...x, actif: !x.actif } : x)); log("Administration", (u.actif ? "Désactivation" : "Activation") + " du compte « " + u.login + " »"); };

  return (
    <div>
      <H title="Administration des comptes" sub="Création des comptes et attribution des autorisations d'accès"
        action={<button onClick={resetData} style={{ ...btn("#fff"), color: C.red, border: "1.5px solid " + C.softred }}>⟲ Réinitialiser les données</button>} />
      <Panel title="Créer un compte" style={{ marginBottom: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
          <Field label="Département / Opérateur">
            <select style={inp} value={f.departement} onChange={(e) => setDep(e.target.value)}>
              <optgroup label="Services de police">{DEPARTEMENTS_POLICE.map((d) => <option key={d} value={d}>{d}</option>)}</optgroup>
              <optgroup label="Opérateurs télécoms">{OPERATEURS.map((o) => <option key={o} value={o}>{o}</option>)}</optgroup>
            </select>
          </Field>
          <Field label="Rôle">
            {opDep ? <input style={{ ...inp, background: C.softgray, color: C.muted }} value="Opérateur télécom" disabled />
              : <select style={inp} value={f.role} onChange={(e) => setRole(e.target.value)}>{["ADMIN", "OPJ", "CONSULT"].map((k) => <option key={k} value={k}>{ROLES[k].label}</option>)}</select>}
          </Field>
          <Field label="Grade / fonction"><input style={inp} value={f.grade} onChange={(e) => setF({ ...f, grade: e.target.value })} placeholder={opDep ? "Correspondant opérateur" : "Officier de Police…"} /></Field>
          <Field label="Nom & prénom"><input style={inp} value={f.nom} onChange={(e) => setF({ ...f, nom: e.target.value })} /></Field>
          <Field label="Identifiant"><input style={inp} value={f.login} onChange={(e) => setF({ ...f, login: e.target.value })} /></Field>
          <Field label="Mot de passe (min. 8 car., lettres + chiffres)"><input style={inp} type="text" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} placeholder="Mot de passe initial" /></Field>
        </div>
        <div style={{ marginTop: 14, background: C.softgray, borderRadius: 9, padding: "12px 14px" }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, textTransform: "uppercase", marginBottom: 8 }}>Autorisations accordées</div>
          <PermChecks keys={keys} selected={f.perms} onToggle={togglePerm} />
        </div>
        {opDep && <div style={{ marginTop: 10, background: C.softblue, color: C.steel, padding: "8px 11px", borderRadius: 7, fontSize: 12 }}>Compte de l'espace opérateur <b>{f.departement}</b>. Décochez « Agences & sous-comptes » pour un simple agent sans droit de gestion.</div>}
        <button onClick={add} style={{ ...btn(C.navy), marginTop: 14 }}>Créer le compte</button>
      </Panel>
      <Panel title={"Comptes (" + users.length + ")"}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead><tr style={{ textAlign: "left", color: C.muted, fontSize: 11.5, textTransform: "uppercase" }}>
            <th style={th}>Identifiant</th><th style={th}>Nom</th><th style={th}>Rôle</th><th style={th}>Département / Opérateur</th><th style={th}>Droits</th><th style={th}>État</th><th style={th}></th>
          </tr></thead>
          <tbody>
            {users.map((u) => {
              const pk = estOperateur(u.departement) ? OP_PERMS : POLICE_PERMS;
              const up = u.perms || PERM[u.role];
              return (
                <React.Fragment key={u.id}>
                  <tr style={{ borderTop: "1px solid " + C.softgray }}>
                    <td style={td}><span className="mono">{u.login}</span></td>
                    <td style={td}>{u.nom}<div style={{ fontSize: 11, color: C.muted }}>{u.grade}{u.agence ? " · " + u.agence : ""}</div></td>
                    <td style={td}>{u.role === "OPERATEUR" ? badge(ROLES[u.role].label, C.softamber, C.amber) : badge(ROLES[u.role].label, C.softblue, C.steel)}</td>
                    <td style={{ ...td, fontSize: 12 }}>{u.departement}</td>
                    <td style={td}><span className="mono" style={{ fontWeight: 700 }}>{up.length}</span></td>
                    <td style={td}>{u.actif ? badge("Actif", C.softgreen, C.green) : badge("Désactivé", C.softred, C.red)}</td>
                    <td style={{ ...td, whiteSpace: "nowrap" }}>
                      <button onClick={() => openEdit(u)} style={{ ...btn(editId === u.id ? C.steel : "#fff"), color: editId === u.id ? "#fff" : C.steel, border: "1.5px solid " + C.line, padding: "5px 10px", marginRight: 6 }}>Autorisations</button>
                      <button onClick={() => toggle(u)} style={{ ...btn("#fff"), color: C.ink, border: "1.5px solid " + C.line, padding: "5px 10px" }}>{u.actif ? "Désactiver" : "Activer"}</button>
                    </td>
                  </tr>
                  {editId === u.id && (
                    <tr style={{ background: C.softgray }}>
                      <td colSpan={7} style={{ padding: "14px 16px" }}>
                        <div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, textTransform: "uppercase", marginBottom: 8 }}>Autorisations de « {u.login} »</div>
                        <PermChecks keys={pk} selected={editPerms} onToggle={toggleEdit} />
                        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                          <button onClick={() => saveEdit(u)} style={btn(C.navy)}>Enregistrer les autorisations</button>
                          <button onClick={() => setEditId(null)} style={{ ...btn("#fff"), color: C.ink, border: "1.5px solid " + C.line }}>Annuler</button>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

export default Admin;
