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

export function Rapports({ subs, reqs, watch }) {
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

export default Rapports;
