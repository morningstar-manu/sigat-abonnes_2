export const csvCell = (c) => {
  let v = String(c == null ? "" : c);
  if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; // neutralise l'injection de formule (CSV injection)
  return '"' + v.replace(/"/g, '""') + '"';
};
export const downloadCsv = (filename, headers, rows) => {
  const csv = [headers, ...rows].map((r) => r.map(csvCell).join(";")).join("\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
};
