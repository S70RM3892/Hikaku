// dist/index.html を jsdom で実行し、描画・操作で例外が出ないかを確かめる
const { JSDOM, VirtualConsole } = require("jsdom");
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/../dist/index.html", "utf8").replace(/<link[^>]+fonts[^>]+>/g, "");
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => errors.push(String(e.message || e)));
vc.on("error", (e) => errors.push(String(e)));
const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true, virtualConsole: vc, url: "https://example.test/" });
const { window } = dom;
const $ = (s) => window.document.querySelector(s);
const text = () => $("#compare-card").textContent;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fail = 0;
const check = (n, c) => { console.log((c ? "OK   " : "FAIL ") + n); if (!c) fail++; };
(async () => {
  await sleep(300);
  check("card rendered", !!$("#compare-card"));
  check("title A vs B", text().includes("京大 薬学部") && text().includes("阪大 薬学部"));
  check("conclusion", text().includes("総合難度は京大薬学部が一段上（偏差値 +2.5 ／ 共テ +3% ／ 倍率 +0.9 ／ 2次比率 76.1% vs 62.2%）"));
  check("req 85% 京大", text().includes("325 / 700（46.4%）"));
  check("req 75% 阪大", text().includes("375 / 700（53.5%）"));
  check("loss 京大", text().includes("+11.0点（+1.6%）"));
  check("loss 阪大", text().includes("+21.25点（+3.0%）"));
  check("2025 row", text().includes("551.23 / 920（59.9%）"));
  check("参考値 legend", text().includes("参考値"));
  // swap
  const swap = [...window.document.querySelectorAll("button")].find((b) => b.textContent.includes("入れ替え"));
  swap.click(); await sleep(50);
  check("swap title order", text().indexOf("阪大 薬学部") < text().indexOf("京大 薬学部"));
  check("swap conclusion", text().includes("総合難度は京大薬学部が一段上（偏差値 +2.5"));
  // target 90 → extra row
  const p90 = [...window.document.querySelectorAll("button")].find((b) => b.textContent === "90%");
  p90.click(); await sleep(50);
  check("target 90 row", text().includes("目標") && text().includes("90%"));
  // edit panel
  const ed = [...window.document.querySelectorAll("button")].find((b) => b.textContent.startsWith("データ編集"));
  ed.click(); await sleep(50);
  check("edit panel", window.document.body.textContent.includes("全データをJSONで編集"));
  check("localStorage sel saved", !!window.localStorage.getItem("univCompare.sel.v1"));
  check("no runtime errors", errors.length === 0);
  if (errors.length) console.log(errors.slice(0, 5));
  process.exit(fail ? 1 : 0);
})();
