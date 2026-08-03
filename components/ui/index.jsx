"use client";

import { C } from "@/lib/theme/colors";
import { PER_PAGE } from "@/lib/constants/domain";

export const inp = {
  width: "100%",
  padding: "9px 11px",
  border: "1.5px solid " + C.line,
  borderRadius: 8,
  fontSize: 13.5,
  outline: "none",
  color: C.ink,
  background: "#fff",
};
export const th = { padding: "8px 10px", fontWeight: 700 };
export const td = { padding: "9px 10px", verticalAlign: "top" };
export const btn = (bg) => ({
  background: bg,
  color: "#fff",
  border: "none",
  padding: "9px 15px",
  borderRadius: 8,
  fontSize: 13.5,
  fontWeight: 600,
});

export function H({ title, sub, action }) {
  return (
    <div style={{ display: "flex", alignItems: "start", marginBottom: 18 }}>
      <div>
        <div style={{ fontSize: 21, fontWeight: 800, color: C.navy }}>{title}</div>
        {sub && <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>{sub}</div>}
      </div>
      {action && <div style={{ marginLeft: "auto" }}>{action}</div>}
    </div>
  );
}

export function Panel({ title, children, style }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 18,
        boxShadow: "0 2px 10px rgba(20,33,61,.05)",
        ...style,
      }}
    >
      {title && (
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: C.ink,
            marginBottom: 12,
            paddingBottom: 8,
            borderBottom: "2px solid " + C.softgray,
          }}
        >
          {title}
        </div>
      )}
      {children}
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <div>
      <div
        style={{
          fontSize: 11.5,
          fontWeight: 700,
          color: C.muted,
          marginBottom: 4,
          textTransform: "uppercase",
          letterSpacing: 0.3,
        }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}

export function Sel({ label, v, set, opts }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, marginBottom: 3 }}>{label}</div>
      <select style={inp} value={v} onChange={(e) => set(e.target.value)}>
        <option value="">Tous</option>
        {opts.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

export function KV({ k, v, mono }) {
  return (
    <div style={{ marginBottom: 11 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase" }}>{k}</div>
      <div className={mono ? "mono" : ""} style={{ fontSize: 13.5, fontWeight: 600 }}>
        {v || "—"}
      </div>
    </div>
  );
}

export function SectT({ t, mt }) {
  return (
    <div
      style={{
        fontSize: 11.5,
        fontWeight: 800,
        color: C.steel,
        textTransform: "uppercase",
        letterSpacing: 0.6,
        marginTop: mt ? 16 : 0,
        marginBottom: 4,
      }}
    >
      {t}
    </div>
  );
}

export function Empty({ t }) {
  return (
    <div style={{ padding: "26px", textAlign: "center", color: C.muted, fontSize: 13.5 }}>{t}</div>
  );
}

export function Pager({ page, setPage, total, per = PER_PAGE }) {
  const pages = Math.max(1, Math.ceil(total / per));
  if (pages <= 1) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 12 }}>
      <button
        onClick={() => setPage(Math.max(1, page - 1))}
        disabled={page <= 1}
        style={{ ...btn(page <= 1 ? "#c4cede" : C.navy), padding: "6px 12px", fontSize: 12.5 }}
      >
        ← Précédent
      </button>
      <span style={{ fontSize: 12.5, color: C.muted }}>
        Page {page} / {pages} · {total} résultat(s)
      </span>
      <button
        onClick={() => setPage(Math.min(pages, page + 1))}
        disabled={page >= pages}
        style={{ ...btn(page >= pages ? "#c4cede" : C.navy), padding: "6px 12px", fontSize: 12.5 }}
      >
        Suivant →
      </button>
    </div>
  );
}

export function Bar({ lab, n, max, col }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 3 }}>
        <span style={{ fontWeight: 600 }}>{lab}</span>
        <span className="mono" style={{ color: C.muted }}>
          {n}
        </span>
      </div>
      <div style={{ height: 9, background: C.softgray, borderRadius: 6 }}>
        <div
          style={{
            height: 9,
            width: (max ? (n / max) * 100 : 0) + "%",
            background: col,
            borderRadius: 6,
            minWidth: n ? 4 : 0,
          }}
        />
      </div>
    </div>
  );
}
