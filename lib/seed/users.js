import { hashPwd } from "@/lib/utils/auth";

export const SEED_USERS = [
  { id: "u1", login: "admin", pwdHash: hashPwd("admin123"), nom: "NGAÏSSONA Firmin", grade: "Commissaire Divisionnaire", role: "ADMIN", departement: "Direction de la Police Judiciaire (DPJ)", actif: true },
  { id: "u2", login: "opj", pwdHash: hashPwd("opj123"), nom: "YAKITÉ Aristide", grade: "Officier de Police", role: "OPJ", departement: "Direction de la Police Judiciaire (DPJ)", actif: true },
  { id: "u3", login: "consult", pwdHash: hashPwd("consult123"), nom: "KOSSI Bernadette", grade: "Analyste", role: "CONSULT", departement: "Cellule d'Analyse Criminelle", actif: true },
  { id: "o1", login: "orange", pwdHash: hashPwd("orange123"), nom: "Service Réquisitions Orange", grade: "Correspondant opérateur", role: "OPERATEUR", departement: "Orange Centrafrique", operateur: "Orange Centrafrique", actif: true },
  { id: "o2", login: "telecel", pwdHash: hashPwd("telecel123"), nom: "Service Abonnés Telecel", grade: "Correspondant opérateur", role: "OPERATEUR", departement: "Telecel Centrafrique", operateur: "Telecel Centrafrique", actif: true },
  { id: "o3", login: "moov", pwdHash: hashPwd("moov123"), nom: "Service Conformité Moov", grade: "Correspondant opérateur", role: "OPERATEUR", departement: "Moov Africa RCA", operateur: "Moov Africa RCA", actif: true },
];
