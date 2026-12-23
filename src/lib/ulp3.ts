// @ts-nocheck
// The whole work runs in the browser: plain DOM and canvas, booted once by <Ulp />.
let booted = false;

// On wide screens, multi-line texts break only at the end of a sentence (。 or .); the extra breaks are for phones.
const WIDE_MAP = typeof matchMedia === "function" ? matchMedia("(min-width: 820px)") : { matches: false };
const WIDE = typeof matchMedia === "function" ? matchMedia("(min-width: 760px)") : null;
const BROKEN = ".lead, #escBody p, #conBody p, .thow";
function tidyBreaks(el) {
  const now = el.textContent;
  if (el.dataset.shown !== now) el.dataset.raw = now; // new text arrived from the code
  const raw = el.dataset.raw;
  const out = WIDE && WIDE.matches ? raw.replace(/([^。．.!?！？])\n/g, (_, c) => (/[\u3000-\u9fff\uff00-\uffef]/.test(c) ? c : c + " ")) : raw;
  el.dataset.shown = out;
  if (now !== out) el.textContent = out;
}
function watchBreaks(root) {
  const all = () => root.querySelectorAll(BROKEN).forEach(tidyBreaks);
  new MutationObserver(all).observe(root, { childList: true, characterData: true, subtree: true });
  if (WIDE) WIDE.addEventListener("change", all);
  all();
}

export function boot() {
  if (booted) return;
  booted = true;

// ------------------------------------------------------------------ words
const T = {
  en: {
    lang: "日本語", how: "About",
    lead0: "Extracting the traits unique to your device.",
    leadRun: "The same calculations, repeated hundreds of times.\nWhere one slips from the exact answer (●), the seal takes shape.",
    start: "Begin", again: "Again", save: "Save image", next: "Try to escape", back: "Your seal", reset: "Reset",
    note: "Computed on this device. Nothing is sent.",
    stat: (b, n) => b ? `${b} of ${n} calculations came out slightly different` : `All ${n} calculations matched the exact answer`,
    same: "Same device, same seal.",
    bitsIdeal: "exact ", bitsYou: "yours ",
    classes: ["Arch", "Loop", "Whorl"],
    ring: "DEVICE VERIFIED · NO PERSONAL DATA · ",
    lead: {
      you: "The website decides 1 or 0: you, or not you.\nFall below 0.5 by even 1 ULP, and you are not you.",
      lost: "The verdict is 0.\nYou are no longer you.",
    },
    status: { you: "you (1)", lost: "not you (0)" },
    tags: { maths: "calculation habit", hw: "machine habit", speed: "speed", odd: "suspicious" },
    ev: {
      hw: "Same GPU and sound habits as before.",
      hwShake: "The machine's habits change every time. Hardly any device does that.",
      mine: "Same calculation habits as before.",
      mineAlt: "Even with another formula, your device's habits still show.",
      noiseRead: "The answers wobble, but asking many times reveals the real one.",
      noiseRare: "The answers wobble. Hardly any device does that, so you stand out.",
      slow: "Exact calculation takes time. It is so slow the trick shows.",
      speed: "Same calculating speed as before.",
    },
    params: [
      ["Calculation", "how sin, exp… are worked out", ["as usual", "other way", "exactly"]],
      ["Noise", "wobble the last digit on purpose", ["none", "a little", "some", "a lot"]],
      ["Clock", "how finely the page can measure time", ["precise", "fine", "normal", "rough"]],
      ["Machine", "GPU and sound habits", ["as is", "shake", "hide"]],
    ],
    win: "Your seal no longer points to you.",
    leadExact: "Every calculation on this device matched the exact answer.\nEven so, its GPU and sound habits tell it apart.",
    leadMade: "This is your device's seal.\nWebsites can recognise you by it.",
    chase: "Escape identification",
    esc: {
      title: "ESCAPED",
      score: "How much like you", verdict: "Verdict", v1: "1 · you", v0: "0 · not you",
      time: (m, n) => `${m} · ${n} turns of the dials`,
      body: [
        "You swapped the maths, shook the answers,\nblurred the timing and hid the machine,\nand slipped in among countless other devices.",
        "What turned the verdict from 1 to 0\nwas a difference of just 1 ULP.",
        "Which also means: a slip that small\nwas enough to tell you apart.",
      ],
    },
    why: { you: "Something still shows.", other: "A dial is turned too far.", lost: "The right setting is decided by each device's own rounding error." },
    verdict: { bare: "shows", ok: "just right", odd: "too much" },
    dials: [["Maths", "hide rounding"], ["Noise", "blur answers"], ["Clock", "hide speed"], ["Machine", "hide hardware"]],
    trackHow: "It works this number out from your rounding, speed and hardware.",
    verdictLabel: "Verdict",
    scoreLabel: "How much like you",
    read: { sure: "\u201cThat is definitely you.\u201d", likely: "\u201cAlmost certainly you.\u201d", doubt: "\u201cStill, I suspect it is you.\u201d", edge: "\u201cI'm not sure any more\u2026\u201d One more step and it loses you.", no: "\u201cThis is not you.\u201d" },
    sp: {
      conTitle: "Notice",
      conBody: ["We save the numbers that shape your seal and place it on the map, and its ID.\nNo name, IP address, location or time of day."],
      conYes: "Begin", conAgree: "I agree, and share my seal", map: "Map", back: "Back", ax: ["CPU exactness", "GPU exactness", "Speed"],
      declined: "Only visitors who agree to share can take part.\nThe single-visitor version is at the top page.",
      see: "See everyone's seals", again: "Back to the escape", unshare: "Stop sharing", removed: "Your seal has been removed.",
      loading: "Gathering everyone's seals…",
      lead: "Seals with similar rounding errors sit close together.\nRed is your seal; blue is where you escaped to.",
      leadOthers: "Everyone's shared seals.\nSeals with similar rounding errors sit close together.",
      leadMine: "Seals with similar rounding errors sit close together.\nRed is your seal.",
      leadPrivate: "Your seal is not shared;\nit is shown only on this screen.",
      alone: "No one else has shared a seal yet.\nRed is your seal; blue is where you escaped to.",
      offline: "The shared seals are not available right now.",
      me: "YOU", escaped: "ESCAPED", earlier: "YOU", tapClose: "tap to close",
    },
    tracker: "Identifier", locked: "locked on you", lost: "lost you",
    about: "1 ULP",
    aboutBody: [
      "We trust a computer's answers to be correct, and the same everywhere. Yet a computer cannot hold even a number like 0.1 exactly; it rounds it to the nearest value it can store. The tiny gap this leaves is rounding error: inside a computer, 0.1 + 0.2 comes out as 0.30000000000000004.",
      "How that gap shows up differs slightly from one device to the next. That small difference is enough to tell devices apart, and it is used by fingerprinting: techniques that follow people across the web from the traits of their device alone, without cookies or the like.",
      "This work draws the rounding error of your device as a seal. The verdict on the screen is modelled on the identification programs built into websites: by your seal alone, it keeps judging whether the device in front of it is you. To escape is to turn your device into one that cannot be told from countless others, using measures real browsers take. To get away from an invisible identifier, what do we have to give up?",
    ],
    creditTitle: "Credit",
    close: "Close",
    credit: "makobouzu (Makoto Amano)",
  },
  ja: {
    lang: "English", how: "作品について",
    lead0: "端末固有の特徴を抽出します。",
    leadRun: "同じ計算を、何百回もくり返しています。\n正確な答えからずれた所(●)が、印になります。",
    start: "はじめる", again: "もう一度", save: "画像を保存", next: "逃げてみる", back: "自分の印", reset: "リセット",
    note: "この端末の中で計算しています。何も送信しません。",
    stat: (b, n) => b ? `${n}個の計算のうち${b}個で、答えがずれた` : `${n}個の計算すべてで、正確な答えと同じだった`,
    same: "同じ端末なら、同じ印。",
    bitsIdeal: "正確 ", bitsYou: "端末 ",
    classes: ["弓状紋", "蹄状紋", "渦状紋"],
    ring: "DEVICE VERIFIED · NO PERSONAL DATA · ",
    lead: {
      you: "ウェブサイトは、あなたかどうかを1か0かで決めます。\n0.5を1 ULPでも下回れば、あなたではなくなります。",
      lost: "判定が0になりました。\nあなたは、あなたではなくなりました。",
    },
    status: { you: "あなた", lost: "あなたではない" },
    tags: { maths: "計算のくせ", hw: "機械のくせ", speed: "速さ", odd: "あやしい" },
    ev: {
      hw: "GPUと音のくせが、さっきと同じ。",
      hwShake: "機械のくせが毎回変わる。そんな端末はめったにないので目立つ。",
      mine: "計算のくせが、さっきと同じ。",
      mineAlt: "別の式にしても、もとの計算のくせが残っている。",
      noiseRead: "答えがゆれても、何回も聞けば元の答えが分かる。",
      noiseRare: "答えがゆれている。そんな端末はめったにないので目立つ。",
      slow: "正確な計算は時間がかかる。遅すぎて細工がばれた。",
      speed: "計算の速さが、さっきと同じ。",
    },
    params: [
      ["計算のしかた", "sin や exp の答えの出し方", ["いつもどおり", "別の式で", "正確に"]],
      ["ノイズ", "答えの最後の桁をわざとゆらす", ["なし", "少し", "中くらい", "たくさん"]],
      ["時計", "ページが時間をどこまで細かく測れるか", ["ぴったり", "細かい", "ふつう", "ざっくり"]],
      ["機械のくせ", "GPUと音の処理のくせ", ["そのまま", "ゆらす", "隠す"]],
    ],
    win: "あなたの印は、もうあなたを指していません。",
    leadExact: "この端末の計算は、すべて正確な答えと一致しました。\nそれでも、GPUと音のくせで見分けられます。",
    leadMade: "これがあなたの端末の印です。\nウェブサイトは、この印であなたを見分けます。",
    chase: "識別から逃れる",
    esc: {
      title: "ESCAPED",
      score: "あなたらしさ", verdict: "判定", v1: "1 あなた", v0: "0 あなたではない",
      time: (m, n) => `${m} · ダイアル操作 ${n}回`,
      body: [
        "計算を置きかえ、答えをゆらし、\n速さと機械のくせを隠して、\nあなたは無数の端末の中に紛れこみました。",
        "判定を1から0に変えた最後の一歩は、\nたった1 ULPの差でした。",
        "裏を返せば、それほど小さなずれで、\nあなたは見分けられていたのです。",
      ],
    },
    why: { you: "まだ見えているところがあります。", other: "回しすぎたダイアルがあります。", lost: "ちょうどいい値は、端末ごとの丸め誤差で決まります。" },
    verdict: { bare: "ばれる", ok: "ちょうど", odd: "やりすぎ" },
    dials: [["計算", "計算のくせを消す"], ["ノイズ", "答えをぼかす"], ["時計", "速さを隠す"], ["機械", "機械のくせを隠す"]],
    trackHow: "計算・速さ・機械のくせから、この数値を出しています。",
    verdictLabel: "判定",
    scoreLabel: "あなたらしさ",
    read: { sure: "「間違いなく、あなたです。」", likely: "「ほぼ、あなただと思います。」", doubt: "「まだ、あなただと疑っています。」", edge: "「……分からなくなってきました。」あと一歩で見失います。", no: "「これは、あなたではありません。」" },
    sp: {
      conTitle: "注意事項",
      conBody: ["印の形とマップ上の位置を決める数値、IDを保存します。\n名前・IPアドレス・位置・日時は保存しません。"],
      conYes: "はじめる", conAgree: "上記に同意して、印を共有する", map: "マップ", back: "戻る", ax: ["計算の正確さ", "機械の正確さ", "速さ"],
      declined: "共有に同意した方だけが参加できます。\nひとりで遊べる版はトップページにあります。",
      see: "みんなの印を見る", again: "逃走に戻る", unshare: "共有をやめる", removed: "あなたの印を削除しました。",
      loading: "みんなの印を集めています…",
      lead: "丸め誤差が似た印ほど、近くに並びます。\n赤があなたの印、青が逃げた先です。",
      leadOthers: "共有された、みんなの印です。\n丸め誤差が似た印ほど、近くに並びます。",
      leadMine: "丸め誤差が似た印ほど、近くに並びます。\n赤があなたの印です。",
      leadPrivate: "あなたの印は共有していないので、\nこの画面にだけ表示しています。",
      alone: "まだ、ほかに共有された印はありません。\n赤があなたの印、青が逃げた先です。",
      offline: "共有された印に、いまはつながりません。",
      me: "YOU", escaped: "ESCAPED", earlier: "YOU", tapClose: "タップで閉じる",
    },
    tracker: "識別プログラム", locked: "あなたを捕捉中", lost: "見失った",
    about: "1 ULP",
    aboutBody: [
      "私たちは計算機の答えを、どこでも同じ、正しいものとして信頼している。しかし計算機は 0.1 のような数さえ正確には扱えず、表せる中で最も近い値に丸めている。この丸めが生むわずかなずれを「丸め誤差」という。たとえば計算機の中では、0.1 + 0.2 は 0.30000000000000004 になる。",
      "そのずれの現れ方は、端末ごとにわずかに異なる。この小さな差異は端末を見分ける手がかりとなり、Cookieなどを使わず、端末の特徴だけから人を追跡する技術(フィンガープリンティング)にも用いられている。",
      "本作品は、あなたの端末が持つ丸め誤差を一つの印として描き出す。画面に現れる判定は、ウェブサイトに埋め込まれた識別プログラムを模したものであり、印だけを手がかりに、目の前の端末があなたかどうかを判定し続ける。鑑賞者は、実際のブラウザが用いる対策を手がかりに、自らの端末を無数の端末と見分けのつかないものへと変え、識別からの逃走を試みる。見えない識別子から逃れるために、私たちは何を手放さなければならないのか。",
    ],
    creditTitle: "クレジット",
    close: "閉じる",
    credit: "makobouzu (Makoto Amano)",
  },
};
let lang = (navigator.language || "en").startsWith("ja") ? "ja" : "en";
try { lang = localStorage.getItem("ulp.lang") || lang; } catch {}
const $ = (id) => document.getElementById(id);
const MONO = (getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace") + ", ui-monospace, monospace";

// ------------------------------------------------------------------ double-double arithmetic (only + − × ÷: identical on every IEEE 754 machine)
const SPLIT = 134217729;
const twoSum = (a, b) => { const s = a + b, v = s - a; return [s, (a - (s - v)) + (b - v)]; };
const qts = (a, b) => { const s = a + b; return [s, b - (s - a)]; };
const twoProd = (a, b) => {
  const p = a * b;
  let t = SPLIT * a; const ah = t - (t - a), al = a - ah;
  t = SPLIT * b; const bh = t - (t - b), bl = b - bh;
  return [p, ((ah * bh - p) + ah * bl + al * bh) + al * bl];
};
const add = (x, y) => { const [s, e] = twoSum(x[0], y[0]); return qts(s, e + x[1] + y[1]); };
const neg = (x) => [-x[0], -x[1]];
const sub = (x, y) => add(x, neg(y));
const mul = (x, y) => { const [p, e] = twoProd(x[0], y[0]); return qts(p, e + x[0] * y[1] + x[1] * y[0]); };
const mulD = (x, d) => { const [p, e] = twoProd(x[0], d); return qts(p, e + x[1] * d); };
const div = (x, y) => {
  const q1 = x[0] / y[0]; let r = sub(x, mul(y, [q1, 0]));
  const q2 = r[0] / y[0]; r = sub(r, mul(y, [q2, 0]));
  const q3 = r[0] / y[0];
  return add(qts(q1, q2), [q3, 0]);
};
const D = (v) => [v, 0];
const TWO_PI = [6.283185307179586, 2.4492935982947064e-16];
const LN2 = [0.6931471805599453, 2.3190468138462996e-17];
const scale2 = (x, k) => { let f = 1; while (k > 0) { f *= 2; k--; } while (k < 0) { f *= 0.5; k++; } return [x[0] * f, x[1] * f]; };

// Taylor series in double-double, enough terms for ~1e-32
function ddSin(x) {
  const k = Math.round(x[0] / TWO_PI[0]);
  const r = sub(x, mulD(TWO_PI, k));
  const r2 = mul(r, r);
  let term = r, sum = r;
  for (let n = 1; n < 26; n++) { term = mul(term, r2); term = div(term, D(-(2 * n) * (2 * n + 1))); sum = add(sum, term); }
  return sum;
}
function ddCos(x) {
  const k = Math.round(x[0] / TWO_PI[0]);
  const r = sub(x, mulD(TWO_PI, k));
  const r2 = mul(r, r);
  let term = D(1), sum = D(1);
  for (let n = 1; n < 26; n++) { term = mul(term, r2); term = div(term, D(-(2 * n - 1) * (2 * n))); sum = add(sum, term); }
  return sum;
}
function ddExp(x) {
  const k = Math.round(x[0] / LN2[0]);
  const r = sub(x, mulD(LN2, k));
  let term = D(1), sum = D(1);
  for (let n = 1; n < 28; n++) { term = div(mul(term, r), D(n)); sum = add(sum, term); }
  return scale2(sum, k);
}
function ddLog(x) { // Newton on exp, seeded by the native log
  let y = D(Math.log(x[0]));
  for (let i = 0; i < 3; i++) y = sub(add(y, mul(x, ddExp(neg(y)))), D(1));
  return y;
}
function ddCbrt(x) {
  let y = D(Math.cbrt(x[0]));
  for (let i = 0; i < 3; i++) { const y2 = mul(y, y); y = sub(y, div(sub(mul(y2, y), x), mulD(y2, 3))); }
  return y;
}
function ddAtan(x) { // Newton on tan, seeded by the native atan
  let y = D(Math.atan(x[0]));
  for (let i = 0; i < 3; i++) { const s = ddSin(y), c = ddCos(y); y = sub(y, mul(sub(div(s, c), x), mul(c, c))); }
  return y;
}
const ideal = { // the exactly rounded answer: the double nearest to the double-double result
  sin: (v) => ddSin(D(v))[0],
  cos: (v) => ddCos(D(v))[0],
  tan: (v) => div(ddSin(D(v)), ddCos(D(v)))[0],
  exp: (v) => ddExp(D(v))[0],
  expm1: (v) => sub(ddExp(D(v)), D(1))[0],
  log: (v) => ddLog(D(v))[0],
  log1p: (v) => ddLog(twoSum(1, v))[0],
  cbrt: (v) => ddCbrt(D(v))[0],
  sinh: (v) => { const e = ddExp(D(v)); return mulD(sub(e, div(D(1), e)), 0.5)[0]; },
  cosh: (v) => { const e = ddExp(D(v)); return mulD(add(e, div(D(1), e)), 0.5)[0]; },
  tanh: (v) => { const e = ddExp(D(2 * v)); return div(sub(e, D(1)), add(e, D(1)))[0]; },
  atan: (v) => ddAtan(D(v))[0],
};
// how each sequence turns x ∈ [0,1) into the function's argument
const FUNCS = [
  ["sin", (x) => 0.5 + 5 * x], ["cos", (x) => 0.5 + 5 * x], ["tan", (x) => 0.1 + 1.3 * x], ["exp", (x) => -3 + 6 * x],
  ["expm1", (x) => 0.05 + 3 * x], ["log", (x) => 1.5 + 30 * x], ["log1p", (x) => 0.5 + 9 * x], ["cbrt", (x) => 2 + 500 * x],
  ["sinh", (x) => 0.2 + 4 * x], ["cosh", (x) => 0.2 + 4 * x], ["tanh", (x) => 0.1 + 2 * x], ["atan", (x) => 0.5 + 20 * x],
];
const N = 400; // steps per sequence
const frac = (v) => v - Math.floor(v);
const f64 = new Float64Array(1), u32 = new Uint32Array(f64.buffer);
const bitsOf = (v) => { f64[0] = v; return u32[1].toString(2).padStart(32, "0") + u32[0].toString(2).padStart(32, "0"); };
const ulps = (a, b) => { f64[0] = a; const ah = u32[1], al = u32[0]; f64[0] = b; return Math.abs((ah - u32[1]) * 4294967296 + (al - u32[0])); };


// device-level traits: the GPU's arithmetic and the audio pipeline's rounding (hashed here, never shown or sent)
function gpuTrait() {
  try {
    const c = document.createElement("canvas"); c.width = 64; c.height = 1;
    const gl = c.getContext("webgl", { preserveDrawingBuffer: true }); if (!gl) return "none";
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, "precision highp float;void main(){float x=gl_FragCoord.x*1.31+0.7;float v=fract(sin(x*x*91.7)*43758.5453+exp(x*0.03)*tan(x*0.011));gl_FragColor=vec4(v,fract(v*255.),fract(v*65025.),1.);}"));
    gl.linkProgram(p); gl.useProgram(p);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const px = new Uint8Array(64 * 4); gl.readPixels(0, 0, 64, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return Array.from(px).join(",");
  } catch { return "none"; }
}
async function audioTrait() {
  try {
    const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!AC) return "none";
    const ctx = new AC(1, 4500, 44100);
    const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = 10000;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -50; comp.knee.value = 40; comp.ratio.value = 12; comp.attack.value = 0; comp.release.value = 0.25;
    o.connect(comp); comp.connect(ctx.destination); o.start(0);
    const buf = await ctx.startRendering();
    const d = buf.getChannelData(0); let s = 0;
    for (let i = 4000; i < 4500; i++) s += Math.abs(d[i]);
    return s.toString();
  } catch { return "none"; }
}
const fnv = (str, seed) => { let h = seed >>> 0; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; };
const rng = (s) => () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };


// ------------------------------------------------------------------ the print: an orientation field (cores and deltas) traced as evenly spaced ridges
function makePrint(sig, seqs, coarse = 1) { // sig: {h1, h2} · seqs: [{k, dir}] one per function · coarse > 1: fewer, wider ridges for small pictures
  const R = rng(sig.h1);
  const cls = sig.h2 % 3; // 0 arch · 1 loop · 2 whorl
  const side = R() < 0.5 ? -1 : 1;
  const cores = [], deltas = [];
  const jx = () => (R() - 0.5) * 0.08;
  if (cls === 1) { cores.push([0.5 + side * 0.04 + jx(), 0.42 + jx()]); deltas.push([0.5 - side * 0.27 + jx(), 0.72 + jx()]); }
  if (cls === 2) { cores.push([0.47 + jx(), 0.44 + jx()], [0.53 + jx(), 0.47 + jx()]); deltas.push([0.2 + jx(), 0.74 + jx()], [0.8 + jx(), 0.74 + jx()]); }
  // each sequence that branched bends the field a little, where and how it branched
  const amp = 12 / Math.max(12, seqs.length);
  const waves = seqs.map((s, i) => ({ a: s.k < 0 ? 0 : amp * (0.05 + 0.1 * ((s.k % 37) / 37)) * (s.dir || 1), fx: 2 + (i % 4) + R() * 2, fy: 2 + ((i * 7) % 5) + R() * 2, ph: R() * 6.283 }));
  const th0 = (R() - 0.5) * 0.25;
  const angle = (x, y) => {
    let t = th0;
    if (cls === 0) {
      const dx = x - 0.5, by = Math.exp(-(((y - 0.55) / 0.3) ** 2));
      t += Math.atan(-2.4 * dx * by * (1.2 - y));
    } else {
      for (const [cx, cy] of cores) t += 0.5 * Math.atan2(y - cy, x - cx);
      for (const [dx, dy] of deltas) t -= 0.5 * Math.atan2(y - dy, x - dx);
    }
    for (const w of waves) t += w.a * Math.sin(w.fx * x * 6.283 + w.ph) * Math.cos(w.fy * y * 6.283 - w.ph);
    return t;
  };
  // fingertip: an oval, a little flatter at the bottom
  const inside = (x, y) => { const dx = (x - 0.5) / 0.39, dy = (y - 0.52) / (y < 0.52 ? 0.47 : 0.42); return dx * dx + dy * dy < 1; };
  const dsep = 0.0145 * coarse, dtest = dsep * 0.62, step = dtest * 0.45;
  const G = Math.ceil(1 / dtest), grid = new Map();
  const cell = (x, y) => Math.floor(x / dtest) + Math.floor(y / dtest) * G;
  const near = (x, y, d, own, ownFrom) => {
    const cx = Math.floor(x / dtest), cy = Math.floor(y / dtest);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const l = grid.get(cx + i + (cy + j) * G); if (!l) continue;
      for (const p of l) { if (p.l === own && p.n > ownFrom) continue; if ((p.x - x) ** 2 + (p.y - y) ** 2 < d * d) return true; }
    }
    return false;
  };
  const lines = [];
  const seeds = [];
  for (let gy = 0; gy < 1; gy += dsep * 1.6) for (let gx = 0; gx < 1; gx += dsep * 1.6) seeds.push([gx + R() * dsep, gy + R() * dsep]);
  // start near the centre so ridges grow outwards
  seeds.sort((a, b) => ((a[0] - 0.5) ** 2 + (a[1] - 0.48) ** 2) - ((b[0] - 0.5) ** 2 + (b[1] - 0.48) ** 2));
  let id = 0;
  for (const [sx, sy] of seeds) {
    if (!inside(sx, sy) || near(sx, sy, dsep, -1, 0)) continue;
    const me = id++;
    const trace = (sgn) => {
      const pts = []; let x = sx, y = sy, px = 0, py = 0;
      for (let n = 0; n < 900; n++) {
        const t = angle(x, y); let vx = Math.cos(t), vy = Math.sin(t);
        if (n === 0) { vx *= sgn; vy *= sgn; } else if (vx * px + vy * py < 0) { vx = -vx; vy = -vy; }
        px = vx; py = vy;
        x += vx * step; y += vy * step;
        if (!inside(x, y) || near(x, y, dtest, me, -1)) break;
        if (R() < 0.0035) break; // a ridge ending (minutia)
        pts.push([x, y]);
      }
      return pts;
    };
    const fw = trace(1), bw = trace(-1);
    const pts = [...bw.reverse(), [sx, sy], ...fw];
    if (pts.length < 6) continue;
    pts.forEach(([x, y], n) => { const c = cell(x, y); const l = grid.get(c) || []; l.push({ x, y, l: me, n }); grid.set(c, l); });
    lines.push(pts);
  }
  // grow from the core outwards, so the seal keeps its round outline while it forms
  const mid = (L) => { const [x, y] = L[L.length >> 1]; return (x - 0.5) ** 2 + (y - 0.5) ** 2; };
  lines.sort((p, q) => mid(p) - mid(q));
  return { cls, lines };
}


// ------------------------------------------------------------------ sequences under any way of computing
const X0 = 0.3183098861837907; // the same starting value everywhere (1/π)
let IDEAL = null; // the exactly rounded trajectories, computed once
function idealTrajectories() {
  if (IDEAL) return IDEAL;
  IDEAL = FUNCS.map(([name, arg]) => {
    const fb = new Float64Array(N), yb = new Float32Array(N);
    let b = X0;
    for (let n = 0; n < N; n++) { fb[n] = ideal[name](arg(b)); b = frac(Math.abs(fb[n]) * 997); yb[n] = b; }
    return { fb, yb };
  });
  return IDEAL;
}
// run sequence i with the function fn; it follows the ideal exactly until the first answer that differs
function runOne(i, fn) {
  const [name, arg] = FUNCS[i], { fb, yb } = idealTrajectories()[i];
  if (fn === ideal[name]) return { name, k: -1, dir: 0, gap: 0, ya: yb, yb, bitsA: "", bitsB: "" };
  const ya = new Float32Array(N);
  let a = X0, k = -1, dir = 0, gap = 0, bitsA = "", bitsB = "";
  for (let n = 0; n < N; n++) {
    const fa = fn(arg(a));
    if (k < 0 && fa !== fb[n]) { k = n; dir = Math.sign(fa - fb[n]); gap = ulps(fa, fb[n]); bitsA = bitsOf(fa); bitsB = bitsOf(fb[n]); }
    a = frac(Math.abs(fa) * 997); ya[n] = a;
  }
  return { name, k, dir, gap, ya, yb, bitsA, bitsB };
}
const runSequences = (fns) => FUNCS.map((_, i) => runOne(i, fns[i]));

// ------------------------------------------------------------------ the same kind of sequences, computed by the GPU in 32-bit floats
// GPUs are free to round sin, exp, pow… their own way, so this is where devices differ most, even when the browser's own maths is exact
const fr = Math.fround;
const GFUNCS = [ // name, c0, c1 (argument = c0 + c1·x), the exact function in double-double
  ["sin", 0.5, 5, (a) => ddSin(D(a))[0]],
  ["cos", 0.5, 5, (a) => ddCos(D(a))[0]],
  ["tan", 0.1, 1.3, (a) => div(ddSin(D(a)), ddCos(D(a)))[0]],
  ["exp", -3, 6, (a) => ddExp(D(a))[0]],
  ["log", 1.5, 30, (a) => ddLog(D(a))[0]],
  ["pow", 0.5, 4, (a) => ddExp(mulD(ddLog(D(a)), fr(1.7)))[0]],
  ["atan", 0.5, 20, (a) => ddAtan(D(a))[0]],
  ["exp2", -4, 8, (a) => ddExp(mulD(LN2, a))[0]],
];
const GN = N, X0F = fr(0.3183098861837907);
const F32 = new Float32Array(1), U32F = new Uint32Array(F32.buffer);
const ulps32 = (a, b) => { F32[0] = a; const x = U32F[0]; F32[0] = b; return Math.abs(x - U32F[0]); };
const fix24 = (v) => Math.floor(v * 16777216);

// the exactly rounded float32 path, step by step, as a GPU with perfect sin, exp… would compute it
function idealGpuTrajectory([, c0, c1, f]) {
  const out = new Float32Array(GN), A = fr(c0), B = fr(c1);
  let x = X0F;
  for (let n = 0; n < GN; n++) {
    const a = fr(A + fr(B * x)), y = fr(f(a)), t = fr(Math.abs(y) * 997);
    x = fr(t - Math.floor(t)); out[n] = x;
  }
  return out;
}

// run all eight sequences on the GPU; returns null where the GPU cannot do it in high precision
function gpuRaw(oneStep = false) {
  try {
    const W = GN, H = GFUNCS.length;
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const gl = c.getContext("webgl", { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: false });
    if (!gl) return null;
    const hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    if (!hp || hp.precision < 23) return null;
    const lit = (v) => (Number.isInteger(v) ? v.toFixed(1) : String(v));
    const fs = `precision highp float;
float f(int g, float a){ ${GFUNCS.map((q, i) => `if(g==${i}) return ${q[0] === "pow" ? "pow(a, 1.7)" : `${q[0]}(a)`};`).join(" ")} return 0.0; }
vec2 cf(int g){ ${GFUNCS.map((q, i) => `if(g==${i}) return vec2(${lit(q[1])}, ${lit(q[2])});`).join(" ")} return vec2(0.0); }
void main(){
  int g = int(gl_FragCoord.y); float n = floor(gl_FragCoord.x); vec2 k = cf(g);
  ${oneStep
    ? "float x = n * 0.001953125; { float a = k.x + k.y * x; float y = f(g, a); float t = abs(y) * 997.0; x = fract(t); }"
    : `float x = ${X0F}; for (int i = 0; i < ${GN}; i++) { if (float(i) > n) break; float a = k.x + k.y * x; float y = f(g, a); float t = abs(y) * 997.0; x = fract(t); }`}
  float v = floor(x * 16777216.0);
  float r = floor(v / 65536.0), gg = floor((v - r * 65536.0) / 256.0), b = v - r * 65536.0 - gg * 256.0;
  gl_FragColor = vec4(r, gg, b, 255.0) / 255.0;
}`;
    const vs = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
    const v = mk(gl.VERTEX_SHADER, vs), f = mk(gl.FRAGMENT_SHADER, fs);
    if (!v || !f) return null;
    const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.DITHER); gl.viewport(0, 0, W, H);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const px = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return GFUNCS.map((_, g) => { const out = new Float32Array(W); for (let n = 0; n < W; n++) { const o = (g * W + n) * 4; out[n] = (px[o] * 65536 + px[o + 1] * 256 + px[o + 2]) / 16777216; } return out; });
  } catch { return null; }
}

// compare the GPU's path with the exact one: where it first leaves, which way, by how much
function gpuSequences() {
  const raw = gpuRaw();
  if (!raw) return [];
  return GFUNCS.map((q, g) => {
    const yb = idealGpuTrajectory(q), ya = raw[g];
    let k = -1, dir = 0, gap = 0;
    for (let n = 0; n < GN; n++) if (fix24(ya[n]) !== fix24(yb[n])) { k = n; dir = Math.sign(ya[n] - yb[n]); gap = Math.min(9999, ulps32(ya[n], yb[n])); break; }
    return { name: `gpu ${q[0]}`, k, dir, gap, ya, yb, bitsA: "", bitsB: "" };
  });
}
// how often each GPU function gives a different answer from the exactly rounded one, over 400 fixed inputs (x = j/512)
function gpuRates() {
  const raw = gpuRaw(true);
  if (!raw) return null;
  return GFUNCS.map(([, c0, c1, f], g) => {
    const A = fr(c0), B = fr(c1);
    let miss = 0;
    for (let j = 0; j < GN; j++) { const x = j / 512, a = fr(A + fr(B * x)), t = fr(Math.abs(fr(f(a))) * 997), y = fr(t - Math.floor(t)); if (fix24(raw[g][j]) !== fix24(y)) miss++; }
    return miss / GN;
  });
}
// how often each browser function gives a different answer from the exactly rounded one, over 400 fixed inputs
function cpuRates() {
  return FUNCS.map(([name, arg]) => { let miss = 0; for (let j = 0; j < N; j++) { const x = arg((j + 0.5) / N); if (Math[name](x) !== ideal[name](x)) miss++; } return miss / N; });
}
// the machine dial hides the GPU's habits: the further it turns, the more GPU sequences fall back to the exact path
const gpuShown = (rows, hw) => rows.map((r, i) => (i < Math.round((hw / 100) * rows.length) ? { ...r, k: -1, dir: 0, gap: 0, ya: r.yb } : r));

const sameSeq = (a, b) => a.k === b.k && a.dir === b.dir && a.gap === b.gap;

function sigOf(seqs, gpu, aud) {
  const trait = seqs.map((s) => `${s.name}:${s.k}:${s.dir}:${s.gap}`).join("|") + "|" + gpu + "|" + aud;
  const h1 = fnv(trait, 2166136261), h2 = fnv(trait, 0x811c9dc5 ^ 0x9e3779b9);
  return { h1, h2, code: (h1 >>> 0).toString(16).toUpperCase().padStart(8, "0").slice(0, 6) };
}

// ------------------------------------------------------------------ disguises: the tactics browsers use against fingerprinting
// "other": the same function by another formula, as a different engine might compute it
const ALT = {
  sin: (x) => Math.cos(x - Math.PI / 2),
  cos: (x) => Math.sin(x + Math.PI / 2),
  tan: (x) => Math.sin(x) / Math.cos(x),
  exp: (x) => Math.pow(Math.E, x),
  expm1: (x) => Math.exp(x) - 1,
  log: (x) => Math.log2(x) * Math.LN2,
  log1p: (x) => Math.log(1 + x),
  cbrt: (x) => Math.pow(x, 1 / 3),
  sinh: (x) => (Math.exp(x) - Math.exp(-x)) / 2,
  cosh: (x) => (Math.exp(x) + Math.exp(-x)) / 2,
  tanh: (x) => { const e = Math.exp(2 * x); return (e - 1) / (e + 1); },
  atan: (x) => Math.asin(x / Math.sqrt(1 + x * x)),
};
const fnOf = (name, mode) => (mode === 1 ? ideal[name] : mode === 2 ? ALT[name] : Math[name]);
const i64 = new BigInt64Array(f64.buffer);
const nudge = (v, d) => { if (!isFinite(v)) return v; if (v === 0) return d * 5e-324; f64[0] = v; i64[0] += BigInt(v > 0 ? d : -d); return f64[0]; };
// noise: with probability p, the answer moves one ULP up or down (fresh on every call)
const noisy = (fn, p) => (p <= 0 ? fn : (x) => { const v = fn(x); return Math.random() < p ? nudge(v, Math.random() < 0.5 ? -1 : 1) : v; });
const coarse = () => Math.floor(performance.now() / 100) * 100;
const fine = () => performance.now();

// ------------------------------------------------------------------ the tracker: memorises the device once, then keeps asking its own questions
const PROBES = FUNCS.map(([, arg]) => Array.from({ length: 24 }, (_, j) => arg(frac(0.1372 + j * 0.6180339887498949))));
let sink = 0;
function perCall(fn, xs, M, clock) { const t0 = clock(); let s = 0; for (let m = 0; m < M; m++) s += fn(xs[m % xs.length]); const t = clock() - t0; sink += s; return t / M; }
function loopMs(L, clock) { const t0 = clock(); let x = 1.0000001; for (let i = 0; i < L; i++) x = x * 1.0000001 + 1e-12; sink += x; return clock() - t0; }
// three runs of the speed test; trusted only when the clock gives consistent, non-zero readings
function speed(L, clock) {
  const r = [loopMs(L, clock), loopMs(L, clock), loopMs(L, clock)].sort((a, b) => a - b);
  return r[0] > 0 && r[2] / r[0] < 1.6 ? r[1] : 0;
}

function memorise(gpu, aud) {
  const nat = PROBES.map((xs, i) => xs.map((x) => Math[FUNCS[i][0]](x)));
  const dist = PROBES.map((xs, i) => xs.map((x, j) => (nat[i][j] !== ideal[FUNCS[i][0]](x) ? j : -1)).filter((j) => j >= 0));
  let L = 200000; const t = loopMs(L, fine); if (t > 0) L = Math.round(L * Math.min(40, 6 / t));
  const base = speed(L, fine);
  const ns = PROBES.map((xs, i) => Math.min(perCall(Math[FUNCS[i][0]], xs, 20000, fine), perCall(Math[FUNCS[i][0]], xs, 20000, fine)));
  return { nat, dist, L, base, ns, gpu, aud };
}

// what the tracker can still tell from a disguised device; each clue has a weight (evidence that it is you)
// cfg: { fns, maths (0 own · 1 other · 2 exact), hw (0 as is · 1 shake · 2 hide), res (clock resolution, ms) }
// link clues tie the device to the one memorised; odd clues make it stand out as a new, trackable device
function observe(mem, cfg) {
  const ev = T[lang].ev, clues = [];
  if (mem.gpu !== "none" || mem.aud !== "none") {
    if (cfg.hw === 0) clues.push({ k: "hw", link: true, t: ev.hw });
    if (cfg.hw === 1) clues.push({ k: "odd", t: ev.hwShake });
  }
  // ask each question nine times and take the most common answer
  let flicker = false, mine = 0;
  FUNCS.forEach(([name], i) => {
    const fn = cfg.fns[i], xs = PROBES[i], js = mem.dist[i].length ? mem.dist[i] : [0, 1, 2];
    let same = 0;
    for (const j of js) {
      const seen = new Map();
      for (let r = 0; r < 9; r++) { const v = fn(xs[j]); seen.set(v, (seen.get(v) || 0) + 1); }
      if (seen.size > 1) flicker = true;
      const top = [...seen].sort((a, b) => b[1] - a[1])[0][0];
      if (top === mem.nat[i][j]) same++;
    }
    if (mem.dist[i].length && same * 2 >= mem.dist[i].length) mine++;
  });
  if (mine) clues.push({ k: "maths", link: true, t: cfg.maths === 1 ? ev.mineAlt : ev.mine });
  if (flicker) clues.push({ k: "odd", t: mine ? ev.noiseRead : ev.noiseRare });
  // timing: only when its clock can actually measure
  const res = cfg.res, clock = res <= 0.005 ? fine : () => Math.floor(performance.now() / res) * res;
  if (mem.base > 0) {
    const now = speed(mem.L, clock);
    if (now > 0) {
      if (Math.abs(now / mem.base - 1) < 0.35) clues.push({ k: "speed", link: true, t: ev.speed });
      if (cfg.maths === 2 && FUNCS.some((f, i) => mem.ns[i] > 0 && perCall(cfg.fns[i], PROBES[i], 1500, clock) > 6 * mem.ns[i])) clues.push({ k: "odd", t: ev.slow });
    }
  }
  const status = clues.some((c) => c.link) ? "you" : clues.length ? "other" : "lost";
  return { status, clues: clues.sort((a, b) => (b.link ? 1 : 0) - (a.link ? 1 : 0)) };
}

// ------------------------------------------------------------------ drawing
// colours: read through a probe so light-dark() is resolved to a real colour the canvas understands
const probe = document.createElement("i"); probe.style.display = "none"; document.body.append(probe);
const css = (v) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
const fit = (cv) => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); const g = cv.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); return { g, w: r.width, h: r.height }; };

// notes: [{i, text}] drawn as patent-style leader lines from the print to numbered labels
function drawPrint(id, ...rest) { const { g, w, h } = fit($(id)); if (w && h) drawPrintOn(g, w, h, ...rest); }
function drawPrintOn(g, w, h, print, shown, ring, sig, colour = "--seal", notes = null, fig = "", thick = 1) {
  if (notes && w < 320) notes = null; // too narrow for leader lines
  const S = Math.min(h, w - (notes && notes.length ? 112 : 0)) * (notes ? 0.86 : 0.96), ox = (w - S) / 2, oy = (h - S) / 2;
  const ink = css(colour);
  g.clearRect(0, 0, w, h);
  const cx = ox + S / 2, cy = oy + S / 2, rad = S * 0.45;
  const inner = S * 0.72, ix = cx - inner / 2, iy = cy - inner / 2;
  g.strokeStyle = ink; g.fillStyle = ink; g.lineCap = "round"; g.lineJoin = "round";
  g.lineWidth = Math.max(0.9, inner / 300) * thick;
  // ridges glow faintly, like a print lit from behind glass
  g.shadowColor = ink; g.shadowBlur = Math.max(2, S * 0.012);
  const n = Math.floor(print.lines.length * shown);
  for (let i = 0; i < n; i++) {
    const L = print.lines[i]; g.beginPath();
    L.forEach(([x, y], k) => (k ? g.lineTo(ix + x * inner, iy + y * inner) : g.moveTo(ix + x * inner, iy + y * inner)));
    g.stroke();
  }
  g.shadowBlur = 0;
  if (ring > 0) {
    g.globalAlpha = Math.min(1, ring);
    const arc = (r, a0, a1, lw, dash) => { g.lineWidth = lw; g.setLineDash(dash || []); g.beginPath(); g.arc(cx, cy, r, a0, a1); g.stroke(); g.setLineDash([]); };
    const TAU = Math.PI * 2, rot = (sig.h2 % 360) * Math.PI / 180;
    arc(rad, 0, TAU, Math.max(0.8, S / 360));
    arc(rad - S * 0.055, 0, TAU, Math.max(0.6, S / 500), [S * 0.006, S * 0.012]);
    // a heavier scanning arc and ticks, turned by the code so no two seals sit alike
    g.shadowBlur = Math.max(2, S * 0.01);
    arc(rad + S * 0.014, rot - 0.5, rot + 0.35, Math.max(1.6, S / 110));
    arc(rad + S * 0.014, rot + Math.PI - 0.2, rot + Math.PI + 0.1, Math.max(1.6, S / 110));
    g.shadowBlur = 0;
    g.lineWidth = Math.max(0.6, S / 520);
    for (let i = 0; i < 120; i++) {
      const t = (i / 120) * TAU, l = i % 10 === 0 ? S * 0.022 : S * 0.009;
      g.beginPath(); g.moveTo(cx + Math.cos(t) * (rad - S * 0.004), cy + Math.sin(t) * (rad - S * 0.004));
      g.lineTo(cx + Math.cos(t) * (rad - S * 0.004 - l), cy + Math.sin(t) * (rad - S * 0.004 - l)); g.stroke();
    }
    for (let q = 0; q < 4; q++) {
      const t = q * Math.PI / 2;
      g.beginPath(); g.moveTo(cx + Math.cos(t) * (rad + S * 0.006), cy + Math.sin(t) * (rad + S * 0.006));
      g.lineTo(cx + Math.cos(t) * (rad + S * 0.03), cy + Math.sin(t) * (rad + S * 0.03)); g.stroke();
    }
    const chars = Array.from(`${T.en.ring}${T.en.classes[print.cls].toUpperCase()} · ${sig.code} · `);
    g.font = `400 ${Math.max(5.5, S * 0.022)}px ${MONO}`;
    g.textAlign = "center"; g.textBaseline = "middle";
    const rr = rad - S * 0.038;
    chars.forEach((ch, i) => {
      const a = -Math.PI / 2 + (i / chars.length) * TAU;
      g.save(); g.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); g.rotate(a + Math.PI / 2); g.fillText(ch, 0, 0); g.restore();
    });
    g.globalAlpha = 1;
  }
  if (ring <= 0) { // until the seal is sealed: its outline, dashed
    g.globalAlpha = 0.5; g.lineWidth = 1; g.setLineDash([3, 5]);
    g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  }
  const lab = Math.max(9, Math.min(S < 500 ? 12 : 24, S * 0.032));
  if (notes && shown > 0) {
    g.lineWidth = 0.8; g.font = `400 ${lab}px ${MONO}`; g.textBaseline = "middle";
    notes.forEach(({ i, text }) => {
      const a = -Math.PI / 2 + (i / 12) * Math.PI * 2 + 0.12;
      const x0 = cx + Math.cos(a) * inner * 0.3, y0 = cy + Math.sin(a) * inner * 0.34;
      const r1 = rad + S * 0.07, x1 = cx + Math.cos(a) * r1, y1 = cy + Math.sin(a) * r1;
      const right = Math.cos(a) >= 0, tw = g.measureText(text).width;
      let x2 = x1 + (right ? 10 : -10);
      if (right && x2 + 4 + tw > w - 2) x2 = w - 6 - tw; if (!right && x2 - 4 - tw < 2) x2 = tw + 6;
      g.beginPath(); g.arc(x0, y0, 1.6, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x2, y1); g.stroke();
      g.textAlign = right ? "left" : "right"; g.fillText(text, x2 + (right ? 4 : -4), y1);
    });
  }
  if (fig) { g.font = `500 ${lab + 2}px ${MONO}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillText(fig, cx, Math.min(h - 4, oy + S + lab * 2.6)); }
}

function drawBranch(seqs, upto) {
  const { g, w, h } = fit($("branch"));
  if (!w || !h) return;
  g.clearRect(0, 0, w, h);
  const idealC = css("--ideal"), ink = css("--ink"), seal = css("--seal"), mute = css("--mute");
  const lab = 60, rowH = h / seqs.length, x0 = lab, x1 = w - 4;
  const X = (n) => x0 + (x1 - x0) * (n / (N - 1));
  g.font = `400 ${Math.min(11, rowH * 0.7)}px ${MONO}`;
  g.textBaseline = "middle";
  seqs.forEach((s, r) => {
    const cy = rowH * r + rowH / 2, amp = rowH * 0.42;
    const branched = s.k >= 0 && s.k <= upto;
    g.fillStyle = branched ? seal : mute; g.textAlign = "left";
    g.fillText(s.name, 0, cy);
    const m = Math.min(upto, N - 1);
    g.strokeStyle = idealC; g.lineWidth = 1; g.beginPath(); g.moveTo(X(0), cy); g.lineTo(X(m), cy); g.stroke();
    g.strokeStyle = ink; g.lineWidth = 1.2; g.beginPath();
    for (let n = 0; n <= m; n++) {
      const off = s.k >= 0 && n >= s.k ? (s.ya[n] - s.yb[n]) * amp : 0;
      n ? g.lineTo(X(n), cy + off) : g.moveTo(X(n), cy + off);
    }
    g.stroke();
    if (branched) { g.fillStyle = seal; g.beginPath(); g.arc(X(s.k), cy, 2.6, 0, Math.PI * 2); g.fill(); }
  });
}

function showBits(s) {
  if (!s || s.k < 0) { $("bits").innerHTML = ""; return; }
  const row = (label, a, b) => {
    let out = "";
    // sign · exponent · … the last 32 bits of the mantissa (a 1 ULP difference lives at the very end)
    for (let i = 0; i < 64; i++) {
      if (i >= 12 && i < 32) { if (i === 12) out += "…"; continue; }
      const c = a[i]; out += a[i] !== b[i] ? `<i>${c}</i>` : c; if (i === 0 || i === 11) out += " ";
    }
    return `<div><b>${label}</b>${out}</div>`;
  };
  $("bits").innerHTML = row(T[lang].bitsIdeal, s.bitsB, s.bitsA) + row(T[lang].bitsYou, s.bitsA, s.bitsB) +
    `<div>${s.name} · step ${s.k} · ${s.gap} ULP</div>`;
}

const notesOf = (seqs) => seqs.map((q, i) => (q.k >= 0 ? { i, text: `${String(i + 1).padStart(2, "0")} ${q.name}` } : null)).filter(Boolean);

// ------------------------------------------------------------------ one continuous piece: the seal forms, then you call the tracker and turn four dials to slip away
let state = { phase: "idle", seqs: null, sig: null, print: null, mem: null, t0: 0, raf: 0, f: 0 };
const DUR = 7000, RING = 900;
// phases: idle → run (the seal forms) → made (it is yours; you decide when to go on) → chase (the tracker is on you)

// the four dials: real anti-fingerprinting tactics, each 0–100
const DIALS = ["maths", "noise", "clock", "hw"];
const dis = { t0: 0, moves: 0, maths: 0, noise: 0, clock: 0, hw: 0, now: null, win: null, raf: 0, busy: 0 };

async function prepare() {
  const gpuSeqs = gpuSequences();
  const seqs = [...runSequences(FUNCS.map(([name]) => Math[name])), ...gpuSeqs];
  const [aud, gpu] = [await audioTrait(), gpuTrait()];
  const sig = sigOf(seqs, gpu, aud);
  return { seqs, gpuSeqs, sig, print: makePrint(sig, seqs), gpu, aud, mem: memorise(gpu, aud), rates: { cpu: cpuRates(), gpu: gpuRates() || GFUNCS.map(() => 0) } };
}

function frame(now) {
  const { seqs, sig, print } = state;
  const t = now - state.t0;
  const f = Math.min(1, t / DUR);
  state.f = f;
  const upto = Math.floor(f * (N - 1));
  drawBranch(seqs, upto);
  // the print grows as the sequences branch: ridges appear in proportion to time, faster after each branch
  const branchedNow = seqs.filter((s) => s.k >= 0 && s.k <= upto).length;
  const total = Math.max(1, seqs.filter((s) => s.k >= 0).length);
  const grow = Math.min(1, 0.15 * f + 0.85 * (branchedNow / total) * f + (f >= 1 ? 1 : 0));
  drawPrint("print", print, grow, t > DUR ? (t - DUR) / RING : 0, sig);
  if (t < DUR + RING) state.raf = requestAnimationFrame(frame);
  else { state.phase = "made"; paint(); if (sp.consent && !sp.mine) share(); }
}

async function start() {
  cancelAnimationFrame(state.raf);
  state.phase = "run";
  paint();
  if (!state.seqs) Object.assign(state, await prepare());
  state.t0 = performance.now();
  state.raf = requestAnimationFrame(frame);
}

// where each dial has to sit is decided by this device's own rounding errors and speed, so every device has its own answer
function windows() {
  const { seqs, mem, sig } = state;
  const ks = seqs.map((q) => (q.k < 0 ? 0 : q.k + 1));
  const errs = mem.dist.map((d) => d.length);
  const span = (x) => 18 + (((x % 997) + 997) % 997) / 997 * 64; // 18–82
  const ns = mem.ns.reduce((a, b) => a + b, 0) / mem.ns.length;
  return {
    maths: span(errs.reduce((a, e, i) => a + e * (i + 3) * 31, 0) + ks.reduce((a, k) => a + k, 0)),
    noise: span(seqs.reduce((a, q, i) => a + (q.gap || 0) * 53 + (q.dir > 0 ? 17 : 5) * (i + 1), 0)),
    clock: span(Math.round(Math.log10(Math.max(1e-7, ns)) * 10) * 137 + (sig.h1 % 97)),
    hw: span((sig.h2 >>> 0) % 9973),
  };
}
const WIDTH = 9; // ± around the centre

// what the tracker sees for one dial: still visible (bare), hidden (ok), or overdone and conspicuous (odd)
const judge = (v, c) => (v < c - WIDTH ? "bare" : v > c + WIDTH ? "odd" : "ok");

function compute() {
  const W = dis.win, order = state.mem.dist.map((d, i) => [d.length, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map((x) => x[1]);
  // calculation: swap this device's functions for exact ones, the most error-prone first
  const swap = new Set(order.slice(0, Math.round((dis.maths / 100) * 12)));
  const p = (dis.noise / 100) * 0.6;
  const fns = FUNCS.map(([name], i) => noisy(swap.has(i) ? ideal[name] : Math[name], p));
  const seqs = [...runSequences(fns), ...gpuShown(state.gpuSeqs, dis.hw)];
  // with the machine dial at zero nothing is hidden: the seal is exactly the one you made
  const hb = Math.round(dis.hw / 12);
  const sig = hb ? sigOf(seqs, `${state.gpu}|${hb}`, `${state.aud}|${hb}`) : sigOf(seqs, state.gpu, state.aud);
  // how much of you still shows: each dial counts by how far it is from its right setting, either way
  // the tracker's verdict is a threshold: above 0.5 it is you (1), at or below it is not (0)
  const off = DIALS.reduce((a, k) => a + Math.max(0, Math.abs(dis[k] - W[k]) - WIDTH), 0);
  const score = scoreOf(off);
  const exposed = score;
  const status = score > 0.5 ? "you" : "lost";
  const was = dis.now && dis.now.status;
  dis.now = { seqs, sig, print: makePrint(sig, seqs), exposed, status };
  paintPlay();
  reticle();
  if (status === "lost" && was === "you") setTimeout(showEscape, 700);
}
// near the end the score walks down one ULP at a time: 0.5000000000000002, 0.5000000000000001, then 0.49999999999999994
const ULP_UP = 2 ** -53, ULP_DOWN = 2 ** -54, NEAR = 20;
function scoreOf(off) {
  if (off <= 0) return 0.5 - ULP_DOWN;
  if (off <= NEAR) return 0.5 + off * ULP_UP;
  const top = Math.max(NEAR + 1, dis.off0 || 1);
  return Math.min(1, 0.5 + NEAR * ULP_UP + (0.5 - NEAR * ULP_UP) * ((off - NEAR) / (top - NEAR)));
}
const fmt = (x) => String(x);

// drags call this many times a second; draw at most once per frame
const schedule = () => { if (dis.busy) return; dis.busy = requestAnimationFrame(() => { dis.busy = 0; compute(); }); };
setInterval(() => { if (state.phase === "chase" && dis.noise > 0 && !document.hidden) compute(); }, 1600);

// a dial in SVG: a 270° track, the setting filled in, and a pointer
function dialSvg(v, mark) {
  const a0 = -225, a = a0 + (v / 100) * 270, R = 26, C = 32;
  const P = (deg, r = R) => [C + Math.cos((deg * Math.PI) / 180) * r, C + Math.sin((deg * Math.PI) / 180) * r];
  const arc = (from, to) => { const [x0, y0] = P(from), [x1, y1] = P(to); return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
  let ticks = "";
  for (let i = 0; i <= 10; i++) { const d = a0 + i * 27, [x0, y0] = P(d, 29), [x1, y1] = P(d, i % 5 ? 31 : 32.5); ticks += `<line x1="${x0.toFixed(2)}" y1="${y0.toFixed(2)}" x2="${x1.toFixed(2)}" y2="${y1.toFixed(2)}"/>`; }
  const [px, py] = P(a, 17), [qx, qy] = P(a, 7);
  return `<svg viewBox="-2 -2 68 68" aria-hidden="true"><g class="tk">${ticks}</g><path class="tr" d="${arc(a0, 45)}"/>` +
    (v > 0.5 ? `<path class="fl ${mark}" d="${arc(a0, a)}"/>` : "") +
    `<circle class="kn" cx="${C}" cy="${C}" r="20"/><line class="pt" x1="${qx.toFixed(2)}" y1="${qy.toFixed(2)}" x2="${px.toFixed(2)}" y2="${py.toFixed(2)}"/></svg>`;
}

function paintPlay() {
  const t = T[lang], now = dis.now;
  if (!now) return;
  drawPrint("print", now.print, 1, 1, now.sig);
  drawBranch(now.seqs, N - 1);
  const x = now.exposed;
  $("tLab").textContent = t.verdictLabel;
  $("tState").textContent = t.status[now.status];
  $("tVal").textContent = now.status === "you" ? "1" : "0";
  $("tScoreLab").textContent = t.scoreLabel;
  $("tScoreVal").textContent = fmt(x);
  $("tBar").style.width = `${Math.max(0, Math.min(100, x * 100))}%`;
  // how the tracker reads you right now
  $("tHow").textContent = x <= 0.5 ? t.read.no : x <= 0.5 + NEAR * ULP_UP ? t.read.edge : x < 0.7 ? t.read.doubt : x < 0.9 ? t.read.likely : t.read.sure;
  $("track").dataset.status = now.status;
  $("lead").textContent = t.lead[now.status];
  DIALS.forEach((k, i) => {
    const el = $(`dial-${k}`);
    el.setAttribute("aria-valuenow", String(dis[k]));
    el.querySelector(".kv").innerHTML = dialSvg(dis[k], "");
    el.querySelector(".dl").textContent = t.dials[i][0];
    el.querySelector(".dd").textContent = t.dials[i][1];
  });
}

// the tracker's frame: white, still; it sits on whatever ID it believes it sees
function reticle() {
  const cv = $("reticle");
  const { g, w, h } = fit(cv);
  g.clearRect(0, 0, w, h);
  if (state.phase !== "chase" || !dis.now) return;
  const st = dis.now.status, S = Math.min(w, h), cx = w / 2, cy = h / 2, r = Math.min(S / 2, w / 2 - 2, h / 2 - 14), L = r * 0.22;
  g.strokeStyle = g.fillStyle = css("--ink"); g.lineWidth = 1.2;
  g.font = `400 10px ${MONO}`; g.textBaseline = "bottom"; g.textAlign = "left";
  if (st === "lost") { g.globalAlpha = 0.6; g.textAlign = "center"; g.fillText(`NO MATCH · ${fmt(dis.now.exposed)}`, cx, cy - r - 4); g.globalAlpha = 1; return; }
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    g.beginPath(); g.moveTo(cx + sx * r, cy + sy * (r - L)); g.lineTo(cx + sx * r, cy + sy * r); g.lineTo(cx + sx * (r - L), cy + sy * r); g.stroke();
  }
  g.fillText(`MATCH · ${fmt(dis.now.exposed)}`, cx - r, cy - r - 4);
}

function chase() {
  state.phase = "chase";
  dis.win = windows();
  dis.off0 = DIALS.reduce((a, k) => a + Math.max(0, dis.win[k] - WIDTH), 0); // all dials at 0: the score is exactly 1
  DIALS.forEach((k) => (dis[k] = 0));
  dis.t0 = performance.now(); dis.moves = 0;
  paint();
  compute();
}

// the moment you get away: how long it took, and why your answer was yours alone
function showEscape() {
  if (!dis.now || dis.now.status !== "lost") return;
  const t = T[lang], sec = Math.round((performance.now() - dis.t0) / 1000);
  $("escTitle").textContent = t.esc.title;
  $("escTime").textContent = t.esc.time(`${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`, dis.moves);
  $("escVals").hidden = true;
  // the last step, drawn: one ULP down, and the verdict flips
  const step = `<div class="escstep"><div class="eh"><span>${t.esc.score}</span><span>${t.esc.verdict}</span></div>` +
    `<div class="er you"><b class="mono">${fmt(0.5 + ULP_UP)}</b><em>${t.esc.v1}</em></div>` +
    `<div class="ed mono">↓ 1 ULP</div>` +
    `<div class="er"><b class="mono">${fmt(0.5 - ULP_DOWN)}</b><em>${t.esc.v0}</em></div></div>`;
  const [p1, ...rest] = t.esc.body;
  $("escBody").innerHTML = `<p>${p1}</p>` + step + rest.map((x) => `<p>${x}</p>`).join("");
  $("escClose").textContent = t.close;
  $("escSpace").textContent = t.sp.see;
  $("esc").hidden = false;
}

function openSheet() {
  const t = T[lang];
  $("howTitle").textContent = t.about;
  $("howBody").innerHTML = t.aboutBody.map((p) => `<p>${p}</p>`).join("") + `<div class="credit"><h3 class="lbl">${t.creditTitle}</h3><p>${t.credit}</p></div>`;
  $("howClose").textContent = t.close;
  $("how").hidden = false;
  // open at the top: focusing the close button at the bottom would scroll the sheet down
  $("how").scrollTop = 0; $("how").querySelectorAll(".card").forEach((c) => (c.scrollTop = 0));
  $("howClose").focus({ preventScroll: true });
}

// ------------------------------------------------------------------ after the chase: everyone's shared seals, mapped in 3D by how alike they round
// what is shared: only the numbers that shape a seal (where each sequence first left the exact answer, and a speed bucket)
const DIMV = 21;
function vecOf(seqs, mem, clockBlur = 0) {
  const v = seqs.slice(0, 20).map((q) => (q.k < 0 ? 1 : Math.min(0.9999, q.k / N)));
  while (v.length < 20) v.push(1);
  const ns = mem.ns.reduce((a, b) => a + b, 0) / mem.ns.length;
  const s = Math.max(0, Math.min(1, (Math.log10(Math.max(1e-9, ns)) + 8.5) / 2.5));
  v.push(s + (0.5 - s) * clockBlur);
  return v.map((x) => Math.round(x * 1e4) / 1e4);
}
// where the seal stands on the map, all measured: how often each of the 12 browser and 8 GPU functions misses the exact answer,
// and how fast the device is right now (this one changes with battery, heat and load, so it is never part of the seal's ID)
function mapOf(rates, mem, cfg = { maths: 0, noise: 0, clock: 0, hw: 0 }) {
  const swap = new Set(mem.dist.map((d, i) => [d.length, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map((x) => x[1]).slice(0, Math.round((cfg.maths / 100) * 12)));
  const p = (cfg.noise / 100) * 0.6, hide = Math.round((cfg.hw / 100) * 8);
  const cpu = rates.cpu.map((r, i) => (swap.has(i) ? 0 : r) * (1 - p) + p * 0.5);
  const gpu = rates.gpu.map((r, i) => (i < hide ? 0 : r));
  const ops = mem.base > 0 ? mem.L / mem.base : 0;
  const sp0 = ops > 0 ? Math.max(0, Math.min(1, (Math.log10(ops) - 4.5) / 2.5)) : 0.5;
  const speedNow = sp0 + (0.5 - sp0) * (cfg.clock / 100);
  return [...cpu, ...gpu, speedNow].map((x) => Math.round(x * 1e4) / 1e4);
}
const dirsOf = (seqs) => seqs.slice(0, 20).map((q) => (q.dir > 0 ? "+" : q.dir < 0 ? "-" : "0")).join("").padEnd(20, "0");
const seqsOfV = (v, d) => v.slice(0, 20).map((x, i) => ({ name: String(i), k: x >= 0.9999 ? -1 : Math.round(x * N), dir: d ? (d[i] === "-" ? -1 : d[i] === "+" ? 1 : 0) : 1, gap: 0 }));
const printOfV = (o, coarse = 1) => { const sig = { h1: o.h1, h2: o.h2, code: o.code }; return { sig, print: makePrint(sig, seqsOfV(o.v, o.d), coarse) }; };

const sp = { consent: false, shared: false, mine: null, me: null, esc: null, others: [], err: "", yaw: 0.6, pitch: 0.55, dist: 3.9, drag: null, sel: -1, raf: 0, last: 0, field: null };
const loadMine = () => { try { return JSON.parse(localStorage.getItem("ulp.mine") || "[]"); } catch { return []; } };
const saveMine = (a) => { try { localStorage.setItem("ulp.mine", JSON.stringify(a.slice(-20))); } catch {} };

// a random name this browser keeps for itself, so its one seal is updated in place; it is never shown or sent back out
// (the server stores only its hash as the seal's ID)
function devId() {
  try {
    let d = localStorage.getItem("ulp.dev");
    if (!d || !/^[\w-]{22}$/.test(d)) { const b = new Uint8Array(16); crypto.getRandomValues(b); d = btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); localStorage.setItem("ulp.dev", d); }
    return d;
  } catch { return ""; }
}
const meNow = () => ({ v: vecOf(state.seqs, state.mem), d: dirsOf(state.seqs), m: mapOf(state.rates, state.mem), h1: state.sig.h1 >>> 0, h2: state.sig.h2 >>> 0, code: state.sig.code, cls: state.print.cls });
async function share() {
  sp.me = meNow();
  const dev = devId();
  if (!dev) { sp.err = "storage"; return; }
  try {
    const r = await fetch("/api/seals", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...sp.me, dev }) });
    if (!r.ok) throw new Error(String(r.status));
    const got = await r.json();
    sp.mine = got;
    try { localStorage.setItem("ulp.devId", got.id); } catch {}
  } catch (e) { sp.err = String(e.message || e); }
}
async function fetchOthers() {
  try {
    const r = await fetch("/api/seals", { cache: "no-store" });
    if (!r.ok) throw new Error(String(r.status));
    const mineIds = new Set(loadMine().map((m) => m.id));
    const old = new Map(sp.others.map((o) => [o.id, o]));
    const first = !sp.others.length && !sp.loaded;
    let myId = ""; try { myId = localStorage.getItem("ulp.devId") || ""; } catch {}
    // this browser's own seal: while you make one in this visit it is drawn live as YOU, otherwise its saved copy is shown in red as YOU
    const live = !!(sp.me && sp.mine);
    let updated = false;
    sp.others = ((await r.json()).seals || []).filter((s) => !(live && s.id === myId) && Array.isArray(s.v) && s.v.length === DIMV && Array.isArray(s.m) && s.m.length === DIMV).map((s) => Object.assign(s, { mine: s.id === myId || mineIds.has(s.id) })).map((s) => {
      const o = old.get(s.id);
      if (!o) return Object.assign(s, { born: first ? 0 : performance.now() });
      // the same browser came back: its numbers (today's speed, a browser update) move it, and its picture is drawn again if it changed
      const moved = o.m.join() !== s.m.join(), redraw = o.v.join() !== s.v.join() || o.d !== s.d || o.code !== s.code || o.mine !== s.mine;
      if (moved || redraw) { Object.assign(o, { m: s.m, v: s.v, d: s.d, code: s.code, cls: s.cls, h1: s.h1, h2: s.h2, mine: s.mine }); updated = true; }
      if (redraw) { sp.imgs?.delete(o.id); o.big = null; o.pp = null; }
      return o;
    });
    sp.loaded = true;
    return updated || sp.others.length !== old.size || sp.others.some((o) => !old.has(o.id));
  } catch (e) { sp.err = sp.err || String(e.message || e); sp.others = []; }
}

// axes with a meaning, ranked among everyone on the map:
//   from the near corner outwards: how exact the browser's calculations (CPU) stay; further = more exact
//   along the other near edge: the same for the graphics chip (GPU)
//   height of the card: how fast the device computes
// mean exactness first; devices with the same mean but a different pattern are told apart by which functions slip, not stacked
const exactness = (v, a, b) => v.slice(a, b).reduce((s, x, i) => s + x / (b - a) + 1e-7 * x * (i + 1), 0);
// m holds miss rates (0 = always exact): exactness is one minus them
const exactCPU = (m) => exactness(m.map((x) => 1 - x), 0, 12);
const exactGPU = (m) => exactness(m.map((x) => 1 - x), 12, 20);
// share of the map below this score (ties count half): equal seals share one place
const rankIn = (list, x) => { let lo = 0, eq = 0; for (const y of list) { if (Math.abs(y - x) < 1e-9) eq++; else if (y < x) lo++; } return (lo + 0.5 * eq) / Math.max(1, list.length) || 0.5; };
let placeV = (v) => ({ x: 0, z: 0, y: 0.12 + 0.62 * v[20] });
function layout() {
  if (!sp.others.length && !sp.me) { sp.field = null; sp.meP = null; sp.escP = null; return; }
  // seals with exactly the same numbers stand on one spot: the first carries the count, the others hide behind it
  const groups = new Map();
  sp.others.forEach((o) => { const k = o.m.join(","); const g = groups.get(k); if (g) { g.count++; o.dup = true; } else { groups.set(k, o); o.count = 1; o.dup = false; } });
  sp.spots = groups.size + (sp.me ? 1 : 0);
  const pop = [...sp.others.map((o) => o.m), ...(sp.me ? [sp.me.m] : [])], C = pop.map(exactCPU), Gs = pop.map(exactGPU);
  // the near corner is the origin: the more exact, the further away along each edge
  placeV = (v) => ({ x: 1.1 - 2.2 * rankIn(C, exactCPU(v)), z: 1.1 - 2.2 * rankIn(Gs, exactGPU(v)), y: 0.12 + 0.62 * v[20] });
  sp.others.forEach((o) => { const q = placeV(o.m); o.t = q; if (!o.p) o.p = { ...q, y: 0 }; });
  const glide = (cur, q) => (cur ? Object.assign(cur, { t: q }) : { ...q, t: q });
  sp.meP = sp.me ? glide(sp.meP, placeV(sp.me.m)) : null;
  sp.escP = sp.esc ? glide(sp.escP, placeV(sp.esc)) : null;
  terrain();
}
// where seals crowd together, the ground rises; recomputed as they move, so it follows the map live
function terrain() {
  const pts = [...sp.others.filter((o) => o.p).map((o) => o.p), ...(sp.meP ? [sp.meP] : [])];
  if (!pts.length) { sp.field = null; return; }
  const G = 48, F = [];
  for (let gz = 0; gz < G; gz++) { const row = []; for (let gx = 0; gx < G; gx++) { const x = -1.2 + (2.4 * gx) / (G - 1), z = -1.2 + (2.4 * gz) / (G - 1); let near = 0, far = 0; for (const q of pts) { const r = (x - q.x) ** 2 + (z - q.z) ** 2; near += Math.exp(-r / 0.04); far += Math.exp(-r / 0.7); } row.push([near, far]); } F.push(row); }
  const pn = Math.max(1, ...F.flat().map((c) => c[0])), pf = Math.max(1e-6, ...F.flat().map((c) => c[1]));
  // height: the share of everyone who rounds like this spot; more seals alike, higher ground
  const H = F.map((r) => r.map(([near, far]) => 0.09 * (far / pf) + 0.2 * Math.sqrt(near / Math.max(3, pn))));
  sp.field = { G, F: H, iso: contours(G, H) };
}
// contour lines of the crowd: marching squares over the height field, each level a ring at its own height
const STEP = 0.0115;
function contours(G, H) {
  const out = [], top = Math.max(...H.flat());
  const X = (gx) => -1.2 + (2.4 * gx) / (G - 1);
  for (let lv = STEP; lv < top; lv += STEP) {
    const segs = [];
    for (let gz = 0; gz < G - 1; gz++) for (let gx = 0; gx < G - 1; gx++) {
      const a = H[gz][gx], b = H[gz][gx + 1], c = H[gz + 1][gx + 1], d = H[gz + 1][gx];
      const idx = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const t = (p, q) => (lv - p) / (q - p || 1e-9);
      const N = [X(gx + t(a, b)), X(gz)], E = [X(gx + 1), X(gz + t(b, c))], S = [X(gx + t(d, c)), X(gz + 1)], W = [X(gx), X(gz + t(a, d))];
      const L = { 1: [[W, S]], 2: [[S, E]], 3: [[W, E]], 4: [[N, E]], 5: [[N, W], [S, E]], 6: [[N, S]], 7: [[N, W]], 8: [[N, W]], 9: [[N, S]], 10: [[N, E], [W, S]], 11: [[N, E]], 12: [[W, E]], 13: [[S, E]], 14: [[W, S]] }[idx];
      for (const sg of L) segs.push(sg);
    }
    out.push({ y: lv, k: lv / Math.max(top, 1e-6), segs });
  }
  return out;
}
const groundAt = (x, z) => {
  if (!sp.field) return 0;
  const { G, F } = sp.field, fx = ((x + 1.2) / 2.4) * (G - 1), fz = ((z + 1.2) / 2.4) * (G - 1);
  const ix = Math.max(0, Math.min(G - 2, Math.floor(fx))), iz = Math.max(0, Math.min(G - 2, Math.floor(fz))), tx = fx - ix, tz = fz - iz;
  return F[iz][ix] * (1 - tx) * (1 - tz) + F[iz][ix + 1] * tx * (1 - tz) + F[iz + 1][ix] * (1 - tx) * tz + F[iz + 1][ix + 1] * tx * tz;
};

function cam(w, h) {
  const { yaw, pitch, dist } = sp, C = [dist * Math.cos(pitch) * Math.sin(yaw), dist * Math.sin(pitch), dist * Math.cos(pitch) * Math.cos(yaw)];
  const T0 = [0, 0.12, 0], f = [T0[0] - C[0], T0[1] - C[1], T0[2] - C[2]], fl = Math.hypot(...f); f.forEach((x, i) => (f[i] = x / fl));
  const r = [-f[2], 0, f[0]], rl = Math.hypot(...r); r.forEach((x, i) => (r[i] = x / rl));
  const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  const F = Math.min(w, h) * 1.35;
  return (x, y, z) => { const d = [x - C[0], y - C[1], z - C[2]]; const zc = d[0] * f[0] + d[1] * f[1] + d[2] * f[2]; return [w / 2 + ((d[0] * r[0] + d[1] * r[1] + d[2] * r[2]) / zc) * F, h / 2 - ((d[0] * u[0] + d[1] * u[1] + d[2] * u[2]) / zc) * F, zc]; };
}

// each seal, drawn once into a small image and then shown in the room as a card beside its pin
const IMG = 112;
function sealImage(key, make, colour) {
  sp.imgs = sp.imgs || new Map();
  if (sp.imgs.has(key)) return sp.imgs.get(key);
  if ((sp.budget = (sp.budget || 0) - 1) < 0) return null; // a few new ones per frame, so the room opens at once
  const c = document.createElement("canvas"); c.width = c.height = IMG;
  const { print, sig } = make();
  const g = c.getContext("2d");
  drawPrintOn(g, IMG, IMG, print, 1, 0, sig, colour, null, "", 2.4);
  // a plain ring instead of the lettered one: at this size only the outline reads
  g.strokeStyle = css(colour); g.lineWidth = 3; g.beginPath(); g.arc(IMG / 2, IMG / 2, IMG * 0.45, 0, Math.PI * 2); g.stroke();
  sp.imgs.set(key, c);
  return c;
}
// the more separate places there are, the larger the room is against its cards: seals stay apart, and you zoom in to read them
const roomScale = () => Math.max(1, Math.min(2.6, Math.sqrt((sp.spots || 1) / 12)));
const cardSize = (zc, h) => Math.max(14, Math.min(64, (h * 0.36) / (zc * roomScale())));
function card(g, top, zc, img, code, style, h, always = false) {
  const s = cardSize(zc, h);
  if (img) g.drawImage(img, top[0] - s / 2, top[1] - s - 6, s, s);
  if (!always && s < 40) return; // far-off cards keep their ID until you come closer, or tap them
  g.fillStyle = style; g.textAlign = "center"; g.textBaseline = "bottom";
  const lines = String(code).split("\n");
  lines.forEach((ln, i) => g.fillText(ln, top[0], top[1] - s - 7 - (lines.length - 1 - i) * 12));
}

function pin(g, pr, p, size, style) {
  const gy = groundAt(p.x, p.z), base = pr(p.x, gy, p.z), top = pr(p.x, gy + p.y, p.z);
  g.strokeStyle = style; g.fillStyle = style; g.lineWidth = size > 3 ? 1.4 : 0.8;
  g.beginPath(); g.moveTo(base[0], base[1]); g.lineTo(top[0], top[1]); g.stroke();
  g.beginPath(); g.ellipse(base[0], base[1], size + 2, (size + 2) * 0.4, 0, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(top[0], top[1], size, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(top[0], top[1], size * 2.3, 0, Math.PI * 2); g.stroke();
  return top;
}

function drawSpace(now) {
  if (state.phase !== "space") { sp.raf = 0; return; }
  const { g, w, h } = fit($("space"));
  if (!sp.drag && sp.sel < 0) sp.yaw += (now - (sp.last || now)) * 0.00004;
  sp.last = now;
  sp.budget = 4;
  let moving = 0;
  const step = (o) => { if (!o || !o.t) return; const dx = o.t.x - o.x, dz = o.t.z - o.z, dy = o.t.y - o.y; if (Math.abs(dx) + Math.abs(dz) + Math.abs(dy) > 1e-3) moving++; o.x += dx * 0.06; o.z += dz * 0.06; o.y += dy * 0.06; };
  sp.others.forEach((o) => step(o.p ? Object.assign(o.p, { t: o.t }) : null)); step(sp.meP); step(sp.escP);
  if (moving && (sp.tick = (sp.tick || 0) + 1) % 3 === 0) terrain();
  const pr = cam(w, h), ink = css("--ink"), mute = css("--mute"), red = css("--red"), t = T[lang];
  g.clearRect(0, 0, w, h);
  g.lineWidth = 0.6; g.strokeStyle = "rgba(236,235,230,0.14)";
  for (let i = -6; i <= 6; i++) {
    const a = i / 5;
    let p = pr(a, 0, -1.2), q = pr(a, 0, 1.2); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
    p = pr(-1.2, 0, a); q = pr(1.2, 0, a); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
  }
  g.fillStyle = "rgba(236,235,230,0.28)";
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const p = pr(i / 5, 0, j / 5); g.fillRect(p[0] - 0.8, p[1] - 0.8, 1.6, 1.6); }
  // the axes along the near edges of the floor: CPU exactness, GPU exactness, and speed rising from their corner
  const AXS = [[[-1.2, 0, 1.24], [1.36, 0, 1.24]], [[1.24, 0, -1.2], [1.24, 0, 1.36]], [[1.24, 0, 1.24], [1.24, 0.8, 1.24]]];
  g.font = `500 10px ${MONO}`; g.textBaseline = "middle"; g.lineWidth = 1.1;
  AXS.forEach(([S, E], i) => {
    const a = pr(...S), b = pr(...E); if (a[2] <= 0 || b[2] <= 0) return;
    g.strokeStyle = "rgba(236,235,230,0.75)"; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const txt = t.sp.ax[i], half = g.measureText(txt).width / 2 + 4;
    // floor axes: the name beside the middle of the line, pushed away from the floor; speed: above its arrow
    let lx, ly;
    if (i === 2) { lx = b[0]; ly = b[1] - 10; }
    else { const c = pr(0, 0, 0), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; let nx = -uy, ny = ux; if (nx * (mx - c[0]) + ny * (my - c[1]) < 0) { nx = -nx; ny = -ny; } lx = mx + nx * 14; ly = my + ny * 14; }
    lx = Math.max(half, Math.min(w - half, lx)); ly = Math.max(8, Math.min(h - 8, ly));
    g.fillStyle = "rgba(13,17,23,0.85)"; g.fillRect(lx - half + 1, ly - 8, 2 * half - 2, 16);
    g.fillStyle = "rgba(236,235,230,0.9)"; g.textAlign = "center"; g.fillText(txt, lx, ly);
  });
  if (sp.field && sp.others.length) {
    const { G, F } = sp.field;
    // contour lines over the whole floor, lifted to their height: a soft wide stroke under a thin bright one
    for (const L of sp.field.iso) {
      if (!L.segs.length) continue;
      g.beginPath();
      for (const [A, B] of L.segs) { const p = pr(A[0], L.y, A[1]), q = pr(B[0], L.y, B[1]); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }
      const a = 0.16 + 0.5 * L.k;
      g.lineWidth = 2.6; g.strokeStyle = `rgba(236,235,230,${a * 0.18})`; g.stroke();
      g.lineWidth = 0.9; g.strokeStyle = `rgba(236,235,230,${a})`; g.stroke();
    }
  }
  g.font = `400 9px ${MONO}`; g.textBaseline = "middle"; g.textAlign = "left";
  sp.others.map((o, i) => [pr(o.p.x, o.p.y, o.p.z)[2], i]).filter(([, i]) => !sp.others[i].dup).sort((a, b) => b[0] - a[0]).forEach(([, i]) => {
    const o = sp.others[i], sel = i === sp.sel, top = pin(g, pr, o.p, sel ? 3.2 : 2.2, o.mine ? red : sel ? ink : "rgba(236,235,230,0.7)");
    const zc = pr(o.p.x, o.p.y + groundAt(o.p.x, o.p.z), o.p.z)[2];
    const age = o.born ? now - o.born : 1e9;
    if (age < 5000) { // a seal that has just been shared: a widening ring
      const k = (age % 1250) / 1250, b = pr(o.p.x, groundAt(o.p.x, o.p.z), o.p.z);
      g.strokeStyle = ink; g.globalAlpha = (1 - k) * 0.9; g.lineWidth = 1.2;
      g.beginPath(); g.ellipse(b[0], b[1], 6 + 30 * k, (6 + 30 * k) * 0.4, 0, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1;
    }
    g.globalAlpha = sel ? 1 : 0.85;
    card(g, top, zc, sealImage(o.id, () => printOfV(o, 2.6), o.mine ? "--red" : "--target"), (o.mine ? `${t.sp.earlier}\n${o.code}` : o.code) + (o.count > 1 ? ` ×${o.count}` : ""), o.mine ? red : sel ? ink : mute, h, sel || o.mine);
    g.globalAlpha = 1;
  });
  // you: where your own seal sits, and where your disguised seal went when you got away
  g.font = `400 10px ${MONO}`;
  if (!sp.meP) { sp.raf = requestAnimationFrame(drawSpace); return drawSel(g, w, mute); }
  const a = pin(g, pr, sp.meP, 4, red);
  card(g, a, pr(sp.meP.x, sp.meP.y + groundAt(sp.meP.x, sp.meP.z), sp.meP.z)[2] * 0.8, sealImage("__me", () => ({ print: makePrint(state.sig, state.seqs, 2.6), sig: state.sig }), "--red"), `${t.sp.me}\n${state.sig.code}`, red, h, true);
  if (sp.escP) {
    const esc = css("--escape"), b = pin(g, pr, sp.escP, 4, esc);
    g.setLineDash([3, 4]); g.strokeStyle = esc; g.lineWidth = 1; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.setLineDash([]);
    card(g, b, pr(sp.escP.x, sp.escP.y + groundAt(sp.escP.x, sp.escP.z), sp.escP.z)[2] * 0.8, sealImage("__esc", () => ({ print: makePrint(dis.now.sig, dis.now.seqs, 2.6), sig: dis.now.sig }), "--escape"), `${t.sp.escaped}\n${dis.now.sig.code}`, esc, h, true);
  }
  drawSel(g, w, mute);
  sp.raf = requestAnimationFrame(drawSpace);
}
// a seal you tapped: shown large over the room, in full detail; tap again to go back
function drawSel(g, w, mute) {
  const open = sp.sel >= 0 && !!sp.others[sp.sel], wide = WIDE_MAP.matches, app = document.querySelector(".app");
  $("zoom").hidden = open && !wide;
  app.classList.toggle("selopen", open && !wide); // phone: the seal fills the room, the rest steps aside
  app.classList.toggle("sideopen", open && wide); // PC: the seal sits beside the map
  if (!open) { $("selCv").dataset.id = ""; return; }
  const h = g.canvas.height / Math.min(2, devicePixelRatio || 1);
  const o = sp.others[sp.sel]; o.pp = o.pp || printOfV(o);
  if (!o.big) { const d = Math.min(2, devicePixelRatio || 1), c = document.createElement("canvas"), Z = 720; c.width = c.height = Z * d; const cg = c.getContext("2d"); cg.scale(d, d); drawPrintOn(cg, Z, Z, o.pp.print, 1, 1, o.pp.sig, o.mine ? "--red" : "--seal"); o.big = c; }
  if (wide) {
    const cv = $("selCv");
    if (cv.dataset.id !== String(o.id)) {
      cv.dataset.id = String(o.id); cv.width = o.big.width; cv.height = o.big.height;
      cv.getContext("2d").drawImage(o.big, 0, 0);
      $("selCode").innerHTML = o.mine ? `<span class="me">${T[lang].sp.me}</span><br>${o.code}` : o.code;
      $("selCode").classList.toggle("mine", !!o.mine);
    }
    return;
  }
  const k = Math.min(1, (performance.now() - (sp.selAt || 0)) / 220), e = 1 - (1 - k) ** 3;
  g.fillStyle = `rgba(13,17,23,${0.93 * e})`; g.fillRect(0, 0, w, h);
  const S = Math.min(w * 0.86, h * 0.78) * (0.85 + 0.15 * e), x0 = (w - S) / 2, y0 = (h - S) / 2 - 10;
  g.globalAlpha = e;
  // drawn once into its own canvas (the seal painter clears its square), then placed over the dimmed room
  g.drawImage(o.big, x0, y0, S, S);
  g.fillStyle = o.mine ? css("--red") : css("--ink"); g.font = `500 14px ${MONO}`; g.textAlign = "center"; g.textBaseline = "top";
  if (o.mine) { g.fillText(T[lang].sp.me, w / 2, y0 + S + 6); g.fillText(o.code, w / 2, y0 + S + 26); }
  else g.fillText(o.code, w / 2, y0 + S + 6);
  g.globalAlpha = 1;
}

async function enterSpace() {
  if (state.phase === "space" || state.phase === "run") return;
  $("esc").hidden = true;
  sp.from = state.phase;
  // your own seal is shown even if it is not shared (it is only drawn here, never sent)
  if (state.seqs && !sp.me) sp.me = meNow();
  sp.esc = dis.now && dis.now.status === "lost" ? mapOf(state.rates, state.mem, dis) : null;
  state.phase = "space";
  paint();
  $("lead").textContent = T[lang].sp.loading;
  await fetchOthers();
  layout();
  paint();
  if (!sp.raf) sp.raf = requestAnimationFrame(drawSpace);
  // new seals appear as they are shared: ask again every few seconds while the map is open
  clearInterval(sp.poll);
  sp.poll = setInterval(async () => {
    if (state.phase !== "space") { clearInterval(sp.poll); return; }
    if (document.hidden) return;
    if (await fetchOthers()) { layout(); paint(); }
  }, 6000);
}

// nearer or further: from the whole room down to a handful of seals
const zoomTo = (d) => { sp.dist = Math.max(1.2 / roomScale(), Math.min(6, d)); };

// drag to turn the room; pinch, scroll or the buttons to zoom; tap a seal to look at it
(function spaceInput() {
  const cv = $("space");
  const pick = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r.width, r.height]; };
  const touches = new Map();
  cv.addEventListener("pointerdown", (e) => {
    if (state.phase !== "space") return;
    const [sx, sy] = pick(e); touches.set(e.pointerId, [sx, sy]);
    if (touches.size === 2) { const [a, b] = [...touches.values()]; sp.pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), dist: sp.dist }; sp.drag = null; }
    else sp.drag = { x: sx, y: sy, yaw: sp.yaw, pitch: sp.pitch, moved: false };
    cv.setPointerCapture(e.pointerId); e.preventDefault();
  });
  cv.addEventListener("pointermove", (e) => {
    const [sx, sy] = pick(e);
    if (touches.has(e.pointerId)) touches.set(e.pointerId, [sx, sy]);
    if (sp.pinch && touches.size === 2) { const [a, b] = [...touches.values()]; zoomTo(sp.pinch.dist * (sp.pinch.d / Math.max(10, Math.hypot(a[0] - b[0], a[1] - b[1])))); return; }
    const D = sp.drag; if (!D) return; if (Math.hypot(sx - D.x, sy - D.y) > 4) D.moved = true; sp.yaw = D.yaw - (sx - D.x) * 0.008; sp.pitch = Math.max(0.2, Math.min(1.2, D.pitch + (sy - D.y) * 0.005));
  });
  cv.addEventListener("wheel", (e) => { if (state.phase !== "space") return; e.preventDefault(); zoomTo(sp.dist * Math.exp(e.deltaY * 0.0015)); }, { passive: false });
  cv.addEventListener("pointerup", (e) => {
    touches.delete(e.pointerId);
    if (sp.pinch) { if (touches.size < 2) sp.pinch = null; sp.drag = null; return; }
    const D = sp.drag; sp.drag = null; if (!D || D.moved) return;
    if (sp.sel >= 0 && !WIDE_MAP.matches) { sp.sel = -1; return; } // phone: a tap anywhere closes the large view
    const [sx, sy, w, h] = pick(e), pr = cam(w, h);
    let best = -1, bd = 24;
    sp.others.forEach((o, i) => { if (o.dup) return; const p = pr(o.p.x, o.p.y + groundAt(o.p.x, o.p.z), o.p.z); const s = cardSize(p[2], h); const d = Math.min(Math.hypot(p[0] - sx, p[1] - sy), Math.hypot(p[0] - sx, p[1] - s / 2 - 6 - sy)); if (d < bd) { bd = d; best = i; } });
    sp.sel = best; if (best >= 0) sp.selAt = performance.now(); // PC: another seal swaps the side view, empty space closes it
  });
  cv.addEventListener("pointercancel", (e) => { touches.delete(e.pointerId); sp.drag = null; sp.pinch = null; });
  $("zin").addEventListener("click", () => zoomTo(sp.dist / 1.3));
  // phone: while a seal is open, a touch anywhere on the page closes it
  document.addEventListener("pointerdown", (e) => { if (sp.sel >= 0 && !WIDE_MAP.matches && state.phase === "space" && !$("space").contains(e.target)) { sp.sel = -1; e.preventDefault(); } }, true);
  $("selSide").addEventListener("click", () => { sp.sel = -1; });
  $("zout").addEventListener("click", () => zoomTo(sp.dist * 1.3));
})();

function leaveSpace() {
  sp.sel = -1; document.querySelector(".app").classList.remove("selopen", "sideopen");
  state.phase = sp.from || "idle";
  paint();
  if (state.phase === "chase") compute();
}

async function unshare() {
  for (const m of loadMine()) { try { await fetch("/api/seals", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify(m) }); } catch {} }
  saveMine([]);
  sp.mine = null;
  $("lead").textContent = T[lang].sp.removed;
}

function openConsent() {
  const t = T[lang];
  $("conTitle").textContent = t.sp.conTitle;
  $("conBody").innerHTML = t.sp.conBody.map((x) => `<p>${x}</p>`).join("");
  $("conYes").textContent = t.sp.conYes; $("conAgreeText").textContent = t.sp.conAgree;
  $("conAgree").checked = false; $("conYes").disabled = true;
  $("con").hidden = false; $("conAgree").focus();
}

// ------------------------------------------------------------------ keep your seal: a still image, drawn on this device
function saveSeal() {
  const t = T[lang], W = 1080, H = 1350, M = 72;
  const out = document.createElement("canvas"); out.width = W; out.height = H;
  const g = out.getContext("2d");
  g.fillStyle = "#121820"; g.fillRect(0, 0, W, H);
  const seal = document.createElement("canvas"); seal.width = W; seal.height = 960;
  drawPrintOn(seal.getContext("2d"), W, 960, state.print, 1, 1, state.sig);
  g.drawImage(seal, 0, 150);
  const disp = getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim() || "sans-serif";
  g.fillStyle = css("--ink"); g.textBaseline = "alphabetic"; g.textAlign = "left";
  g.font = `800 64px ${disp}`; g.fillText("1 ULP", M, M + 52);
  g.fillStyle = css("--red"); g.font = `400 20px ${MONO}`; g.textAlign = "right";
  g.fillText(new Date().toISOString().slice(0, 10), W - M, M + 46);
  g.textAlign = "left"; g.fillStyle = css("--mute"); g.font = `400 22px ${MONO}`;
  g.fillText(`1 ULP = ${(2 ** -54).toFixed(36).replace(/0+$/, "")}`, M, H - M - 78);
  g.fillText("makobouzu (Makoto Amano)", M, H - M - 44);
  g.fillText("https://1ulp-jp.vercel.app", M, H - M - 10);
  out.toBlob(async (blob) => {
    if (!blob) return;
    const name = `1ULP-${state.sig.code}.png`, file = new File([blob], name, { type: "image/png" });
    try { if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: "1 ULP" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    const u = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = u; a.download = name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
  }, "image/png");
}

// ------------------------------------------------------------------ paint
function paint() {
  const t = T[lang], ph = state.phase;
  document.documentElement.lang = lang;
  $("lang").textContent = t.lang;
  $("howBtn").textContent = t.how;
  $("stage").dataset.phase = ph;
  $("play").hidden = ph !== "chase";
  $("mapBtn").textContent = t.sp.map;
  $("mapBtn").hidden = ph === "space";
  $("mapGo").hidden = true; // the map button in the header is enough
  $("mapGo").textContent = t.sp.see;
  $("save").hidden = !state.seqs || (ph !== "made" && ph !== "chase"); // not on the map: there it could read as "register on the map"
  $("save").textContent = t.save;
  if (ph === "idle") {
    $("lead").textContent = t.lead0; $("stat").textContent = ""; $("go").textContent = t.start;
    drawPrint("print", { lines: [], cls: 0 }, 0, 0, { code: "" });
    drawBranch(FUNCS.map(([name]) => ({ name, k: -1, ya: new Float32Array(N), yb: new Float32Array(N) })), 0);
  } else if (ph === "run") {
    $("lead").textContent = t.leadRun; $("stat").textContent = ""; $("go").textContent = t.start;
    drawPrint("print", { lines: [], cls: 0 }, 0, 0, { code: "" });
  } else if (ph === "made") {
    const { seqs, print, sig } = state;
    $("lead").textContent = seqs.some((q) => q.k >= 0) ? t.leadMade : t.leadExact;
    $("go").textContent = t.chase;
    drawBranch(seqs, N - 1);
    drawPrint("print", print, 1, 1, sig);
  } else if (ph === "space") {
    $("go").textContent = t.sp.back;
    $("lead").textContent = sp.err && !sp.others.length ? t.sp.offline : !sp.me ? t.sp.leadOthers : !sp.mine ? t.sp.leadPrivate : sp.esc ? t.sp.lead : t.sp.leadMine;
  } else {
    $("go").textContent = t.reset;
    paintPlay();
  }
  reticle();
}

$("go").addEventListener("click", () => {
  const ph = state.phase;
  if (ph === "idle") { if (sp.asked) start(); else openConsent(); }
  else if (ph === "space") leaveSpace();
  else if (ph === "made") chase();
  else if (ph === "chase") { DIALS.forEach((k) => (dis[k] = 0)); compute(); reticle(); }
});
// dials: drag up/right to turn up, down/left to turn down; arrow keys and the wheel work too
DIALS.forEach((k) => {
  const el = $(`dial-${k}`);
  let drag = null;
  const set = (v) => { const nv = Math.max(0, Math.min(100, Math.round(v))); if (nv !== dis[k]) { dis[k] = nv; schedule(); } };
  el.addEventListener("pointerup", () => { dis.moves = (dis.moves || 0) + 1; });
  el.addEventListener("keyup", () => { dis.moves = (dis.moves || 0) + 1; });
  el.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, v: dis[k] }; el.setPointerCapture(e.pointerId); e.preventDefault(); });
  el.addEventListener("pointermove", (e) => { if (drag) set(drag.v + ((e.clientX - drag.x) - (e.clientY - drag.y)) * 0.45); });
  const end = () => { drag = null; };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  el.addEventListener("keydown", (e) => {
    const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[e.key];
    if (d) { set(dis[k] + d); e.preventDefault(); }
  });
  el.addEventListener("wheel", (e) => { set(dis[k] - Math.sign(e.deltaY)); e.preventDefault(); }, { passive: false });
});
$("howBtn").addEventListener("click", openSheet);
$("save").addEventListener("click", saveSeal);
$("escSpace").addEventListener("click", enterSpace);
$("mapBtn").addEventListener("click", enterSpace);
$("mapGo").addEventListener("click", enterSpace);
$("conYes").addEventListener("click", () => { if (!$("conAgree").checked) return; sp.consent = true; sp.asked = true; $("con").hidden = true; start(); });
$("conAgree").addEventListener("change", () => { $("conYes").disabled = !$("conAgree").checked; });
$("con").addEventListener("click", (e) => { if (e.target.id === "con") $("con").hidden = true; }); // a tap outside the card closes it
$("escClose").addEventListener("click", () => { $("esc").hidden = true; });
$("esc").addEventListener("click", (e) => { if (e.target.id === "esc") $("esc").hidden = true; });
$("howClose").addEventListener("click", () => { $("how").hidden = true; });
$("how").addEventListener("click", (e) => { if (e.target.id === "how") $("how").hidden = true; });
addEventListener("keydown", (e) => { if (e.key === "Escape") { $("how").hidden = true; $("esc").hidden = true; $("con").hidden = true; } });
$("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ja" : "en"; try { localStorage.setItem("ulp.lang", lang); } catch {}
  paint();
  if (!$("how").hidden) openSheet();
});
// redraw after compute, so the frame follows the latest verdict
const ro = new ResizeObserver(() => { if (state.phase !== "run") paint(); });
ro.observe(document.body);
const ro2 = new ResizeObserver(() => { if (state.phase !== "run") paint(); });
ro2.observe($("print"));
document.fonts?.ready.then(() => { if (state.phase !== "run") paint(); });
paint();
watchBreaks(document.querySelector(".app"));

}
