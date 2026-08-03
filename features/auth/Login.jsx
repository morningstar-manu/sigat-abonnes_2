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

export function Login({ users, onLogin }) {
  const [categorie, setCategorie] = useState(""); // "" | "POLICE" | "OPERATEUR"
  const [dep, setDep] = useState("");
  const [login, setLogin] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const [showDemo, setShowDemo] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [now, setNow] = useState(Date.now());
  const MAX_TRIES = 5, LOCK_MS = 30000;

  useEffect(() => {
    if (lockUntil <= Date.now()) return;
    const id = setInterval(() => {
      if (Date.now() >= lockUntil) { setLockUntil(0); setAttempts(0); setErr(""); setNow(Date.now()); }
      else setNow(Date.now());
    }, 500);
    return () => clearInterval(id);
  }, [lockUntil]);
  const locked = lockUntil > now;
  const remaining = Math.max(0, Math.ceil((lockUntil - now) / 1000));

  const isOp = categorie === "OPERATEUR";
  const accent = isOp ? (OP_COULEUR[dep] || C.steel) : C.navy;
  const options = isOp ? OPERATEURS : DEPARTEMENTS_POLICE;

  const choisir = (cat) => { setCategorie(cat); setDep(""); setLogin(""); setPwd(""); setErr(""); };
  const retour = () => { setCategorie(""); setDep(""); setLogin(""); setPwd(""); setErr(""); };

  const submit = () => {
    if (locked) { setErr("Trop de tentatives. Réessayez dans " + remaining + " s."); return; }
    if (!dep) { setErr(isOp ? "Sélectionnez votre opérateur." : "Sélectionnez votre département."); return; }
    if (!login.trim() || !pwd) { setErr("Identifiant et mot de passe requis."); return; }
    const u = users.find((x) => x.departement === dep && x.login.toLowerCase() === login.trim().toLowerCase() && x.pwdHash === hashPwd(pwd));
    if (!u) {
      const a = attempts + 1; setAttempts(a);
      if (a >= MAX_TRIES) { setLockUntil(Date.now() + LOCK_MS); setNow(Date.now()); setErr("Compte temporairement bloqué après " + MAX_TRIES + " tentatives. Attendez " + (LOCK_MS / 1000) + " s."); }
      else setErr("Identifiant, mot de passe ou " + (isOp ? "opérateur" : "département") + " incorrect. (tentative " + a + "/" + MAX_TRIES + ")");
      return;
    }
    if (!u.actif) { setErr("Ce compte est désactivé. Contactez l'administrateur."); return; }
    setAttempts(0); setLockUntil(0);
    onLogin(u);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI',system-ui,sans-serif", minHeight: "100vh", background: "linear-gradient(135deg," + C.navy + " 0%," + C.ink + " 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "min(460px,94vw)", background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 24px 70px rgba(0,0,0,.45)" }}>
        <FlagBand h={5} />
        <div style={{ padding: "22px 26px 6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Embleme size={74} />
            <div style={{ flex: 1, textAlign: "center", minWidth: 0 }}>
              <div style={{ fontSize: 11, letterSpacing: 1.4, color: C.muted }}>RÉPUBLIQUE CENTRAFRICAINE</div>
              <div style={{ fontSize: 10, letterSpacing: .6, color: C.muted, fontStyle: "italic" }}>Unité · Dignité · Travail</div>
              <div style={{ fontSize: 10.5, letterSpacing: .6, color: C.muted }}>Ministère de la Sécurité Publique</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: C.navy, letterSpacing: 1, marginTop: 2 }}>SIGAT</div>
              <div style={{ fontSize: 11.5, color: C.steel, fontWeight: 600 }}>Système Intégré de Gestion des Abonnés Télécoms</div>
            </div>
            <LogoPolice size={66} />
          </div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 8, textAlign: "center" }}>Police Nationale · Opérateurs télécoms partenaires</div>
        </div>

        {/* ÉTAPE 1 — Catégorie */}
        {!categorie && (
          <div style={{ padding: "18px 34px 28px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: C.ink, textAlign: "center", marginBottom: 4 }}>Étape 1 / 2 — Choisissez votre profil d'accès</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14, marginTop: 14 }}>
              <button onClick={() => choisir("POLICE")} style={{ background: "#fff", border: "2px solid " + C.line, borderRadius: 12, padding: "22px 12px", cursor: "pointer", textAlign: "center", transition: ".15s" }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = C.navy; e.currentTarget.style.background = C.softblue; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = C.line; e.currentTarget.style.background = "#fff"; }}>
                <div style={{ marginBottom: 6, display: "flex", justifyContent: "center" }}><LogoPolice size={52} /></div>
                <div style={{ fontWeight: 800, color: C.navy, fontSize: 15 }}>POLICE</div>
                <div style={{ fontSize: 11.5, color: C.muted, marginTop: 3 }}>Personnel des services de police</div>
              </button>
              <button onClick={() => choisir("OPERATEUR")} style={{ background: "#fff", border: "2px solid " + C.line, borderRadius: 12, padding: "22px 12px", cursor: "pointer", textAlign: "center", transition: ".15s" }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = C.steel; e.currentTarget.style.background = C.softblue; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = C.line; e.currentTarget.style.background = "#fff"; }}>
                <div style={{ fontSize: 34, marginBottom: 6 }}>📡</div>
                <div style={{ fontWeight: 800, color: C.steel, fontSize: 15 }}>OPÉRATEUR</div>
                <div style={{ fontSize: 11.5, color: C.muted, marginTop: 3 }}>Opérateur télécom partenaire</div>
              </button>
            </div>
            <div style={{ fontSize: 10.5, color: C.muted, textAlign: "center", marginTop: 18 }}>Accès réservé aux personnels et partenaires habilités. Toute connexion est enregistrée et horodatée.</div>
          </div>
        )}

        {/* ÉTAPE 2 — Département / Opérateur + identifiants */}
        {categorie && (
          <div style={{ padding: "14px 34px 26px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <button onClick={retour} style={{ background: "none", border: "none", color: C.steel, fontSize: 12.5, fontWeight: 700, cursor: "pointer" }}>← Retour</button>
              <span style={{ marginLeft: "auto", fontSize: 11.5, fontWeight: 800, color: accent, padding: "3px 10px", background: isOp ? C.softblue : C.softblue, borderRadius: 20 }}>
                {isOp ? "📡 OPÉRATEUR" : "🛡️ POLICE"}
              </span>
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: C.ink, marginBottom: 8 }}>Étape 2 / 2 — {isOp ? "Sélectionnez l'opérateur et identifiez-vous" : "Sélectionnez le département et identifiez-vous"}</div>
            <Field label={isOp ? "Opérateur télécom" : "Département / Service de police"}>
              <select style={inp} value={dep} onChange={(e) => { setDep(e.target.value); setErr(""); }}>
                <option value="">— Sélectionner —</option>
                {options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </Field>
            {isOp && dep && (
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10, padding: "8px 12px", borderRadius: 9, background: (OP_COULEUR[dep] || C.steel) + "14", border: "1px solid " + (OP_COULEUR[dep] || C.steel) + "44" }}>
                <OperateurLogo op={dep} size={40} />
                <div style={{ fontWeight: 700, color: OP_COULEUR[dep] || C.steel, fontSize: 13.5 }}>{dep}</div>
              </div>
            )}
            <div style={{ marginTop: 10 }}><Field label="Identifiant">
              <input style={inp} value={login} onChange={(e) => { setLogin(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && submit()} placeholder="Identifiant" autoComplete="username" />
            </Field></div>
            <div style={{ marginTop: 10 }}><Field label="Mot de passe">
              <input style={inp} type="password" value={pwd} onChange={(e) => { setPwd(e.target.value); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && submit()} placeholder="••••••••" autoComplete="current-password" />
            </Field></div>
            {err && <div style={{ background: C.softred, color: C.red, padding: "8px 11px", borderRadius: 7, fontSize: 12.5, fontWeight: 600, marginTop: 12 }}>{err}</div>}
            <button onClick={submit} disabled={locked} style={{ width: "100%", padding: "12px", marginTop: 14, background: locked ? "#9aa6b8" : accent, color: "#fff", border: "none", borderRadius: 9, fontSize: 14.5, fontWeight: 700, cursor: locked ? "default" : "pointer" }}>
              {locked ? "Bloqué — " + remaining + " s" : "Se connecter"}
            </button>
            <div style={{ textAlign: "center", marginTop: 12 }}>
              <button onClick={() => setShowDemo((v) => !v)} style={{ background: "none", border: "none", color: C.steel, fontSize: 11.5, textDecoration: "underline", cursor: "pointer" }}>
                {showDemo ? "Masquer" : "Afficher"} les identifiants de démonstration
              </button>
            </div>
            {showDemo && (
              <div style={{ marginTop: 8, background: C.softgray, borderRadius: 8, padding: "10px 12px", fontSize: 11.5, color: C.ink }}>
                {isOp ? (<>
                  <div style={{ fontWeight: 700, marginBottom: 4, color: C.muted }}>OPÉRATEURS</div>
                  <div className="mono">orange / orange123 — Orange Centrafrique</div>
                  <div className="mono">telecel / telecel123 — Telecel Centrafrique</div>
                  <div className="mono">moov / moov123 — Moov Africa RCA</div>
                </>) : (<>
                  <div style={{ fontWeight: 700, marginBottom: 4, color: C.muted }}>POLICE</div>
                  <div className="mono">admin / admin123 — DPJ (Administrateur)</div>
                  <div className="mono">opj / opj123 — DPJ (OPJ)</div>
                  <div className="mono">consult / consult123 — Cellule d'Analyse (Consultation)</div>
                </>)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
