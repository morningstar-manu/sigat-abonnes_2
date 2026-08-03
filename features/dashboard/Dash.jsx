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

export function Dash({ subs, reqs, watch, journal, go, openSub }) {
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

export default Dash;
