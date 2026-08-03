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

export function Fiche({ s, watch, reqs, back, flash, log }) {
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

export default Fiche;
