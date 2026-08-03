export const hashPwd = (s) => { let h = 5381; for (let i = 0; i < (s || "").length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return "h" + h.toString(16); };
export const pwdError = (p) => {
  if (!p || p.length < 8) return "Le mot de passe doit contenir au moins 8 caractères.";
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return "Le mot de passe doit contenir au moins une lettre et un chiffre.";
  return "";
};
