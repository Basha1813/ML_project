export const SAMPLE_HEADERS = [
  "Patient ID",
  "Time",
  "Status",
  "Drug",
  "Age",
  "Sex",
  "Ascites",
  "Hepatomegaly",
  "Spiders",
  "Edema",
  "Bilirubin",
  "Cholesterol",
  "Albumin",
  "Copper",
  "Alk_Phos",
  "SGOT",
  "Tryglicerides",
  "Platelets",
  "Prothrombin",
] as const;

export const SAMPLE_ROWS: string[][] = [
  ["1", "400", "D", "D-penicillamine", "58", "F", "Y", "Y", "Y", "Y", "14.5", "261", "2.60", "156", "1718.0", "137.95", "172", "190", "12.2"],
  ["2", "4500", "C", "D-penicillamine", "56", "F", "N", "Y", "Y", "N", "1.1", "302", "4.14", "54", "7394.8", "113.52", "88", "221", "10.6"],
  ["3", "1012", "D", "D-penicillamine", "70", "M", "N", "N", "N", "S", "1.4", "176", "3.48", "210", "516.0", "96.10", "55", "151", "12.0"],
  ["4", "1925", "D", "D-penicillamine", "54", "F", "N", "Y", "Y", "S", "1.8", "244", "2.54", "64", "6121.8", "60.63", "92", "183", "10.3"],
  ["5", "1504", "CL", "Placebo", "38", "F", "N", "Y", "Y", "N", "3.4", "279", "3.53", "143", "671.0", "113.15", "72", "136", "10.9"],
  ["6", "2503", "D", "Placebo", "66", "F", "N", "Y", "N", "N", "0.8", "248", "3.98", "50", "944.0", "93.00", "63", "?", "11.0"],
  ["7", "1832", "C", "Placebo", "55", "F", "N", "N", "N", "N", "1.0", "322", "4.09", "52", "824.0", "60.45", "213", "204", "9.7"],
  ["8", "2466", "D", "Placebo", "53", "F", "N", "N", "N", "N", "0.3", "280", "4.00", "52", "4651.2", "28.38", "189", "373", "11.0"],
  ["9", "2400", "D", "D-penicillamine", "42", "F", "N", "N", "Y", "N", "3.2", "562", "3.08", "79", "2276.0", "144.15", "88", "251", "11.0"],
  ["10", "51", "D", "Placebo", "70", "F", "Y", "N", "Y", "Y", "12.6", "200", "2.74", "140", "918.0", "147.25", "143", "302", "11.5"],
];

export function toCsv(headers: readonly string[], rows: string[][]) {
  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

export function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseDelimited(text: string): Record<string, string>[] {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const delimiter = (lines[0] as string).includes("\t") ? "\t" : ",";
  const headers = (lines[0] as string).split(delimiter).map((h) => h.trim().replace(/^"|"$/g, ""));
  return lines.slice(1).map((line) => {
    const cells = line.split(delimiter);
    const row: Record<string, string> = {};
    headers.forEach((h, i) => {
      row[h] = (cells[i] ?? "").trim().replace(/^"|"$/g, "");
    });
    return row;
  });
}
