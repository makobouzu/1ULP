// @ts-nocheck
// The whole work runs in the browser: plain DOM and canvas, booted once by <Ulp />.
let booted = false;
export function boot() {
  if (booted) return;
  booted = true;

// ------------------------------------------------------------------ words
const T = {
  en: {
    sub: "prototype",
    lang: "日本語",
    how: "About",
    lead0: "Every device is handed the same number and the same rules. Watch where yours lets go of the ideal. Then disguise the print and try to lose the tracker.",
    leadRun: "Twelve sequences, one starting value. The faint line is the exactly rounded ideal; the bright line is what this device computed.",
    leadDone: "No name, no place, no photo. And yet this print tells your device apart. The tracker has memorised it.",
    steps: ["Make your seal", "Pose as device B", "Lose the tracker"],
    start: "Begin", again: "Again", next: "Next: disguise", back: "Your seal", newTarget: "New target",
    note: "Computed on this device. Nothing is sent.",
    stat: (b, n, f, k) => b ? `Branched from the ideal in ${b} of ${n} functions · first: ${f}, step ${k}` : `Never left the ideal in ${n} functions`,
    same: "Same device, same print.",
    bitsIdeal: "ideal ", bitsYou: "yours ",
    classes: ["Arch", "Loop", "Whorl"],
    ring: "DEVICE VERIFIED · NO PERSONAL DATA · ",
    // the disguise
    mine: (c) => `<b>You</b> · ${c}`,
    target: (c) => `<b>Target: device B</b> (fictional) · ${c}`,
    match: "Match with target",
    trackYou: (c) => `Tracker: still you, ${c}`,
    trackLost: "Tracker: lost you",
    conf: (v) => `confidence ${v}%`,
    modes: ["own", "exact", "other"],
    legend: "Tap a function to switch: own → exact → other formula. ✓ means it already matches the target.",
    kHw: "Hide hardware quirks", kClock: "Coarsen the clock", kNoise: "Noise in the last bit",
    ev: {
      hw: "Same GPU and audio quirks as before.",
      mine: (n) => `Your device's own rounding is still there: ${n}.`,
      noiseRead: "The answers flicker, but asking again and again averages the noise away.",
      noiseRare: "The answers flicker. Few devices do that, so you stand out.",
      slow: (n) => `Your exact maths is too slow; the real B computes it faster: ${n}.`,
      speed: "Same computing speed as before.",
      none: "No clues left.",
    },
    win: "You got away. You became device B and the tracker lost you. What it cost: your device's own rounding, its hardware quirks and the precision of its clock.",
    // the sheet
    about: "About 1 ULP",
    rulesTitle: "How to play",
    rules: [
      "<b>The goal.</b> Make your seal identical to device B's (match 100%) while pushing the tracker's confidence below 20%.",
      "<b>Functions.</b> Tap each of the twelve to choose how it is computed: <i>own</i> is this device's built-in maths, <i>exact</i> is a correctly rounded answer computed in software (accurate but slow), <i>other</i> is a different formula, as another browser might compute it. ✓ appears when a function already behaves like device B's.",
      "<b>Settings.</b> Hide the GPU and audio quirks, coarsen the clock to 100 ms, or add noise to the last bit of every answer. All three are tactics real browsers use against fingerprinting.",
      "<b>The tracker.</b> It does not look at the drawing. It asks its own questions and compares the answers with what it memorised. The lines under its meter tell you what still gives you away.",
    ],
    close: "Start",
    closeAbout: "Close",
    aboutBody: [
      "We tend to assume that a computer gives the same answer everywhere. Yet the value of an elementary function such as sin or exp cannot be held exactly; it has to be rounded to a floating-point number, and how the very last digit, one unit in the last place (1 ULP), is decided is left to the browser, the operating system and the processor.",
      "This work hands twelve chaotic sequences the same starting value and records the moment this device's arithmetic parts from the exactly rounded ideal. Since each step feeds on the last, a single ULP grows into a different path. Where and in which direction each sequence branches is turned into a seal resembling a fingerprint: it contains no name, face or location, yet it is enough to tell one device from another.",
      "In the second half the visitor disguises this seal and tries to pass as a fictional device B, by replacing how each function is computed, hiding hardware quirks, coarsening the clock and adding noise, the same tactics real browsers adopt against fingerprinting. Meanwhile a tracker on the screen keeps looking for traces the disguise leaves behind. The work asks, through play, what a device has to give up of itself in order to escape an invisible identifier.",
    ],
    aboutNote: "Device B and the tracker are simulations. Everything is computed on this device; nothing is stored or sent.",
    credit: "makobouzu (Makoto Amano)",
  },
  ja: {
    sub: "試作",
    lang: "English",
    how: "作品について",
    lead0: "すべての端末に、同じ数と同じ規則が渡されます。あなたの端末がどこで理想の値を手放すかを見てください。そのあと、できた印を変装させて追跡者から逃げます。",
    leadRun: "12の数列、ひとつの初期値。淡い線は正確に丸めた理想の値、明るい線はこの端末が計算した値です。",
    leadDone: "名前も、場所も、顔写真もない。それでもこの印は、あなたの端末を見分ける。追跡者はこの印を覚えました。",
    steps: ["印をつくる", "端末Bになりすます", "追跡者から逃げきる"],
    start: "はじめる", again: "もう一度", next: "次へ:なりすます", back: "自分の印", newTarget: "別の目標",
    note: "この端末の中で計算しています。何も送信しません。",
    stat: (b, n, f, k) => b ? `${n}関数中${b}関数で理想から分岐 · 最初は ${f} の ${k} 手目` : `${n}関数すべてで理想から離れなかった`,
    same: "同じ端末なら、同じ印。",
    bitsIdeal: "理想 ", bitsYou: "端末 ",
    classes: ["弓状紋", "蹄状紋", "渦状紋"],
    ring: "DEVICE VERIFIED · NO PERSONAL DATA · ",
    mine: (c) => `<b>あなた</b> · ${c}`,
    target: (c) => `<b>目標:端末B</b>(架空) · ${c}`,
    match: "目標との一致",
    trackYou: (c) => `追跡者:それでもあなたは ${c}`,
    trackLost: "追跡者:見失った",
    conf: (v) => `信頼度 ${v}%`,
    modes: ["自分", "正確", "別式"],
    legend: "関数をタップして計算方法を切替:自分 → 正確 → 別式。✓ は目標と同じ振る舞いです。",
    kHw: "ハードウェアを隠す", kClock: "時計を粗くする", kNoise: "最後の1ビットにノイズ",
    ev: {
      hw: "GPUと音声の癖が、さっきと同じ。",
      mine: (n) => `この端末だけの丸めのずれが残っている:${n}。`,
      noiseRead: "答えがゆらいでいる。でも何度も聞き直せば、ノイズは平均されて消える。",
      noiseRare: "答えがゆらいでいる。ゆらぐ端末はまれで、かえって目立つ。",
      slow: (n) => `「正確」にした計算が遅すぎる。本物のBならもっと速い:${n}。`,
      speed: "計算の速さが、さっきと同じ。",
      none: "手がかりがない。",
    },
    win: "逃げきりました。あなたは端末Bになり、追跡者はあなたを見失いました。そのために手放したのは、この端末だけの丸めのずれ、ハードウェアの癖、そして時計の精度です。",
    about: "1 ULP について",
    rulesTitle: "遊び方",
    rules: [
      "<b>ゴール</b> 自分の印を端末Bの印とまったく同じにし(一致 100%)、同時に追跡者の信頼度を 20% 未満まで下げると成功です。",
      "<b>関数</b> 12の関数をタップして、計算方法を選びます。「自分」はこの端末に組み込まれた計算、「正確」はソフトウェアで正確に丸めた答え(正確だが遅い)、「別式」は別のブラウザが使いそうな別の式です。端末Bと同じ振る舞いになると ✓ が付きます。",
      "<b>設定</b> GPUと音声の癖を隠す、時計の精度を100ミリ秒に落とす、すべての答えの最後の1ビットにノイズを混ぜる。いずれも実際のブラウザが使っているフィンガープリント対策です。",
      "<b>追跡者</b> 追跡者は印の見た目を見ていません。独自の問いを端末に投げ、その答えを覚えている答えと照合します。メーターの下の一文が、まだ何であなたを見分けているかのヒントです。",
    ],
    close: "はじめる",
    closeAbout: "閉じる",
    aboutBody: [
      "計算機はどこでも同じ答えを返す、と私たちは考えがちである。しかし sin や exp のような初等関数の値は正確には保持できず、浮動小数点数へ丸めなければならない。その最後の1桁、すなわち 1 ULP(unit in the last place)をどう決めるかは、ブラウザやOS、プロセッサの実装に委ねられている。",
      "本作品は、12個のカオス的な数列に同じ初期値を与え、この端末の計算が、正確に丸めた理想の値から分かれる瞬間を記録する。各手が前の手の結果を入力とするため、わずか 1 ULP の違いはやがてまったく別の軌道へと育つ。どの数列が、どこで、どちらへ分岐したかは、指紋に似た印へと変換される。そこに名前も顔も位置情報も含まれないが、端末を互いに見分けるには十分である。",
      "後半では、鑑賞者はこの印を変装させ、架空の端末Bになりすますことを試みる。関数の計算方法を差し替え、ハードウェアの癖を隠し、時計を粗くし、答えにノイズを混ぜる。これらは実際のブラウザがフィンガープリント対策として採用している手口である。その間も画面の中の追跡者は、変装の外側に残る痕跡からあなたを探し続ける。見えない識別子から逃れるために、端末は自らのどこを手放さなければならないのか。本作品はその代償を、遊戯として体験させる。",
    ],
    aboutNote: "端末Bと追跡者はシミュレーションです。すべてこの端末の中で計算し、何も保存・送信しません。",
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
function makePrint(sig, seqs) { // sig: {h1, h2} · seqs: [{k, dir}] one per function
  const R = rng(sig.h1);
  const cls = sig.h2 % 3; // 0 arch · 1 loop · 2 whorl
  const side = R() < 0.5 ? -1 : 1;
  const cores = [], deltas = [];
  const jx = () => (R() - 0.5) * 0.08;
  if (cls === 1) { cores.push([0.5 + side * 0.04 + jx(), 0.42 + jx()]); deltas.push([0.5 - side * 0.27 + jx(), 0.72 + jx()]); }
  if (cls === 2) { cores.push([0.47 + jx(), 0.44 + jx()], [0.53 + jx(), 0.47 + jx()]); deltas.push([0.2 + jx(), 0.74 + jx()], [0.8 + jx(), 0.74 + jx()]); }
  // each sequence that branched bends the field a little, where and how it branched
  const waves = seqs.map((s, i) => ({ a: s.k < 0 ? 0 : (0.05 + 0.1 * ((s.k % 37) / 37)) * (s.dir || 1), fx: 2 + (i % 4) + R() * 2, fy: 2 + ((i * 7) % 5) + R() * 2, ph: R() * 6.283 }));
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
  const dsep = 0.0145, dtest = dsep * 0.62, step = dtest * 0.45;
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
function observe(mem, cfg) {
  const clues = [];
  if (!cfg.hw && (mem.gpu !== "none" || mem.aud !== "none")) clues.push({ w: 4, t: T[lang].ev.hw });
  // ask each question nine times and take the most common answer
  let flicker = false; const mine = [];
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
    if (mem.dist[i].length && same * 2 >= mem.dist[i].length) mine.push(name);
  });
  if (mine.length) clues.push({ w: 2 * mine.length, t: T[lang].ev.mine(mine.join(", ")) });
  if (flicker) clues.push({ w: 1.5, t: mine.length ? T[lang].ev.noiseRead : T[lang].ev.noiseRare });
  // timing: only when its clock can actually measure
  const clock = cfg.clock ? coarse : fine;
  if (mem.base > 0) {
    const now = speed(mem.L, clock);
    if (now > 0) {
      const slow = [];
      cfg.modes.forEach((m, i) => { if (m === 1 && mem.ns[i] > 0 && perCall(cfg.fns[i], PROBES[i], 1500, clock) > 6 * mem.ns[i]) slow.push(FUNCS[i][0]); });
      if (slow.length) clues.push({ w: 1.5, t: T[lang].ev.slow(slow.join(", ")) });
      if (Math.abs(now / mem.base - 1) < 0.35) clues.push({ w: 1.5, t: T[lang].ev.speed });
    }
  }
  const E = clues.reduce((s, c) => s + c.w, 0);
  return { conf: Math.round(100 / (1 + Math.exp(-(E - 2)))), clues: clues.sort((a, b) => b.w - a.w) };
}

// ------------------------------------------------------------------ drawing
// colours: read through a probe so light-dark() is resolved to a real colour the canvas understands
const probe = document.createElement("i"); probe.style.display = "none"; document.body.append(probe);
const css = (v) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
const fit = (cv) => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); const g = cv.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); return { g, w: r.width, h: r.height }; };

function drawPrint(id, print, shown, ring, sig, colour = "--seal") {
  const { g, w, h } = fit($(id));
  if (!w || !h) return;
  const S = Math.min(w, h) * 0.96, ox = (w - S) / 2, oy = (h - S) / 2;
  const ink = css(colour);
  g.clearRect(0, 0, w, h);
  const cx = ox + S / 2, cy = oy + S / 2, rad = S * 0.45;
  const inner = S * 0.72, ix = cx - inner / 2, iy = cy - inner / 2;
  g.strokeStyle = ink; g.fillStyle = ink; g.lineCap = "round"; g.lineJoin = "round";
  g.lineWidth = Math.max(0.9, inner / 300);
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
}

function drawBranch(seqs, upto) {
  const { g, w, h } = fit($("branch"));
  if (!w || !h) return;
  g.clearRect(0, 0, w, h);
  const idealC = css("--ideal"), ink = css("--ink"), seal = css("--seal"), mute = css("--mute");
  const lab = 44, rowH = h / seqs.length, x0 = lab, x1 = w - 4;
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

// ------------------------------------------------------------------ act 1: the seal
let state = { screen: "seal", phase: "idle", seqs: null, sig: null, print: null, mem: null, t0: 0, raf: 0 };
const DUR = 7000, RING = 900;

async function prepare() {
  const seqs = runSequences(FUNCS.map(([name]) => Math[name]));
  const [aud, gpu] = [await audioTrait(), gpuTrait()];
  const sig = sigOf(seqs, gpu, aud);
  return { seqs, sig, print: makePrint(sig, seqs), gpu, aud, mem: memorise(gpu, aud) };
}

function frame(now) {
  const { seqs, sig, print } = state;
  const t = now - state.t0;
  const f = Math.min(1, t / DUR);
  const upto = Math.floor(f * (N - 1));
  drawBranch(seqs, upto);
  // the print grows as the sequences branch: ridges appear in proportion to time, faster after each branch
  const branchedNow = seqs.filter((s) => s.k >= 0 && s.k <= upto).length;
  const total = Math.max(1, seqs.filter((s) => s.k >= 0).length);
  const grow = Math.min(1, 0.15 * f + 0.85 * (branchedNow / total) * f + (f >= 1 ? 1 : 0));
  drawPrint("print", print, grow, t > DUR ? (t - DUR) / RING : 0, sig);
  showBits(seqs.filter((s) => s.k >= 0 && s.k <= upto).sort((a, b) => b.k - a.k)[0]);
  if (t < DUR + RING) state.raf = requestAnimationFrame(frame);
  else { state.phase = "done"; paint(); }
}

async function start() {
  cancelAnimationFrame(state.raf);
  const again = state.phase === "done";
  state.phase = "run";
  paint();
  $("go").disabled = $("again").disabled = true;
  if (!state.seqs) Object.assign(state, await prepare());
  $("lead").textContent = again ? T[lang].same : T[lang].leadRun;
  $("go").disabled = $("again").disabled = false;
  state.t0 = performance.now();
  state.raf = requestAnimationFrame(frame);
}

// ------------------------------------------------------------------ act 2: the disguise
const dis = { modes: new Array(12).fill(0), hw: false, clock: false, noise: 0, target: null, now: null, obs: null, won: false, timer: 0, tick: 0, seen: false };

function newTarget() {
  const own = state.seqs;
  let best = null;
  for (let tries = 0; tries < 60; tries++) {
    const modes = FUNCS.map(() => (Math.random() < 0.5 ? 1 : 2));
    const seqs = runSequences(FUNCS.map(([name], i) => fnOf(name, modes[i])));
    const differ = seqs.filter((s, i) => !sameSeq(s, own[i])).length;
    if (!best || differ > best.differ) best = { seqs, differ };
    if (differ >= 5) break;
  }
  const sig = sigOf(best.seqs, "hidden", "hidden");
  dis.target = { seqs: best.seqs, sig, print: makePrint(sig, best.seqs) };
}

function compute() {
  const p = (dis.noise / 100) * 0.8;
  const fns = FUNCS.map(([name], i) => noisy(fnOf(name, dis.modes[i]), p));
  const seqs = runSequences(fns);
  const gpu = dis.hw ? "hidden" : state.gpu, aud = dis.hw ? "hidden" : state.aud;
  const sig = sigOf(seqs, gpu, aud);
  const ok = seqs.map((s, i) => sameSeq(s, dis.target.seqs[i]));
  const match = Math.round((100 * (ok.filter(Boolean).length + (dis.hw ? 2 : 0))) / 14);
  dis.now = { seqs, sig, print: makePrint(sig, seqs), ok, match };
  dis.obs = observe(state.mem, { fns, modes: dis.modes, hw: dis.hw, clock: dis.clock });
  dis.won = match === 100 && dis.obs.conf < 20;
  paintDis();
}
const schedule = (ms = 120) => { clearTimeout(dis.timer); dis.timer = setTimeout(compute, ms); };
// noise is fresh on every call, so a noisy disguise never sits still
setInterval(() => { if (state.screen === "dis" && dis.noise > 0 && !document.hidden) compute(); }, 1600);

function paintDis() {
  const t = T[lang], now = dis.now, tg = dis.target;
  if (!now) return;
  drawPrint("mine", now.print, 1, 1, now.sig);
  drawPrint("target", tg.print, 1, 1, tg.sig, "--target");
  $("mineCap").innerHTML = t.mine(now.sig.code);
  $("targetCap").innerHTML = t.target(tg.sig.code);
  $("mLab").textContent = t.match; $("mVal").textContent = `${now.match}%`; $("mBar").style.width = `${now.match}%`;
  const lost = dis.obs.conf < 20;
  $("tLab").textContent = lost ? t.trackLost : t.trackYou(state.sig.code);
  $("tVal").textContent = t.conf(dis.obs.conf); $("tBar").style.width = `${dis.obs.conf}%`;
  const clues = dis.obs.clues.length ? dis.obs.clues : [{ t: t.ev.none }];
  $("why").innerHTML = clues.slice(0, 2).map((c) => `<li>${c.t}</li>`).join("");
  $("win").hidden = !dis.won; $("win").textContent = t.win;
  $("why").hidden = dis.won;
  $("chips").innerHTML = FUNCS.map(([name], i) =>
    `<button type="button" class="chip cut${now.ok[i] ? " ok" : ""}" data-i="${i}" data-mode="${["own", "ideal", "skew"][dis.modes[i]]}" aria-label="${name}: ${t.modes[dis.modes[i]]}"><span class="fn mono">${name}</span><span class="md">${t.modes[dis.modes[i]]}</span>${now.ok[i] ? '<span class="ck">✓</span>' : ""}</button>`).join("");
}

function openSheet(kind) {
  const t = T[lang];
  $("howTitle").textContent = kind === "rules" ? t.rulesTitle : t.about;
  const rules = `<ul>${t.rules.map((r) => `<li>${r}</li>`).join("")}</ul>`;
  $("howBody").innerHTML = kind === "rules" ? rules :
    t.aboutBody.map((p) => `<p>${p}</p>`).join("") + `<h3>${t.rulesTitle}</h3>` + rules + `<p class="credit">${t.aboutNote}<br>${t.credit}</p>`;
  $("howBody").style.display = "grid"; $("howBody").style.gap = "12px";
  $("howClose").textContent = kind === "rules" ? t.close : t.closeAbout;
  $("how").hidden = false;
  $("howClose").focus();
}

function enterDisguise() {
  state.screen = "dis";
  if (!dis.target) newTarget();
  paint();
  compute();
  if (!dis.seen) { dis.seen = true; openSheet("rules"); }
}

// ------------------------------------------------------------------ paint
function paint() {
  const t = T[lang];
  document.documentElement.lang = lang;
  $("sub").textContent = t.sub;
  $("lang").textContent = t.lang;
  $("howBtn").textContent = t.how;
  $("note").textContent = t.note;
  const seal = state.screen === "seal";
  $("sealScreen").hidden = !seal; $("disScreen").hidden = seal;
  if (seal) {
    $("steps").hidden = state.phase !== "idle";
    $("steps").innerHTML = t.steps.map((s, i) => `<li><b>${i + 1}</b>${s}</li>`).join("");
    $("back").hidden = true;
    if (state.phase === "idle") {
      $("lead").textContent = t.lead0; $("stat").textContent = ""; $("bits").innerHTML = "";
      $("again").hidden = true; $("go").textContent = t.start;
      drawPrint("print", { lines: [], cls: 0 }, 0, 0, { code: "" });
      drawBranch(FUNCS.map(([name]) => ({ name, k: -1, ya: new Float32Array(N), yb: new Float32Array(N) })), 0);
    } else if (state.phase === "run") {
      $("again").hidden = true; $("go").textContent = t.start; $("stat").textContent = "";
    } else {
      const { seqs, print, sig } = state;
      const b = seqs.filter((s) => s.k >= 0).sort((a, c) => a.k - c.k);
      $("lead").textContent = t.leadDone;
      $("stat").textContent = `${t.classes[print.cls]} · ${sig.code} · ` + t.stat(b.length, seqs.length, b[0]?.name, b[0]?.k);
      $("again").hidden = false; $("again").textContent = t.again; $("go").textContent = t.next;
      drawBranch(seqs, N - 1);
      drawPrint("print", print, 1, 1, sig);
      showBits(b[0]);
    }
  } else {
    $("back").hidden = false; $("back").textContent = t.back;
    $("again").hidden = true; $("go").textContent = t.newTarget;
    $("legend").textContent = t.legend;
    $("kHw").textContent = t.kHw; $("kClock").textContent = t.kClock; $("kNoise").textContent = t.kNoise;
    paintDis();
  }
}

$("go").addEventListener("click", () => {
  if (state.screen === "dis") { newTarget(); compute(); return; }
  if (state.phase === "done") enterDisguise(); else start();
});
$("again").addEventListener("click", start);
$("back").addEventListener("click", () => { state.screen = "seal"; paint(); });
$("chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  const i = +b.dataset.i; dis.modes[i] = (dis.modes[i] + 1) % 3; schedule(0);
});
$("hw").addEventListener("change", (e) => { dis.hw = e.target.checked; schedule(); });
$("clock").addEventListener("change", (e) => { dis.clock = e.target.checked; schedule(); });
$("noise").addEventListener("input", (e) => { dis.noise = +e.target.value; schedule(200); });
$("howBtn").addEventListener("click", () => openSheet("about"));
$("howClose").addEventListener("click", () => { $("how").hidden = true; });
$("how").addEventListener("click", (e) => { if (e.target.id === "how") $("how").hidden = true; });
addEventListener("keydown", (e) => { if (e.key === "Escape") $("how").hidden = true; });
$("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ja" : "en"; try { localStorage.setItem("ulp.lang", lang); } catch {}
  if (state.screen === "dis" && dis.now) dis.obs = observe(state.mem, { fns: FUNCS.map(([name], i) => noisy(fnOf(name, dis.modes[i]), (dis.noise / 100) * 0.8)), modes: dis.modes, hw: dis.hw, clock: dis.clock });
  paint();
  if (!$("how").hidden) openSheet($("howTitle").textContent === T[lang === "en" ? "ja" : "en"].rulesTitle ? "rules" : "about");
});
const ro = new ResizeObserver(() => { if (state.phase !== "run") paint(); });
ro.observe(document.body);
document.fonts?.ready.then(paint);
paint();

}
