// research/*.json を検証・正規化して src/UnivCompare.tsx の UNIVERSITY_DATA を書き換える
// 使い方: node scripts/merge.mjs [researchDir]
import fs from "node:fs";
import path from "node:path";
const root = new URL("..", import.meta.url).pathname;
const dir = process.argv[2] || "/mnt/project-files/univ-compare/research";
const tsxPath = path.join(root, "src/UnivCompare.tsx");
const ORDER = ["東京大学","京都大学","大阪大学","名古屋大学","東北大学","九州大学","北海道大学","東京科学大学","一橋大学","神戸大学","筑波大学","横浜国立大学","千葉大学","広島大学","岡山大学","金沢大学","大阪公立大学","東京都立大学","京都府立医科大学","奈良県立医科大学"];
const FLAGS = ["official","yobiko","secondary","unverified","none"];
const tsx = fs.readFileSync(tsxPath, "utf8");
const m = tsx.match(/\/\/ <<<DATA-START>>>\n([\s\S]*?)\/\/ <<<DATA-END>>>/);
const seeds = Function(`return ${m[1].replace(/^export const UNIVERSITY_DATA: Entry\[\] = /, "").replace(/;\s*$/, "")}`)();
const warn = [];
const num = (v) => (v === "" || v == null || Number.isNaN(Number(v)) ? null : Number(v));
const flag = (v) => (FLAGS.includes(v) ? v : "unverified");
function norm(x, src) {
  const e = {
    id: String(x.id || `${x.univ}-${x.faculty}`).trim(),
    univ: String(x.univ || "").trim(), univShort: String(x.univShort || x.univ || "").trim(),
    faculty: String(x.faculty || "").trim(), category: x.category || "理系", isMedical: !!x.isMedical,
    quotaLabel: x.quotaLabel || "前期", quota: num(x.quota), quotaNote: x.quotaNote || "",
    hensachi: num(x.hensachi), kyoteRate: num(x.kyoteRate), bairitsu: num(x.bairitsu), bairitsuYear: num(x.bairitsuYear),
    totalMax: num(x.totalMax), kyoteMax: num(x.kyoteMax) ?? 0, nijiMax: num(x.nijiMax) ?? 0,
    kyoteBreakdown: x.kyoteBreakdown || "", kyoteNote: x.kyoteNote || "", nijiBreakdown: x.nijiBreakdown || "", nijiNote: x.nijiNote || "",
    results: (x.results || []).map((r) => ({ year: num(r.year), min: num(r.min), avg: num(r.avg) })).filter((r) => r.year && (r.min != null || r.avg != null)).sort((a, b) => b.year - a.year),
    suitedFor: (x.suitedFor || []).slice(0, 3), footnotes: x.footnotes || [],
    flags: { difficulty: flag(x.flags?.difficulty), allocation: flag(x.flags?.allocation), results: x.results?.length ? flag(x.flags?.results) : "none" },
    sources: x.sources || [],
  };
  if (!e.univ || !e.faculty) { warn.push(`${src}: univ/faculty なし → 除外 ${JSON.stringify(x).slice(0, 80)}`); return null; }
  if (!ORDER.includes(e.univ)) warn.push(`${src}: 想定外の大学名 ${e.univ}`);
  const sum = e.kyoteMax + e.nijiMax;
  if (e.totalMax != null && e.totalMax !== sum) warn.push(`${src}: ${e.id} totalMax ${e.totalMax} ≠ 共テ${e.kyoteMax}+2次${e.nijiMax} → ${sum} に修正`);
  e.totalMax = sum;
  for (const r of e.results) if (r.min != null && (r.min > sum || r.min < sum * 0.2)) { warn.push(`${src}: ${e.id} ${r.year} 最低点 ${r.min} が満点${sum}と合わない → 参考値扱い`); e.flags.results = "unverified"; }
  return e;
}
const list = [];
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort() : [];
for (const f of files) {
  let j; try { j = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")); } catch (err) { warn.push(`${f}: JSONエラー ${err.message}`); continue; }
  for (const x of Array.isArray(j) ? j : j.entries || []) { const e = norm(x, f); if (e) list.push(e); }
}
const key = (e) => `${e.univ}|${e.faculty}`;
const keys = new Set(list.map(key)), ids0 = new Set(list.map((e) => e.id));
for (const s of seeds) if (!keys.has(key(s)) && !ids0.has(s.id)) list.push(s);
const seen = new Set();
for (const e of list) { let id = e.id, i = 2; while (seen.has(id)) id = `${e.id}-${i++}`; if (id !== e.id) warn.push(`id 重複 ${e.id} → ${id}`); e.id = id; seen.add(id); }
const rank = (u) => (ORDER.indexOf(u) < 0 ? 99 : ORDER.indexOf(u));
const out = list.map((e, i) => [e, i]).sort((a, b) => rank(a[0].univ) - rank(b[0].univ) || a[1] - b[1]).map(([e]) => e);
const block = `// <<<DATA-START>>>\nexport const UNIVERSITY_DATA: Entry[] = ${JSON.stringify(out, null, 2)};\n// <<<DATA-END>>>`;
fs.writeFileSync(tsxPath, tsx.replace(/\/\/ <<<DATA-START>>>[\s\S]*?\/\/ <<<DATA-END>>>/, block));
fs.writeFileSync(path.join(root, "src/data.json"), JSON.stringify(out, null, 2));
const ref = out.filter((e) => Object.values(e.flags).some((f) => !["official","yobiko","secondary"].includes(f)));
console.log(`files: ${files.join(", ") || "(none)"}\nentries: ${out.length} (universities: ${new Set(out.map((e) => e.univ)).size})\nentries with 参考値 flags: ${ref.length}`);
if (warn.length) console.log("WARN:\n" + warn.join("\n"));
