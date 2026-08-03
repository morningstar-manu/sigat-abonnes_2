export const seedAb = () => {
  const raw = [
    ["75 12 44 08", "Telecel Centrafrique", "NGOUMBA", "Jean-Baptiste", "M", "1988-03-12", "Carte Nationale d'Identité", "RCA-CNI-4471209", "Quartier Sango, 4e arr.", "Bangui", "2021-06-04", "Actif", "356938051234567"],
    ["72 08 91 55", "Orange Centrafrique", "YALOKÉ", "Marguerite", "F", "1995-11-02", "Passeport", "RCA-P0294517", "Avenue de l'Indépendance", "Bangui", "2023-01-18", "Actif", "868201045512389"],
    ["70 44 12 90", "Moov Africa RCA", "DÉLÉWA", "Sylvain", "M", "1979-07-25", "Carte Nationale d'Identité", "RCA-CNI-1120884", "Marché central", "Berbérati", "2019-09-30", "Suspendu", "352091700998112"],
    ["77 63 20 41", "Azur RCA", "GBEKÉ", "Astrid", "F", "2000-05-14", "Récépissé", "RCPS-2024-0771", "Rue des Combattants", "Bimbo", "2024-02-11", "Actif", "359217088123004"],
    ["74 90 07 33", "Orange Centrafrique", "MOKOMBÉ", "Prosper", "M", "1985-12-01", "Permis de conduire", "PC-RCA-58120", "Zone industrielle", "Bouar", "2020-11-22", "Résilié", "861554023390018"],
    ["71 15 78 62", "Azur RCA", "NDÉKÉ", "Clarisse", "F", "1992-08-19", "Carte Nationale d'Identité", "RCA-CNI-3390142", "Km5, quartier Combattant", "Bangui", "2022-07-07", "Actif", "354410920034556"],
    ["78 22 40 19", "Socatel (Fixe)", "SARANDJI", "Édouard", "M", "1974-02-28", "Passeport", "RCA-P0118330", "Boulevard du 30 juin", "Bambari", "2018-05-15", "Actif", "356003117744221"],
    ["73 60 88 04", "Orange Centrafrique", "WANDANGA", "Léonie", "F", "1998-09-09", "Non renseignée", "—", "Quartier Fatima", "Bangui", "2023-10-03", "Actif", "358120440012789"],
    ["76 31 55 27", "Telecel Centrafrique", "BOZIZÉ", "Alphonse", "M", "1983-04-16", "Carte Nationale d'Identité", "RCA-CNI-2201765", "Sortie Nord", "Bossangoa", "2021-03-29", "Suspendu", "357719002234110"],
    ["72 47 09 88", "Orange Centrafrique", "MABOSSA", "Ghislaine", "F", "1990-06-21", "Carte de séjour", "CS-RCA-2023-0442", "Centre-ville", "Carnot", "2023-04-12", "Actif", "868990112034778"],
    ["70 09 63 14", "Moov Africa RCA", "KOYAMBA", "Rodrigue", "M", "1996-01-30", "Carte Nationale d'Identité", "RCA-CNI-5518203", "Quartier Boy-Rabé", "Bangui", "2022-12-01", "Actif", "861200554478993"],
    ["77 84 12 50", "Socatel (Fixe)", "TIANGAYE", "Odette", "F", "1987-10-05", "Passeport", "RCA-P0330912", "Route de Damara", "Sibut", "2020-08-19", "Résilié", "358441209987332"],
  ];
  return raw.map((r, i) => ({
    id: "a" + (i + 1),
    fiche: "FA-2026-" + String(i + 1).padStart(6, "0"),
    numero: r[0], operateur: r[1], nom: r[2], prenom: r[3], sexe: r[4],
    naissance: r[5], pieceType: r[6], pieceNum: r[7], adresse: r[8],
    ville: r[9], activation: r[10], statut: r[11], imei: r[12],
    enregistrement: "2026-01-1" + (i % 9), notes: "", saisiePar: "Dotation initiale DPJ",
    restriction: r[0] === "70 44 12 90" ? "Suspension de la ligne" : "",
  }));
};
