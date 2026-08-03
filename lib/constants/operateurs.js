export const OPERATEURS = ["Orange Centrafrique", "Telecel Centrafrique", "Moov Africa RCA", "Azur RCA", "Socatel (Fixe)"];
export const OP_COULEUR = {
  "Orange Centrafrique": "#FF7900", "Telecel Centrafrique": "#CE2029",
  "Moov Africa RCA": "#005AA7", "Azur RCA": "#7A1FA2", "Socatel (Fixe)": "#5B6770",
};
export const OP_PREFIXES = {
  "Orange Centrafrique": ["72", "73", "74"],
  "Telecel Centrafrique": ["75", "76"],
  "Moov Africa RCA": ["70"],
};

export const operateurParNumero = (num) => {
  const p = (num || "").replace(/\D/g, "").slice(0, 2);
  for (const op in OP_PREFIXES) if (OP_PREFIXES[op].includes(p)) return op;
  return "";
};

export const estOperateur = (dep) => OPERATEURS.includes(dep);
