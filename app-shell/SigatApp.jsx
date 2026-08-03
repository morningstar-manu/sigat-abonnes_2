"use client";

import { useState, useEffect, useRef } from "react";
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

export default function SigatApp() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("dash");
  const [subs, setSubs] = useState(seedAb);
  const [reqs, setReqs] = useState(seedRq);
  const [signalements, setSignalements] = useState(seedSig);
  const [users, setUsers] = useState(SEED_USERS);
  const [agences, setAgences] = useState(() => ([
    { id: "ag1", operateur: "Orange Centrafrique", nom: "Agence Bangui-Centre", ville: "Bangui" },
    { id: "ag2", operateur: "Orange Centrafrique", nom: "Agence Berbérati", ville: "Berbérati" },
    { id: "ag3", operateur: "Telecel Centrafrique", nom: "Agence Km5", ville: "Bangui" },
  ]));
  const [journal, setJournal] = useState(seedJournal);
  const [watch, setWatch] = useState(() => ({ "75 12 44 08": "Objet d'une information judiciaire en cours (PROC/2026/1187)." }));
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);
  const [notifs, setNotifs] = useState([]);
  const [showNotif, setShowNotif] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // ---- Mode hors ligne & synchronisation (pour agences éloignées) ----
  const [online, setOnline] = useState(typeof navigator !== "undefined" ? navigator.onLine : true);
  const [forceOffline, setForceOffline] = useState(false);
  const effOnline = online && !forceOffline;
  const [pending, setPending] = useState(0);
  const [lastSync, setLastSync] = useState("—");
  const [syncing, setSyncing] = useState(false);
  const armed = useRef(false);
  const quotaWarned = useRef(false);

  useEffect(() => {
    const up = () => setOnline(true), down = () => setOnline(false);
    window.addEventListener("online", up); window.addEventListener("offline", down);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", down); };
  }, []);

  const doSync = () => {
    if (!effOnline) { flash("Impossible de synchroniser : appareil hors ligne.", "warn"); return; }
    if (syncing) return;
    setSyncing(true);
    setTimeout(() => {
      const nb = pending;
      setPending(0); setLastSync(new Date().toLocaleString("fr-FR")); setSyncing(false);
      log("Synchronisation", "Synchronisation avec le serveur central — " + nb + " modification(s) locale(s) transmise(s)");
      flash(nb > 0 ? "Synchronisation terminée — " + nb + " modification(s) transmise(s)." : "Déjà à jour avec le serveur.");
    }, 1200);
  };

  // Persistance (stockage d'artefact si disponible ; sinon repli en mémoire)
  useEffect(() => {
    let done = false;
    (async () => {
      try {
        if (typeof window !== "undefined" && window.storage) {
          const r = await window.storage.get("sigat:data");
          if (r && r.value) {
            const d = JSON.parse(r.value);
            if (d.subs) setSubs(d.subs);
            if (d.reqs) setReqs(d.reqs);
            if (d.signalements) setSignalements(d.signalements);
            if (d.users) setUsers(d.users);
            if (d.agences) setAgences(d.agences);
            if (d.watch) setWatch(d.watch);
            if (d.journal) setJournal(d.journal);
          }
        }
      } catch (e) { /* stockage indisponible → repli en mémoire */ }
      done = true; setHydrated(true);
    })();
    const t = setTimeout(() => { if (!done) setHydrated(true); }, 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    (async () => {
      const payload = JSON.stringify({ subs, reqs, signalements, users, agences, watch, journal });
      if (payload.length > 4600000 && !quotaWarned.current) { quotaWarned.current = true; flash("Stockage local presque saturé — archivez ou réinitialisez d'anciennes données pour continuer à enregistrer.", "warn"); }
      if (payload.length < 4600000) quotaWarned.current = false;
      try {
        if (typeof window !== "undefined" && window.storage) await window.storage.set("sigat:data", payload);
      } catch (e) {
        flash("Échec d'enregistrement local (stockage saturé) — les dernières modifications ne sont pas persistées.", "warn");
      }
    })();
  }, [hydrated, subs, reqs, signalements, users, agences, watch, journal]);

  // Comptage des modifications locales effectuées hors ligne
  useEffect(() => {
    if (!hydrated) return;
    if (!armed.current) { armed.current = true; return; }
    if (!effOnline) setPending((n) => n + 1);
  }, [subs, reqs, signalements, users, agences, watch]);

  // Synchronisation automatique au retour du réseau
  useEffect(() => {
    if (hydrated && effOnline && pending > 0 && !syncing) doSync();
    // eslint-disable-next-line
  }, [effOnline]);

  const resetData = async () => {
    if (!window.confirm("Réinitialiser toutes les données de démonstration ? Les saisies enregistrées seront perdues.")) return;
    try { if (window.storage) await window.storage.delete("sigat:data"); } catch (e) {}
    setSubs(seedAb()); setReqs(seedRq()); setSignalements(seedSig()); setUsers(SEED_USERS); setJournal(seedJournal());
    setAgences([
      { id: "ag1", operateur: "Orange Centrafrique", nom: "Agence Bangui-Centre", ville: "Bangui" },
      { id: "ag2", operateur: "Orange Centrafrique", nom: "Agence Berbérati", ville: "Berbérati" },
      { id: "ag3", operateur: "Telecel Centrafrique", nom: "Agence Km5", ville: "Bangui" },
    ]);
    setWatch({ "75 12 44 08": "Objet d'une information judiciaire en cours (PROC/2026/1187)." });
    flash("Données réinitialisées.");
  };

  const log = (type, detail) => {
    setJournal((j) => [{
      id: "j" + Date.now() + Math.random().toString(36).slice(2, 6),
      date: new Date().toLocaleString("fr-FR"),
      auteur: user ? user.nom : "—", role: user ? ROLES[user.role].label : "—",
      compte: user ? user.login : "—", departement: user ? (user.departement + (user.agence ? " / " + user.agence : "")) : "—",
      type, detail,
    }, ...j]);
  };
  const flash = (msg, kind = "ok") => { setToast({ msg, kind }); setTimeout(() => setToast(null), 3200); };

  const can = (v) => user && (user.perms || PERM[user.role]).includes(v);

  const login = (u) => {
    const perms = u.perms || PERM[u.role];
    const pref = u.role === "OPERATEUR" ? "op_abonnes" : "dash";
    const first = perms.includes(pref) ? pref : (perms[0] || "dash");
    setUser(u); setView(first);
    setJournal((j) => [{ id: "j" + Date.now(), date: new Date().toLocaleString("fr-FR"), auteur: u.nom, role: ROLES[u.role].label, compte: u.login, departement: u.departement + (u.agence ? " / " + u.agence : ""), type: "Connexion", detail: "Ouverture de session — " + u.departement + (u.agence ? " / " + u.agence : "") }, ...j]);
  };
  const logout = () => { log("Déconnexion", "Fermeture de session"); setUser(null); setView("dash"); setSelected(null); };

  // Expiration de session sur inactivité (15 min)
  const lastActivity = useRef(Date.now());
  useEffect(() => {
    if (!user) return;
    const IDLE_MS = 15 * 60 * 1000;
    const bump = () => { lastActivity.current = Date.now(); };
    const evs = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    evs.forEach((e) => window.addEventListener(e, bump));
    const id = setInterval(() => {
      if (Date.now() - lastActivity.current > IDLE_MS) {
        log("Déconnexion", "Session fermée automatiquement après inactivité");
        setUser(null); setView("dash"); setSelected(null);
        flash("Session expirée après 15 minutes d'inactivité.", "warn");
      }
    }, 30000);
    return () => { evs.forEach((e) => window.removeEventListener(e, bump)); clearInterval(id); };
    // eslint-disable-next-line
  }, [user]);

  const openSub = (s) => {
    setSelected(s); setView("fiche");
    log("Consultation", "Fiche " + s.fiche + " — " + s.nom + " " + s.prenom + " (" + s.numero + ")");
    if (watch[s.numero]) {
      const n = { id: "n" + Date.now(), num: s.numero, nom: s.nom + " " + s.prenom, motif: watch[s.numero], date: new Date().toLocaleString("fr-FR") };
      setNotifs((x) => [n, ...x]);
      flash("⚠ Abonné sous surveillance consulté : " + s.numero, "warn");
    }
  };

  if (!hydrated) return (
    <div style={{ fontFamily: "'Segoe UI',system-ui,sans-serif", minHeight: "100vh", background: "linear-gradient(135deg," + C.navy + " 0%," + C.ink + " 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
      <div style={{ textAlign: "center" }}>
        <Embleme size={64} />
        <div style={{ marginTop: 12, fontWeight: 800, letterSpacing: 1 }}>SIGAT</div>
        <div style={{ fontSize: 12, opacity: .8 }}>Chargement des données…</div>
      </div>
    </div>
  );
  if (!user) return <Login users={users} onLogin={login} />;

  const isOp = user.role === "OPERATEUR";
  const NAV = (isOp ? [
    ["op_abonnes", "Mes abonnés", "▤"],
    ["op_saisie", "Enregistrer un abonné", "＋"],
    ["op_import", "Importer des données", "▼"],
    ["op_signalements", "Signalements police", "⚑"],
    ["op_agences", "Agences & sous-comptes", "⚙"],
    ["op_activite", "Mon activité", "≣"],
  ] : [
    ["dash", "Tableau de bord", "▤"],
    ["recherche", "Recherche / Identification", "⌕"],
    ["requisitions", "Réquisitions", "▤"],
    ["signalements", "Signalements & restrictions", "⚑"],
    ["import", "Import opérateur", "▼"],
    ["surveillance", "Surveillance", "◎"],
    ["journal", "Journal d'audit", "≣"],
    ["rapports", "Rapports", "▦"],
    ["admin", "Administration", "⚙"],
  ]).filter(([k]) => can(k));
  const opCol = isOp ? (OP_COULEUR[user.operateur] || C.steel) : C.steel;
  const sideBg = isOp ? opCol : C.ink;
  const sideText = isOp ? "rgba(255,255,255,.9)" : "#cfd8e6";
  const sideActiveBg = isOp ? "rgba(0,0,0,.24)" : C.steel;
  const sideBorder = isOp ? "rgba(255,255,255,.25)" : "#22304a";
  const sideMuted = isOp ? "rgba(255,255,255,.8)" : "#7d8aa0";
  const navBadges = isOp
    ? { op_signalements: signalements.filter((s) => s.operateur === user.operateur && !s.accuse).length }
    : { signalements: signalements.filter((s) => s.accuse && s.statut !== "Clôturé").length };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: C.bg, minHeight: "100vh", color: C.ink }}>
      <style>{`
        *{box-sizing:border-box}
        .wm{position:relative}
        .wm::before{content:"POLICE NATIONALE — RCA";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
          font-size:46px;font-weight:800;color:rgba(11,37,69,.035);transform:rotate(-22deg);pointer-events:none;letter-spacing:6px;z-index:0}
        .row:hover{background:${C.softgray}!important}
        :focus-visible{outline:2px solid ${C.yellow};outline-offset:1px;border-radius:4px}
        .hamburger{display:none}
        .backdrop{display:none}
        @media(max-width:860px){
          .sidebar{position:fixed!important;left:0;top:0;height:100vh!important;z-index:60;transform:translateX(-100%);transition:transform .25s ease;box-shadow:2px 0 24px rgba(0,0,0,.4)}
          .sidebar.open{transform:translateX(0)}
          .hamburger{display:inline-flex!important;align-items:center}
          .backdrop{display:block}
          table{display:block;overflow-x:auto;white-space:nowrap;-webkit-overflow-scrolling:touch}
        }
        .navi{cursor:pointer;transition:.12s}
        .navi:hover{background:${C.navy2}}
        button{cursor:pointer;font-family:inherit}
        input,select,textarea{font-family:inherit}
        .mono{font-family:'Consolas','Courier New',monospace}
        ::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:#c4cede;border-radius:6px}
        @media print{.noprint{display:none!important}}
      `}</style>

      {/* HEADER */}
      <FlagBand />
      <header style={{ background: C.navy, color: "#fff", padding: "10px 20px", display: "flex", alignItems: "center", gap: 14 }}>
        <button className="hamburger noprint" onClick={() => setNavOpen(true)} aria-label="Ouvrir le menu" style={{ display: "none", background: "transparent", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}>☰</button>
        <Embleme size={48} />
        <div style={{ flex: 1, textAlign: "center", lineHeight: 1.2, minWidth: 0 }}>
          <div style={{ fontSize: 11, letterSpacing: 1.4, opacity: .85 }}>RÉPUBLIQUE CENTRAFRICAINE</div>
          <div style={{ fontSize: 10, letterSpacing: 1, opacity: .8, fontStyle: "italic" }}>Unité · Dignité · Travail</div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: .5, marginTop: 1 }}>SIGAT</div>
          <div style={{ fontSize: 11, opacity: .8 }}>Gestion des Abonnés Télécoms</div>
          <div style={{ fontSize: 11, opacity: .8 }}>{isOp ? "Espace opérateur sécurisé — " + user.operateur + " · Transmission à la Police Nationale" : "Ministère de la Sécurité Publique — Police Nationale"}</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          {!isOp && (<div style={{ position: "relative" }} className="noprint">
            <button onClick={() => setShowNotif((v) => !v)} aria-label="Alertes de surveillance" style={{ background: "transparent", border: "none", color: "#fff", fontSize: 22, position: "relative" }}>
              ◔
              {notifs.length > 0 && <span style={{ position: "absolute", top: -4, right: -6, background: C.red, color: "#fff", fontSize: 10, fontWeight: 800, borderRadius: 10, padding: "0 5px" }}>{notifs.length}</span>}
            </button>
            {showNotif && (
              <div style={{ position: "absolute", right: 0, top: 34, width: 320, background: "#fff", color: C.ink, borderRadius: 10, boxShadow: "0 12px 34px rgba(0,0,0,.28)", zIndex: 50, overflow: "hidden" }}>
                <div style={{ padding: "10px 14px", fontWeight: 700, borderBottom: "1px solid " + C.line, display: "flex", justifyContent: "space-between" }}>
                  <span>Alertes de surveillance</span>
                  {notifs.length > 0 && <button onClick={() => setNotifs([])} style={{ border: "none", background: "none", color: C.steel, fontSize: 12 }}>Tout effacer</button>}
                </div>
                <div style={{ maxHeight: 300, overflow: "auto" }}>
                  {notifs.length === 0 ? <div style={{ padding: 18, color: C.muted, fontSize: 13 }}>Aucune alerte.</div> :
                    notifs.map((n) => (
                      <div key={n.id} style={{ padding: "10px 14px", borderBottom: "1px solid " + C.softgray, fontSize: 12.5 }}>
                        <div style={{ fontWeight: 700, color: C.red }}>⚠ {n.num} — {n.nom}</div>
                        <div style={{ color: C.muted }}>{n.motif}</div>
                        <div style={{ color: "#9aa6b8", fontSize: 11, marginTop: 2 }}>{n.date}</div>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>)}
          {isOp ? <OperateurLogo op={user.operateur} size={46} chip /> : <LogoPolice size={46} chip />}
        </div>
      </header>

      {!effOnline && (
        <div className="noprint" style={{ background: "#7A1F12", color: "#fff", textAlign: "center", fontSize: 12.5, fontWeight: 700, padding: "6px 10px" }}>
          ✈ Mode hors ligne — les saisies sont enregistrées localement et seront synchronisées au retour du réseau{pending > 0 ? " (" + pending + " modification(s) en attente)" : ""}.
        </div>
      )}

      <div style={{ display: "flex", minHeight: "calc(100vh - 70px)" }}>
        {navOpen && <div className="backdrop noprint" onClick={() => setNavOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", zIndex: 55 }} />}
        {/* SIDEBAR */}
        <nav className={"noprint sidebar" + (navOpen ? " open" : "")} style={{ width: 236, background: sideBg, color: sideText, padding: "12px 0", flexShrink: 0, display: "flex", flexDirection: "column", position: "sticky", top: 0, alignSelf: "flex-start", height: "100vh", overflowY: "auto" }}>
          {NAV.map(([k, lab, ic]) => (
            <div key={k} className="navi" role="button" tabIndex={0} onClick={() => { setView(k); setSelected(null); setNavOpen(false); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setView(k); setSelected(null); setNavOpen(false); } }}
              style={{ padding: "11px 20px", display: "flex", alignItems: "center", gap: 11, fontSize: 13.5, fontWeight: view === k ? 700 : 500, color: view === k ? "#fff" : sideText, background: view === k ? sideActiveBg : "transparent", borderLeft: view === k ? "4px solid " + C.yellow : "4px solid transparent" }}>
              <span style={{ width: 18, textAlign: "center", opacity: .9 }}>{ic}</span>{lab}
              {navBadges[k] ? <span style={{ marginLeft: "auto", background: isOp ? "rgba(0,0,0,.35)" : C.red, color: "#fff", fontSize: 10, fontWeight: 800, borderRadius: 10, padding: "1px 6px" }}>{navBadges[k]}</span> : null}
            </div>
          ))}
          <div style={{ marginTop: 20, padding: "14px 20px", fontSize: 11, color: sideMuted, borderTop: "1px solid " + sideBorder }}>
            {isOp ? (<>
              <div style={{ marginBottom: 6 }}>Opérateur : <b style={{ color: "#fff" }}>{user.operateur}</b></div>
              <div>Vos abonnés : <b style={{ color: "#fff" }}>{subs.filter((s) => s.operateur === user.operateur && (!user.agence || s.agence === user.agence)).length}</b></div>
            </>) : (<>
              <div style={{ marginBottom: 6 }}>Base : <b style={{ color: "#cfd8e6" }}>{subs.length}</b> abonnés</div>
              <div style={{ marginBottom: 6 }}>Réquisitions : <b style={{ color: "#cfd8e6" }}>{reqs.length}</b></div>
              <div>Sous surveillance : <b style={{ color: C.yellow }}>{Object.keys(watch).length}</b></div>
            </>)}
          </div>
          <div style={{ marginTop: "auto", padding: "12px 16px", borderTop: "1px solid " + sideBorder }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
              <span style={{ width: 9, height: 9, borderRadius: 9, background: effOnline ? "#3ddc84" : "#ff6b6b", boxShadow: "0 0 6px " + (effOnline ? "#3ddc84" : "#ff6b6b") }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>{effOnline ? "En ligne" : "Hors ligne"}</span>
              {pending > 0 && <span style={{ marginLeft: "auto", background: C.yellow, color: C.ink, fontSize: 10.5, fontWeight: 800, borderRadius: 10, padding: "1px 7px" }}>{pending} en attente</span>}
            </div>
            <div style={{ fontSize: 10, color: sideMuted, marginBottom: 8 }}>Dernière synchro : {lastSync}</div>
            <button onClick={doSync} disabled={syncing || !effOnline || pending === 0} style={{ width: "100%", padding: "8px", borderRadius: 7, border: "none", fontSize: 12, fontWeight: 700, cursor: (syncing || !effOnline || pending === 0) ? "default" : "pointer", background: (!effOnline || pending === 0) ? "rgba(255,255,255,.15)" : C.yellow, color: (!effOnline || pending === 0) ? "#fff" : C.ink }}>
              {syncing ? "⟳ Synchronisation…" : "⟳ Synchroniser" + (pending > 0 ? " (" + pending + ")" : "")}
            </button>
            <button onClick={() => setForceOffline((v) => !v)} style={{ width: "100%", marginTop: 6, padding: "5px", borderRadius: 7, border: "1px solid " + sideBorder, background: "transparent", color: sideMuted, fontSize: 10.5, cursor: "pointer" }}>
              {forceOffline ? "↺ Repasser en ligne" : "✈ Simuler hors ligne"}
            </button>
          </div>
          <div style={{ padding: "12px 16px", borderTop: "1px solid " + sideBorder }}>
            <div style={{ fontSize: 11.5, color: isOp ? "#fff" : "#cfd8e6", fontWeight: 600, marginBottom: 8 }}>{user.nom}<div style={{ fontSize: 10.5, color: sideMuted, fontWeight: 400 }}>{user.grade} · {ROLES[user.role].label}</div></div>
            <button onClick={logout} style={{ width: "100%", background: isOp ? "rgba(0,0,0,.28)" : C.red, border: isOp ? "1px solid rgba(255,255,255,.35)" : "none", color: "#fff", padding: "10px 12px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>⏻ Déconnexion</button>
          </div>
        </nav>

        {/* MAIN */}
        <main className="wm" style={{ flex: 1, padding: 24, overflow: "auto" }}>
          <div style={{ position: "relative", zIndex: 1 }}>
            {view === "dash" && <Dash subs={subs} reqs={reqs} watch={watch} journal={journal} go={setView} openSub={openSub} />}
            {view === "recherche" && <Recherche subs={subs} openSub={openSub} log={log} flash={flash} watch={watch} />}
            {view === "requisitions" && <Requisitions reqs={reqs} setReqs={setReqs} can={can} user={user} log={log} flash={flash} subs={subs} />}
            {view === "signalements" && can("signalements") && <Signalements signalements={signalements} setSignalements={setSignalements} subs={subs} setSubs={setSubs} user={user} log={log} flash={flash} />}
            {view === "import" && can("import") && <Import subs={subs} setSubs={setSubs} log={log} flash={flash} />}
            {view === "surveillance" && <Surveillance subs={subs} watch={watch} setWatch={setWatch} can={can} log={log} flash={flash} openSub={openSub} />}
            {view === "journal" && can("journal") && <JournalView journal={journal} flash={flash} log={log} />}
            {view === "rapports" && <Rapports subs={subs} reqs={reqs} watch={watch} />}
            {view === "admin" && can("admin") && <Admin users={users} setUsers={setUsers} log={log} flash={flash} resetData={resetData} />}
            {view === "op_abonnes" && can("op_abonnes") && <OpAbonnes subs={subs} setSubs={setSubs} user={user} agences={agences} log={log} flash={flash} />}
            {view === "op_saisie" && can("op_saisie") && <OpSaisie subs={subs} setSubs={setSubs} user={user} agences={agences} log={log} flash={flash} />}
            {view === "op_import" && can("op_import") && <OpImport subs={subs} setSubs={setSubs} user={user} log={log} flash={flash} />}
            {view === "op_signalements" && can("op_signalements") && <OpSignalements signalements={signalements} setSignalements={setSignalements} subs={subs} user={user} log={log} flash={flash} />}
            {view === "op_agences" && can("op_agences") && <OpAgences users={users} setUsers={setUsers} agences={agences} setAgences={setAgences} user={user} log={log} flash={flash} />}
            {view === "op_activite" && can("op_activite") && <OpActivite journal={journal} user={user} />}
            {view === "fiche" && selected && <Fiche s={selected} watch={watch} reqs={reqs} back={() => setView("recherche")} flash={flash} log={log} />}
          </div>
        </main>
      </div>

      {toast && (
        <div style={{ position: "fixed", bottom: 22, right: 22, background: toast.kind === "warn" ? C.red : toast.kind === "info" ? C.steel : C.green, color: "#fff", padding: "13px 20px", borderRadius: 10, fontWeight: 600, fontSize: 13.5, boxShadow: "0 10px 30px rgba(0,0,0,.3)", zIndex: 100, maxWidth: 380 }}>{toast.msg}</div>
      )}
      <footer className="noprint" style={{ background: C.navy, color: "#93a1b8", textAlign: "center", fontSize: 11, padding: "8px" }}>
        SIGAT v1.0 — Document interne à usage exclusif des services habilités · Toute consultation est journalisée · © Police Nationale RCA
      </footer>
    </div>
  );
}
