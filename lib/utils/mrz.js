export const mrzNom = (s) => (s || "").replace(/</g, " ").replace(/\s+/g, " ").trim();
export const mrzDate = (d) => {
  if (!/^\d{6}$/.test(d)) return "";
  const yy = +d.slice(0, 2), cur = new Date().getFullYear() % 100;
  const an = yy <= cur ? 2000 + yy : 1900 + yy;
  return an + "-" + d.slice(2, 4) + "-" + d.slice(4, 6);
};

export function parseMRZ(raw) {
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
