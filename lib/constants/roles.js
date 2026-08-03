export const ROLES = {
  ADMIN: { label: "Administrateur", desc: "Accès complet, gestion des comptes et des imports" },
  OPJ: { label: "Officier de Police Judiciaire", desc: "Recherche, réquisitions, surveillance" },
  CONSULT: { label: "Consultation", desc: "Consultation et rapports uniquement" },
  OPERATEUR: { label: "Opérateur télécom", desc: "Enregistrement et transmission de ses propres abonnés" },
};

export const PERM = {
  ADMIN: ["dash", "recherche", "requisitions", "signalements", "import", "surveillance", "journal", "rapports", "admin"],
  OPJ: ["dash", "recherche", "requisitions", "signalements", "surveillance", "rapports"],
  CONSULT: ["dash", "recherche", "rapports"],
  OPERATEUR: ["op_abonnes", "op_saisie", "op_import", "op_signalements", "op_activite", "op_agences"],
};
export const PERM_LABELS = {
  dash: "Tableau de bord", recherche: "Recherche / Identification", requisitions: "Réquisitions",
  signalements: "Signalements & restrictions", import: "Import opérateur", surveillance: "Surveillance",
  journal: "Journal d'audit", rapports: "Rapports", admin: "Administration",
  op_abonnes: "Mes abonnés", op_saisie: "Enregistrer un abonné", op_import: "Importer des données",
  op_signalements: "Signalements police reçus", op_activite: "Mon activité", op_agences: "Agences & sous-comptes",
};
export const POLICE_PERMS = ["dash", "recherche", "requisitions", "signalements", "import", "surveillance", "rapports", "admin"];
export const OP_PERMS = ["op_abonnes", "op_saisie", "op_import", "op_signalements", "op_activite", "op_agences"];
