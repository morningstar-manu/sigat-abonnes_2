export const genReference = (records, prefix = "PROC") => {
  const year = new Date().getFullYear();
  let max = 0;
  (records || []).forEach((r) => { const m = /(\d+)\s*$/.exec(r.reference || ""); if (m) max = Math.max(max, parseInt(m[1], 10)); });
  return prefix + "/" + year + "/" + String((max || 1000) + 1).padStart(4, "0");
};
export const ficheMax = (subs) => {
  let max = 0;
  (subs || []).forEach((s) => { const m = /(\d+)\s*$/.exec(s.fiche || ""); if (m) max = Math.max(max, parseInt(m[1], 10)); });
  return max;
};
export const genFiche = (subs, offset = 0) => "FA-2026-" + String(ficheMax(subs) + 1 + offset).padStart(6, "0");
export const normNum = (n) => (n || "").replace(/\s/g, "");
export const numeroExiste = (subs, numero) => (subs || []).some((s) => normNum(s.numero) === normNum(numero));
export const valideAbonne = ({ numero, naissance, imei }) => {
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
