import React, { useState, useMemo, useEffect, useRef } from "react";

/* ============================================================================
   SIGAT — Système Intégré de Gestion des Abonnés Télécoms
   République Centrafricaine · Ministère de la Sécurité Publique
   Police Nationale — Direction de la Police Judiciaire
   Gestion des annuaires d'abonnés des opérateurs, identification sur
   réquisition légale, surveillance et traçabilité complète.
   ==========================================================================*/

const C = {
  navy: "#0B2545", navy2: "#13315C", steel: "#1D4E89", ink: "#14213D",
  bg: "#EDF1F7", panel: "#FFFFFF", line: "#D8E0EC", muted: "#657390",
  blue: "#00209F", green: "#009543", yellow: "#FFCE00", red: "#C8102E",
  amber: "#B7791F",
  softred: "#FDECEC", softgreen: "#E8F5EC", softamber: "#FBF3E0",
  softblue: "#E9EFFB", softgray: "#F3F6FA",
};

const OPERATEURS = ["Orange Centrafrique", "Telecel Centrafrique", "Moov Africa RCA", "Azur RCA", "Socatel (Fixe)"];
const OP_COULEUR = {
  "Orange Centrafrique": "#FF7900", "Telecel Centrafrique": "#CE2029",
  "Moov Africa RCA": "#005AA7", "Azur RCA": "#7A1FA2", "Socatel (Fixe)": "#5B6770",
};
const OP_LOGO = {
  "Orange Centrafrique": "data:image/png;base64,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",
  "Moov Africa RCA": "data:image/jpeg;base64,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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//Z",
  "Telecel Centrafrique": "data:image/webp;base64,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",
};
const OP_PREFIXES = {
  "Orange Centrafrique": ["72", "73", "74"],
  "Telecel Centrafrique": ["75", "76"],
  "Moov Africa RCA": ["70"],
};
const operateurParNumero = (num) => {
  const p = (num || "").replace(/\D/g, "").slice(0, 2);
  for (const op in OP_PREFIXES) if (OP_PREFIXES[op].includes(p)) return op;
  return "";
};
const PIECES = ["Carte Nationale d'Identité", "Passeport", "Permis de conduire", "Carte de séjour", "Récépissé", "Non renseignée"];
const VILLES = ["Bangui", "Bimbo", "Bégoua", "Berbérati", "Carnot", "Bambari", "Bouar", "Bossangoa", "Bria", "Nola", "Kaga-Bandoro", "Sibut", "Mbaïki", "Bangassou", "Bozoum"];
const MOTIFS = ["Enquête préliminaire", "Information judiciaire", "Flagrant délit", "Commission rogatoire", "Recherche de personne", "Atteinte à la sûreté de l'État", "Trafic / criminalité organisée", "Réquisition du Parquet"];
const STATUTS_AB = ["Actif", "Suspendu", "Résilié"];
const STATUTS_RQ = ["Brouillon", "Transmise", "Traitée", "Rejetée"];

const DEPARTEMENTS_POLICE = [
  "Direction de la Police Judiciaire (DPJ)",
  "Direction de la Sécurité du Territoire (DST)",
  "Direction Générale des Services de Police",
  "Cellule d'Analyse Criminelle",
];
const estOperateur = (dep) => OPERATEURS.includes(dep);

// Hachage de démonstration (djb2) — évite le stockage en clair côté maquette.
// NB : non cryptographique ; un vrai déploiement doit hacher côté serveur (bcrypt/argon2).
const hashPwd = (s) => { let h = 5381; for (let i = 0; i < (s || "").length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return "h" + h.toString(16); };
const pwdError = (p) => {
  if (!p || p.length < 8) return "Le mot de passe doit contenir au moins 8 caractères.";
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return "Le mot de passe doit contenir au moins une lettre et un chiffre.";
  return "";
};

const csvCell = (c) => {
  let v = String(c == null ? "" : c);
  if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; // neutralise l'injection de formule (CSV injection)
  return '"' + v.replace(/"/g, '""') + '"';
};
const downloadCsv = (filename, headers, rows) => {
  const csv = [headers, ...rows].map((r) => r.map(csvCell).join(";")).join("\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
};
const PER_PAGE = 12;
const compressImage = (dataUrl, maxDim = 1100, quality = 0.72) => new Promise((resolve) => {
  try {
    if (!/^data:image\//.test(dataUrl || "")) return resolve(dataUrl); // PDF ou autre : inchangé
    const img = new Image();
    img.onload = () => {
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) { const r = Math.min(maxDim / w, maxDim / h); w = Math.round(w * r); h = Math.round(h * r); }
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      cv.getContext("2d").drawImage(img, 0, 0, w, h);
      resolve(cv.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  } catch (e) { resolve(dataUrl); }
});

const ROLES = {
  ADMIN: { label: "Administrateur", desc: "Accès complet, gestion des comptes et des imports" },
  OPJ: { label: "Officier de Police Judiciaire", desc: "Recherche, réquisitions, surveillance" },
  CONSULT: { label: "Consultation", desc: "Consultation et rapports uniquement" },
  OPERATEUR: { label: "Opérateur télécom", desc: "Enregistrement et transmission de ses propres abonnés" },
};

const PERM = {
  ADMIN: ["dash", "recherche", "requisitions", "signalements", "import", "surveillance", "journal", "rapports", "admin"],
  OPJ: ["dash", "recherche", "requisitions", "signalements", "surveillance", "rapports"],
  CONSULT: ["dash", "recherche", "rapports"],
  OPERATEUR: ["op_abonnes", "op_saisie", "op_import", "op_signalements", "op_activite", "op_agences"],
};
const PERM_LABELS = {
  dash: "Tableau de bord", recherche: "Recherche / Identification", requisitions: "Réquisitions",
  signalements: "Signalements & restrictions", import: "Import opérateur", surveillance: "Surveillance",
  journal: "Journal d'audit", rapports: "Rapports", admin: "Administration",
  op_abonnes: "Mes abonnés", op_saisie: "Enregistrer un abonné", op_import: "Importer des données",
  op_signalements: "Signalements police reçus", op_activite: "Mon activité", op_agences: "Agences & sous-comptes",
};
const POLICE_PERMS = ["dash", "recherche", "requisitions", "signalements", "import", "surveillance", "rapports", "admin"];
const OP_PERMS = ["op_abonnes", "op_saisie", "op_import", "op_signalements", "op_activite", "op_agences"];

const RESTRICTIONS = ["Identification urgente", "Suspension de la ligne", "Blocage des transactions mobiles", "Surveillance renforcée", "Conservation / gel des données"];
const STATUTS_SIG = ["Émis", "Pris en compte", "Appliqué", "Clôturé"];

const SEED_USERS = [
  { id: "u1", login: "admin", pwdHash: hashPwd("admin123"), nom: "NGAÏSSONA Firmin", grade: "Commissaire Divisionnaire", role: "ADMIN", departement: "Direction de la Police Judiciaire (DPJ)", actif: true },
  { id: "u2", login: "opj", pwdHash: hashPwd("opj123"), nom: "YAKITÉ Aristide", grade: "Officier de Police", role: "OPJ", departement: "Direction de la Police Judiciaire (DPJ)", actif: true },
  { id: "u3", login: "consult", pwdHash: hashPwd("consult123"), nom: "KOSSI Bernadette", grade: "Analyste", role: "CONSULT", departement: "Cellule d'Analyse Criminelle", actif: true },
  { id: "o1", login: "orange", pwdHash: hashPwd("orange123"), nom: "Service Réquisitions Orange", grade: "Correspondant opérateur", role: "OPERATEUR", departement: "Orange Centrafrique", operateur: "Orange Centrafrique", actif: true },
  { id: "o2", login: "telecel", pwdHash: hashPwd("telecel123"), nom: "Service Abonnés Telecel", grade: "Correspondant opérateur", role: "OPERATEUR", departement: "Telecel Centrafrique", operateur: "Telecel Centrafrique", actif: true },
  { id: "o3", login: "moov", pwdHash: hashPwd("moov123"), nom: "Service Conformité Moov", grade: "Correspondant opérateur", role: "OPERATEUR", departement: "Moov Africa RCA", operateur: "Moov Africa RCA", actif: true },
];

const seedAb = () => {
  const raw = [
    ["75 12 44 08", "Telecel Centrafrique", "NGOUMBA", "Jean-Baptiste", "M", "1988-03-12", "Carte Nationale d'Identité", "RCA-CNI-4471209", "Quartier Sango, 4e arr.", "Bangui", "2021-06-04", "Actif", "356938051234567"],
    ["72 08 91 55", "Orange Centrafrique", "YALOKÉ", "Marguerite", "F", "1995-11-02", "Passeport", "RCA-P0294517", "Avenue de l'Indépendance", "Bangui", "2023-01-18", "Actif", "868201045512389"],
    ["70 44 12 90", "Moov Africa RCA", "DÉLÉWA", "Sylvain", "M", "1979-07-25", "Carte Nationale d'Identité", "RCA-CNI-1120884", "Marché central", "Berbérati", "2019-09-30", "Suspendu", "352091700998112"],
    ["77 63 20 41", "Azur RCA", "GBEKÉ", "Astrid", "F", "2000-05-14", "Récépissé", "RCPS-2024-0771", "Rue des Combattants", "Bimbo", "2024-02-11", "Actif", "359217088123004"],
    ["74 90 07 33", "Orange Centrafrique", "MOKOMBÉ", "Prosper", "M", "1985-12-01", "Permis de conduire", "PC-RCA-58120", "Zone industrielle", "Bouar", "2020-11-22", "Résilié", "861554023390018"],
    ["71 15 78 62", "Azur RCA", "NDÉKÉ", "Clarisse", "F", "1992-08-19", "Carte Nationale d'Identité", "RCA-CNI-3390142", "Km5, quartier Combattant", "Bangui", "2022-07-07", "Actif", "354410920034556"],
    ["78 22 40 19", "Socatel (Fixe)", "SARANDJI", "Édouard", "M", "1974-02-28", "Passeport", "RCA-P0118330", "Boulevard du 30 juin", "Bambari", "2018-05-15", "Actif", "356003117744221"],
    ["73 60 88 04", "Orange Centrafrique", "WANDANGA", "Léonie", "F", "1998-09-09", "Non renseignée", "—", "Quartier Fatima", "Bangui", "2023-10-03", "Actif", "358120440012789"],
    ["76 31 55 27", "Telecel Centrafrique", "BOZIZÉ", "Alphonse", "M", "1983-04-16", "Carte Nationale d'Identité", "RCA-CNI-2201765", "Sortie Nord", "Bossangoa", "2021-03-29", "Suspendu", "357719002234110"],
    ["72 47 09 88", "Orange Centrafrique", "MABOSSA", "Ghislaine", "F", "1990-06-21", "Carte de séjour", "CS-RCA-2023-0442", "Centre-ville", "Carnot", "2023-04-12", "Actif", "868990112034778"],
    ["70 09 63 14", "Moov Africa RCA", "KOYAMBA", "Rodrigue", "M", "1996-01-30", "Carte Nationale d'Identité", "RCA-CNI-5518203", "Quartier Boy-Rabé", "Bangui", "2022-12-01", "Actif", "861200554478993"],
    ["77 84 12 50", "Socatel (Fixe)", "TIANGAYE", "Odette", "F", "1987-10-05", "Passeport", "RCA-P0330912", "Route de Damara", "Sibut", "2020-08-19", "Résilié", "358441209987332"],
  ];
  return raw.map((r, i) => ({
    id: "a" + (i + 1),
    fiche: "FA-2026-" + String(i + 1).padStart(6, "0"),
    numero: r[0], operateur: r[1], nom: r[2], prenom: r[3], sexe: r[4],
    naissance: r[5], pieceType: r[6], pieceNum: r[7], adresse: r[8],
    ville: r[9], activation: r[10], statut: r[11], imei: r[12],
    enregistrement: "2026-01-1" + (i % 9), notes: "", saisiePar: "Dotation initiale DPJ",
    restriction: r[0] === "70 44 12 90" ? "Suspension de la ligne" : "",
  }));
};

const seedRq = () => ([
  { id: "r1", numero: "RQ-2026-000001", date: "2026-07-14", autorite: "M. le Procureur de la République", fonction: "Parquet TGI Bangui", operateur: "Telecel Centrafrique", numeros: ["75 12 44 08"], motif: "Information judiciaire", reference: "PROC/2026/1187", statut: "Traitée", reponse: "Abonné identifié — fiche FA-2026-000001 transmise.", dateReponse: "2026-07-16", auteur: "YAKITÉ Aristide" },
  { id: "r2", numero: "RQ-2026-000002", date: "2026-07-22", autorite: "Mme le Juge d'Instruction", fonction: "Cabinet 2 — TGI Bangui", operateur: "Orange Centrafrique", numeros: ["72 08 91 55", "72 47 09 88"], motif: "Trafic / criminalité organisée", reference: "INST/2026/0342", statut: "Transmise", reponse: "", dateReponse: "", auteur: "YAKITÉ Aristide" },
]);

const seedSig = () => ([
  { id: "s1", numero: "70 44 12 90", operateur: "Moov Africa RCA", restriction: "Suspension de la ligne", motif: "Trafic / criminalité organisée", reference: "INST/2026/0342", observation: "Ligne utilisée pour la coordination d'un réseau. Conserver les données de trafic des 90 derniers jours.", date: "2026-07-24", auteur: "YAKITÉ Aristide", statut: "Émis", accuse: "", piecesOp: [] },
]);

const seedJournal = () => ([
  { id: "js14", date: "31/07/2026 10:45:10", auteur: "NGAÏSSONA Firmin", role: "Administrateur", login: "admin", departement: "Direction de la Police Judiciaire (DPJ)", type: "Export", detail: "Export CSV du journal d'audit" },
  { id: "js13", date: "31/07/2026 10:31:52", auteur: "Service Abonnés Telecel", role: "Opérateur télécom", login: "telecel", departement: "Telecel Centrafrique", type: "Import", detail: "Import par lot de 3 abonné(s) par l'opérateur Telecel Centrafrique" },
  { id: "js12", date: "31/07/2026 10:24:07", auteur: "Service Abonnés Telecel", role: "Opérateur télécom", login: "telecel", departement: "Telecel Centrafrique", type: "Connexion", detail: "Ouverture de session — Telecel Centrafrique" },
  { id: "js11", date: "31/07/2026 10:12:33", auteur: "Service Réquisitions Orange", role: "Opérateur télécom", login: "orange", departement: "Orange Centrafrique", type: "Import", detail: "Enregistrement abonné 72 08 91 55 par l'opérateur Orange Centrafrique [document scanné joint]" },
  { id: "js10", date: "31/07/2026 10:05:19", auteur: "Service Réquisitions Orange", role: "Opérateur télécom", login: "orange", departement: "Orange Centrafrique", type: "Connexion", detail: "Ouverture de session — Orange Centrafrique" },
  { id: "js9", date: "31/07/2026 10:02:55", auteur: "YAKITÉ Aristide", role: "Officier de Police Judiciaire", login: "opj", departement: "Direction de la Police Judiciaire (DPJ)", type: "Signalement", detail: "Signalement émis sur 70 44 12 90 → Moov Africa RCA · Suspension de la ligne" },
  { id: "js8", date: "31/07/2026 09:58:41", auteur: "KOSSI Bernadette", role: "Consultation", login: "consult", departement: "Cellule d'Analyse Criminelle", type: "Recherche", detail: "Interrogation de la base — Telecel Centrafrique, Actif" },
  { id: "js7", date: "31/07/2026 09:50:12", auteur: "KOSSI Bernadette", role: "Consultation", login: "consult", departement: "Cellule d'Analyse Criminelle", type: "Connexion", detail: "Ouverture de session — Cellule d'Analyse Criminelle" },
  { id: "js6", date: "31/07/2026 09:49:20", auteur: "YAKITÉ Aristide", role: "Officier de Police Judiciaire", login: "opj", departement: "Direction de la Police Judiciaire (DPJ)", type: "Réquisition", detail: "Création de la réquisition RQ-2026-000002 — Telecel Centrafrique" },
  { id: "js5", date: "31/07/2026 09:43:37", auteur: "YAKITÉ Aristide", role: "Officier de Police Judiciaire", login: "opj", departement: "Direction de la Police Judiciaire (DPJ)", type: "Consultation", detail: "Fiche FA-2026-000001 — NGOUMBA Jean-Baptiste (75 12 44 08)" },
  { id: "js4", date: "31/07/2026 09:43:02", auteur: "YAKITÉ Aristide", role: "Officier de Police Judiciaire", login: "opj", departement: "Direction de la Police Judiciaire (DPJ)", type: "Recherche", detail: "Interrogation de la base — « 75 12 44 08 »" },
  { id: "js3", date: "31/07/2026 09:41:19", auteur: "YAKITÉ Aristide", role: "Officier de Police Judiciaire", login: "opj", departement: "Direction de la Police Judiciaire (DPJ)", type: "Connexion", detail: "Ouverture de session — Direction de la Police Judiciaire (DPJ)" },
  { id: "js2", date: "31/07/2026 09:15:41", auteur: "NGAÏSSONA Firmin", role: "Administrateur", login: "admin", departement: "Direction de la Police Judiciaire (DPJ)", type: "Administration", detail: "Création du compte « opj » — Officier de Police Judiciaire" },
  { id: "js1", date: "31/07/2026 09:12:04", auteur: "NGAÏSSONA Firmin", role: "Administrateur", login: "admin", departement: "Direction de la Police Judiciaire (DPJ)", type: "Connexion", detail: "Ouverture de session — Direction de la Police Judiciaire (DPJ)" },
]);

const genReference = (records, prefix = "PROC") => {
  const year = new Date().getFullYear();
  let max = 0;
  (records || []).forEach((r) => { const m = /(\d+)\s*$/.exec(r.reference || ""); if (m) max = Math.max(max, parseInt(m[1], 10)); });
  return prefix + "/" + year + "/" + String((max || 1000) + 1).padStart(4, "0");
};
const ficheMax = (subs) => {
  let max = 0;
  (subs || []).forEach((s) => { const m = /(\d+)\s*$/.exec(s.fiche || ""); if (m) max = Math.max(max, parseInt(m[1], 10)); });
  return max;
};
const genFiche = (subs, offset = 0) => "FA-2026-" + String(ficheMax(subs) + 1 + offset).padStart(6, "0");
const normNum = (n) => (n || "").replace(/\s/g, "");
const numeroExiste = (subs, numero) => (subs || []).some((s) => normNum(s.numero) === normNum(numero));
const valideAbonne = ({ numero, naissance, imei }) => {
  const n = normNum(numero);
  if (!/^\d{8}$/.test(n)) return "Le numéro doit comporter 8 chiffres (ex. 72 08 91 55).";
  if (naissance) {
    const d = new Date(naissance), now = new Date();
    if (isNaN(d.getTime())) return "Date de naissance invalide.";
    if (d > now) return "La date de naissance ne peut pas être dans le futur.";
    if ((now - d) / (365.25 * 24 * 3600 * 1000) > 120) return "Date de naissance invalide (âge > 120 ans).";
  }
  const im = (imei || "").replace(/\s/g, "");
  if (im && im !== "—" && !/^\d{15}$/.test(im)) return "L'IMEI doit comporter exactement 15 chiffres.";
  return "";
};

function badge(txt, bg, fg) {
  return (
    <span style={{ background: bg, color: fg, padding: "2px 9px", borderRadius: 20, fontSize: 11.5, fontWeight: 700, letterSpacing: .3, whiteSpace: "nowrap" }}>{txt}</span>
  );
}
const statutAbBadge = (s) => s === "Actif" ? badge("Actif", C.softgreen, C.green) : s === "Suspendu" ? badge("Suspendu", C.softamber, C.amber) : badge("Résilié", C.softred, C.red);
const statutRqBadge = (s) => s === "Traitée" ? badge("Traitée", C.softgreen, C.green) : s === "Transmise" ? badge("Transmise", C.softblue, C.steel) : s === "Rejetée" ? badge("Rejetée", C.softred, C.red) : badge("Brouillon", "#ECEFF4", C.muted);
const statutSigBadge = (s) => s === "Appliqué" ? badge("Appliqué", C.softgreen, C.green) : s === "Pris en compte" ? badge("Pris en compte", C.softblue, C.steel) : s === "Clôturé" ? badge("Clôturé", "#ECEFF4", C.muted) : badge("Émis", C.softred, C.red);

/* --- Lecture MRZ (zone de lecture optique) : passeport TD3 (2 lignes) & CNI TD1 (3 lignes) --- */
const mrzNom = (s) => (s || "").replace(/</g, " ").replace(/\s+/g, " ").trim();
const mrzDate = (d) => {
  if (!/^\d{6}$/.test(d)) return "";
  const yy = +d.slice(0, 2), cur = new Date().getFullYear() % 100;
  const an = yy <= cur ? 2000 + yy : 1900 + yy;
  return an + "-" + d.slice(2, 4) + "-" + d.slice(4, 6);
};
function parseMRZ(raw) {
  const L = (raw || "").toUpperCase().split(/\r?\n/).map((x) => x.replace(/\s+/g, "")).filter(Boolean);
  try {
    if (L.length >= 2 && L[0][0] === "P") {                 // Passeport TD3
      const l1 = L[0].padEnd(44, "<"), l2 = L[1].padEnd(44, "<");
      const [sur, giv] = l1.slice(5).split("<<");
      return { ok: true, fields: {
        pieceType: "Passeport", pieceNum: l2.slice(0, 9).replace(/<+$/, ""),
        nationalite: l2.slice(10, 13).replace(/</g, ""), naissance: mrzDate(l2.slice(13, 19)),
        sexe: l2[20] === "F" ? "F" : "M", nom: mrzNom(sur), prenom: mrzNom(giv),
      } };
    }
    if (L.length >= 3) {                                    // CNI / titre TD1
      const l1 = L[0].padEnd(30, "<"), l2 = L[1].padEnd(30, "<"), l3 = L[2].padEnd(30, "<");
      const [sur, giv] = l3.split("<<");
      return { ok: true, fields: {
        pieceType: "Carte Nationale d'Identité", pieceNum: l1.slice(5, 14).replace(/<+$/, ""),
        naissance: mrzDate(l2.slice(0, 6)), sexe: l2[7] === "F" ? "F" : "M",
        nationalite: l2.slice(15, 18).replace(/</g, ""), nom: mrzNom(sur), prenom: mrzNom(giv),
      } };
    }
    return { ok: false, error: "Format MRZ non reconnu — collez 2 lignes (passeport) ou 3 lignes (CNI)." };
  } catch (e) { return { ok: false, error: "Lecture impossible — vérifiez les lignes MRZ." }; }
}

/* --- Emblème stylisé (sceau officiel RCA — étoile) --- */
const ARMOIRIE = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNzUwIiBoZWlnaHQ9IjcxMyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZyB0cmFuc2Zvcm09Im1hdHJpeCgyLjA0Mzk4NzIsMCwwLDIuMDg3NDg4MywtMjQ2Ljk1NDY0LC01ODIuMTA2NTMpIiBzdHJva2U9IiMwMDAiPgogICAgPHBhdGggZD0ibTIxNy41OCAzNzQuNzUgNDIuOTIgMS45M3MtMS40NS0yLjE2LTkuMDktNS44Mi0xMC4xNi0xMC4xNi0xMC4xNi0xMC4xNiA0LjggMi42IDExLjIyIDUuMiAxMC44IDIuNzYgMTAuOCAyLjc2LTI5Ljk4LTI2LjQ5LTI5LjgyLTI2LjI0YzAuMTYgMC4yNCAzOC41MiAxOC43NyAzOC41MiAxOC43N3MtMS40Ni0yLjkzLTYuNzQtNi43NWMtNS4yOS0zLjgyLTMuNzQtMTIuNTktMy43NC0xMi41OXMxMS4wNSAxNC4yMiAxNy4xNCAxMy45N2MtMi40NC04LjY5LTE0LjA2LTM0LjM3LTE0LjA2LTM0LjM3bDI0LjA2IDMwLjk2czEuMTQtMy45LTAuMTYtMTAuMTZjLTEuMy02LjI1IDIuMjctMTIuMTkgMi4yNy0xMi4xOXMwLjg5IDYuNTkgMy44MiAxMS4yMmMyLjkyIDQuNjMgNC42MyA1LjkzIDQuMDYgOC43OCAyLjY4LTMuOTkgNi44My0zNi42NSA2LjgzLTM2LjY1czMuMzMgMjcuMDYgMy4zMyAzNS4yNmMwLjQ5IDMuMjUgMi43Ni0wLjQgNC4xNS01LjIgMS4zOC00Ljc5IDMuODEtNy44OCA5LjQyLTEyLjEtMi45MiA0LjcxLTMuMDkgMTEuMjEtMy4wMSAxNC43IDAuMDkgMy41LTAuMzIgNS41My0wLjMyIDUuNTNsMjIuOTktMzAuNzItMTIuOTIgMzQuNzhzMy45OS0yLjAzIDguNDYtNi4zNGM0LjQ2LTQuMyA4LjEyLTYuODIgMTMuNzMtNS45My01LjUzIDMuMzMtOC40NSA5LjI3LTExLjQ2IDE1LjIgMTQuNjMtNi41OSAzMi43NS0xNy43MiAzMi43NS0xNy43MmwtMjguNDQgMjcuMDZzNS4yIDEuMzggMTIuMzUtMS44NyAxMy40MS0yLjkyIDE1LjkzIDAuMzNjLTguMjEtMC4yNS0xNy41NiA1LjkzLTIyLjU5IDEwLjcyIDIwLjk2LTMuMjUgNDEuMTItNC45NSA0MS4xMi00Ljk1bC0zOS41OCAxMy4yNHM2LjgyIDEuNzEgMTIuMzUgMi4xMmM1LjUzIDAuNCAxMi4xMSAyLjUyIDEzLjE3IDcuMDYtNy43Mi0yLjkyLTE3LjcyLTEuMy0yNS45My0wLjk3IDguMjkgMi41MiAzMi4xOCAxMS41NCAzMi4xOCAxMS41NGwtMzMuMzEtNC4zOXMtMS43MSAwLjgxLTIuMzYgMy4zMy03Ny42OCA2Ljk5LTgzLjcgNS4zNmMtNi4wMS0xLjYyLTkuNDItMC40OC04LjkzLTAuODEgMC40OC0wLjMyIDUuMTItNS41MiA1LjItNi43NHMtMzkuMzMgMy4yNS0zOS41OCAzLjI1Yy0wLjI0IDAgMzcuNzEtMTEuNTQgMzcuNzEtMTEuNTRzLTMuOTgtMi4yLTkuNTktMi4yOC0xMy4xNi0wLjE2LTE1LjY4LTMuODJjOC43Ny0wLjY1IDExLjk0LTAuNzMgMTUuNTItMS44NyAzLjU3LTEuMTMgNy4wNy0wLjgxIDcuMDctMC44MXoiIGZpbGw9IiNmZmQyMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgogICAgPGcgZmlsbD0ibm9uZSI+CiAgICAgIDxnIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgICAgICAgPHBhdGggZD0iTTI2Mi44NyAzOTcuMTAwMDEgMjY4LjY2IDM5Ni4yMzAwMSIvPgogICAgICAgIDxwYXRoIGQ9Ik0yNTkuNjkgMzg5LjM4IDI2Ny43OTAwMSAzODkuMjUiLz4KICAgICAgICA8cGF0aCBkPSJtMjYwIDM4MS40YzAuMjUgMC4xMyA4LjE2IDEuMzcgOC4xNiAxLjM3Ii8+CiAgICAgICAgPHBhdGggZD0ibTI2My45OSAzNzMuOGMwLjMxIDAuMTkgNS45OCAyLjU1IDUuOTggMi41NSIvPgogICAgICAgIDxwYXRoIGQ9Ik0yODUuNTQ5OTkgMzU2LjE2IDI4OC4xNzAwMSAzNjEuNDU5OTkiLz4KICAgICAgPC9nPgogICAgICA8ZWxsaXBzZSB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMi41NDc0KSIgY3g9IjMwNi41MTk5OSIgY3k9IjM4OS4yOCIgcng9IjMyLjUiIHJ5PSIyOC4zODEwMDEiIHN0cm9rZS13aWR0aD0iMS41Ii8+CiAgICAgIDxnIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgICAgICAgPHBhdGggZD0iTTI5NC40NTk5OSAzNTIuOTgwMDEgMjk1LjcwOTk5IDM1OC44NyIvPgogICAgICAgIDxwYXRoIGQ9Im0zMDQuNzQgMzUxLjg2Yy0wLjA2IDAuMzgtMC4zMSA1LjMtMC4zMSA1LjMiLz4KICAgICAgICA8cGF0aCBkPSJNMzEzLjAzIDM1My40MjAwMSAzMTEuNzIgMzU3LjYwMDAxIi8+CiAgICAgICAgPHBhdGggZD0iTTMyMi41NiAzNTUuNzMwMDEgMzIwLjAxMDAxIDM2MC4yOCIvPgogICAgICAgIDxwYXRoIGQ9Ik0zNDIuNzUgMzczLjYwOTk5IDMzNy44Mjk5OSAzNzYuMzUwMDEiLz4KICAgICAgICA8cGF0aCBkPSJNMzQ2LjQyOTk5IDM4MC42NDk5OSAzNDAuMTMgMzgxLjg5OTk5Ii8+CiAgICAgICAgPHBhdGggZD0iTTM0OC4yOTk5OSAzODkuNDQgMzQxLjEzIDM4OS4xOSIvPgogICAgICAgIDxwYXRoIGQ9Ik0zNDYuNDI5OTkgMzk1Ljc5OTk5IDM0MC43NjAwMSAzOTUuNjcwMDEiLz4KICAgICAgICA8cGF0aCBkPSJNMjY4LjQ1MDAxIDM2NS4wMTk5OSAyNzQuMzEgMzcwLjQ4OTk5Ii8+CiAgICAgICAgPHBhdGggZD0iTTI3Ni4zNTk5OSAzNTkuODkwMDEgMjc5LjkyOTk5IDM2NC42MiIvPgogICAgICAgIDxwYXRoIGQ9Ik0zMzkuMzk5OTkgMzY1LjQ1MDAxIDMzMy44NCAzNjkuODgiLz4KICAgICAgICA8cGF0aCBkPSJNMzMxLjc5OTk5IDM2MC4yOTk5OSAzMjguMTQ5OTkgMzY0LjUzIi8+CiAgICAgIDwvZz4KICAgIDwvZz4KICAgIDxwYXRoIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTEyNS43NyAzMjUuMzkgMTM3LjEzIDMyNS4yNCAxMjEuMzIgMzEwLjk2eiIvPgogICAgPHBhdGggZmlsbD0iI2ZmZiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBkPSJNMTIxLjMyIDMxMC45NiAxMzcuMTMgMzI1LjI0IDEzOC4wNCAzMTUuNzR6Ii8+CiAgPC9nPgogIDxwYXRoIGQ9Im05NC41MTM4NjQgNDQwLjM0NTJjLTEuMTAzNzU0IDAuNTQyNzUtMi41MzQ1NDQgMS40MTk0OC00LjAyNjY1NSAyLjczNDYxIDAuMDYxMzEtMC4wNjI2IDEuNTMyOTktMS4yNzMzNiA0LjAyNjY1NS0yLjczNDYxeiIgZmlsbD0ibm9uZSIvPgogIDxnIHRyYW5zZm9ybT0ibWF0cml4KDIuMDQzOTg3MiwwLDAsMi4wODc0ODgzLC0yNDYuOTU0NjQsLTU4Mi4xMDY1MykiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuNSI+CiAgICA8cGF0aCBkPSJtMTY3LjA2IDQ4OS44YzAuNjEtMC4zIDEuMDEtMC40IDEuMDEtMC40czcuMzEgMTEuODIgMTIuMTggMjMuMTNjNy43NS02LjAzIDguMzctMTIuMjMgNi4yNy0xOS40MS03LjUyLTguNTUtMTUuNzctNS40NC0xOS40Ni0zLjMyeiIgZmlsbD0iIzAwNWNhYiIvPgogICAgPHBhdGggZmlsbD0ibm9uZSIgZD0iTTE2NS4wOSA0OTEuMTEgMTY1LjA4IDQ5MS4xMnoiLz4KICAgIDxwYXRoIGQ9Im0yMzkuMjYgNDY4Ljg0Yy0yNC43NS0xNC42NC02NC44OS00Ny43MS03NC4yMy01NS41IDAuMTcgMC45OSAwLjMyIDEuODkgMC40MyAyLjY2IDEuMzYgOS4yNyAzLjM4IDIzLjEzIDcuMTkgMzguNCA5LjM2IDUuNjggMzkuMjkgMjQuMjkgNjQuMiA0NS41OSAwLjkyLTEwLjIzIDEuNzItMjAuOSAyLjQxLTMxLjE1eiIgZmlsbD0iI2QyMTAzNCIvPgogIDwvZz4KICA8cGF0aCBkPSJtMTI2Ljg3MDE4IDQyNy44NDExNGMtMy45NDQ4OSAxNC42OTU5Mi04LjExNDYzIDI5LjU1ODg0LTEyLjUwOTIgNDQuNDQyNjMgMi40NzMyMiA1LjA1MTc0IDQuOTA1NTcgMTAuMjkxMzMgNy4xMTMwNyAxNS41MTAwNSAyMi4yOTk5LTE3LjcyMjc4IDE1Ljc1OTE1LTM2LjE1NTMyIDUuMzk2MTMtNTkuOTUyNjh6IiBmaWxsPSJub25lIi8+CiAgPGcgdHJhbnNmb3JtPSJtYXRyaXgoMi4wNDM5ODcyLDAsMCwyLjA4NzQ4ODMsLTI0Ni45NTQ2NCwtNTgyLjEwNjUzKSIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgogICAgPGcgc3Ryb2tlLXdpZHRoPSIxLjUiPgogICAgICA8cGF0aCBkPSJtMTY4LjA3IDQ4OS40cy05LjQ0IDIuNDMtNi4xIDE3LjUyYzIuOTUgNS4wNiA2LjQyIDguNjYgMTAuNTkgMTEuNzQgMS40NS00LjUxIDIuODUtOS4wMyA0LjIxLTEzLjU2LTQuMjYtOC41Mi04LjctMTUuNy04LjctMTUuN3oiIGZpbGw9IiNmZmYiLz4KICAgICAgPHBhdGggZD0ibTE3Ni4yNSA0NjcuMzFjMS44OSA2LjExIDQuNDQgMTEuNTUgNi42NCAxNi41IDEuODMtNi42NSAzLjU2LTEzLjI0IDUuMi0xOS42OS02LjgyLTQuNDQtMTIuMjktNy44MS0xNS40NC05LjcyIDEuMDYgNC4yMiAyLjI0IDguNTQgMy42IDEyLjkxeiIgZmlsbD0iI2ZmZiIvPgogICAgICA8cGF0aCBkPSJtMjA1LjgyIDM4MS43NWMtMi4yNiAxMi44NC02LjAyIDMyLjQ1LTExLjI0IDU1LjM4IDguODkgNi45MyAxOC42NCAxNC4yNyAyNy44MiAyMC42OSA1Ljg1LTIyLjAxIDEwLjM3LTQwLjAyIDEyLjc2LTUxLjc4LTYuNjgtNS41My0xNy4zNy0xNC4zOS0yOS4zNC0yNC4yOXoiIGZpbGw9IiMyODk3MjgiLz4KICAgICAgPHBhdGggZD0ibTI0Mi4zNCA0MTJzLTIuNjgtMi4yMi03LjE4LTUuOTZjLTIuMzkgMTEuNzYtNi45MSAyOS43Ny0xMi43NiA1MS43OCA2IDQuMiAxMS43NiA4LjAxIDE2Ljg2IDExLjAyIDIuMDQtMzAuMzEgMy4wOC01Ni44NCAzLjA4LTU2Ljg0eiIgZmlsbD0iI2ZmZDIwMCIvPgogICAgICA8cGF0aCBkPSJtMjI4LjA4IDU1NC4yN2MzLjU5LTYuNzMgNi41Mi0yOS4xNSA4Ljc3LTU0LjI4LTYuODktNS44OS0xNC4xNy0xMS41OC0yMS4zLTE2Ljg1LTQuNCAxNi4xLTkuMjUgMzMuNTUtMTQuMzIgNTEuNzIgMTQuMjUgOC44NCAyNi44NSAxOS40MSAyNi44NSAxOS40MXoiIGZpbGw9IiNmZmQyMDAiLz4KICAgICAgPHBhdGggZD0ibTE4Mi44OSA0ODMuODFjNS4wNyAxMS40IDguMjcgMjAuMjMtMi42NCAyOC43Mi0xLjA4LTIuNS0yLjI3LTUuMDEtMy40OC03LjQzLTEuMzYgNC41My0yLjc2IDkuMDUtNC4yMSAxMy41NiA0LjkzIDMuNjQgMTAuODUgNi41NCAxOC4xMiAxMC4yMiAzLjUxIDEuNzcgNy4wOCAzLjgyIDEwLjU1IDUuOTggNS4wNy0xOC4xNyA5LjkyLTM1LjYyIDE0LjMyLTUxLjcyLTkuOTYtNy4zNi0xOS42MS0xMy45LTI3LjQ2LTE5LjAyLTEuNjQgNi40NS0zLjM3IDEzLjA0LTUuMiAxOS42OXoiIGZpbGw9IiMyODk3MjgiLz4KICAgICAgPHBhdGggZD0ibTE3Ni4zOSAzNTcuNDRjLTIuMzUgMjEuMjQtNi40MiA0MS41Ni0xMS40NCA1NS40NiAwLjAyIDAuMTUgMC4wNSAwLjMgMC4wOCAwLjQ0IDQuNDcgMy43MyAxNi4wMiAxMy4yNiAyOS41NSAyMy43OSA1LjIyLTIyLjkzIDguOTgtNDIuNTQgMTEuMjQtNTUuMzgtOS40Ni03LjgzLTE5LjczLTE2LjMxLTI5LjQzLTI0LjMxeiIgZmlsbD0iI2ZmZiIvPgogICAgICA8cGF0aCBkPSJtMTYyLjM5IDQwMC40M2MtMy42Ny0xNi41My05LjUtMzkuMjgtMTMuMS00OC42MS0zLjE4LTguMjItNi4wOC0xNy4zNC03Ljc5LTIyLjk2LTAuNy0wLjU2LTEuMzYtMS4wOC0xLjk2LTEuNTYtMC4xNyA2LjI2IDQuNTMgMzQuNzggNi42MSA0OS41NiAwLjg4IDYuMjIgMS43OSAxNS40NyAyLjU2IDI1LjM0IDQuMTktMi41OCA4Ljk2LTMuNTggMTMuNjgtMS43N3oiIGZpbGw9IiMwMDVjYWIiLz4KICAgICAgPHBhdGggZD0ibTE1Ni4yNCA0OTMuMjJjMS43IDUuNTcgMy41OCAxMC4wMiA1LjczIDEzLjctMi4wNC05LjIgMC42OC0xMy42OSAzLjExLTE1LjhsMC4wMS0wLjAxYzAuNTgtMC41MSAxLjE1LTAuODcgMS42My0xLjEzLTMuMzctNi4zNC05LjYtMTguNzUtMTYtMzEuOTggMC4yMiAxMC4yNyAxLjIzIDIxLjE1IDUuNTIgMzUuMjJ6IiBmaWxsPSIjZmZmIi8+CiAgICAgIDxwYXRoIGQ9Im0xNjkuMDIgNDM3Ljc2Yy0xLjYyLTguNTEtMi43MS0xNi4wMi0zLjU2LTIxLjc2LTAuNDktMy4zNy0xLjYxLTguOTgtMy4wNy0xNS41Ny00LjcyLTEuODEtOS40OS0wLjgxLTEzLjY4IDEuNzcgMS4wNiAxMy42MSAxLjg3IDI4LjM5IDEuOTcgMzcuOTh2MC42OGM2LjA1LTMuNTYgMTIuNjgtNS4yNiAxOC4zNC0zLjF6IiBmaWxsPSIjZDIxMDM0Ii8+CiAgICAgIDxwYXRoIGQ9Im0xNzYuMjUgNDY3LjMxYy0zLjIzLTEwLjM5LTUuNTItMjAuNTMtNy4yMy0yOS41NS01LjY2LTIuMTYtMTIuMjktMC40Ni0xOC4zNCAzLjA5IDAuMDUgNS44My0wLjA4IDExLjQgMC4wNCAxNy4xNSA2LjQgMTMuMjMgMTIuNjMgMjUuNjQgMTYgMzEuOTggMC4xMi0wLjA2IDAuMjMtMC4xMyAwLjM0LTAuMTggMy42OS0yLjEyIDExLjk0LTUuMjMgMTkuNDYgMy4zMi0yLjE0LTcuMzEtNy4xMS0xNS42My0xMC4yNy0yNS44MXoiIGZpbGw9IiMwMDVjYWIiLz4KICAgICAgPHBhdGggZD0ibTE3Ni4zOSAzNTcuNDRjLTE0LjI1LTExLjc0LTI3LjMxLTIyLjQ2LTM0Ljg5LTI4LjU4IDEuNzEgNS42MiA0LjYxIDE0Ljc0IDcuNzkgMjIuOTYgMC42NyAxLjc0IDEuNDMgMy45NiAyLjIzIDYuNTJsNC42NSAyLjI0YzEuOTUtMi45NCAzLjctNS42NCAzLjctNS42NGwwLjU0IDcuNjggNy4wOSAzLjQyLTYuOCAwLjggMC41OSA4LjM0LTUuNDgtNy43Ni0xLjU4IDAuMThjNC4yNCAxNS4yMiA4Ljg5IDM1LjE4IDEwLjcyIDQ1LjMxIDUuMDItMTMuOTEgOS4wOS0zNC4yMyAxMS40NC01NS40N3oiIGZpbGw9IiMwMDVjYWIiLz4KICAgICAgPHBhdGggZD0ibTE1My4wOCAzNjMuNTRjMC4xMSAwLjM4IDAuMjIgMC43NiAwLjMzIDEuMTQgMC4wOC0wLjExIDAuMTUtMC4yMiAwLjIzLTAuMzR6IiBmaWxsPSJub25lIi8+CiAgICAgIDxwYXRoIGQ9Im0xNjEuMjkgMzc1LjE4LTAuNTktOC4zNCA2LjgtMC44LTcuMDktMy40Mi0wLjU0LTcuNjhzLTEuNzUgMi43LTMuNyA1LjY0bC00LjY1LTIuMjRjMC41IDEuNjEgMS4wMiAzLjM1IDEuNTYgNS4ybDAuNTYgMC44Yy0wLjA4IDAuMTItMC4xNSAwLjIzLTAuMjMgMC4zNCAwLjI3IDAuOTUgMC41NSAxLjkzIDAuODIgMi45MmwxLjU4LTAuMTh6IiBmaWxsPSIjZmZkMjAwIi8+CiAgICA8L2c+CiAgICA8cGF0aCBkPSJtMjQzLjc1IDQxNC43NWMtMC4zNCAwLTAuNjgtMC4xMS0wLjk2LTAuMzRsLTEwNS4zLTg3LjExYy0wLjYzLTAuNTItMC43Mi0xLjQ3LTAuMi0yLjExIDAuNTMtMC42NCAxLjQ4LTAuNzMgMi4xMi0wLjJsMTA1LjMgODcuMWMwLjYzIDAuNTMgMC43MiAxLjQ4IDAuMiAyLjExLTAuMyAwLjM2LTAuNzMgMC41NS0xLjE2IDAuNTV6IiBmaWxsPSIjNDE0MTQyIi8+CiAgICA8Y2lyY2xlIGN4PSIxMzguNDUiIGN5PSIzMjYuMTQ5OTkiIHI9IjMuMzkyOTk5OSIgZmlsbD0iIzQxNDE0MiIvPgogICAgPHBhdGggZD0iTTQ4Ny4yNSAzMTAuOTYgNDgyLjggMzI1LjM5IDQ3MS40NCAzMjUuMjR6Ii8+CiAgICA8cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDcwLjUyIDMxNS43NCA0ODcuMjUgMzEwLjk2IDQ3MS40NCAzMjUuMjR6Ii8+CiAgPC9nPgogIDxwYXRoIGQ9Im02NTUuNDg2MTQgNDQwLjM0NTJjMS4xMDM3NiAwLjU0Mjc1IDIuNTM0NTYgMS40MTk0OCA0LjAyNjY2IDIuNzM0NjEtMC4wNjEzLTAuMDYyNi0xLjUzMzAxLTEuMjczMzYtNC4wMjY2Ni0yLjczNDYxeiIgZmlsbD0ibm9uZSIvPgogIDxnIHRyYW5zZm9ybT0ibWF0cml4KDIuMDQzOTg3MiwwLDAsMi4wODc0ODgzLC0yNDYuOTU0NjQsLTU4Mi4xMDY1MykiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuNSI+CiAgICA8cGF0aCBkPSJtNDQxLjUxIDQ4OS44Yy0wLjYxLTAuMy0xLjAxLTAuNC0xLjAxLTAuNHMtNy4zMSAxMS44Mi0xMi4xOCAyMy4xM2MtNy43NS02LjAzLTguMzgtMTIuMjMtNi4yOC0xOS40MSA3LjUzLTguNTUgMTUuNzgtNS40NCAxOS40Ny0zLjMyeiIgZmlsbD0iIzAwNWNhYiIvPgogICAgPHBhdGggZmlsbD0ibm9uZSIgZD0iTTQ0My40OCA0OTEuMTEgNDQzLjQ5IDQ5MS4xMnoiLz4KICAgIDxwYXRoIGQ9Im0zNjkuMzEgNDY4Ljg0YzI0Ljc1LTE0LjY0IDY0Ljg4LTQ3LjcxIDc0LjIzLTU1LjUtMC4xNyAwLjk5LTAuMzIgMS44OS0wLjQ0IDIuNjYtMS4zNiA5LjI3LTMuMzcgMjMuMTMtNy4xOSAzOC40LTkuMzUgNS42OC0zOS4yOCAyNC4yOS02NC4xOSA0NS41OS0wLjkyLTEwLjIzLTEuNzMtMjAuOS0yLjQxLTMxLjE1eiIgZmlsbD0iI2QyMTAzNCIvPgogIDwvZz4KICA8cGF0aCBkPSJtNjIzLjEwOTQgNDI3Ljg0MTE0YzMuOTY1MyAxNC42OTU5MiA4LjEzNTA2IDI5LjU1ODg0IDEyLjUwOTE4IDQ0LjQ0MjYzLTIuNDUyNzggNS4wNTE3NC00Ljg4NTEyIDEwLjI5MTMzLTcuMDkyNjQgMTUuNTEwMDUtMjIuMjk5OS0xNy43MjI3OC0xNS43NTkxMy0zNi4xNTUzMi01LjQxNjU0LTU5Ljk1MjY4eiIgZmlsbD0ibm9uZSIvPgogIDxnIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICAgIDxnIHRyYW5zZm9ybT0ibWF0cml4KDIuMDQzOTg3MiwwLDAsMi4wODc0ODgzLC0yNDYuOTU0NjQsLTU4Mi4xMDY1MykiIHN0cm9rZS13aWR0aD0iMS41Ij4KICAgICAgPHBhdGggZD0ibTQ0MC41IDQ4OS40czkuNDQgMi40MyA2LjEgMTcuNTJjLTIuOTYgNS4wNi02LjQyIDguNjYtMTAuNiAxMS43NC0xLjQ0LTQuNTEtMi44NS05LjAzLTQuMjEtMTMuNTYgNC4yNy04LjUyIDguNzEtMTUuNyA4LjcxLTE1Ljd6IiBmaWxsPSIjZmZmIi8+CiAgICAgIDxwYXRoIGQ9Im00MzIuMzIgNDY3LjMxYy0xLjkgNi4xMS00LjQ0IDExLjU1LTYuNjUgMTYuNS0xLjgyLTYuNjUtMy41NS0xMy4yNC01LjE5LTE5LjY5IDYuODItNC40NCAxMi4yOS03LjgxIDE1LjQ0LTkuNzItMS4wNiA0LjIyLTIuMjQgOC41NC0zLjYgMTIuOTF6IiBmaWxsPSIjZmZmIi8+CiAgICAgIDxwYXRoIGQ9Im00MDIuNzUgMzgxLjc1YzIuMjYgMTIuODQgNi4wMiAzMi40NSAxMS4yNCA1NS4zOC04Ljg5IDYuOTMtMTguNjUgMTQuMjctMjcuODIgMjAuNjktNS44NS0yMi4wMS0xMC4zNy00MC4wMi0xMi43Ni01MS43OCA2LjY4LTUuNTMgMTcuMzctMTQuMzkgMjkuMzQtMjQuMjl6IiBmaWxsPSIjMjg5NzI4Ii8+CiAgICAgIDxwYXRoIGQ9Im0zNjYuMjMgNDEyczIuNjgtMi4yMiA3LjE4LTUuOTZjMi4zOSAxMS43NiA2LjkgMjkuNzcgMTIuNzYgNTEuNzgtNiA0LjItMTEuNzYgOC4wMS0xNi44NiAxMS4wMi0yLjA0LTMwLjMxLTMuMDgtNTYuODQtMy4wOC01Ni44NHoiIGZpbGw9IiNmZmQyMDAiLz4KICAgICAgPHBhdGggZD0ibTM4MC40OSA1NTQuMjdjLTMuNTktNi43My02LjUzLTI5LjE1LTguNzctNTQuMjggNi44OS01Ljg5IDE0LjE3LTExLjU4IDIxLjI5LTE2Ljg1IDQuNCAxNi4xIDkuMjUgMzMuNTUgMTQuMzMgNTEuNzItMTQuMjUgOC44NC0yNi44NSAxOS40MS0yNi44NSAxOS40MXoiIGZpbGw9IiNmZmQyMDAiLz4KICAgICAgPHBhdGggZD0ibTQyNS42NyA0ODMuODFjLTUuMDYgMTEuNC04LjI2IDIwLjIzIDIuNjUgMjguNzIgMS4wNy0yLjUgMi4yNy01LjAxIDMuNDctNy40MyAxLjM2IDQuNTMgMi43NyA5LjA1IDQuMjEgMTMuNTYtNC45MiAzLjY0LTEwLjg0IDYuNTQtMTguMTEgMTAuMjItMy41MSAxLjc3LTcuMDggMy44Mi0xMC41NSA1Ljk4LTUuMDgtMTguMTctOS45My0zNS42Mi0xNC4zMy01MS43MiA5Ljk2LTcuMzYgMTkuNjEtMTMuOSAyNy40Ny0xOS4wMiAxLjY0IDYuNDUgMy4zNyAxMy4wNCA1LjE5IDE5LjY5eiIgZmlsbD0iIzI4OTcyOCIvPgogICAgICA8cGF0aCBkPSJtNDMyLjE4IDM1Ny40NGMyLjM1IDIxLjI0IDYuNDIgNDEuNTYgMTEuNDQgNTUuNDYtMC4wMiAwLjE1LTAuMDUgMC4zLTAuMDggMC40NC00LjQ4IDMuNzMtMTYuMDIgMTMuMjYtMjkuNTUgMjMuNzktNS4yMy0yMi45My04Ljk4LTQyLjU0LTExLjI0LTU1LjM4IDkuNDYtNy44MyAxOS43Mi0xNi4zMSAyOS40My0yNC4zMXoiIGZpbGw9IiNmZmYiLz4KICAgICAgPHBhdGggZD0ibTQ0Ni4xOCA0MDAuNDNjMy42Ny0xNi41MyA5LjQ5LTM5LjI4IDEzLjEtNDguNjEgMy4xOC04LjIyIDYuMDgtMTcuMzQgNy43OS0yMi45NmwxLjk1LTEuNTZjMC4xOCA2LjI2LTQuNTIgMzQuNzgtNi42MSA0OS41Ni0wLjg3IDYuMjItMS43OCAxNS40Ny0yLjU1IDI1LjM0LTQuMi0yLjU4LTguOTYtMy41OC0xMy42OC0xLjc3eiIgZmlsbD0iIzAwNWNhYiIvPgogICAgICA8cGF0aCBkPSJtNDUyLjMyIDQ5My4yMmMtMS42OSA1LjU3LTMuNTcgMTAuMDItNS43MiAxMy43IDIuMDMtOS4yLTAuNjgtMTMuNjktMy4xMS0xNS44bC0wLjAxLTAuMDFjLTAuNTktMC41MS0xLjE1LTAuODctMS42My0xLjEzIDMuMzYtNi4zNCA5LjYtMTguNzUgMTYtMzEuOTgtMC4yMiAxMC4yNy0xLjI0IDIxLjE1LTUuNTMgMzUuMjJ6IiBmaWxsPSIjZmZmIi8+CiAgICAgIDxwYXRoIGQ9Im00MzkuNTUgNDM3Ljc2YzEuNjItOC41MSAyLjcxLTE2LjAyIDMuNTYtMjEuNzYgMC40OS0zLjM3IDEuNjEtOC45OCAzLjA3LTE1LjU3IDQuNzItMS44MSA5LjQ4LTAuODEgMTMuNjggMS43Ny0xLjA2IDEzLjYxLTEuODcgMjguMzktMS45NyAzNy45OHYwLjY4Yy02LjA2LTMuNTYtMTIuNjktNS4yNi0xOC4zNC0zLjF6IiBmaWxsPSIjZDIxMDM0Ii8+CiAgICAgIDxwYXRoIGQ9Im00MzIuMzIgNDY3LjMxYzMuMjItMTAuMzkgNS41Mi0yMC41MyA3LjIzLTI5LjU1IDUuNjUtMi4xNiAxMi4yOC0wLjQ2IDE4LjM0IDMuMDktMC4wNSA1LjgzIDAuMDggMTEuNC0wLjA0IDE3LjE1LTYuNCAxMy4yMy0xMi42NCAyNS42NC0xNiAzMS45OC0wLjEyLTAuMDYtMC4yMy0wLjEzLTAuMzQtMC4xOC0zLjY5LTIuMTItMTEuOTQtNS4yMy0xOS40NyAzLjMyIDIuMTUtNy4zMSA3LjEyLTE1LjYzIDEwLjI4LTI1LjgxeiIgZmlsbD0iIzAwNWNhYiIvPgogICAgICA8cGF0aCBkPSJtNDMyLjE4IDM1Ny40NGMxNC4yNS0xMS43NCAyNy4zMS0yMi40NiAzNC44OS0yOC41OC0xLjcxIDUuNjItNC42MSAxNC43NC03Ljc5IDIyLjk2LTAuNjcgMS43NC0xLjQzIDMuOTYtMi4yMyA2LjUybC00LjY1IDIuMjRjLTEuOTUtMi45NC0zLjctNS42NC0zLjctNS42NGwtMC41NCA3LjY4LTcuMDkgMy40MiA2LjggMC44LTAuNTkgOC4zNCA1LjQ4LTcuNzYgMS41OCAwLjE4Yy00LjI0IDE1LjIyLTguOSAzNS4xOC0xMC43MiA0NS4zMS01LjAyLTEzLjkxLTkuMDktMzQuMjMtMTEuNDQtNTUuNDd6IiBmaWxsPSIjMDA1Y2FiIi8+CiAgICAgIDxwYXRoIGQ9Im00NTUuNDkgMzYzLjU0Yy0wLjExIDAuMzgtMC4yMiAwLjc2LTAuMzMgMS4xNC0wLjA4LTAuMTEtMC4xNi0wLjIyLTAuMjQtMC4zNHoiIGZpbGw9Im5vbmUiLz4KICAgICAgPHBhdGggZD0ibTQ0Ny4yOCAzNzUuMTggMC41OC04LjM0LTYuNzktMC44IDcuMDktMy40MiAwLjU0LTcuNjhzMS43NCAyLjcgMy43IDUuNjRsNC42NS0yLjI0Yy0wLjUgMS42MS0xLjAzIDMuMzUtMS41NiA1LjJsLTAuNTcgMC44YzAuMDggMC4xMiAwLjE2IDAuMjMgMC4yNCAwLjM0LTAuMjggMC45NS0wLjU1IDEuOTMtMC44MyAyLjkybC0xLjU4LTAuMTh6IiBmaWxsPSIjZmZkMjAwIi8+CiAgICA8L2c+CiAgICA8ZyBzdHJva2Utd2lkdGg9IjIuMDY1NjIiPgogICAgICA8cGF0aCBkPSJtNDk4LjczMjc3IDI4My42NzkyMmMwLjY3NDUxIDAgMS4zNjk0Ni0wLjIyOTY0IDEuOTQxNzktMC43MDk3N2wyMTUuMjMxODUtMTgxLjg0MTA5YzEuMzA4MTMtMS4wODU0OSAxLjQ5MjEtMy4wNjg2MDIgMC40MDg3OS00LjQwNDU5NS0xLjA4MzMyLTEuMzM1OTkyLTMuMDA0NjctMS41MjM4NjYtNC4zMTI4MS0wLjQxNzQ5OGwtMjE1LjIzMTg0IDE4MS44MjAyM2MtMS4zMDgxOCAxLjEwNjM2LTEuNDkyMTMgMy4wODk0OC0wLjQwODgxIDQuNDA0NTkgMC42MTMyIDAuNzUxNSAxLjQ5MjEgMS4xNDgxMyAyLjM3MTAzIDEuMTQ4MTN6IiBmaWxsPSIjNDE0MTQyIi8+CiAgICAgIDxlbGxpcHNlIGN4PSI3MTMuOTY0NiIgY3k9Ijk4LjcyNzc0NSIgcng9IjYuOTM1MjQ4NCIgcnk9IjcuMDgyODQ3MSIgZmlsbD0iIzQxNDE0MiIvPgogICAgICA8cGF0aCBkPSJtMjIwLjkxNDAyIDI1OS4xNTEyM3YyNTcuNzgzOTJjMCAyOC41MTUwOCAzMS41Nzk2MiAyOS45OTcyIDY1LjQyODAzIDI5Ljk5NzJoNjEuNTI0MDJjMTAuNzUxMzggMCAyMy4wNTYxNyA4LjEyMDMxIDI3LjE0NDE1IDE1LjE1NTE3IDQuMDg3OTctNy4wMzQ4NiAxNi4zOTI3OC0xNS4xNTUxNyAyNy4xMjM3MS0xNS4xNTUxN2g2MS41MjQwM2MzMy44NDg0MSAwIDY1LjQ0ODQ1LTEuNDgyMTIgNjUuNDQ4NDUtMjkuOTk3MnYtMjU3Ljc4MzkyeiIvPgogICAgPC9nPgogICAgPGcgdHJhbnNmb3JtPSJtYXRyaXgoMi4wNDM5ODcyLDAsMCwyLjA4NzQ4ODMsLTI0Ni45NTQ2NCwtNTgyLjEwNjUzKSIgc3Ryb2tlLXdpZHRoPSIuOTk2MyI+CiAgICAgIDxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zMDQuMjkwMDEgNDA4SDM3NC4xNjQwMTFWNDcxLjkyMTAwMUgzMDQuMjkwMDF6Ii8+CiAgICAgIDxwYXRoIGQ9Im0zMDQuMjkgNDcxLjkydjY4Ljk1YzMuNTQtMi44MyA4LjQtNS4wMSAxMy4xNy01LjAxaDI5Ljg5YzIwLjU1IDAgMjYuODEtMi4xOSAyNi44MS05LjM3di01NC41N3oiIGZpbGw9IiMwMDVjYWIiLz4KICAgICAgPHBhdGggZmlsbD0iIzI4OTcyOCIgZD0iTTIzNC40MSA0MDhIMzA0LjI4NDAwMVY0NzEuOTIxMDAxSDIzNC40MXoiLz4KICAgICAgPHBhdGggZD0ibTIzNC40MSA0NzEuOTJ2NTQuNTdjMCA3LjE4IDYuMjcgOS4zNyAyNi44MiA5LjM3aDI5Ljg4YzQuNzcgMCA5LjYzIDIuMTggMTMuMTggNS4wMXYtNjguOTV6IiBmaWxsPSIjZmZkMjAwIi8+CiAgICAgIDxwYXRoIGQ9Im0yNzkuMTkgNDQ5LjI1djQxLjY5YzAgNC42MSA1LjE0IDQuODUgMTAuNjYgNC44NWgxMC4wMmMxLjc1IDAgMy43NSAxLjMxIDQuNDIgMi40NSAwLjY2LTEuMTQgMi42Ny0yLjQ1IDQuNDItMi40NWgxMC4wMmM1LjUxIDAgMTAuNjYtMC4yNCAxMC42Ni00Ljg1di00MS42OXoiIGZpbGw9IiNmZmYiLz4KICAgIDwvZz4KICAgIDxwYXRoIGQ9Im0zNzUuMDEwMjIgNDUwLjEzNTUyYy0yLjMwOTY5LTEuODc4NzQtNS40NTc0NS0zLjMzOTk3LTguNTQzODctMy4zMzk5N2gtMTkuMzU2NTZjLTEzLjMwNjM1IDAtMTcuMzczOS0xLjQ0MDM4LTE3LjM3MzktNi4xOTk4NHYtNzguNjM1N2g5MC41Mjgydjc4LjYzNTdjMCA0Ljc1OTQ2LTQuMDQ3MDggNi4xOTk4NC0xNy4zNzM4OSA2LjE5OTg0aC0xOS4zNTY1NGMtMy4wODY0MyAwLjAyMDgtNi4yMzQxOCAxLjQ2MTIzLTguNTIzNDQgMy4zMzk5N3oiIGZpbGw9IiNkMjEwMzQiIHN0cm9rZS13aWR0aD0iMS45NDg3MiIvPgogICAgPGVsbGlwc2UgY3g9IjM3NC4xMTc4MyIgY3k9IjQwMi4yOTAzMSIgcng9IjM5LjI4OTUyNCIgcnk9IjM0LjUxODcwMyIgZmlsbD0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyLjA1Nzk3Ii8+CiAgPC9nPgogIDxwYXRoIHRyYW5zZm9ybT0ibWF0cml4KDIuMDQzOTg3MiwwLDAsMi4wODc0ODgzLC0yNTEuMjYwNDgsLTU4Mi4xMDY1MykiIGQ9Ik0yNDQuMTQgNTE0LjkyIDI1Mi42IDUxMy4xOCAyNTUuMjcgNTA0Ljg3IDI1Ni44NiA1MTMuMTggMjY1LjU4IDUxNS43MyAyNTYuODYgNTE3LjYgMjU0LjQ1IDUyNS43OCAyNTIuNiA1MTcuNnoiLz4KICA8ZWxsaXBzZSBjeD0iMjY5LjY3MDEiIGN5PSI0OTMuNjE3OTIiIHJ4PSI2LjgyMDc4NSIgcnk9IjYuNzkwNTk5MyIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMi4wNTc5NyIvPgogIDxwYXRoIHRyYW5zZm9ybT0ibWF0cml4KDIuMDQzOTg3MiwwLDAsMi4wODc0ODgzLC0yNTEuMjYwNDgsLTU4Mi4xMDY1MykiIGQ9Ik0yNzYuMDMgNTE0LjkyIDI4NC40OSA1MTMuMTggMjg3LjE3IDUwNC44NyAyODguNzUgNTEzLjE4IDI5Ny40OCA1MTUuNzMgMjg4Ljc1IDUxNy42IDI4Ni4zNCA1MjUuNzggMjg0LjQ5IDUxNy42eiIvPgogIDxlbGxpcHNlIGN4PSIzMzQuODczMzIiIGN5PSI0OTMuNjE3OTIiIHJ4PSI2LjgyMjgyOTIiIHJ5PSI2Ljc5MDU5OTMiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIuMDU3OTciLz4KICA8cGF0aCB0cmFuc2Zvcm09Im1hdHJpeCgyLjA0Mzk4NzIsMCwwLDIuMDg3NDg4MywtMjUxLjI2MDQ4LC01ODIuMTA2NTMpIiBkPSJNMjU4LjggNDk0LjAyIDI2Ny4yNiA0OTIuMjggMjY5LjkzIDQ4My45NyAyNzEuNTIgNDkyLjI4IDI4MC4yNCA0OTQuODIgMjcxLjUyIDQ5Ni43IDI2OS4xMSA1MDQuODcgMjY3LjI2IDQ5Ni43eiIvPgogIDxlbGxpcHNlIGN4PSIyOTkuNjM0OTIiIGN5PSI0NDkuOTg5NDEiIHJ4PSI2LjgyMjgyOTIiIHJ5PSI2Ljc5MDU5OTMiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIuMDU3OTciLz4KICA8ZyB0cmFuc2Zvcm09Im1hdHJpeCgyLjA0Mzk4NzIsMCwwLDIuMDg3NDg4MywtMjQ2Ljk1NDY0LC01ODIuMTA2NTMpIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgICA8cGF0aCBkPSJtMzYxLjMyIDQzMS45MWMwLjk2LTEuODEtMC4wOS0yLjk2LTIuMjktMi45NiAwLjQ3LTIuNTktMC4yLTUuMDctMS45Mi00Ljk3IDAuOTYtMS42MyAwLjM5LTQuOTgtNC4wMS00LjYgMS4wNS0zLjgyLTAuNTgtNS4wNi00LjY5LTQuNTktMC44Ni0yLjU4LTIuNzctMS4yNC0yLjc3LTEuMjRzLTAuMzktMy4wNi00LjEyLTMuMDYtNC41OSAyLjc3LTQuNTkgMi43Ny0zLjA2IDAuMTktNC40IDMuNjRjLTEuOTEtMC4xOS00LjAxIDAtNS44MyA0LjItMS42MyAwLjItMi4zIDEuNzMtMi4zIDEuNzNzLTQuMzkgMC41Ny00LjM5IDMuMTUgMS44MSAyLjc4IDEuODEgMi43OCAwLjEgMS44MSAzLjM1IDEuNzJjLTEuMDUgMC4zOC00LjExLTAuNjctNS42NCAxLjM0LTMuMjYgMC4yOC0yLjIgNS41NCAwLjA5IDUuNjQtMC41NyAxLjcyIDIuMzkgMS45MSAzLjQ1IDEuMzQtMC4yOSAxLjE1IDEuNTIgMC45NiAzLjE1LTAuNDggMS44MiAxLjUzIDMuMTYgMC41NyAzLjE2IDAuNTdzMi44NyAwLjk2IDQuNjggMGMwLjQ4IDEuNzMgMi40OSAwIDIuNDkgMHMtMC4xIDEuNjMgMC45NiAyLjNjMC4yNSAwLjE2IDAgMTIuNjIgMCAxMi42MnMtNi4zMiA1LjkzLTYuNTEgMTAuMTRjMy40NS0yLjY4IDcuMDgtMy44MyA3LjA4LTMuODNzMC4yOSA1LjQ2IDAuODYgNi4zMmMwLjk2LTMuMzUgMS4zNC00LjY5IDEuMzQtNC42OXM0LjExIDQuNDkgNC43OCA2LjMxYzAuMzgtMi0wLjQ4LTcuMDctMC40OC03LjA3czguMDQgMS4zMyAxMC4yNCA0LjExYy0wLjk2LTMuNjQtMTAuNjItMTEtMTAuNjItMTFsLTAuNzctMTMuNjhzMC42Ny0xLjcyIDIuMi0yLjEgMi42OC0wLjY3IDIuNzgtMS45MWMwLjE5IDIuMTkgMS41MyA0LjY4IDQuNDkgMy41MyAyLjMgMi4zIDMuODMgMC4xIDQuMjEtMS43MiAyLjAxLTAuNDggMS45MS0yLjU4IDEuOTEtMi41OHMyLjIgMC4xIDIuMy0xLjM0YzEuMTUtMC4zOCAxLjUzLTEuOTEgMC0yLjM5em0tMjEuOTkgNS45M2MtMC4zMiAwLjE2LTAuNDktMS4zMy0xLjcyLTAuOTQgMC0wLjE3LTAuNTItMS4zNy0yLjA0LTEuMDQgMC0wLjg1LTAuNzItMS44Mi0yLjE4LTAuOTEgMS44OC0xLjE0IDAuNzEtMy4xOCAwLjcxLTMuMTggMS40IDAuMDkgMy4wOS0xLjAxIDMuMDktMS4wMXMwLjg0IDAuMjMgMi4yNCAwLjA2YzAgMC43OCAxLjcyIDEuOTggMS43MiAxLjk4cy0wLjEzIDEuMDggMC4wNiAyLjIxYy0wLjk3IDAuMjMtMS41NSAyLjY3LTEuODggMi44M3oiIGZpbGw9IiMyODk3MjgiLz4KICAgIDxnIGZpbGw9Im5vbmUiPgogICAgICA8cGF0aCBkPSJtMzI2LjEzIDQzNS4zNmMwLjE5LTAuNDgtMC4yOS0yLjc4IDEuOTEtMy4zNSAyLjItMC41OCAyLjY4IDEuMTUgMi42OCAxLjE1Ii8+CiAgICAgIDxwYXRoIGQ9Im0zMjcuNTYgNDI2Ljg1czAuNjcgMS45MSAzLjI1IDEuMjQiLz4KICAgICAgPHBhdGggZD0ibTMzMC4zMyA0MjIuNTRzLTAuMzggNC4zMSA0Ljc4IDIuMiAwLjIgNC4wMiA0LjIxIDEuNTMiLz4KICAgICAgPHBhdGggZD0ibTMzNC4zNSA0MjIuNzNjMC4xOSAwLjQ4IDEuMzQgMi4zOSAyLjMgMi40OSIvPgogICAgICA8cGF0aCBkPSJtMzM5LjEzIDQxOS41OGMwLjI5IDAgNi4wMy0wLjU4IDUuMjYgNC4xMSAzLjQ0LTIuODcgNS44NCAwLjM4IDYuMjIgMi44NyIvPgogICAgICA8cGF0aCBkPSJtMzQyLjM4IDQxMy43NGMtMC4xOSAwLjg2LTEuMDUgMi40OSAwLjU4IDMuMDYiLz4KICAgICAgPHBhdGggZD0ibTM0NS4wNiA0MTYuMDRzMS44MiAxLjUzIDEuNjMgMy4wNiIvPgogICAgICA8cGF0aCBkPSJtMzUyLjYyIDQyNS4yMmMwLjU3IDAuMTkgNi40MSAzLjI1IDEuMjQgNi42Ii8+CiAgICAgIDxwYXRoIGQ9Im0zNTUuODcgNDMxLjkxYzAuNTcgMC4xIDIuMiAzLjgzLTMuMzUgNC42OSIvPgogICAgICA8cGF0aCBkPSJtMzMzLjk1IDQyOXMyIDMuMiA1LjU0IDAuNTUiLz4KICAgICAgPHBhdGggZD0ibTM0MS45IDQzMC4yYzAuNDUgMC4zOCAwLjMzIDAuODUgMS40NSAwLjgyIi8+CiAgICAgIDxwYXRoIGQ9Im0zNDMuNzUgNDI4LjMxYzAgMC4xLTAuMyAxLjQ5IDAuNyAxLjY5Ii8+CiAgICAgIDxwYXRoIGQ9Im0zNDcuOTYgNDI5LjIzYzAuMDctMC4wNS0wLjA1IDIuMjctMi43NCAyLjE0Ii8+CiAgICAgIDxwYXRoIGQ9Im0zNDAuNDYgNDMxLjc1YzAuMjUgMC4wNSAxLjYyIDAuMjkgMi4zOS0wLjczIDAgMS4yMiAxLjM1IDEuMzIgMS40NSAxLjMgMC4wOS0wLjAyLTEuOCAxLjU5IDAuMSAzLjExLTAuNDUtMC4xOS0xLjYtMC4xOS0yLjEgMS41Ii8+CiAgICA8L2c+CiAgICA8cGF0aCBkPSJtMjcxLjIyIDQ2NS4yMnMtNy4zMSAzLjQ0LTguNjctOC4zMS0xLjI5LTE1LjA1LTEuMjktMTUuMDVsLTMuNTggMC4xNC0xLjA3IDIuMDFzLTExLjc2LTAuNS0xNi43Ny05LjZjNS4wMS05LjMxIDguNi0xNi40OCAxMC43NS0xNy4wNSAyLjE1LTAuNTggMy42NSAxLjM2IDcuMTYgMC4yOCAzLjUxLTEuMDcgNC42Ni00LjU4IDEwLjE4LTMuMzYgNS41MSAxLjIyIDguNTkgMy4yOSAxMS43NSAzLjAxIDMuMTUtMC4yOSA5LjYtMi4zNyAxMi4yNSAzLjk0IDIuNjUgNi4zIDIuODYgOC42NyAzLjM3IDEwLjAzIDAuNSAxLjM2LTEuNDQgMS43OS0zLjE2IDMuNDQtMS43MiAxLjY0LTIuNTEgNC45NC0zLjY1IDUuOTQtMS4xNSAxLjAxLTExLjU0IDQuMzctMTEuNTQgNC4zN3MtMS43OS0zLjM2LTIuMTUtMy4zNmgtNC4wOHMtMS4yOSAyLjIyLTIuMjkgNi44N2MtMSA0LjY2LTEuMzYgMTEuOSAwLjE0IDEzLjExIDEuNSAxLjIyIDMuNTgtMC40OSAyLjY1IDMuNTl6IiBmaWxsPSIjZmZmIi8+CiAgICA8ZyBmaWxsPSJub25lIj4KICAgICAgPHBhdGggZD0ibTI1Ny4zMiA0NDIuMjJzLTAuNS00LjIzLTAuMzYtNi4wMmMwLjE1LTEuNzktMi41LTMuMjktMi41OC02LjQ0LTAuMDctMy4xNiAxLjk0LTUuOTUgMi41OC03LjM4Ii8+CiAgICAgIDxwYXRoIGQ9Im0yNjEuMjYgNDQxLjg2czAtMy41MS0wLjE0LTMuNzJjLTAuMTUtMC4yMi0xLjE1IDAuMTQtMS4xNSAwLjE0Ii8+CiAgICAgIDxwYXRoIGQ9Im0yNzAgNDQyLjk0YzAuNzItMy4wOCAwLjI5LTUuMTYgMS4zNi01LjQ1Ii8+CiAgICAgIDxwYXRoIGQ9Im0yNzUuMDkgNDQxLjg2Yy0wLjI5LTEuNTctMC40My0zLjcyIDAuNTctNS4zIDEuMDEtMS41OCAzLjAxLTQuNjYgMy4yMy03LjMxIDAuMjEtMi42NS0xLjc5LTMuODctMS43Mi03Ljk1Ii8+CiAgICAgIDxwYXRoIGQ9Im0yODMuMjYgNDMxLjYyYzAuNTcgMC40MyAyLjIyIDEuNjQgMS43MiA0LjQ0Ii8+CiAgICAgIDxwYXRoIGQ9Im0yODYuMTIgNDI4LjMyYzAuMjIgMCAyLjg3IDIuMjIgMi4xNSA1LjE2Ii8+CiAgICAgIDxwYXRoIGQ9Im0yNzguOTYgNDE5Ljk0YzIuNTggMS4wNyA2LjczLTEuNzkgOC4xNyAxIi8+CiAgICAgIDxwYXRoIGQ9Im0yNjMuMTMgNDIwLjE1YzIuNS0wLjU3IDUuNzMtMS4xNCA2Ljk0IDAuMjIiLz4KICAgICAgPHBhdGggZD0ibTI0OS41MSA0MjMuMDJjMS45NC0xLjU4IDQuNjYtMS45MyA1LjIzLTAuODYiLz4KICAgICAgPHBhdGggZD0ibTI0Ni4xNCA0MjkuMDRzLTIuNjUgNC4xNS0yLjkzIDQuNDQiLz4KICAgICAgPHBhdGggZD0ibTI0OS41OCA0MzAuNDdzLTIuNzIgMy4zNy0zLjQ0IDQuNTIiLz4KICAgICAgPHBhdGggZD0ibTI1MS41OSA0MzMuMTlzLTIuOCAxLjg3LTIuNzIgMy40NCIvPgogICAgPC9nPgogICAgPHBhdGggZD0ibTI1Ni43MiA0NDQuMXMtMS43NCAxMC43My0zLjQ5IDE2LjE1YzQuNDItNS4wOCA4LjA4LTE1LjUgOC4wOC0xNS41bDAuMDQtMi44OS0zLjM3IDAuMTR6IiBmaWxsPSIjZmZmIi8+CiAgICA8cGF0aCBkPSJtMjc0LjQgNDQxLjVzLTAuMTcgMTQuMDggMS41IDIwYy01LjA5LTYuNTgtNS45Mi0xOC4yNS01LjkyLTE4LjI1bDEuMjUtMS41OHoiIGZpbGw9IiNmZmYiLz4KICAgIDxwYXRoIGQ9Im0yNTguMjYgNDMyLjQ0YzEuMS0wLjM5IDEuNS0wLjczIDIuMzMtMC4yNCAwLjgyIDAuNDkgMS4zNyAxLjcxIDEuMzcgMS43MSIgZmlsbD0ibm9uZSIvPgogICAgPHBhdGggZD0ibTI2MC4zMSA0MzIuMjlzLTAuNTIgMC4xOC0wLjQzIDEuMjVjMC4xIDEuMDggMS44MSAwLjg2IDEuNzItMC4xOC0wLjA2LTAuNy0xLjI5LTEuMDctMS4yOS0xLjA3eiIvPgogICAgPHBhdGggZD0ibTI3NS43OSA0MzEuMTZjLTEuMS0wLjQtMS41LTAuNzMtMi4zMy0wLjI0LTAuODIgMC40OC0xLjM3IDEuNzEtMS4zNyAxLjcxIiBmaWxsPSJub25lIi8+CiAgICA8cGF0aCBkPSJtMjczLjc0IDQzMS4wMXMwLjUyIDAuMTggMC40MyAxLjI1LTEuODEgMC44Ni0xLjcxLTAuMThjMC4wNi0wLjcgMS4yOC0xLjA3IDEuMjgtMS4wN3oiLz4KICAgIDxwYXRoIGQ9Im0xNTYuMTUgNTEzLjIzczExLjU0IDcuNTQgMy45OSAxOS45OGMtNy41NCAxMi40My0xMS4zMiAxNC45OC03Ljg4IDIxLjA5IDMuNDQgNi4xIDE4LjIxIDguMjEgMjYuMzEgNi43NyA4LjExLTEuNDUgNTAuMTgtNS4xMSA3MC45NCAyLjExIDUuNDMgNC4yMiAxNi45OCAyMS4zMSAxNi4zMSAyMy44Ni0wLjY2IDIuNTYtMi42NiAzLjc4LTcuODggNS01LjIxIDEuMjItNS45OSA1LjIyLTIuNTUgNi42NnMyOC43NiA2LjgyIDUzLjEyIDYuMzhjMjQuMzctMC40NCA0NS44OC01LjkzIDUxLjE1LTkuODggMC44OC0zLjI5LTExLjQzLTEuNjYtMTIuMzgtOS4xOHM2Ljg1LTIwLjgzIDExLjUzLTIzLjA2IDI1LjA3LTUuMjEgMzkuODItNi4wOWMxNC43NS0wLjg3IDQzLjI1IDQuMjUgNTUuMjUtMnM5Ljc1LTEzLjUgMS43NS0xOS43NS05LjUtMTkuMTItMS4xMy0yNC43NWMtMi4xMiA5IDUgMTcuMTMgMTEgMjEuODhzMTMuNzUgMTQuNSA0LjM4IDI0LjVjLTkuMzggMTAtMjguMzggMTIuMzctMjguMzggMTIuMzdzMTAuNSAzLjUgNy42MiAxNi4zOGMtMi44NyAxMi44OC0yMS4xMiAxOS4zOC0zNi44NyA1LjEyIDEwLjYzIDMuMzggMjMuNjMgNC4zOCAyNS4yNS0zLjEycy04LjI1LTEyLTM0LjEyLTEyLjc1Yy0yNS44OC0wLjc1LTQwLjUgMS43NS00My42MyA0LjUgMiA1IDExIDQuNSAxMS43NSA4LjYzIDAuNzUgNC4xMi0xLjg4IDE1LjI0LTUuODggMTkuODctMy4yNCAzLjEzLTIxIDExLjI1LTQ4Ljg3IDExLjc1cy01Ni0xLjc1LTY2Ljc1LTYuMTJjLTktMTEuMzgtMTEuMTItMTkuODgtMTEuMTItMjIgMC0yLjEzIDEuNjItNC42MyA2LjI0LTUuNzYgNC42My0xLjEyIDYuNzYtMi4xMiA3LTUuNjItOC4zNy0zLjI1LTI3Ljc0LTUuODgtNDkuNS01LTIxLjc0IDAuODgtMzIuNSA4LjYyLTI3LjI0IDE3IDUuMjQgOC4zOCAxOS42MiA0LjM4IDIyIDIuNzUtNS44OCA1LTIwLjI2IDguODctMjguNzYgMi4xMy04LjUtNi43Ni01Ljg3LTE4Ljg4IDAuMjYtMjIuMjYtOS42My0yLjg3LTMwLjg4LTEzLjg3LTMxLjUtMjAuODctMC42My03IDMtMTEuMTMgMTEuNS0xOC44NyA4LjUtNy43NiAxMC4yOS0xNi4zIDcuMjctMjEuNjV6IiBmaWxsPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEuMjUiLz4KICAgIDxnIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iMS4yNSI+CiAgICAgIDxwYXRoIGQ9Im0yNDQuMTIgNTc3Ljc1czIwLjEzIDQuMTMgMjEuMTMgNy4xMyIvPgogICAgICA8cGF0aCBkPSJtMjM4Ljc1IDU5MS44OHMzLjEzIDQuNSAxOS4yNSA3LjUiLz4KICAgICAgPHBhdGggZD0ibTM0Ny41IDU4Ni42MmMtMC4xMi0xLjg3IDEtNC4yNCAxNC04LjM3Ii8+CiAgICAgIDxwYXRoIGQ9Im0zNzEuMTIgNTg3LjM4Yy0wLjEyIDIuMjQtNi4zNyA1LjUtMTIuNzQgOC42MiIvPgogICAgPC9nPgogIDwvZz4KICA8ZyBzdHJva2Utd2lkdGg9IjIuMDY1NjIiPgogICAgPHBhdGggZD0ibTEzOS43MjY4NiA1OTcuMDMyMDcgMS41NzM4NyA5Ljg3MzgyYzAuNDA4OCAyLjU2NzYyIDEuMzg5OTEgMy42MzIyNCA0LjQzNTQ1IDMuMTEwMzYgMi44ODIwMi0wLjQ4MDE0IDMuNDc0NzgtMS44MTYxMiAzLjA2NTk4LTQuMzYyODVsLTEuNTczODctOS44NzM4MiAzLjEyNzMtMC41MjE4OCAxLjU3Mzg3IDkuODUyOTVjMC4yNDUyOCAxLjYwNzM3IDAuMzI3MDQgMi44ODA3My0wLjQ0OTY3IDQuMDcwNi0xLjA2Mjg4IDEuNjI4MjUtMi44MDAyNyAyLjYwOTM3LTUuMzE0MzcgMy4wNDc3My0yLjY5ODA2IDAuNDM4MzgtNC42Mzk4NSAwLjE0NjEtNi4yNzUwNC0xLjA4NTQ3LTEuMjY3MjctMC45ODExMi0xLjQ3MTY3LTIuMjMzNjMtMS42OTY1MS0zLjczNjYzbC0xLjU3Mzg3LTkuODUyOTV6Ii8+CiAgICA8cGF0aCBkPSJtMTU5LjQzMDkgNjEwLjE0MTQ5LTAuNTcyMzItMTUuNzE4NzkgMy4yMjk1LTAuMTI1MjggMTEuMTM5NzMgMTEuNTAyMDUtMC41OTI3Ni0xMS44OTg2OSAzLjEwNjg2LTAuMTA0NDYgMC41OTI3NiAxNS43MTg3OS0zLjA0NTU0IDAuMTA0NDctMTEuMzY0NTctMTEuODM2MDcgMC42NTQwOCAxMi4yMzI2OHoiLz4KICAgIDxwYXRoIGQ9Im0xODIuNzMyMzUgNjA5LjQ5NDM4di0xNS43Mzk2NmgzLjE0Nzc0djE1LjczOTY2eiIvPgogICAgPHBhdGggZD0ibTE5NC43MTAxMiA2MDkuNTk4NzQgMC4zNjc5Mi0xMy41ODk1NC00LjA4Nzk4LTAuMTA0NDcgMC4wNjEzLTIuMTI5MjMgMTEuMzAzMjQgMC4zMTMxNC0wLjA0MDkgMi4xMDgzNC00LjA4Nzk2LTAuMTA0NDctMC4zNjc5NCAxMy41ODk1NnoiLz4KICAgIDxwYXRoIGQ9Im0yMDYuNjY3NDQgNjEwLjAzNzEyIDEuMDAxNTQtMTUuNjk3OTIgMTEuMjgyOCAwLjc1MTUtMC4xMjI2NiAyLjA4NzQ5LTguMTM1MDYtMC41NDI3NS0wLjMwNjU5IDQuNjc1OTggOC4xNTU0OSAwLjU0Mjc1LTAuMTQzMSAyLjA2NjYxLTguMTM1MDctMC41NDI3NS0wLjMwNjYxIDQuNjk2ODcgOC4xNTU1MSAwLjU0MjcyLTAuMTQzMSAyLjE3MXoiLz4KICAgIDxwYXRoIGQ9Im0zMDguODg3MjMgNjk5LjE1MTk5IDEuNDEwMzUtMTUuNjU2MTcgNi45OTA0NiAwLjY0NzEzYzYuNjAyMDYgMC42MjYyNSAxMC42MDgyNyA0LjI3OTM1IDEwLjE3OTAyIDguOTM0NDUtMC4yNDUyNiAyLjY5Mjg3LTIuMDAzMDkgNC43ODAzNS00Ljk0NjQzIDUuOTcwMjItMi40MzIzNSAxLjAwMTk5LTQuNjYwMyAwLjk2MDI0LTcuNTQyMzMgMC42ODg4N3ptNy4wNTE3Ny0xLjQ0MDM2YzQuODg1MTIgMC40ODAxMyA4LjA1MzI5LTEuNDQwMzggOC4zNTk5LTQuOTA1NiAwLjMyNzAyLTMuNTQ4NzQtMi41MzQ1NS02LjA3NDU5LTcuOTEwMjMtNi41NzU1N2wtMy4yMjk1LTAuMzEzMTQtMS4wNDI0NCAxMS40Mzk0NXoiLz4KICAgIDxwYXRoIGQ9Im0zMzEuMTg3MTUgNzAxLjExNDI1IDEuMDIxOTktMTUuNjk3OTQgMy4xNDc3MyAwLjIwODc3LTEuMDIxOTkgMTUuNjk3OTF6Ii8+CiAgICA8cGF0aCBkPSJtMzYyLjQxOTI1IDY5NC43MjY1MmMtMC41MTA5OSA0Ljk4OTA4LTUuMjUzMDQgOC4wMzY4MS0xMS40NDYzMyA3Ljc4NjM0LTMuMjQ5OTMtMC4xMjUyOS01Ljk4ODg4LTEuMTQ4MTQtOC4xMzUwNy0zLjA0NzczLTEuNzc4MjUtMS41NDQ3NS0yLjY3NzYyLTMuNTA2OTktMi41OTU4NC01LjY3OCAwLjA4MTgtMi4xOTE4NCAxLjMyODU3LTQuMTU0MDggMy42MzgyOS01LjY1NzA4IDIuMTY2NjItMS40NDAzNyA0LjgwMzM3LTIuMDY2NjEgNy45OTE5OS0xLjk0MTM2IDQuNDM1NDQgMC4xODc4OSA3LjgwODAzIDEuODk5NjEgOS4zODE5MSA0LjY3NTk4bC0zLjg4MzU4LTAuMTQ2MTFjLTEuMzg5OTItMS4zOTg2Mi0zLjM5MzAzLTIuMTcwOTgtNS44NDU4MS0yLjI1NDQ4LTIuMDQzOTktMC4xMDQ0Ni0zLjk2NTMzIDAuMzk2Ni01LjQzNzAxIDEuMzk4NjEtMS41OTQzIDEuMDY0NjItMi40OTM2NyAyLjU2NzYyLTIuNTc1NDIgNC4wNzA2LTAuMDYxMyAxLjY2OTk4IDAuNjc0NTEgMy4yMTQ3NSAyLjA0Mzk5IDQuMzIxMSAxLjQ3MTY3IDEuMTg5ODggMy40OTUyMiAxLjkyMDQ5IDUuNTE4NzcgMi4wMDM5OSAzLjI3MDM3IDAuMTI1MjggNS44ODY2OC0xLjAyMjg1IDcuNjQ0NS0zLjQ2NTI0bC05Ljg1MjAyLTAuNDE3NDkgMC4wODE4LTIuMjEyNzR6Ii8+CiAgICA8cGF0aCBkPSJtMzY2LjQ4Njc5IDcwMi43NDI0OCAwLjE4Mzk5LTE1LjczOTY3IDMuMjQ5OTUgMC4wMjA4IDEwLjU2NzQzIDEyLjA0NDgxLTAuMDIwNC0xMS45MTk1NiAzLjEyNzI5IDAuMDQxOC0wLjE4Mzk4IDE1LjczOTY3LTMuMDI1MS0wLjA0MTgtMTAuODEyNy0xMi4zNzg4MSAwLjA4MTggMTIuMjUzNTV6Ii8+CiAgICA8cGF0aCBkPSJtMzkwLjA3NDQgNzAyLjg2NzcyLTAuMTIyNjUtMTUuNzM5NjQgMy4xNjgxOS0wLjAyMDggMC4xMDIyMiAxNS43Mzk2NXoiLz4KICAgIDxwYXRoIGQ9Im00MDMuNjY2OTIgNzAyLjY1ODk4LTAuNDcwMTEtMTMuNTg5NTYtNC4wNjc1NSAwLjE0NjExLTAuMDYxMy0yLjEyOTI2IDExLjMwMzI1LTAuMzk2NjMgMC4wNjEzIDIuMTI5MjUtNC4wNjc1MyAwLjE0NjExIDAuNDQ5NjggMTMuNTg5NTN6Ii8+CiAgICA8cGF0aCBkPSJtNDE4LjYyODkxIDcwMS44ODY2LTEuNTczODYtMTUuNjU2MTQgMTEuMjQxOTItMS4xNjkwMSAwLjIyNDgzIDIuMDg3NDgtOC4xMTQ2MiAwLjg1NTg4IDAuNDcwMTEgNC42NTUxIDguMTE0NjMtMC44NTU4NyAwLjIwNDM5IDIuMDQ1NzQtOC4xMTQ2MiAwLjg1NTg3IDAuNDcwMTMgNC42OTY4MyA4LjExNDYxLTAuODU1ODUgMC4yMDQzOSAyLjE1MDExeiIvPgogICAgPHBhdGggZD0ibTUwNi4wNzA2NyA2MTIuNTYyOTktMi4wNjQ0Mi0xMy40NDM0My00LjAyNjY2IDAuNjQ3MTItMC4zMjcwMy0yLjA4NzQ4IDExLjE4MDYtMS43OTUyNSAwLjMwNjYxIDIuMDg3NDktNC4wMjY2NyAwLjY0NzEzIDIuMDg0ODggMTMuNDQzNDF6Ii8+CiAgICA8cGF0aCBkPSJtNTE4LjEwOTc1IDYxMC44NTEyMy0xLjIyNjM4LTE1LjY3NzAzIDYuMjc1MDUtMC41MjE4NmM1LjI5MzkyLTAuNDE3NDkgOC4xNzU5NSAxLjE2ODk3IDguNDQxNjUgNC40MjU0NyAwLjE4Mzk5IDIuNTA0OTctMi4xMjU3NCA0LjY1NTEtNS44MjUzNyA1LjA5MzQ3bDYuNjQyOTcgNS41MTA5Ny0zLjk0NDg5IDAuMzEzMTItNy43ODc1OS02LjY3OTk3IDAuNTcyMyA3LjI2NDQ2em00LjE5MDE5LTcuOTMyNDZjNC4zMTI4Mi0wLjM1NDg3IDYuMzU2NzktMS41MjM4NiA2LjIxMzcxLTMuNjExMzItMC4xNjM1NC0yLjA4NzQ5LTIuMTI1NzMtMi43NzYzNy01Ljk0Nzk5LTIuNDYzMjVsLTIuMzUwNiAwLjE4Nzg3IDAuNDcwMTMgNi4wMTE5N3oiLz4KICAgIDxwYXRoIGQ9Im01MzguNTkwNTIgNjA5LjQxMDg5LTMuMzUyMTUgMC4wODM1IDguMTM1MDktMTUuOTQ4NDEgMy4wNjU5OC0wLjA4MzUgOC45MTE3NSAxNS40ODkxNy0zLjQ1NDMyIDAuMTA0NDYtMi41MTQxMS00LjUwODk2LTguNDYyMSAwLjIwODc0em02LjM3NzIyLTEyLjk0MjQzLTIuOTYzNzcgNi4wNTM3MSA2LjE5MzI3LTAuMTY3MTF6Ii8+CiAgICA8cGF0aCBkPSJtNTYyLjgzMjE5IDYwOS4wNTYtOC4yOTg1OS0xNS44MDIyOSAzLjM1MjE3IDAuMDIwOCA1Ljg4NjY2IDExLjc5NDMxIDYuMDkxMDctMTEuNjg5OTQgMy4zMTEyNiAwLjAyMDgtOC40ODI1MiAxNS42NzcwMnoiLz4KICAgIDxwYXRoIGQ9Im01NzQuMDUzNjkgNjA5LjE4MTI1LTMuMzMxNzEtMC4xMjUyOSA5LjA3NTMyLTE1LjQwNTY3IDMuMDQ1NTQgMC4xMjUyOCA3Ljk3MTU0IDE2LjAzMTg5LTMuNDU0MzItMC4xNDYxLTIuMjI3OTYtNC42NTUwOC04LjQ2MjExLTAuMzEzMTJ6bTcuMTUzOTYtMTIuNTA0MDUtMy4zMzE3MiA1Ljg0NDk3IDYuMTkzMzEgMC4yMjk2MnoiLz4KICAgIDxwYXRoIGQ9Im01OTUuMzExMTYgNjEwLjIwNDEyIDEuMTg1NTEtMTUuNjk3OTIgMy4xNDc3NCAwLjI1MDUxLTEuMTg1NTIgMTUuNjk3OTJ6Ii8+CiAgICA8cGF0aCBkPSJtNjA1LjUxMDY2IDYxMS4xMDE3NCAxLjk4MjY1LTE1LjU5MzUzIDMuMTI3MzEgMC40MTc0OS0xLjY5NjUyIDEzLjQ0MzQyIDcuMDkyNjQgMC45MzkzOS0wLjI4NjE1IDIuMTUwMTF6Ii8+CiAgPC9nPgogIDxwYXRoIGQ9Im0zNzUuMDQ2MDUgNTc5LjQ1OWMtMjEuMDc1NTkgMC0zOC4xOTQ4MSAxNy4wMDY2NS0zOC4xOTQ4MSAzNy45Njk2NXMxNy4xMTkyMiAzNy45Njk2NSAzOC4xOTQ4MSAzNy45Njk2NWMyMS4wNzU1OCAwIDM4LjE1NzMtMTcuMDA2NjUgMzguMTU3My0zNy45Njk2NXMtMTcuMDgxNzItMzcuOTY5NjUtMzguMTU3My0zNy45Njk2NXptMCA2LjUwNjRjMTcuNDk0MjMgMCAzMS42NTA4NyAxNC4wMjUzMyAzMS42NTA4NyAzMS4zNTA3NSAwIDE3LjMyNTQxLTE0LjE1NjY0IDMxLjQwNjk5LTMxLjY1MDg3IDMxLjQwNjk5LTE3LjQ3NTQ5IDAtMzEuNzA3MTMtMTQuMDgxNTgtMzEuNzA3MTMtMzEuNDA2OTkgMC0xNy4zMjU0MiAxNC4yMzE2NC0zMS4zNTA3NSAzMS43MDcxMy0zMS4zNTA3NXoiIGZpbGw9IiMyODk3MjgiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIuNTgxOTQiLz4KICA8ZyB0cmFuc2Zvcm09Im1hdHJpeCgyLjA0Mzk4NzIsMCwwLDIuMDg3NDg4MywtMjQ2Ljk1NDY0LC01ODIuMTA2NTMpIiBmaWxsPSIjZmZmIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxLjYzNzI3ODIiPgogICAgPHBhdGggZD0ibTI5My40OCA1OTguNjFjMC4zNy0wLjA1IDEwLjgzLTIyLjk5IDEwLjgzLTIyLjk5bDEwLjgyIDIyLjk5LTEwLjgyLTQuMjl6Ii8+CiAgICA8cGF0aCBkPSJtMjkzLjQ3IDU1MC42NGMwLjM3IDAuMDUgMTAuODIgMjIuOTkgMTAuODIgMjIuOTlsMTAuODMtMjIuOTktMTAuODMgNC4yOXoiLz4KICAgIDxwYXRoIGQ9Im0yNzkuMzcgNTg1LjI0YzAuMDUtMC4zNiAyMy40OC0xMC42IDIzLjQ4LTEwLjZsLTIzLjQ4LTEwLjYgNC4zOCAxMC42eiIvPgogICAgPHBhdGggZD0ibTMyOS4yMiA1NjQuMDJjLTAuMDUgMC4zNi0yMy40OCAxMC42LTIzLjQ4IDEwLjZsMjMuNDggMTAuNi00LjM4LTEwLjZ6Ii8+CiAgPC9nPgogIDxlbGxpcHNlIGN4PSIzNzUuMDI3MTMiIGN5PSI2MTcuMzg0MzQiIHJ4PSIyMy4yMzAxOTQiIHJ5PSIyMi45MTAxOTYiIGZpbGw9IiM0MGNmZmYiIHN0cm9rZT0iI2JmOWIzMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuODc1MDIiLz4KICA8ZWxsaXBzZSBjeD0iMzc0Ljg3NTYxIiBjeT0iNjE3LjUzNTUyIiByeD0iMTcuNzkxODc0IiByeT0iMTcuNTQ2MTUiIHN0cm9rZT0iI2JmOWIzMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuNzg1NjgiLz4KICA8cGF0aCB0cmFuc2Zvcm09Im1hdHJpeCgxLjkyNDU4MTcsMCwwLDEuOTY0NzkxMywtMjEzLjIzOTI1LC01MTEuMzE1MTYpIiBmaWxsPSIjYmY5YjMwIiBkPSJNMzA1LjUxIDU2Ni4xNiAzMDcuNDQgNTcyLjA5IDMxMy42NiA1NzIuMDkgMzA4LjYyIDU3NS43NSAzMTAuNTUgNTgxLjY4IDMwNS41MSA1NzguMDEgMzAwLjQ3IDU4MS42OCAzMDIuNCA1NzUuNzUgMjk3LjM1IDU3Mi4wOSAzMDMuNTggNTcyLjA5eiIvPgogIDxnIHRyYW5zZm9ybT0ibWF0cml4KDIuMDQzOTg3MiwwLDAsMi4wODc0ODgzLC0yNDYuOTU0NjQsLTU4Mi4xMDY1MykiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuMzUiPgogICAgPHBhdGggZD0ibTI0Ni40OCAzMDUuNzNjLTAuNCAyLjM3IDQuMzQgNy43NyAzLjE2IDEwLjkzLTEuMTkgMy4xNi03Ljc3IDMuOTUtMjQuODggNy44OS0xNy4xMSAzLjk1LTE2LjE5IDE1LjkzLTE0LjYxIDIzLjU3LTEzLjY5LTEwLjAxLTYuMTktMjUuMTUtMS4xOS0zMC4wMi04LjE2IDEuMTktMjEuMDYtMS44NC0yOS4zNS01LjI2LTguMy0zLjQzLTExLjg1LTcuMjQtMTguOTYtNi4wNiAwIDAgNS45Mi0yLjg5IDIxLjcyIDAgMTUuOCAyLjkgMzYuNzMgNC4yMSA1My4wNS00LjA4LTYuMDUtMTAuNTMtNi45Ny0xMS45OCAxMC45My0xNi41OCAxNy45LTQuNjEgMzkuNjItNi41OSA2Ny43OS02LjU5czUyLjI2IDcuOSA1OS4zNyAxMC40IDAuNTMgNy43Ny0xLjA1IDEwLjY3YzYuMzIgMy4wMiAxOS4yMiAxMC43OSAzNC43NSA4LjE2IDE1LjUzLTIuNjQgMjYuNDYtNi44NSA0MS4zMy0zLjY5LTEwLjEzIDEuMzItMTUuNCAzLjI5LTIyLjI0IDcuNTEtNi44NSA0LjIxLTIzLjE3IDcuNzYtMzIuMTIgNS43OSAxMS40NSA4Ljk1IDEwLjkyIDIxLjk4IDMuMDMgMjkuMDkgMS45Ny0xMC42NiAwLjUyLTE5LjM1LTE4LjctMjQuNjItMTkuMjItNS4yNi0yNi45OC0yLjI0LTE5Ljg3LTE3LjI0LTYuOTgtNC4zNS0zNi4zNC03LjUxLTUzLjMyLTcuNjRzLTQ3LjM5IDMuNTYtNTguODQgNy43N3oiIGZpbGw9IiNmZmYiLz4KICAgIDxwYXRoIGQ9Im0yMzkuMzEgMzA5LjljLTAuMjItMi4wMiA0LjczLTQuMDUgOS4yLTQuOTQtMi4zMiAxLjgzLTIuNDYgMC41OC0xLjQzIDIuOTVzMi4wNiA1LjE5IDIuMDYgNS4xOS0yLjE1LTEuNTItNC4zNC0xLjk3LTMuNy0wLjI5LTUuNDktMS4yM3oiLz4KICAgIDxwYXRoIGQ9Im0zNzIuNDYgMzAwLjZzLTUuMzEgNy43MS03LjQxIDEwLjA3Yy0yLjExIDIuMzYtNy45MiAwLjA4LTkuMDEgMy4zNyIgZmlsbD0ibm9uZSIvPgogICAgPHBhdGggZD0ibTM1Ni4yOSAzMDQuNTIgMi40NCAxLjFjLTIuMTQgMy42LTIuNDEgNy43NC0yLjQ0IDguNDYgMC4wNC0wLjQ1IDAuMzMtMi4wNiAyLjg2LTIuMDYgMi45NSAwIDUuMzEtMC44NCA1LjMxLTAuODRsMS43Ny0yLjE5Yy0yLjI4LTIuMzYtOS45NC00LjQ3LTkuOTQtNC40N3oiLz4KICAgIDxwYXRoIGQ9Im0zNTYuMjkgMzE0LjJzMC0wLjA0IDAuMDEtMC4xMmMtMC4wMSAwLjA4LTAuMDEgMC4xMi0wLjAxIDAuMTJ6Ii8+CiAgPC9nPgogIDxwYXRoIGQ9Im00MzQuMDA3NCAxNDMuNDAwODljMCAxMjYuNTcxMDgtMTAwLjM0MzcxIDIyOS4xNzI4LTIyNC4xMjQ1NiAyMjkuMTcyOC0xMjMuNzgwODYgMC0yMjQuMTI0NTYtMTAyLjYwMTcyLTIyNC4xMjQ1Ni0yMjkuMTcyOCAwLTEyNi41NzEwOCAxMDAuMzQzNy0yMjkuMTcyOCAyMjQuMTI0NTYtMjI5LjE3MjggMTIzLjc4MDg1IDAgMjI0LjEyNDU2IDEwMi42MDE3MyAyMjQuMTI0NTYgMjI5LjE3Mjh6IiBjb2xvcj0iIzAwMCIgZmlsbD0ibm9uZSIvPgogIDxnIHRyYW5zZm9ybT0ibWF0cml4KDIuMDQzOTg3MiwwLDAsMi4wODc0ODgzLC0yNjUuMTY0OTQsLTM1OC43ODcwNSkiPgogICAgPHBhdGggZD0ibTI2My41OSAxOTMuNDctMC4zMS0xLjQgNC4yLTguNjNxMC40NS0wLjkxIDAuODgtMS42MmwtNi4zNyAxLjQzLTAuMy0xLjM0IDguMTctMS44NCAwLjMxIDEuMzUtNC42MyA5LjM1LTAuNTEgMC45NiA3LjI4LTEuNjQgMC4zIDEuMzV6Ii8+CiAgICA8cGF0aCBkPSJtMjcyLjg2IDE4NS41NnEtMC40OC0yLjg3IDAuNzktNC43NXQzLjcxLTIuMjlxMS41OS0wLjI3IDMgMC4yOCAxLjQyIDAuNTUgMi4zMiAxLjggMC45IDEuMjYgMS4xOSAyLjk5IDAuMjkgMS43NS0wLjE5IDMuMjYtMC40OCAxLjUtMS42NSAyLjQzLTEuMTggMC45My0yLjY5IDEuMTgtMS42MyAwLjI3LTMuMDQtMC4zdC0yLjMtMS44M3EtMC44OS0xLjI1LTEuMTQtMi43N3ptMS41Ny0wLjIzcTAuMzUgMi4wOCAxLjY3IDMuMDkgMS4zMiAxLjAyIDMuMDIgMC43MyAxLjcyLTAuMjggMi42My0xLjY4dDAuNTQtMy42M3EtMC4yMy0xLjQxLTAuODktMi4zOC0wLjY1LTAuOTctMS42Ni0xLjM5LTEuMDEtMC40My0yLjE2LTAuMjQtMS42MiAwLjI3LTIuNiAxLjU4dC0wLjU1IDMuOTJ6Ii8+CiAgICA8cGF0aCBkPSJtMjk1Ljc1IDE4OC4xNS0wLjc1LTExLjY3IDEuNTUtMC4xIDAuMzcgNS43OSA1LjQyLTYuMTYgMi4xLTAuMTMtNC42IDUuMDQgNS41NiA2LjYxLTIuMDQgMC4xMy00LjUzLTUuNjQtMS43OSAxLjk5IDAuMjYgNC4wNHoiLz4KICAgIDxwYXRoIGQ9Im0zMDguNzUgMTg3LjQ2LTMuMTEtMTEuN2gxLjU5bDEuNzggNy42N3EwLjI5IDEuMiAwLjUgMi4zOSAwLjQ1LTEuODcgMC41My0yLjE2bDIuMjEtNy45aDEuODdsMS42OCA1LjkycTAuNjMgMi4yIDAuOTIgNC4xNCAwLjIyLTEuMTEgMC41OC0yLjU1bDEuODItNy41MmgxLjU2bC0zLjIgMTEuN2gtMS40OWwtMi40Ny04LjkxcS0wLjMxLTEuMTEtMC4zNy0xLjM3LTAuMTggMC44MS0wLjM0IDEuMzdsLTIuNDggOC45MnoiLz4KICAgIDxwYXRoIGQ9Im0zMjIuMTYgMTg3LjYgMC43My0xMS42OCA4LjQ0IDAuNTMtMC4wOSAxLjM4LTYuOS0wLjQzLTAuMjIgMy41NyA2LjQ2IDAuNDEtMC4wOSAxLjM3LTYuNDUtMC40MS0wLjI1IDMuOTggNy4xNiAwLjQ0LTAuMDggMS4zOHoiLz4KICAgIDxwYXRoIGQ9Im0zNDEuMSAxODkuMjYgMC4yMi0xLjQyIDcuMDktNi40NnEwLjc1LTAuNjkgMS40MS0xLjE4bC02LjQ0LTEuMDIgMC4yMS0xLjM3IDguMjggMS4zMS0wLjIyIDEuMzctNy43NSA2Ljk4LTAuODMgMC43IDcuMzcgMS4xNy0wLjIxIDEuMzZ6Ii8+CiAgICA8cGF0aCBkPSJtMzUyLjYyIDE4NS4zM3EwLjYxLTIuODUgMi40OS00LjEzdDQuMjktMC43NnExLjU5IDAuMzUgMi43IDEuMzggMS4xIDEuMDMgMS40OCAyLjUyIDAuMzcgMS41IDAgMy4yMi0wLjM3IDEuNzQtMS4zNyAyLjk2dC0yLjQ0IDEuNjVxLTEuNDQgMC40Mi0yLjkzIDAuMS0xLjYxLTAuMzUtMi43MS0xLjQtMS4xMS0xLjA1LTEuNDctMi41NHQtMC4wNC0zem0xLjU2IDAuMzZxLTAuNDUgMi4wNyAwLjQgMy41IDAuODYgMS40MyAyLjU0IDEuNzkgMS43IDAuMzcgMy4wNy0wLjYgMS4zNi0wLjk2IDEuODQtMy4xNyAwLjMtMS4zOSAwLjA1LTIuNTQtMC4yNS0xLjE0LTEuMDMtMS45MS0wLjc5LTAuNzctMS45Mi0xLjAxLTEuNjEtMC4zNS0zIDAuNTEtMS40IDAuODUtMS45NSAzLjQzeiIvPgogIDwvZz4KICA8ZyBzdHJva2Utd2lkdGg9IjIuMDY1NjIiPgogICAgPHBhdGggZD0ibTMyNS4wMzUzOSAyNTQuMDk1OTFoLTAuOTUxdi04LjE3MDQzcS0wLjM0MzQyIDAuNDQxNjQtMC45MDM0NiAwLjg4MzI4LTAuNTU0NzQgMC40NDE2NS0wLjk5ODU0IDAuNjYyNDd2LTEuMjM5NDZxMC43OTc3OC0wLjUwNTc0IDEuMzk0OC0xLjIyNTIgMC41OTcwMS0wLjcxOTQ2IDAuODQ1MzMtMS4zOTYxNmgwLjYxMjg3eiIvPgogICAgPHBhdGggZD0ibTMyNy41NzgyNiAyNDguMjYwNDl2LTYuNzg3OTJoMy42NDAyOHYwLjgwMTAzaC0yLjk3NDA0djIuMDc4OThoMi43ODUxNnYwLjc5NjM5aC0yLjc4NTE2djIuMzEwNWgzLjA5MDgxdjAuODAxMDJ6IiBiYXNlbGluZS1zaGlmdD0ic3VwZXIiLz4KICAgIDxwYXRoIGQ9Im0zMzIuMjY1OTggMjQ4LjI2MDQ5di02Ljc4NzkyaDIuMjMyMjVxMC42NzMxMSAwIDEuMDIzNCAwLjE4NTIgMC4zNTAyOSAwLjE4MDU5IDAuNTU5NzggMC42NDM2MSAwLjIwOTQ5IDAuNDYzMDMgMC4yMDk0OSAxLjAyMzI4IDAgMC43MjIzMi0wLjM0Njg2IDEuMjE3NzUtMC4zNDY4NiAwLjQ5NTQ0LTEuMDcxNDggMC42Mjk3MSAwLjI2NDQ0IDAuMTcxMzMgMC40MDE4MSAwLjMzODAxIDAuMjkxOSAwLjM2MTE3IDAuNTUyOTEgMC45MDI5bDAuODc1NzIgMS44NDc0NmgtMC44Mzc5NWwtMC42NjYyNC0xLjQxMjIycS0wLjI5MTkxLTAuNjExMTktMC40ODA3OS0wLjkzNTMtMC4xODg4OC0wLjMyNDEyLTAuMzM5OTktMC40NTM3Ni0wLjE0NzY3LTAuMTI5NjYtMC4zMDIyMS0wLjE4MDU5LTAuMTEzMzMtMC4wMzI0LTAuMzcwOS0wLjAzMjRoLTAuNzcyN3YzLjAxNDI5em0wLjY2NjI0LTMuNzkyMTZoMS40MzIwN3EwLjQ1Njc2IDAgMC43MTQzMi0wLjEyNTAyIDAuMjU3NTctMC4xMjk2NCAwLjM5MTUtMC40MDc0NiAwLjEzMzk0LTAuMjgyNDQgMC4xMzM5NC0wLjYxMTE5IDAtMC40ODE1NC0wLjI2MS0wLjc5MTc2LTAuMjU3NTctMC4zMTAyNC0wLjgxNzM1LTAuMzEwMjRoLTEuNTkzNDh6IiBiYXNlbGluZS1zaGlmdD0ic3VwZXIiLz4KICAgIDxwYXRoIGQ9Im0zNDAuNjMzMjcgMjU0LjA5NTkxdi0xMC40NDI3N2gyLjY2ODA4cTAuOTAzNDUgMCAxLjM3ODk1IDAuMTQ5NTkgMC42NjU3IDAuMjA2NTggMS4xMzU5MiAwLjc0Nzk1IDAuNjEyODcgMC42OTgwOCAwLjkxNDAyIDEuNzg3OTQgMC4zMDY0MyAxLjA4Mjc1IDAuMzA2NDMgMi40Nzg5MSAwIDEuMTg5Ni0wLjIwNjA1IDIuMTA4NS0wLjIwNjA2IDAuOTE4OTEtMC41MjgzNCAxLjUyNDM5LTAuMzIyMjggMC41OTgzNi0wLjcwNzk2IDAuOTQ3NDEtMC4zODA0IDAuMzQxOTEtMC45MjQ1OCAwLjUxOTk5LTAuNTM4OTEgMC4xNzgwOS0xLjI0MTU5IDAuMTc4MDl6bTEuMDI0OTctMS4yMzIzNGgxLjY1MzY4cTAuNzY2MDggMCAxLjE5OTMxLTAuMTkyMzIgMC40Mzg1Mi0wLjE5MjMzIDAuNjk3NDEtMC41NDEzNyAwLjM2NDU0LTAuNDkxNTIgMC41NjUzMS0xLjMxNzgyIDAuMjA2MDUtMC44MzM0MyAwLjIwNjA1LTIuMDE1ODkgMC0xLjYzODM2LTAuNDAxNTMtMi41MTQ1NC0wLjM5NjI2LTAuODgzMjgtMC45NjY4Ni0xLjE4MjQ2LTAuNDEyMDktMC4yMTM3LTEuMzI2MTEtMC4yMTM3aC0xLjYyNzI2eiIvPgogICAgPHBhdGggZD0ibTM0OC40Njg0NSAyNTQuMDk1OTF2LTEwLjQ0Mjc3aDUuNjAwMzN2MS4yMzIzM2gtNC41NzUzN3YzLjE5ODM3aDQuMjg0Nzh2MS4yMjUyMWgtNC4yODQ3OHYzLjU1NDUyaDQuNzU1djEuMjMyMzR6bTIuMTEzMzItMTEuMDgzODcgMC43MDI2OS0xLjk5NDUyaDEuMjQ2ODZsLTEuMTYyMzIgMS45OTQ1MnoiLz4KICAgIDxwYXRoIGQ9Im0zNjEuMTkwNyAyNTAuNDM0NTIgMS4wMjQ5NiAwLjM0OTA1cS0wLjMyMjI4IDEuNzAyNDYtMS4xNjIzMyAyLjYwMDAxLTAuODM0NzYgMC44OTA0MS0yLjA0NDY0IDAuODkwNDEtMS4yNTIxNSAwLTIuMDM5MzctMC42ODM4NC0wLjc4MTkzLTAuNjkwOTYtMS4xOTQwMy0xLjk5NDUzLTAuNDA2ODItMS4zMDM1Ni0wLjQwNjgyLTIuNzk5NDUgMC0xLjYzMTI0IDAuNDU5NjUtMi44NDIyIDAuNDY0OTMtMS4yMTgwOSAxLjMxNTU1LTEuODQ0OTMgMC44NTU5LTAuNjMzOTggMS44ODA4Ni0wLjYzMzk4IDEuMTYyMzQgMCAxLjk1NDg0IDAuNzk3OCAwLjc5MjQ5IDAuNzk3ODEgMS4xMDQyMSAyLjI0Mzg1bC0xLjAwOTEyIDAuMzIwNTRxLTAuMjY5NDUtMS4xMzk3Mi0wLjc4MTkzLTEuNjU5NzMtMC41MTI0OC0wLjUxOTk5LTEuMjg5MTMtMC41MTk5OS0wLjg5Mjg4IDAtMS40OTUxOCAwLjU3Njk4LTAuNTk3MDEgMC41NzY5OS0wLjg0MDA1IDEuNTUyODgtMC4yNDMwMyAwLjk2ODc3LTAuMjQzMDMgMi4wMDE2NiAwIDEuMzMyMDUgMC4yODUzIDIuMzI5MzIgMC4yOTA1OCAwLjk5MDEzIDAuODk4MTYgMS40ODE2NCAwLjYwNzU5IDAuNDkxNSAxLjMxNTU1IDAuNDkxNSAwLjg2MTE4IDAgMS40NTgyLTAuNjY5NTggMC41OTcwMi0wLjY2OTU5IDAuODA4MzUtMS45ODc0MXoiLz4KICAgIDxwYXRoIGQ9Im0zNjMuNDk5NTIgMjU0LjA5NTkxdi0xMC40NDI3N2g1LjYwMDMydjEuMjMyMzNoLTQuNTc1MzZ2My4xOTgzN2g0LjI4NDc4djEuMjI1MjFoLTQuMjg0Nzh2My41NTQ1Mmg0Ljc1NDk5djEuMjMyMzR6Ii8+CiAgICA8cGF0aCBkPSJtMzcwLjY2MzcgMjU0LjA5NTkxdi0xMC40NDI3N2gxLjU0Mjc0bDEuODMzMyA3LjM5Mzk5cTAuMjUzNjEgMS4wMzI4OCAwLjM2OTg0IDEuNTQ1NzUgMC4xMzIwOC0wLjU2OTg1IDAuNDEyMS0xLjY3Mzk2bDEuODU0NDUtNy4yNjU3OGgxLjM3ODk1djEwLjQ0Mjc3aC0wLjk4Nzk4di04Ljc0MDNsLTIuMjUwNyA4Ljc0MDNoLTAuOTI0NTlsLTIuMjQwMTMtOC44ODk4OXY4Ljg4OTg5eiIvPgogICAgPHBhdGggZD0ibTM3OS42NjY0OSAyNTQuMDk1OTF2LTEwLjQ0Mjc3aDIuOTA1ODRxMC44ODc1OSAwIDEuNDIxMjEgMC4zMjA1NSAwLjUzODkgMC4zMTM0MiAwLjg0MDA1IDAuOTc1ODkgMC4zMDY0MyAwLjY1NTM1IDAuMzA2NDMgMS4zNzQ4IDAgMC42Njk1OS0wLjI2OTQ1IDEuMjYwODMtMC4yNjk0NSAwLjU5MTIzLTAuODEzNjMgMC45NTQ1MiAwLjcwMjY4IDAuMjc3OCAxLjA3NzggMC45NDc0IDAuMzgwNCAwLjY2OTU5IDAuMzgwNCAxLjU4MTM3IDAgMC43MzM3LTAuMjMyNDYgMS4zNjc2OC0wLjIyNzE5IDAuNjI2ODUtMC41NjUzMyAwLjk2ODc2LTAuMzM4MTMgMC4zNDE5My0wLjg1MDYxIDAuNTIwMDEtMC41MDcyIDAuMTcwOTYtMS4yNDY4NiAwLjE3MDk2em0xLjAyNDk3LTYuMDU0ODFoMS42NzQ4MXEwLjY4MTU1IDAgMC45Nzc0Mi0wLjEyMTEgMC4zOTA5Ni0wLjE1NjcxIDAuNTg2NDUtMC41MiAwLjIwMDc3LTAuMzYzMyAwLjIwMDc3LTAuOTExNzkgMC0wLjUxOTk5LTAuMTg0OTItMC45MTE3Ny0wLjE4NDkxLTAuMzk4OTItMC41MjgzMy0wLjU0MTM4LTAuMzQzNDItMC4xNDk1OS0xLjE3ODE4LTAuMTQ5NTloLTEuNTQ4MDJ6bTAgNC44MjI0N2gxLjkyODQycTAuNDk2NjMgMCAwLjY5NzM5LTAuMDQ5OCAwLjM1Mzk5LTAuMDg1NSAwLjU5MTc0LTAuMjg0OTQgMC4yMzc3NC0wLjE5OTQ1IDAuMzkwOTYtMC41NzY5OCAwLjE1MzIyLTAuMzg0NjcgMC4xNTMyMi0wLjg4MzMgMC0wLjU4NDEtMC4yMjE5LTEuMDExNTEtMC4yMjE5LTAuNDM0NTEtMC42MTgxNS0wLjYwNTQ4LTAuMzkwOTYtMC4xNzgwNy0xLjEzMDYzLTAuMTc4MDdoLTEuNzkxMDV6Ii8+CiAgICA8cGF0aCBkPSJtMzg2Ljk0MTYzIDI1NC4wOTU5MXYtMTAuNDQyNzdoMy40MzQxN3ExLjAzNTUyIDAgMS41NzQ0MyAwLjI4NDkzIDAuNTM4OSAwLjI3NzgxIDAuODYxMTggMC45OTAxNHQwLjMyMjI4IDEuNTc0MjVxMCAxLjExMTI0LTAuNTMzNjEgMS44NzM0My0wLjUzMzYyIDAuNzYyMi0xLjY0ODQgMC45Njg3NyAwLjQwNjgyIDAuMjYzNTcgMC42MTgxNSAwLjUyMDAxIDAuNDQ5MDggMC41NTU2MiAwLjg1MDYyIDEuMzg5MDRsMS4zNDcyNCAyLjg0MjJoLTEuMjg5MTNsLTEuMDI0OTctMi4xNzI2MXEtMC40NDkwOC0wLjk0MDI4LTAuNzM5NjYtMS40Mzg5MS0wLjI5MDU5LTAuNDk4NjMtMC41MjMwNS0wLjY5ODA4LTAuMjI3MTgtMC4xOTk0Ni0wLjQ2NDkzLTAuMjc3ODEtMC4xNzQzNi0wLjA0OTgtMC41NzA2LTAuMDQ5OGgtMS4xODg3NXY0LjYzNzI3em0xLjAyNDk3LTUuODMzOTloMi4yMDMxNXEwLjcwMjY4IDAgMS4wOTg5My0wLjE5MjMzIDAuMzk2MjUtMC4xOTk0NSAwLjYwMjMtMC42MjY4NiAwLjIwNjA1LTAuNDM0NTEgMC4yMDYwNS0wLjk0MDI3IDAtMC43NDA4Mi0wLjQwMTU0LTEuMjE4MDktMC4zOTYyNC0wLjQ3NzI1LTEuMjU3NDItMC40NzcyNWgtMi40NTE0N3oiLz4KICAgIDxwYXRoIGQ9Im0zOTQuNzYwOTUgMjU0LjA5NTkxdi0xMC40NDI3N2g1LjYwMDMzdjEuMjMyMzNoLTQuNTc1MzZ2My4xOTgzN2g0LjI4NDc4djEuMjI1MjFoLTQuMjg0Nzh2My41NTQ1Mmg0Ljc1NDk5djEuMjMyMzR6Ii8+CiAgICA8cGF0aCBkPSJtNDA4LjE1OTQ4IDI1NC4wOTU5MWgtMC45NTF2LTguMTcwNDNxLTAuMzQzNDIgMC40NDE2NC0wLjkwMzQ1IDAuODgzMjgtMC41NTQ3NSAwLjQ0MTY1LTAuOTk4NTUgMC42NjI0N3YtMS4yMzk0NnEwLjc5Nzc4LTAuNTA1NzQgMS4zOTQ4LTEuMjI1MnQwLjg0NTMzLTEuMzk2MTZoMC42MTI4N3oiLz4KICAgIDxwYXRoIGQ9Im00MTAuNzM3NzQgMjUxLjY4MTEgMC45MTQwMi0wLjExNDAycTAuMTE2MjMgMC44NjkwNSAwLjQ0Mzc5IDEuMjYwODMgMC4zMjc1NyAwLjM5MTc4IDAuODQwMDUgMC4zOTE3OCAwLjQzODUyIDAgMC43NjYwOS0wLjI3MDY4IDAuMzMyODQtMC4yNzA2OSAwLjU0NDE4LTAuNzE5NDYgMC4yMTEzMy0wLjQ1NTg5IDAuMzUzOTgtMS4yMjUyMXQwLjE0MjY1LTEuNTY3MTNxMC0wLjA4NTUtNWUtMyAtMC4yNTY0NC0wLjI4NTMgMC42MTI2MS0wLjc4MTkzIDAuOTk3MjctMC40OTEzNSAwLjM3NzUzLTEuMDY3MjMgMC4zNzc1My0wLjk2MTU3IDAtMS42MjcyNy0wLjk0MDI3LTAuNjY1Ny0wLjk0MDI4LTAuNjY1Ny0yLjQ3ODkxIDAtMS41ODg1IDAuNjkyMTItMi41NTcyNiAwLjY5NzM5LTAuOTY4NzcgMS43NDM1LTAuOTY4NzcgMC43NTU1MSAwIDEuMzc4OTUgMC41NDg0OSAwLjYyODcxIDAuNTQ4NDkgMC45NTEgMS41NjcxMyAwLjMyNzU2IDEuMDExNTEgMC4zMjc1NiAyLjkzNDggMCAyLjAwMTY1LTAuMzIyMjggMy4xOTEyMy0wLjMyMjI5IDEuMTgyNDgtMC45NjE1NyAxLjgwMjIxLTAuNjM0IDAuNjE5NzItMS40ODk5IDAuNjE5NzItMC45MDg3MyAwLTEuNDg0NjEtMC42NzY3MS0wLjU3NTg5LTAuNjgzODQtMC42OTIxMi0xLjkxNjE3em0zLjg5MzgyLTQuNjA4NzdxMC0xLjEwNDExLTAuNDM4NTMtMS43NTIzMy0wLjQzMzIyLTAuNjQ4MjMtMS4wNDYwOS0wLjY0ODIzLTAuNjM0MDEgMC0xLjEwNDIyIDAuNjk4MDktMC40NzAyMiAwLjY5ODA4LTAuNDcwMjIgMS44MDkzMiAwIDAuOTk3MjYgMC40NDM4IDEuNjI0MSAwLjQ0OTA5IDAuNjE5NzMgMS4xMDQyMiAwLjYxOTczIDAuNjYwNDIgMCAxLjA4MzA4LTAuNjE5NzMgMC40Mjc5Ni0wLjYyNjg0IDAuNDI3OTYtMS43MzA5NXoiLz4KICAgIDxwYXRoIGQ9Im00MTYuNjEyOCAyNTEuMzYwNTYgMC45OTg1NS0wLjExNDAzcTAuMTEwOTQgMC45ODMwMiAwLjUxMjQ4IDEuNDgxNjUgMC40MDY4MiAwLjQ5MTUxIDAuOTc3NDIgMC40OTE1MSAwLjY4NjgzIDAgMS4xNjIzMy0wLjY5ODA4IDAuNDc1NS0wLjY5ODA5IDAuNDc1NS0xLjg1MjA2IDAtMS4wOTY5OS0wLjQ1OTY1LTEuNzMwOTctMC40NTQzNy0wLjYzMzk3LTEuMTk0MDMtMC42MzM5Ny0wLjQ1OTY1IDAtMC44Mjk0OSAwLjI4NDkzLTAuMzY5ODMgMC4yNzc4Mi0wLjU4MTE2IDAuNzI2NThsLTAuODkyODgtMC4xNTY3MSAwLjc1MDIyLTUuMzYzODVoMy44NTE1NXYxLjIyNTIxaC0zLjA5MDc1bC0wLjQxNzM4IDIuODA2NThxMC42OTc0LTAuNjU1MzUgMS40NjM0OS0wLjY1NTM1IDEuMDE0MzkgMCAxLjcxMTggMC45NDc0IDAuNjk3MzkgMC45NDc0MSAwLjY5NzM5IDIuNDM2MTcgMCAxLjQxNzU0LTAuNjEyODYgMi40NTA0My0wLjc0NDk1IDEuMjY3OTQtMi4wMzQwOCAxLjI2Nzk0LTEuMDU2NjcgMC0xLjcyNzY1LTAuNzk3ODEtMC42NjU3LTAuNzk3ODEtMC43NjA4LTIuMTE1NjJ6Ii8+CiAgICA8cGF0aCBkPSJtNDI0LjA5Mzk5IDI0OC40MzI4OHEtMC41OTE3NC0wLjI5MjA1LTAuODc3MDMtMC44MzM0My0wLjI4NTMxLTAuNTQxMzctMC4yODUzMS0xLjI5NjQ0IDAtMS4xMzk3MyAwLjYwNzU5LTEuOTE2MTcgMC42MDc1OC0wLjc3NjQzIDEuNjE2Ny0wLjc3NjQzIDEuMDE0NCAwIDEuNjMyNTUgMC43OTc4IDAuNjE4MTUgMC43OTA2OSAwLjYxODE1IDEuOTMwNDEgMCAwLjcyNjU4LTAuMjg1MyAxLjI2Nzk1LTAuMjgwMDIgMC41MzQyNi0wLjg1NTkgMC44MjYzMSAwLjcxMzI1IDAuMzEzNDMgMS4wODMwOCAxLjAxMTUxIDAuMzc1MTEgMC42OTgwOCAwLjM3NTExIDEuNjY2ODUgMCAxLjMzOTE4LTAuNzAyNjcgMi4yNTA5Ni0wLjcwMjY5IDAuOTExNzktMS44NDkxOCAwLjkxMTc5LTEuMTQ2NDcgMC0xLjg0OTE2LTAuOTExNzktMC43MDI2OC0wLjkxODkxLTAuNzAyNjgtMi4yODY1NyAwLTEuMDE4NjQgMC4zODA0LTEuNzAyNDggMC4zODU2OC0wLjY5MDk2IDEuMDkzNjUtMC45NDAyN3ptLTAuMTkwMi0yLjE3MjYxcTAgMC43NDA4MiAwLjM1Mzk4IDEuMjEwOTZ0MC45MTkzIDAuNDcwMTRxMC41NDk0NyAwIDAuODk4MTctMC40NjMwMSAwLjM1Mzk4LTAuNDcwMTQgMC4zNTM5OC0xLjE0Njg1IDAtMC43MDUyMi0wLjM2NDU1LTEuMTgyNDgtMC4zNTkyNy0wLjQ4NDM5LTAuODk4MTYtMC40ODQzOS0wLjU0NDE5IDAtMC45MDM0NiAwLjQ3MDE1LTAuMzU5MjYgMC40NzAxNC0wLjM1OTI2IDEuMTI1NDh6bS0wLjMwNjQzIDQuODIyNDdxMCAwLjU0ODUxIDAuMTkwMiAxLjA2MTM4IDAuMTk1NDggMC41MTI4OCAwLjU3NTg4IDAuNzk3ODIgMC4zODA0IDAuMjc3OCAwLjgxODkxIDAuMjc3OCAwLjY4MTU1IDAgMS4xMjUzNi0wLjU5MTIzIDAuNDQzOC0wLjU5MTI0IDAuNDQzOC0xLjUwMzAzIDAtMC45MjYwMi0wLjQ1OTY2LTEuNTMxNS0wLjQ1NDM2LTAuNjA1NDgtMS4xNDExOS0wLjYwNTQ4LTAuNjcwOTggMC0xLjExNDc5IDAuNTk4MzUtMC40Mzg1MSAwLjU5ODM2LTAuNDM4NTEgMS40OTU4OXoiLz4KICA8L2c+CiAgPHBhdGggZD0ibTM0OC45NjQ2OSAzOTYuNDA3YzAuMTI5NzkgMC4xMDYzNSAwLjMyNCAwLjE3MjU1IDAuMzA0MTcgMC40NjUxNyAwLjIxMDU3IDAuMTA5NzIgMC40MTcwMSAwLjIyMzE3IDAuNDkxNDggMC40MzA0NWwwLjY2OTU0IDAuMzQwMDdoNGUtM2wyLjU3MjE4IDIuMTA3MTggMC43MzI4NCAwLjI1ODE4IDAuMzI4NTEgMC4wMzE3IDIuNTkzMjgtMC43MzQwOCAwLjkzMDU2IDAuMTAzNzIgNC4zZS00IC05LjZlLTQgMC45ODgzIDAuMzYxNzljMC43ODI1OC0wLjMwNjEzIDEuMjI1NDQtMC43ODIxNyAyLjM0NzczLTAuOTE4MzcgMC4yMjQzMyAwLjEzMDkxIDAuMjM2MjQtMC4wOTIxIDAuMzE2MjktMC4yMDIzN2wwLjYxNDE4LTAuMTczNDggMC43ODg2MS0wLjA5NzloMS4yMjM3OGMwLjM3NDE4IDAuMTI0MTUgMC43Mjc0NyAwLjMwNzAyIDAuOTQ1OCAwLjg3MDU0IDAuMjg3MDkgMS4wMDkzNiAwLjg0MzY1IDEuMDgwOTMgMS41NDYxOCAwLjY0MzQ3IDAuMjk0MTMgMC4xMDc0NiAwLjU4ODE4IDAuMTM4NiAwLjg4MjM1IDAuMTMxNDdsMC4wNTY1LTAuMzAwNDIgMC4xNzE2MSAwLjAxMzFoMWUtM2MxZS0zIDAuMjM0MSAwLjIwMTMyIDAuMjE1NjQgMC4zNDQyOSAwLjI2OTQ1IDAuMDYyNiAwLjIxODg0IDAuMTU3OTIgMC40MDc2OCAwLjQyNDg2IDAuNDQwODFsMC4yMTU5Ny0wLjA2NzcgMC4wODEyIDAuMTIxNTMtMC4xMjEzNSAwLjE0ODU0IDAuMzIzOTggMC40MTg1My0wLjEyNTI5IDAuOTQ0OTcgMC4wMTUtMi4yZS00IC0wLjQxMzgzIDAuNzk0MzQgMC4yNTE1MiAwLjE4NjIzLTAuMTQzNjYgMC41NDE4NiAwLjM3NDc2IDAuMTkyMDljMC4wMjMxIDAuMDUwMy0wLjAxNSAwLjA2OS0wLjA0MDcgMC4wOTQ3bC0wLjQzMTk1LTAuMDk0Ny0wLjA5NDUgMC41MjY1LTAuMzM3NTQgMC4zMjM5NyAwLjM2NjIxIDAuOTM1NDMgMS41MzM2NSAxLjU4NjloLTRlLTNsMC44NTY4MyAxLjEwNTkxaC0yZS0zYzAuMTA4NDEgMC4wOTc5IDAuMTA2OTEgMC4yMTQ3NSAwLjEwOTkxIDAuMzMwNTMtMC4wMjc5IDAuMTIyMjggMC4wNTI3IDAuMjIyOTIgMC4xMDUyMSAwLjMzOTg2bDAuMDc0MSAwLjMxNDE4YzAuMjY3MDkgMC43NjE4OCAwLjgyNjYxIDEuMTk0NzYgMC44MDc2OSAyLjMyMTY5bC0wLjE4MTkzIDAuMTc0NDJjMC4xNTAyMyAwLjUwODk4IDAuMjg0MDMgMS4wNDE0IDAuNjE4MzIgMS4yODQzNyAwLjAzMyAwLjE0MjU0LTAuMDM5MiAwLjI0NjAzLTAuMDQ4NCAwLjM1MzA3LTAuMDM0MSAwLjM5MTY0LTAuMjQwMTYgMS41MDE1NS0wLjMzMDU0IDEuMzAzNzIgMCAwLTAuMzcyODEgMC4wODE4LTAuNDA2MjMgMC4zODE2NS0wLjAxNjkgMC4xNDYxMS0wLjE5NjczIDAuMTY2OTItMC4yNjM4IDAuMzQ3MjItMC4xODc1NSAwLjUwMzg0LTAuMzg1MDYgMS4zMDMwNy0wLjUyNzQ3IDIuMDI5NTUtMC4wMTY5IDAuMDg0LTAuMTI2NDEgMC4wNDY3LTAuMTM5NzIgMC4xMjc1My0wLjAzOTIgMC4yMzEzMSA2ZS0zIDAuMzk1NzYtMC4wMTEzIDAuNjQxMzItNmUtMyAwLjA3MzMtMC4wOTc1LTAuMDUwMy0wLjExNTcxIDAuMDQwOS0wLjAyMjEgMC4xMTIxNiAwLjA2ODMgMC40MzAyMSAwLjA0NTQgMC41MDcxMiAwLjAzODMgMC40NzUyMiAwLjA4MjUgMC45NDc2NyAwLjUxODE5IDEuMjgzMDZsMS44MDAzMSAzLjIwNjAzIDAuMDQ1OCAxLjQ3MTIxIDAuMzIxMjkgMC42ODFjMC4wMTg4IDAuMjY1MDMtMC4wNzk3IDAuNTMwMjEgMC4wODMzIDAuNzk1MzdsMC4yMjM2NyAxLjI1MjI2IDAuOTc3NjcgMS4wODg2OGg0ZS0zYy0xZS0zIDFlLTMgLTJlLTMgMC00ZS0zIDBsMS4zNjkxOCAyLjc1NTE0IDAuMDE4OCAwLjYyOTg5Yy0wLjA2OTQgMC4xNTE1NC0wLjE4Mjg3IDAuMTU2MjMtMC4zMDk2OSAwLjEzMTQ3LTAuMDUxNiAwLjA3MjItMC4wOTk4IDAuMTY1NjEgMC4wMTUgMC4yMzYxMSAwLjE2OTczIDAuMzAxMjQgMC4yOTI0MSAwLjY2NzU3IDAuNTA4NTggMC45MjU3NCAwLjE3NzYxIDAuMjEyMDQgMC40NDEwNyAwLjMyMjk0IDAuNjQ5OTIgMC41MDU5M2wwLjU0MzYyIDAuMDQzMWMwLjExMTk3LTAuMDc4MiAwLjAxMTMtMC4xODU2NyAwLjQxNTY5LTAuMjI1MjNoMC43OTYzNmMwLjI1MTQtMC4wOTkyLTAuMDMxNy0wLjM0NzQ2IDAuNzg4NDktMC4yODY1MiAwLjEzNDY2IDAuMDE2OSAwLjE5MzA4IDAuMTY0NjcgMC40MDQzNiAwLjA1MDMgMC4zODA2NS0wLjA2MTkgMC43NDQwNyAwLjA4NCAxLjExNDk0IDAuMTM5NTQgMC4xMDk5LTAuMDg3NiAwLjA2OS0wLjIzNzE2IDAuNjg2NDYtMC4xMTc5N2wwLjA2MzQtMC4yNDAyIDAuNzIzNzIgMC4wMTMxIDQuMjkwMjMtMy45ODY4OWMwLjY4MDExLTAuMjgyMzEgMC44MzA3Mi0xLjEwNTcgMS4wMjEyNy0xLjg4ODM1bDFlLTMgMS4zZS00IDAuMTQ3MjMtMC41MTA5NC0wLjIyMTc1IDAuMDgyOWMwLjAzNC0wLjIwMjEyLTAuMDE1LTAuNDA0MjYgMC4xOTk1NC0wLjYwNjQxbDEuNzcyNjYtMC43MDA4YzAuMjE5NTctMC4xNjEzIDAuMzU1OTQtMC40MDU0NyAwLjUwODY2LTAuNjMzNTNsLTAuMjA3MDQtMC4wNzEzIDAuMzY3MS0xLjM4NTgyLTAuMTg4NTctMC4wNjQzLTAuMTUyNjYtMS4xNjYyM2MtMC41MDIzLTAuMzA4LTAuMjExNjItMC43ODY4Ni0wLjAxMTMtMC44OTg3OWwxLjA3MTY5LTAuOTEwNjkgMC4wODg1IDAuMTgxNTUgMC4zOTc0Ny0wLjQzOTE3LTAuMDg3OC0wLjEzNTQyIDAuMjU4MzktMC4wNDc4IDAuMDc2Ny0wLjIyMjQ0IDEuMzEzMzktMC42NDYyM2gwLjMyNzk1YzAuMjQ4NjktMC4xODgzNyAwLjQ0ODUxLTAuMzkwNzQgMC44MTEwOC0wLjU0NjY1bC0wLjAyMzEtMC4xOTQ3IDAuNDM3NTMtMC4zMzg0NGMwLjEwNTAyLTAuMTA3NDYgMC4xOTUyNC0wLjI2NzM1IDAuMzMyNjItMC4yNjE3NmwwLjAxOTMtMC4yMTY5OC0wLjA4MzUtMC4wOTIzIDAuMjM5MzktMC4zNTkwMSAwLjA2MDQtMC4yMzk3MS0wLjAzODMtMC4xNTY3OS0wLjE0NjY3LTAuMjIyOTEgMC4wNTA4LTAuODc3OTFjLTAuMTExOTctMC4xMDg1OS0wLjA1MDEtMC4xODI4NiAwLjAxMTItMC4yNTcxMWwtMC4wMjg5LTAuOTY5MjUgMC4zNTIwNy0wLjU5M2MwLjAxMTMtMC4xNjI2MSAwLjAyMjMtMC4zMjUwNC0wLjAzNjktMC40ODc2MS0wLjA1NyAwLjAzMzgtMC4xMTk2NiAwLjA3MTMtMC4xODM0MiAwLjEwODU5IDAuMDYxMy0wLjAzNzMgMC4xMjAyMi0wLjA3MzMgMC4xNjkxNy0wLjEwNTAzLTAuMTEwMDktMC4xOTg3My0wLjMxMS0wLjMwNjgtMC40OTc0Ni0wLjQyOTEyIDAuMDE1LTAuMjI1OTYtMC4wNzYxLTAuNDczMjUtMC4xNTc1NS0wLjcxODQ1LTAuMDk1MS0wLjE1MDA0LTAuMTY4NjEtMC4yOTQyMy0wLjEwNTU5LTAuNDA0NjRsLTAuMjIyMDQtMC40ODUyNiAwLjEzOTU0LTAuMDQ1NmMtMC4wMzYyLTAuMzY5OTUtMC4wMzQtMC43MTkwNCAwLjE4NjgtMC45NTA3LTAuMTUxNTQtMC4zMTMyNS0wLjY2Njg0LTAuNTYxODMtMC42MzcyNi0wLjkzMzQzbDAuNDQxMzgtMS4yNDAwM2MwLjQyMDg5LTAuNTEzMDcgMC42NzY0MS0xLjIxMDUgMS4wMTIzNy0xLjgxNzM5IDAuMzA1MTEtMC4wNzQ4IDAuNDIzNTYtMC4yOTYzMiAwLjUxNTMzLTAuNTM5NDIgMC4yNDY0My0wLjAxMzEgMC4zNjkxOC0wLjE2ODk5IDAuNDgxMjYtMC4zNDM5NWgtNGUtM2wxLjE0NDYxLTEuMjgxOTQgMS45MjQ1NC0xLjgxNjU1IDAuMjIxMzctMC4wMjY4IDAuODA2NTItMC43NjI5NCAwLjAzMy0wLjE1MjQ4YzAuNDQyNjItMC4zMzYyNCAwLjk5Mzg2LTAuOTAwNDMgMS4xMzExNi0xLjE3OTAyIDAuMjQzMzUtMC40OTI4MyAwLjU1Njc1LTAuOTEwNDMgMC45MDYzMy0xLjMxMDM5bDAuNzU3ODQtMi4xODg0YzAuMTQ3NDEtMC4xNDE5OCAwLjI1NzktMC4zMzM0NSAwLjM1MDYzLTAuNTQ4NDQgMC4wMzg0LTAuMjI5NTcgMC4xNzU1NC0wLjMxMDY2IDAuMjgwOTUtMC40Mzk1MWwwLjA4NjMtMS4wOTYwMWMwLjI0NTQ5IDAuMDM0OSAwLjEyNzE2LTAuNDUwOTUgMC4xNDEwNC0wLjc0NzUxLTAuMDk0OS0wLjA4NC0wLjIwMDYxLTAuMjIzOTYtMmUtMyAtMC4zMzU5bC0yZS0zIC0wLjI3MzIxYy0wLjE3ODM2IDAuMDE1LTAuMzU3NzctMC4xODg3Mi0wLjUzMjk0LTAuMDUxNC0wLjIxOTQgMC4yMDY0Ni0wLjUxMTk2IDAuMzU0MDgtMC44NDU2OSAwLjM4MTYxLTAuMzcxMDcgMC4wMzAyLTAuNjczNSAwLjI0NTM0LTAuODI5MDQgMC4xOTI3MS0wLjI1MTQzIDAuMjA4NTYtMC41NzE4NiAwLjI3OTI1LTAuOTg3NzIgMC4xNTkwNC0wLjI3NzU3IDAuMjQ2OTMtMC40NTk1NCAwLjU2NzY3LTEuMzUwOTUgMC4zNDExMmwtMC41NjgxOSAwLjQwNjNjLTAuODc2NzMgMC4yMzc1OS0xLjEwNTExLTAuNDcyMDktMS41NDY1MS0wLjg3MDQzbC0wLjAxMTIgMC4wMTVjLTAuMTc4MTgtMC4xNDcyMi0wLjM1NjU0LTAuMDcwMS0wLjUzNDc3LTAuMDc4MiAwLjA0ODktMC4yMjAzMyAwLjI5NjIyLTAuMjcwNjMgMC40NzE5OS0wLjM4MjM0IDAuMTI5Ni0wLjQwMTEtMC4xNDU5MS0wLjY1Njk0LTAuMzE0NjktMC43MzQyMWwtOC42ZS00IDguMWUtNGMtMC4wNzA3LTAuMTgwMjQtMC4xNjk5My0wLjM0MDY1LTAuNDkyMzEtMC4zNDg0OS0wLjAxNjktMC4xNTE5Mi0wLjA4MTItMC4yODY3My0wLjI5NDE5LTAuMzY4NTYtMC4wNDU0LTAuMTgyNDktMC4yMDIyLTAuMTc5MTEtMC4zMjU4My0wLjIzMDk3LTAuMTA0MS0wLjI5MDAxLTAuMzU4NC0wLjQ0OTA5LTAuNTY2OTQtMC42NDc4Ni0wLjIzNTEzIDAuMDU0OC0wLjM0MzY4LTAuMTAwNTItMC40NTQ5OC0wLjI1MTZsLTAuMTc4NzMtMC4wMzQ5LTAuMTI3OTEgMC4wNzgyYy0wLjEzMzczLTAuMTA5NzItMC4xNzAxMS0wLjI2MTY2LTAuMjA3NTUtMC40MTI5bC0wLjE5MTU0LTAuMDUxNCAwLjA0ODYgMC4yNjU1MmMtMC4xMTU5MSAwLjA3MTMtMC4xNzk0OS0wLjEyMDYtMC4yMzk4OC0wLjMyNjc5bC0wLjM5MDA5LTAuNTY2MzljLTAuMjU0MTgtMS4xODQ2OS0wLjQ3NTk1LTEuMzMwODMtMC43MDMyMi0xLjY1Mzk2IDFlLTMgLTAuMDEzMSA2ZS0zIC0wLjAyMSA4ZS0zIC0wLjAzMjgtMC4wNzcxLTAuMTcyMzYtMC4xODc3Ny0wLjE0MTA0LTAuMjkwMS0wLjE2Mjc5LTAuMTY4MDUtMC4zMjI1OS0wLjQ0NjYyLTAuMzUwOTUtMC42ODg1Ni0wLjQ3NjU0bC0wLjMzNzkxLTIuMDQ0OTYtMC4yNjc3OS0wLjI4MzcxLTAuMDMxNS0wLjM0ODI3aC0wLjE4NzM2YzAuMDc3My0wLjAxNSAwLjEyNjQxLTAuMDI5MSAwLjEyODQ3LTAuMDQ3OGwtMS4xNDIzNC0wLjkxNDk5LTAuMTQ3MDQtMC43MjcyMyAwLjIzNTQ5IDAuMDEzMS0wLjU3MjkxLTAuNTEwMDItMS41NzE1Ny0yLjU5NTctOGUtMyAtMC4zMTQ5OWMtMC4zNzE5LTAuMjQzODItMC42NDcwNC0wLjU1MjMtMC44MTMxMi0wLjkzMzMzbC0wLjAxNS0wLjI0MTg1LTAuMjM3Mi0wLjE3MjU1IDAuMDYyMS0wLjM4Mzg0IDAuNzA0NSAwLjk0MTQ5YzAuMDYzMiAwLjA3MjQtOWUtMyAwLjEyNDkxIDAuMDQ5MSAwLjIwMzcgMC4xODQxOCAwLjI1NDg4IDAuNTAxMTggMC41MTIyMiAwLjY4ODA1IDAuNjYxNDkgMC4wOTU1LTAuMDMyOCAwLjIwNzM2LTAuMDEzMSAwLjI1NDc0LTAuMjAxOWwwLjE4MzgtMS4yMjI4My0wLjgyNjAyLTEuNjgzMThjLTAuNTU3ODMgMC4zOTAzMy0xLjExNTcgMC41NDY0MS0xLjY3MzYtMC4wMzQ1bC0wLjY4MTY5IDAuMDUyNWMtMC4xNTYwNCAwLjA2Ny0wLjMyMTYzIDAuMTY4OTktMC40MTE1MSA3ZS0zbC0xLjA5OTkzIDAuNjQyNzYtMS44MjE1Mi0wLjQwNTc3Yy0wLjI3MzcxLTAuMDU2NC0wLjU2NTc3LTAuMTQ5MS0wLjc5MTY5LTAuMTA5NTMtMC4yMjU4NyAwLjEzNzg1LTAuMzg4MiAwLjAzNzMtMC41NDg4Ny0wLjA2OTQtMC4wNTA4LTAuMjg4NDQtMC42NDM4OS0wLjI2NjQtMC45NjIyNC0wLjI4MjczLTAuNDM1NDEtMC4wMjIzLTAuNzI4LTAuMDgyLTAuNjUyMjItMC40MDgxNCAwIDAtMS4xMzgyMi0wLjQwODczLTEuNTc4NzgtMC4xMzkzNS0wLjIzNDA0IDAuMTQzMjktMC43Mjc1NSAwLjM3MTg4LTAuODE3MzUgMC42NjUxNC0wLjA2MDYgMC4xOTcxNy03ZS0zIDAuMzMwODYgMC4xMTEyMiAwLjUzMTExIDAuMjA1NzYgMC4zNTA1My0wLjQ4OTA0IDEuNTU0MTYtMS4yODMxNyAwLjU5MDkgMCAwLTEuMDQzMTQtMC4yODcyMi0xLjYzMjM3LTAuNDE1OTgtMC41NzY2Ny0wLjEyNjIyLTAuOTc0NTItMC42MzE2NS0wLjczNTE5LTAuOTM3NyAwLjAyMzMtMC4wMjk4LTEuNTY1MTMtMC40ODk0Ny0xLjU2NTEzLTAuNDg5NDctMC43MzA4MiAwLjExMzA5LTEuMjY2MzctMC4wOTk0LTEuMzk5NDQtMC4yNDIyNC0yZS0zIC0wLjAxMTItNGUtMyAtMC4wMTY5LTZlLTMgLTAuMDI3LTAuMDI1MS0wLjA4NzYtMC4yNDQxOCAwLjAxNjktMC4yNzk3LTAuMTQyOTEtMC4wNzk5LTAuMzU2NjEtMC4wNjk4LTAuNDQ0MzMtMC4yMDUxMy0wLjQ5NzkxLTAuMDY4My0wLjAyNjgtMC4zNDk3MiAwLjI0MzU1LTAuNDA2OTUgMC4yMDg5Ny0wLjEyNzcyLTAuMDc2OS0wLjI4NzEyLTAuMjU2ODItMC4yMTgxNi0wLjM0NTc2IDAuMTE4OTEtMC4xNTMyMyAwLjk3NzE1LTAuNjg1MzMgMC45ODU3LTAuOTc4NjQgMC4wMTUtMC40MzY1Ni0wLjE0ODM1LTAuNDc4NTktMC4zNjIzNy0wLjU5NDg0LTAuMTIxNTMtMC4wNjU4LTAuMDc3OC0wLjI3MjgxLTAuMDM4Ni0wLjM5MDggMC4wMjQtMC4wNzI0IDAuNDg3NS0wLjIzMDExIDAuNDM0MDctMC4zOTc2Ny0wLjAzNjItMC4xMTM4NC0wLjEwMzUzLTAuMTMxMjgtMC4xMjgxLTAuMjIwMDUtMC4wMTg4LTAuMDY1NS0wLjM2ODMzIDAuMzAwMTgtMC4zOTA0MSAwLjI0MzY1LTAuMDU4NS0wLjE0OTEtMC4wNzYxLTAuMjQwMTItMC4xNDYxLTAuMzQ2NzgtMC4wODY1IDRlLTMgLTAuMzE1Mi0wLjA5NTMtMC41NTg5Ni0wLjA5NDJ2LTFlLTVjLTAuMTg5NjIgOC42ZS00IC0wLjM4ODM2IDAuMDYyMS0wLjUzNjU1IDAuMjc3NjcgMCAwLTllLTMgNmUtMyAtMC4wMTEzIDdlLTMgLTAuNDIyMzMgMC4xMTIzNC0wLjg2MTMtMC4yMjk0LTAuOTgzOTUtMC4xNDU5Mi0wLjMzMTggMC4yMjU3Ni0wLjQwNTE3LTAuMDM5Ni0wLjY0ODQxLTAuMDU1MS0wLjI0MTU2LTAuMDE1LTAuNzg1NjkgMC4yNjk0LTEuMjAzMzggMC4xNDcwNC0wLjQxNzc4LTAuMTIyMjgtMS42OTYzIDAuMjU0MTUtMi42ODU4NiAwLjI1MDk1LTAuNTQwMjQtMWUtMyAtMC45MTQzNSAwLjI5OTM5LTAuOTM5NjEgMC40MzYyLTAuMDIzNiAwLjEyNzkyLTAuNDA5NzMgMC4wODc4LTAuNjExMjMgMC4wMjM2LTAuMTcyNzQtMC4wNTQ0LTAuMzA0OTYgMC4yMjUyMy0wLjQwODQ1IDAuMzYzOS0wLjE5NzQ1IDAuMjY0NDEtMC41MTk4NiAwLjIxNjYyLTAuNTk3NzMgMC4yNDQ2Ni0xZS0zIC05ZS0zIC00ZS0zIC0wLjAxNS02ZS0zIC0wLjAyNC0wLjIxMjE2LTAuMDM5Mi0wLjQ3MjU4LTAuMDQ0MS0wLjU2MTI3LTAuMTcxMjQtMC4zMDc5NC0wLjA1MjktMC42MTMxMS0wLjA4MTItMC44ODg1MS0wLjA1MzMtMC41MDQxNyAwLjA1MDgtMC43MTE2Mi0wLjEzMTEtMC45MTkxNy0wLjYwODY2LTAuNDg1NTctMC4wMzE3LTEuMDAwMzEgMS4wMTE3Ni0xLjM3NDg1IDEuNTI3NjYtMC45MDU2OCAwLjI1MTg0LTEuNTYxMTkgMC42NjAxMS0yLjAxMTUxIDEuMTk2NjIgMC4wNjAyIDAuMjE4MS0wLjA0NTYgMC4zMDIxMi0wLjI2NTI3IDAuNDQ2MDktMC4xNDE5NyAwLjA5MzItMC42NDE4NCAwLjg5MDc3LTAuNDczMDIgMS4zMzYxIDFlLTMgMC4zNDc5NC0wLjI2OTA0IDAuOTI3OTYtMS4wNDg0OSAxLjMxMzg3IDAgMC0wLjM2MzQyIDAuMzM5NjItMC45MzgyMSAwLjUyNzE1LTAuMjQyNDggMC4wNzkzLTAuODA0NjcgMC4xNDIxNy0wLjk3NDc0IDAuMjk5MDJoMC4wMjc0Yy0wLjMxNzA0IDAuNDg4ODktMC41MDU1MSAwLjkwMjE0LTAuOTg3NzIgMS4wOTM0NC0wLjQ1OTIyIDAuMTgyMTEtMC42Mzg4NiAwLjc0ODc4LTAuNzY4NzYgMS4yMzk2NmwtMS4zNjY5NSAxLjU2NDE0Yy0wLjA0OTMgMC4zNTUxNS0wLjI1NTY5IDAuNTkyNDQtMC41MzE5MSAwLjc3NzI5LTAuMjQ5NzMgMC4zMjY3OS0wLjQwMjI0IDAuNzMyNjktMC40NDA1OCAxLjA5MzU2bDAuMjAwMzItMC4xODE1NS0wLjA0NjcgMC4wNDY3IDAuMTU2OTggMC40NzMzNHMwLjEzMjYtMC4wMzk4IDAuMTYwMTcgMC4wMzRjMC4yNDI5NCAwLjY0Mzg0LTAuMTI4NjYgMC44NDIyNy0wLjI1MDQ1IDEuMDU3MzZsMC4yMjc1NCAwLjM2MzQ1LTAuMDM4MSAxLjIwOTktMC4zNjgyNCAxLjAyMjcyYy0wLjE0ODU0IDAuMjU0MDctMC4yNDk0OCAwLjM5MTEtMC4yNTM4MSAwLjYwMDQ2LTAuMDExMyAwLjQ4NjQ2LTAuNDk1NjQgMC42NDE1Ni0wLjczODU2IDAuOTk1MTkgMC4yMjYwOSAwLjMyOTU4IDAuNDcyMjQgMC42NTMzMiAwLjUwODY4IDEuMDM5MzlsLTAuMTY3MyAwLjQyNGgtOC40ZS00Yy0wLjA0OCAwLjIyMTI5LTAuMDkyNiAwLjQ0MjU2LTAuMDQ2NyAwLjY2OTA5bDAuMDYyMSAwLjE2Mjc5YzAuMTE4NzIgMC4wODE4IDAuMzQyMDUtMC4wNzkzIDAuMzI4NjQgMC4zMDY0OCAwLjEwODAzIDAuMDU2MSAwLjI0MTM1LTAuMDU3MiAwLjMxODc5IDAuMjAyMTMgMC4xMzI1OSAwLjA2NjYgMC40Njc4MS0wLjU1NjIzIDAuMzQ2MzggMC4zNzM2OWwwLjI5MzQ4IDAuMzIxNTRjLTFlLTMgMC02ZS0zIDAuMDEzMS03ZS0zIDAuMDEzMS0wLjAyOTQgMC4wOTIzLTAuMDIxNyAwLjEzNzI5IDAuMDk3MyAwLjEzNzQ4IDAuMDQ4IDAuMDU4NSAwLjIxNzg4LTAuMzQ5NzcgMC4xOTE3NCAwLjA2MTlsMC4xNTE1NCAwLjAxNjljLTAuMDUxNiAwLjIyODQgMC4xMDQwOSAwLjUwOTA5IDAuMjUyNjEgMC41NTk3NiAwLjE5MTA4IDAuMDY1MyAwLjI5Njc2IDAuMjg2MjggMC40MDE3NyAwLjM4Mzk2bDAuMjYxNDUgMC40ODg0MnoiLz4KICA8cGF0aCB0cmFuc2Zvcm09Im1hdHJpeCgyLjA0Mzk4NzIsMCwwLDIuMDg3NDg4MywtMjUxLjI2MDQ4LC01ODIuMTA2NTMpIiBmaWxsPSIjZmZkMjAwIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIuOTYyMyIgZD0iTTMxNy4xNyA0ODQuNDMgMzA1Ljk0IDQ3Ny42NCAyOTQuNyA0ODQuNDMgMjk4Ljk5IDQ3My40NCAyODcuNzUgNDY2LjY0IDMwMS42NCA0NjYuNjQgMzA1Ljk0IDQ1NS42NCAzMTAuMjMgNDY2LjY0IDMyNC4xMiA0NjYuNjQgMzEyLjg4IDQ3My40NHoiLz4KICA8ZyB0cmFuc2Zvcm09Im1hdHJpeCguNDY0ODA1MDQgMCAwIC40NjQ4MDUwNCA0MTIuMDQ4ODggNDM0LjczMDY3KSI+CiAgICA8cGF0aCBkPSJtMzQuMDYgMjAuMDdjLTAuMDMtMy4xNSA1LjU2LTUuNjggNi44My0zLjEtMC41NiA1LjAzIDcuMTEgMTMuMDYgMTAuNSA2LjUgNi4xMyAwLjggMTIuMTIgNy40MyAxOC40NyA5Ljc1IDE4LjM0IDYuNzMgMjYuNjcgMjcuMjggNDUuMjQgMzMuNjEgNi4yOCAxLjg1IDkuMDcgNy45MSAxMS42NyAxMy4zMSAzLjQ4IDIzLjU5IDE5Ljc0IDQyLjM4IDMyLjIyIDYxLjg3IDEuNDggMi4xIDUuNzQgNC4zMyAzLjI0IDcuMjMtOC45NSA5LjYzLTE3LjE1IDIwLjQxLTI2Ljg2IDI5LjE2LTEzLjMzIDAuNS0yNy4yNy0yLjU0LTM5Ljk5LTYuODQtOC45My02Ljg3LTIyLjQ3LTEwLjIyLTI1LjQyLTIyLjU1LTMuMDgtMTUuMTItMTcuNTctMjMuNDYtMjQuNS0zNi41LTUuMjctNi4yOS0xNC44Mi0xNS45NS04LjI1LTI0LjMxIDQuMi02LjI2IDEyLjQ2LTQuNTQgMTguMTgtMS42OSA1LjE4IDMuMjUgNS4yNi0zLjE1IDguNTEtNC42MSAyLjkyLTMuMDkgMTEuOTMtMS4yMSAxMS4xLTYuODItMS42My0yLjkxLTQuMDctNS40My02LjkzLTcuMTgtOC43NS00Ljc4LTguMTEtMTcuNDctMTcuMi0yMS43MS04LjAzLTYuNTMtMTguMzItMTQuNjQtMTYuODEtMjYuMTJtNy4yNSA3MC4xYy00Ljg0IDQuMTUtMC4yNyAxNS40NSA1LjU0IDE2Ljc2IDUuMTYtNC40MyA0LjA0LTE5LjM0LTUuNTQtMTYuNzZtNDAuMDMgNS4xYy01LjQ1IDEuNzgtNS4xOSA5LjQtNC41NCAxMy44NSAxLjc2IDUuOSAxNC4xNyAxMy45OCAxNC4yNiAyLjkxIDIuOTktNi45MiAwLjQ2LTE5Ljk3LTkuNzItMTYuNzZ6Ii8+CiAgICA8cGF0aCBkPSJtNDAuODkgMTYuOTdjNC40OC0wLjMgNy4xMSA0LjI2IDEwLjUgNi41LTMuMzkgNi41Ni0xMS4wNi0xLjQ3LTEwLjUtNi41eiIvPgogICAgPHBhdGggZD0ibTQxLjMxIDkwLjE3YzkuNTgtMi41OCAxMC43IDEyLjMzIDUuNTQgMTYuNzYtNS44MS0xLjMxLTEwLjM4LTEyLjYxLTUuNTQtMTYuNzZ6Ii8+CiAgPC9nPgogIDxwYXRoIGQ9Im00MzMuODI0OTkgNDg0LjQzMjI5IDAuMjgwODgtMC4yNjIyMyAwLjM1ODg4LTAuNDYxNDQgMC4zODA4OC0wLjc1NDQyIDAuMTkwNDItMC42MzcyMSAwLjE1Mzc5LTAuODQ5NjQgMC4wNTg1LTAuOTgxNDQtMC4wNTEyLTAuNzY5MDgtMC4yMDUwOS0wLjk0NDg2LTAuMzAwMjktMC43MzI0My0wLjQzMjE0LTAuNjQ0NTQtMC41NDItMC40NjE0My0wLjQwMjg2LTAuMjA1MDktMC41NDkzMi0wLjE5MDQ0LTAuNzE3OC0wLjAyOTMtMC43OTc3MSAwLjEzMzU0LTAuMzUyMjEgMC4zNzE5Ny0wLjI1NjM2IDAuNDMyMTQtMC4yMjcwNSAwLjU3MTMyLTAuMTAyNTkgMC41Nzg2MSAwLjAxNSAwLjgyMDMzIDAuMDgwNyAwLjYzNzIzIDAuMTUzNzkgMC41NTY2NSAwLjIxOTc0IDAuNjgxMTcgMC4zMDAzMSAwLjYyMjU4IDAuMjkyOTcgMC41NjM5OCAwLjM4ODE5IDAuNTEyNyAwLjU3ODYyIDAuNjI5OTEgMC41MzQ2OSAwLjM4ODE3eiIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEuODc1MDVweCIvPgogIDxwYXRoIGQ9Im00MzUuOTM1MjEgNDQ1LjYzOTY1LTAuMzU3MTUgMC41NTM0MS0wLjM1MTU3IDAuMzQ0MjUtMC4zNTg5IDAuMTgzMjQtMC40MjQ4IDAuMDY2LTAuMjYzNjggOGUtMyAtMC4yNDE3Mi0wLjA0MzktMC4zMjk2LTAuMTI0NTMtMC4zNjYyMS0wLjE3NTc0LTAuMzIyMjYtMC4yMDUwOS0wLjMzNjkzLTAuMjc4MzItMC4yOTI5OC0wLjMxNDk2LTAuMjg1NjYtMC4zNDQyMy0wLjI2MzY4LTAuMzgwODgtMC4yNDE2OS0wLjQzOTQ1LTAuMTgzMjQtMC40MDI4Ny0wLjEyNDUzLTAuMzU4ODctMC4xMDk5MS0wLjQ5MDczLTAuMDIxOS0wLjMwMDMxLTRlLTMgLTAuMzE1MjkgMC4zMjY0MyAzLjNlLTQgMC4zNTg5IDAuMDIyIDAuMzIyMjcgMC4wNzMzIDAuMzczNTQgMC4xNTM3OSAwLjM4MDg4IDAuMTk3NzggMC40NjE0NCAwLjI4NTY0IDAuMzE0OTMgMC4yNDkwMyAwLjM1ODkyIDAuMzIyMjcgMC41MDUzOCAwLjQ2ODc2IDAuNTU2NjMgMC41MTI2OSAwLjQ4MzQzIDAuNDE3NTF6IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iLjE4NzUwNSIvPgogIDxwYXRoIGQ9Im0yMTQuMjU5MDggNTkwLjU2OTcxIDIuODgyMjkgMC4wOTk5LTMuMDQ0MjYgMi42OTAyMy0yLjM0MDQ2LTAuMTQxMnoiLz4KICA8cGF0aCBkPSJtNDIyLjMyMjI0IDY4MS4zMjczNyAyLjg2NDItMC4zMzc1OC0yLjYwMTkyIDMuMTIwMDctMi4zMzQ4NiAwLjIxNDc0eiIvPgogIDxnIGZpbGw9IiNiZjliMzAiPgogICAgPGNpcmNsZSBjeD0iMzIyLjgwODM1IiBjeT0iNTkzLjY3MjA2IiByPSIyLjUiLz4KICAgIDxjaXJjbGUgY3g9IjMyMy43OTkxMyIgY3k9IjYzOS45NTYzIiByPSIyLjUiLz4KICAgIDxjaXJjbGUgY3g9IjQyNi4zNjA1IiBjeT0iNTk0Ljc2MTc4IiByPSIyLjUiLz4KICAgIDxjaXJjbGUgY3g9IjQyNy4zNTEyOSIgY3k9IjY0MS4wNDYwMiIgcj0iMi41Ii8+CiAgICA8Y2lyY2xlIHRyYW5zZm9ybT0icm90YXRlKDkwKSIgY3g9IjU2Ni4yODc0OCIgY3k9Ii0zOTcuNzA0NDciIHI9IjIuNSIvPgogICAgPGNpcmNsZSB0cmFuc2Zvcm09InJvdGF0ZSg5MCkiIGN4PSI1NjUuOTY4MiIgY3k9Ii0zNTIuMjkzNTgiIHI9IjIuNSIvPgogICAgPGNpcmNsZSB0cmFuc2Zvcm09InJvdGF0ZSg5MCkiIGN4PSI2NjcuNjU2MTkiIGN5PSItMzk3LjQ4ODEiIHI9IjIuNSIvPgogICAgPGNpcmNsZSB0cmFuc2Zvcm09InJvdGF0ZSg5MCkiIGN4PSI2NjcuNzczNjIiIGN5PSItMzUyLjUxMzkyIiByPSIyLjUiLz4KICA8L2c+Cjwvc3ZnPgo=";
const Embleme = ({ size = 44 }) => (
  <img src={ARMOIRIE} alt="Armoiries de la Republique Centrafricaine" width={size} height={size} style={{ objectFit: "contain", display: "block" }} />
);
const LOGO_POLICE = "data:image/jpeg;base64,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AAAAAAAAAAAAADI/lHIAAAAAAAAAAADzzzzzzzzzzzzyD5wKDzzzzzzzzzzzz//EAAL/2gAMAwEAAgADAAAAEPPPPPPPPU/+887zzzzzzjs9PvPPPPPPPPPPPPK7Akgg8hwgwgww9LN/PPPPPPPPPPPPCLOs/P6vi6hTTzwA3PPPPPPPKxiPPFArtd/0y/hVs/8APF5HDP7LaLzz3jjzzBnpD76680Ivrrrq6Dw8452TzwVbgC//AAVPONf5QCXxxww1M60w3Y688RVC/PdAF+/1Z9b+kVBhjAdS4Navc88dWS6KwcsoOMMd9QKSy8yj+DaW+iB88VvCvwjFr8OOOti/E98987uDnpcOp88uGnKYY5XayuyVDIK85wAg+ssUCUV88/zA66uNX+7u8ravgTB/G8C+Ktlcp88AjOeM5lbzHwy4l/Se9NAKmHvelIx8851VvkbxAhybfLw2jxcIlnuThLMEl888VMvuXHs55Y+JFgiyFruzwfwPRoT88sFnfFkbMj9EMALaGwQkdxggANoV688uNX1C6XBJ9CCCrr9CCWQeNTeCiLc888FAa1Nc26xCyawjb8/U51+pFAzD/wDPPBlHGfageTQB1YIJW2HPQJHHRGL7PPPLasPtUflQ/wCXLaOn68wOovza5EP7zzz6llwIM9bReDaUai17d+SGar+JX7zzzwFv0rk4aDwRjhHO3MuEMYWiI13zzzzyx3o1xuq3QhhRdANgsR9CyKD5Pzzzzz6v3dZWqXQd6x7Scg0saE8rn7zzzzzzy6JHz66eRM+ibR64dDTfpoXzzzzzzzzx4+v/ABAnU7v1bzOhMi2ZO+8888888888Yue9nlESCbatsvwzsL288888888888st+LXO4OPgKhj9CBC6r888888888888doqbpNPpSG7SNsWme88888888888888e7NZM8UDCUiAFLe888888888888888uJRX2uVZPASsAt88888888888888888+b9+w+bw1gz+8888888888888888888uhuwEucxLu888888888888888888888+7Bp3Unr888888888888888888888888cx6Fe88888888888888888888888888cecg888888888888//xABCEQABBAEBBQQIAggFAwUAAAABAAIDBAURBhITITEiQVGREBQVMlJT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";
const LogoPolice = ({ size = 40, chip = false }) => chip
  ? <div style={{ background: "#fff", borderRadius: 8, padding: 3, display: "inline-flex" }}><img src={LOGO_POLICE} alt="Logo Police Nationale" width={size} height={size} style={{ objectFit: "contain", display: "block" }} /></div>
  : <img src={LOGO_POLICE} alt="Logo Police Nationale" width={size} height={size} style={{ objectFit: "contain", display: "block" }} />;
const OperateurLogo = ({ op, size = 40, chip = false }) => {
  const src = OP_LOGO[op];
  const inner = src
    ? <img src={src} alt={op} width={size} height={size} style={{ objectFit: "contain", display: "block", borderRadius: 6 }} />
    : <div style={{ width: size, height: size, borderRadius: 8, background: OP_COULEUR[op] || "#1D4E89", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>{(op || "?")[0]}</div>;
  return chip ? <div style={{ background: "#fff", borderRadius: 8, padding: 3, display: "inline-flex" }}>{inner}</div> : inner;
};

const FlagBand = ({ h = 4 }) => (
  <div style={{ display: "flex", height: h, width: "100%" }}>
    {[C.blue, "#fff", C.green, C.yellow].map((c, i) => (
      <div key={i} style={{ flex: 1, background: c }} />
    ))}
    <div style={{ width: "14%", background: C.red }} />
  </div>
);

export default function App() {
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

/* ============================= LOGIN ============================= */
function Login({ users, onLogin }) {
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

/* ============================= DASHBOARD ============================= */
function Dash({ subs, reqs, watch, journal, go, openSub }) {
  const parOp = OPERATEURS.map((o) => ({ o, n: subs.filter((s) => s.operateur === o).length })).filter((x) => x.n);
  const actifs = subs.filter((s) => s.statut === "Actif").length;
  const rqCours = reqs.filter((r) => r.statut === "Transmise" || r.statut === "Brouillon").length;
  const cards = [
    { lab: "Abonnés enregistrés", v: subs.length, sub: actifs + " actifs", col: C.navy, go: "recherche" },
    { lab: "Réquisitions", v: reqs.length, sub: rqCours + " en cours", col: C.steel, go: "requisitions" },
    { lab: "Sous surveillance", v: Object.keys(watch).length, sub: "numéros suivis", col: C.red, go: "surveillance" },
    { lab: "Actions journalisées", v: journal.length, sub: "cette session", col: C.green, go: "journal" },
  ];
  return (
    <div>
      <H title="Tableau de bord" sub="Vue d'ensemble de la base d'abonnés et de l'activité des services" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 14, marginBottom: 22 }}>
        {cards.map((c) => (
          <div key={c.lab} onClick={() => go(c.go)} style={{ background: "#fff", borderRadius: 12, padding: "16px 18px", borderTop: "4px solid " + c.col, cursor: "pointer", boxShadow: "0 2px 10px rgba(20,33,61,.05)" }}>
            <div style={{ fontSize: 30, fontWeight: 800, color: c.col }}>{c.v}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{c.lab}</div>
            <div style={{ fontSize: 11.5, color: C.muted }}>{c.sub}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
        <Panel title="Répartition par opérateur">
          {parOp.map((x) => (
            <div key={x.o} style={{ marginBottom: 11 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 3 }}>
                <span style={{ fontWeight: 600 }}>{x.o}</span><span className="mono" style={{ color: C.muted }}>{x.n}</span>
              </div>
              <div style={{ height: 8, background: C.softgray, borderRadius: 6 }}>
                <div style={{ height: 8, width: (x.n / subs.length * 100) + "%", background: OP_COULEUR[x.o], borderRadius: 6 }} />
              </div>
            </div>
          ))}
        </Panel>
        <Panel title="Dernières réquisitions">
          {reqs.slice(0, 5).map((r) => (
            <div key={r.id} onClick={() => go("requisitions")} className="row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 4px", borderBottom: "1px solid " + C.softgray, cursor: "pointer" }}>
              <div>
                <div className="mono" style={{ fontSize: 12.5, fontWeight: 700 }}>{r.numero}</div>
                <div style={{ fontSize: 11.5, color: C.muted }}>{r.operateur} · {r.date}</div>
              </div>
              {statutRqBadge(r.statut)}
            </div>
          ))}
        </Panel>
      </div>
      <Panel title="Abonnés sous surveillance active" style={{ marginTop: 16 }}>
        {Object.keys(watch).length === 0 ? <Empty t="Aucun abonné sous surveillance." /> :
          Object.entries(watch).map(([num, motif]) => {
            const s = subs.find((x) => x.numero === num);
            return (
              <div key={num} onClick={() => s && openSub(s)} className="row" style={{ display: "flex", gap: 12, alignItems: "center", padding: "9px 4px", borderBottom: "1px solid " + C.softgray, cursor: s ? "pointer" : "default" }}>
                <span style={{ color: C.red, fontSize: 18 }}>⚠</span>
                <div style={{ flex: 1 }}>
                  <div className="mono" style={{ fontWeight: 700, fontSize: 13 }}>{num} {s && <span style={{ fontFamily: "inherit", fontWeight: 500, color: C.muted }}>— {s.nom} {s.prenom}</span>}</div>
                  <div style={{ fontSize: 11.5, color: C.muted }}>{motif}</div>
                </div>
              </div>
            );
          })}
      </Panel>
    </div>
  );
}

/* ============================= RECHERCHE ============================= */
function Recherche({ subs, openSub, log, flash, watch }) {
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

/* ============================= FICHE ABONNÉ ============================= */
function Fiche({ s, watch, reqs, back, flash, log }) {
  const liees = reqs.filter((r) => r.numeros.includes(s.numero));
  const doPrint = () => { log("Export", "Impression de la fiche " + s.fiche); window.print(); };
  const line = (l, v, mono) => (
    <div style={{ display: "flex", padding: "8px 0", borderBottom: "1px solid " + C.softgray }}>
      <div style={{ width: 175, color: C.muted, fontSize: 12.5, fontWeight: 600 }}>{l}</div>
      <div className={mono ? "mono" : ""} style={{ fontSize: 13.5, fontWeight: 600 }}>{v || "—"}</div>
    </div>
  );
  return (
    <div>
      <div className="noprint" style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <button onClick={back} style={btn("#8794a8")}>← Retour</button>
        <button onClick={doPrint} style={btn(C.navy)}>⎙ Imprimer / PDF</button>
      </div>
      <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 3px 16px rgba(20,33,61,.08)", maxWidth: 860 }}>
        <FlagBand />
        <div style={{ background: C.navy, color: "#fff", padding: "14px 22px", display: "flex", alignItems: "center", gap: 14 }}>
          <Embleme size={44} />
          <LogoPolice size={40} chip />
          <div>
            <div style={{ fontSize: 11, opacity: .85, letterSpacing: 1 }}>POLICE NATIONALE — DIRECTION DE LA POLICE JUDICIAIRE</div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>FICHE D'IDENTIFICATION D'ABONNÉ</div>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <div className="mono" style={{ fontSize: 15, fontWeight: 800, color: C.yellow }}>{s.fiche}</div>
            <div style={{ fontSize: 11, opacity: .8 }}>Éditée le {new Date().toLocaleDateString("fr-FR")}</div>
          </div>
        </div>
        {watch[s.numero] && (
          <div style={{ background: C.softred, color: C.red, padding: "10px 22px", fontWeight: 700, fontSize: 13, display: "flex", gap: 8, alignItems: "center" }}>
            ⚠ ABONNÉ SOUS SURVEILLANCE — {watch[s.numero]}
          </div>
        )}
        {s.restriction && (
          <div style={{ background: "#4A0D12", color: "#fff", padding: "10px 22px", fontWeight: 700, fontSize: 13, display: "flex", gap: 8, alignItems: "center" }}>
            ⚑ LIGNE SOUS RESTRICTION — {s.restriction}
          </div>
        )}
        <div style={{ padding: "18px 22px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 26 }}>
          <div>
            <SectT t="Ligne téléphonique" />
            {line("Numéro", s.numero, true)}
            {line("Opérateur", s.operateur)}
            {line("Statut de la ligne", <>{statutAbBadge(s.statut)}</>)}
            {line("Date d'activation", s.activation, true)}
            {line("IMEI associé", s.imei, true)}
            <SectT t="Enregistrement SIGAT" mt />
            {line("N° de fiche", s.fiche, true)}
            {line("Saisie le", s.enregistrement, true)}
            {line("Source de saisie", s.saisiePar)}
          </div>
          <div>
            <SectT t="Identité de l'abonné" />
            {line("Nom", s.nom)}
            {line("Prénom(s)", s.prenom)}
            {line("Sexe", s.sexe === "M" ? "Masculin" : "Féminin")}
            {line("Date de naissance", s.naissance, true)}
            <SectT t="Pièce & domicile" mt />
            {line("Type de pièce", s.pieceType)}
            {line("N° de pièce", s.pieceType === "Non renseignée" ? "—" : s.pieceNum, true)}
            {line("Adresse déclarée", s.adresse)}
            {line("Ville", s.ville)}
          </div>
        </div>
        {s.pieceImage && (
          <div style={{ padding: "0 22px 14px" }}>
            <SectT t="Pièce d'identité scannée" />
            <img src={s.pieceImage} alt="Pièce scannée" style={{ maxHeight: 210, maxWidth: "100%", borderRadius: 8, border: "1px solid " + C.line, marginTop: 6 }} />
          </div>
        )}
        <div style={{ padding: "0 22px 20px" }}>
          <SectT t={"Réquisitions liées (" + liees.length + ")"} />
          {liees.length === 0 ? <div style={{ fontSize: 12.5, color: C.muted, padding: "8px 0" }}>Aucune réquisition ne cite ce numéro.</div> :
            liees.map((r) => (
              <div key={r.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid " + C.softgray, fontSize: 12.5 }}>
                <span className="mono" style={{ fontWeight: 700 }}>{r.numero}</span>
                <span style={{ color: C.muted }}>{r.autorite}</span>
                {statutRqBadge(r.statut)}
              </div>
            ))}
        </div>
        <div style={{ padding: "12px 22px", background: C.softgray, fontSize: 10.5, color: C.muted, borderTop: "1px solid " + C.line }}>
          Document confidentiel établi à partir des données d'abonnement communiquées par l'opérateur sur réquisition légale. Toute divulgation non autorisée engage la responsabilité de son auteur. Consultation journalisée.
        </div>
        <FlagBand />
      </div>
    </div>
  );
}

/* ============================= RÉQUISITIONS ============================= */
function Requisitions({ reqs, setReqs, can, user, log, flash, subs }) {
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

/* ============================= SIGNALEMENTS (POLICE) ============================= */
function Signalements({ signalements, setSignalements, subs, setSubs, user, log, flash }) {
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

/* ============================= IMPORT OPÉRATEUR ============================= */
function Import({ subs, setSubs, log, flash }) {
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

/* ============================= SURVEILLANCE ============================= */
function Surveillance({ subs, watch, setWatch, can, log, flash, openSub }) {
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

/* ============================= JOURNAL ============================= */
function JournalView({ journal, flash, log }) {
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

/* ============================= RAPPORTS ============================= */
function Rapports({ subs, reqs, watch }) {
  const parOp = OPERATEURS.map((o) => ({ o, n: subs.filter((s) => s.operateur === o).length }));
  const parStatut = STATUTS_AB.map((s) => ({ s, n: subs.filter((x) => x.statut === s).length }));
  const parVille = VILLES.map((v) => ({ v, n: subs.filter((s) => s.ville === v).length })).filter((x) => x.n).sort((a, b) => b.n - a.n);
  const rqStat = STATUTS_RQ.map((s) => ({ s, n: reqs.filter((r) => r.statut === s).length }));
  return (
    <div>
      <H title="Rapports statistiques" sub="Synthèse de la base d'abonnés et de l'activité des réquisitions" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 }}>
        <Panel title="Abonnés par opérateur">
          {parOp.map((x) => <Bar key={x.o} lab={x.o} n={x.n} max={subs.length} col={OP_COULEUR[x.o]} />)}
        </Panel>
        <Panel title="Abonnés par statut de ligne">
          {parStatut.map((x) => <Bar key={x.s} lab={x.s} n={x.n} max={subs.length} col={x.s === "Actif" ? C.green : x.s === "Suspendu" ? C.amber : C.red} />)}
        </Panel>
        <Panel title="Réquisitions par statut">
          {rqStat.map((x) => <Bar key={x.s} lab={x.s} n={x.n} max={reqs.length || 1} col={C.steel} />)}
        </Panel>
        <Panel title="Top villes déclarées">
          {parVille.slice(0, 6).map((x) => <Bar key={x.v} lab={x.v} n={x.n} max={subs.length} col={C.navy} />)}
        </Panel>
      </div>
      <Panel title="Synthèse" style={{ marginTop: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 14, textAlign: "center" }}>
          {[["Abonnés", subs.length], ["Réquisitions", reqs.length], ["Sous surveillance", Object.keys(watch).length], ["Opérateurs", parOp.filter((x) => x.n).length]].map(([l, v]) => (
            <div key={l} style={{ padding: 14, background: C.softgray, borderRadius: 10 }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: C.navy }}>{v}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{l}</div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ============================= ADMIN ============================= */
const PermChecks = ({ keys, selected, onToggle }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "6px 16px" }}>
    {keys.map((k) => (
      <label key={k} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 12.5, cursor: "pointer" }}>
        <input type="checkbox" checked={selected.includes(k)} onChange={() => onToggle(k)} />
        {PERM_LABELS[k]}
      </label>
    ))}
  </div>
);

function Admin({ users, setUsers, log, flash, resetData }) {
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

/* ============================= ESPACE OPÉRATEUR ============================= */
function OpBanner({ user }) {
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

function OpAgences({ users, setUsers, agences, setAgences, user, log, flash }) {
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

function OpAbonnes({ subs, setSubs, user, agences, log, flash }) {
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

function OpSaisie({ subs, setSubs, user, agences, log, flash }) {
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

function OpSignalements({ signalements, setSignalements, subs, user, log, flash }) {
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

function OpImport({ subs, setSubs, user, log, flash }) {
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

function OpActivite({ journal, user }) {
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

/* ============================= PETITS COMPOSANTS ============================= */
const inp = { width: "100%", padding: "9px 11px", border: "1.5px solid " + C.line, borderRadius: 8, fontSize: 13.5, outline: "none", color: C.ink, background: "#fff" };
const th = { padding: "8px 10px", fontWeight: 700 };
const td = { padding: "9px 10px", verticalAlign: "top" };
const btn = (bg) => ({ background: bg, color: "#fff", border: "none", padding: "9px 15px", borderRadius: 8, fontSize: 13.5, fontWeight: 600 });

const H = ({ title, sub, action }) => (
  <div style={{ display: "flex", alignItems: "start", marginBottom: 18 }}>
    <div>
      <div style={{ fontSize: 21, fontWeight: 800, color: C.navy }}>{title}</div>
      {sub && <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>{sub}</div>}
    </div>
    {action && <div style={{ marginLeft: "auto" }}>{action}</div>}
  </div>
);
const Panel = ({ title, children, style }) => (
  <div style={{ background: "#fff", borderRadius: 12, padding: 18, boxShadow: "0 2px 10px rgba(20,33,61,.05)", ...style }}>
    {title && <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 12, paddingBottom: 8, borderBottom: "2px solid " + C.softgray }}>{title}</div>}
    {children}
  </div>
);
const Field = ({ label, children }) => (
  <div><div style={{ fontSize: 11.5, fontWeight: 700, color: C.muted, marginBottom: 4, textTransform: "uppercase", letterSpacing: .3 }}>{label}</div>{children}</div>
);
const Sel = ({ label, v, set, opts }) => (
  <div><div style={{ fontSize: 11, fontWeight: 700, color: C.muted, marginBottom: 3 }}>{label}</div>
    <select style={inp} value={v} onChange={(e) => set(e.target.value)}><option value="">Tous</option>{opts.map((o) => <option key={o}>{o}</option>)}</select></div>
);
const KV = ({ k, v, mono }) => (
  <div style={{ marginBottom: 11 }}><div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase" }}>{k}</div>
    <div className={mono ? "mono" : ""} style={{ fontSize: 13.5, fontWeight: 600 }}>{v || "—"}</div></div>
);
const SectT = ({ t, mt }) => <div style={{ fontSize: 11.5, fontWeight: 800, color: C.steel, textTransform: "uppercase", letterSpacing: .6, marginTop: mt ? 16 : 0, marginBottom: 4 }}>{t}</div>;
const Empty = ({ t }) => <div style={{ padding: "26px", textAlign: "center", color: C.muted, fontSize: 13.5 }}>{t}</div>;
const Pager = ({ page, setPage, total, per = PER_PAGE }) => {
  const pages = Math.max(1, Math.ceil(total / per));
  if (pages <= 1) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 12 }}>
      <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page <= 1} style={{ ...btn(page <= 1 ? "#c4cede" : C.navy), padding: "6px 12px", fontSize: 12.5 }}>← Précédent</button>
      <span style={{ fontSize: 12.5, color: C.muted }}>Page {page} / {pages} · {total} résultat(s)</span>
      <button onClick={() => setPage(Math.min(pages, page + 1))} disabled={page >= pages} style={{ ...btn(page >= pages ? "#c4cede" : C.navy), padding: "6px 12px", fontSize: 12.5 }}>Suivant →</button>
    </div>
  );
};
const Bar = ({ lab, n, max, col }) => (
  <div style={{ marginBottom: 10 }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 3 }}><span style={{ fontWeight: 600 }}>{lab}</span><span className="mono" style={{ color: C.muted }}>{n}</span></div>
    <div style={{ height: 9, background: C.softgray, borderRadius: 6 }}><div style={{ height: 9, width: (max ? n / max * 100 : 0) + "%", background: col, borderRadius: 6, minWidth: n ? 4 : 0 }} /></div>
  </div>
);
