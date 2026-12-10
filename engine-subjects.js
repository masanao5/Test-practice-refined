// ╔══════════════════════════════════════════════════════════════╗
// ║  教科ごとの違い（設計書 第6章）                              ║
// ║  共通エンジンに対して、教科が定義するのは                    ║
// ║  ①項目の形 ②方向 ③出題方式 ④入力の正規化 の4つだけ。       ║
// ╚══════════════════════════════════════════════════════════════╝

// ───────── 漢字：テスト一覧（ページ範囲で指定） ─────────
const SET_DEFS = [
    { id: "3-1",      name: "漢字テスト 3年①",         from: 97,  to: 100 },
    { id: "3-2",      name: "漢字テスト 3年②",         from: 101, to: 103 },
    { id: "3-3",      name: "漢字テスト 3年③",         from: 104, to: 106 },
    { id: "3-4",      name: "漢字テスト 3年④",         from: 107, to: 110 },
    { id: "3-summer", name: "漢字テスト 3年夏休み明け", from: 97,  to: 110 },
    { id: "3-5",      name: "漢字テスト 3年⑤",         from: 111, to: 113 },
    { id: "3-6",      name: "漢字テスト 3年⑥",         from: 114, to: 116 },
    { id: "3-7",      name: "漢字テスト 3年⑦",         from: 117, to: 120 },
    { id: "3-8",      name: "漢字テスト 3年⑧",         from: 121, to: 123 },
    { id: "3-winter", name: "漢字テスト 3年冬休み明け", from: 97,  to: 123 }
];

const MASTER_PAGES = (function () {
    const pages = {};
    let cur = null;
    MASTER_TEXT.split('\n').forEach(function (raw) {
        const line = raw.trim();
        const m = line.match(/^#p\.(\d+)/);
        if (m) { cur = Number(m[1]); pages[cur] = []; return; }
        if (cur !== null && line) pages[cur].push(line);
    });
    return pages;
})();

const PROBLEM_SETS = SET_DEFS.map(function (d) {
    const lines = [];
    for (let p = d.from; p <= d.to; p++) if (MASTER_PAGES[p]) Array.prototype.push.apply(lines, MASTER_PAGES[p]);
    return { id: d.id, name: d.name, data: lines.join('\n') };
});

// ゲスト用のサンプル教材（11.4：ログインなしで体験できるのはサンプルだけ）
const GUEST_SAMPLE_ONLY = true;
const KANJI_SAMPLE_SET = { id: 'sample_kanji', name: '漢字サンプル（体験）', data: [
    '"センセイ"に質問する。 先生', '"ガッコウ"まで歩いて行く。 学校', '"ヤマ"の上に雲がかかる。 山',
    '"カワ"のそばで遊ぶ。 川', '"ヒカリ"が差しこむ。 光', '"ミナト"に船が着く。 港',
    '"ハナ"が咲く季節になる。 花', '"トモダチ"と約束する。 友達', '"ホン"を借りて読む。 本',
    '"ウミ"で泳ぐ。 海', '"アサ"早く起きる。 朝', '"ユキ"が降り積もる。 雪'
].join('\n') };
const ENGLISH_SAMPLE = { id: 'en_sample', title: '英単語サンプル（体験）', version: 1, sample: true, items: [
    [1, 'apple', 'りんご', 'I eat an apple every morning.'], [2, 'book', '本；書物', 'She is reading a book.'],
    [3, 'teacher', '先生；教師', 'Our teacher is kind.'], [4, 'river', '川', 'We swam in the river.'],
    [5, 'mountain', '山', 'The mountain is covered with snow.'], [6, 'window', '窓', 'Please open the window.'],
    [7, 'friend', '友達', 'He is my best friend.'], [8, 'school', '学校', 'I go to school by bike.'],
    [9, 'water', '水', 'Drink more water.'], [10, 'music', '音楽', 'She loves music.'],
    [11, 'winter', '冬', 'It is cold in winter.'], [12, 'garden', '庭', 'They have a large garden.']
].map(function (r) { return { no: r[0], en: r[1], ja: r[2], pos: '', ex: r[3] }; }) };

// 漢字の問題文を読み込む（同じ問題の重複は1つにまとめる）
function parseProblemData(text) {
    const seen = {};
    const out = [];
    text.split('\n')
        .map(function (line) { return line.trim().replace(/[“”]/g, '"'); })
        .filter(function (line) { return line.length > 0 && line.indexOf('//') !== 0 && line.indexOf('#') !== 0; })
        .forEach(function (line) {
            let q = '', a = '';
            if (line.indexOf('\t') >= 0) {
                const p = line.split('\t'); q = p[0].trim(); a = (p[1] || '').trim();
            } else if (line.indexOf(',') >= 0) {
                const p = line.split(','); q = p[0].trim(); a = (p[1] || '').trim();
            } else {
                const m = line.match(/^(.+)[\s　]+(\S+)$/);
                if (m) { q = m[1].trim(); a = m[2].trim(); }
                else { q = line.trim(); a = '？'; }
            }
            const key = hashStr(q + '|' + a);
            if (seen[key]) return;
            seen[key] = true;
            out.push({ key: key, q: q, a: a });
        });
    return out;
}

function splitQuotes(text) {
    const segs = [];
    const re = /"([^"]+)"/g;
    let last = 0, m;
    while ((m = re.exec(text)) !== null) {
        if (m.index > last) segs.push({ t: text.slice(last, m.index) });
        segs.push({ t: m[1], hl: true });
        last = m.index + m[0].length;
    }
    if (last < text.length) segs.push({ t: text.slice(last) });
    return segs.length ? segs : [{ t: text }];
}

// ───────── 英単語：取込・選択肢の事前生成（6.2） ─────────
function parseCsvLine(line, delim) {
    const out = [];
    let cur = '', q = false;
    for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (q) {
            if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; }
            else cur += c;
        } else if (c === '"' && cur === '') q = true;
        else if (c === delim) { out.push(cur); cur = ''; }
        else cur += c;
    }
    out.push(cur);
    return out;
}

// 列：語番号・見出し語・（品詞）・意味・（例文）。列数を検査し、崩れた行は取り込まずに報告する。
function parseEnglishCsv(text) {
    const lines = String(text || '').replace(/^﻿/, '').split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
    const errors = [], rows = [], seen = {};
    if (lines.length === 0) return { rows: rows, errors: [{ line: 0, msg: 'データがありません' }], total: 0 };
    const delim = lines[0].indexOf('\t') >= 0 ? '\t' : ',';
    let map = null, start = 0;
    const first = parseCsvLine(lines[0], delim).map(function (s) { return s.trim(); });
    if (!/^\d+$/.test(first[0])) {
        map = {};
        first.forEach(function (h, i) {
            const k = h.toLowerCase();
            if (/^(no|番号|語番号|id)$/.test(k)) map.no = i;
            else if (/^(en|英語|word|見出し語|見出し|英単語)$/.test(k)) map.en = i;
            else if (/^(pos|品詞)$/.test(k)) map.pos = i;
            else if (/^(ja|意味|日本語|訳)$/.test(k)) map.ja = i;
            else if (/^(ex|例文|example)$/.test(k)) map.ex = i;
        });
        if (map.no === undefined || map.en === undefined || map.ja === undefined) {
            return { rows: rows, errors: [{ line: 1, msg: '見出し行に no・en・ja の列が必要です' }], total: lines.length - 1 };
        }
        start = 1;
    }
    for (let i = start; i < lines.length; i++) {
        const c = parseCsvLine(lines[i], delim).map(function (s) { return s.trim(); });
        let no, en, ja, pos = '', ex = '';
        if (map) {
            if (c.length !== first.length) { errors.push({ line: i + 1, msg: '列数が見出し行（' + first.length + '列）と合いません（' + c.length + '列）' }); continue; }
            no = c[map.no]; en = c[map.en]; ja = c[map.ja];
            if (map.pos !== undefined) pos = c[map.pos] || '';
            if (map.ex !== undefined) ex = c[map.ex] || '';
        } else if (c.length === 3) { no = c[0]; en = c[1]; ja = c[2]; }
        else if (c.length === 4) { no = c[0]; en = c[1]; pos = c[2]; ja = c[3]; }
        else if (c.length === 5) { no = c[0]; en = c[1]; pos = c[2]; ja = c[3]; ex = c[4]; }
        else { errors.push({ line: i + 1, msg: '列数が ' + c.length + ' です（3〜5列）' }); continue; }
        if (!/^\d+$/.test(no || '') || Number(no) < 1 || Number(no) > 99999) { errors.push({ line: i + 1, msg: '語番号が数字ではありません' }); continue; }
        if (!en || en.length > 60) { errors.push({ line: i + 1, msg: '見出し語が空か長すぎます' }); continue; }
        if (!ja || ja.length > 300) { errors.push({ line: i + 1, msg: '意味が空か長すぎます' }); continue; }
        no = Number(no);
        if (seen[no]) { errors.push({ line: i + 1, msg: '語番号 ' + no + ' が重複しています' }); continue; }
        seen[no] = true;
        rows.push({ no: no, en: en, ja: ja, pos: pos, ex: ex });
    }
    if (rows.length > 5000) { rows.length = 5000; errors.push({ line: 0, msg: '5000語を超える分は取り込みません' }); }
    rows.sort(function (a, b) { return a.no - b.no; });
    return { rows: rows, errors: errors, total: lines.length - start };
}

// 取込前の差分確認（8.4：照合キーは語番号）
function diffMaterial(oldItems, rows) {
    const oldMap = {};
    (oldItems || []).forEach(function (it) { oldMap[it.no] = it; });
    const newMap = {};
    rows.forEach(function (r) { newMap[r.no] = r; });
    const added = [], changed = [], removed = [];
    let same = 0;
    rows.forEach(function (r) {
        const o = oldMap[r.no];
        if (!o) added.push(r);
        else if (o.en !== r.en || o.ja !== r.ja) changed.push({ no: r.no, before: o, after: r });
        else same++;
    });
    (oldItems || []).forEach(function (o) { if (!newMap[o.no]) removed.push(o); });
    return { added: added, changed: changed, removed: removed, same: same };
}

// 意味の分解：「；」で区切り、( )・【 】・～ を除いた形も作る
function jaSegments(ja) { return String(ja).split(/[；;]/).map(function (s) { return s.trim(); }).filter(Boolean); }
function jaShort(ja) { return jaSegments(ja).slice(0, 2).join('；'); }
function jaVariants(ja) {
    const out = [];
    jaSegments(ja).forEach(function (seg) {
        const t = seg.replace(/【[^】]*】/g, '').replace(/[（(][^）)]*[）)]/g, '').replace(/[〈<][^〉>]*[〉>]/g, '').replace(/[～〜~]/g, '').trim();
        if (!t) return;
        t.split(/[，,、]/).forEach(function (p) { p = p.trim(); if (p) out.push(p); });
    });
    return out;
}
function jaForms(v) {
    const set = {};
    const add = function (x) { x = normJa(x); if (x) set[x] = 1; };
    add(v);
    let w = v.replace(/^[をにがのとへで]+/, ''); add(w);
    w = w.replace(/(をする|する)$/, ''); add(w);
    w = w.replace(/[をに]$/, ''); add(w);
    return Object.keys(set);
}
function enForms(en) {
    const set = {};
    const add = function (x) { x = normEn(x); if (x) set[x] = 1; };
    add(en);
    add(String(en).replace(/[（(][^）)]*[）)]/g, ''));
    String(en).split('/').forEach(add);
    return Object.keys(set);
}
// 日本語の意味から、おおまかな品詞を推測（CSVに品詞列がないとき、選択肢の絞り込みに使う）
function guessPos(ja) {
    const first = (jaSegments(ja)[0] || '').replace(/^【[^】]*】/, '');
    if (/^[をにがと]/.test(first) || /(する|させる|れる)$/.test(first)) return 'v';
    if (/(な|的な|の|い|である)$/.test(first)) return 'adj';
    if (/(に|く|も)$/.test(first)) return 'adv';
    return 'n';
}
function normPos(p, ja) {
    p = String(p || '').trim().toLowerCase();
    if (!p) return guessPos(ja);
    if (/^(v|動|vt|vi)/.test(p)) return 'v';
    if (/^(a|形)/.test(p) && !/^adv/.test(p)) return 'adj';
    if (/^(adv|副)/.test(p)) return 'adv';
    if (/^(n|名)/.test(p)) return 'n';
    return p.slice(0, 3);
}

// 各語について、候補を「類似度の高い順」に最大64語、項目IDの配列として保存する。
// 同品詞・近い綴り・近い長さを優先し、同じ意味の語（同義語）は含めない。
function buildDistractors(items, onProgress) {
    const n = items.length;
    const meta = new Array(n);
    const inv = {};
    for (let i = 0; i < n; i++) {
        const it = items[i];
        const w = it.en.toLowerCase().replace(/[^a-z]/g, '');
        const bg = [], seenBg = {};
        for (let k = 0; k + 1 < w.length; k++) {
            const b = w.charCodeAt(k) * 128 + w.charCodeAt(k + 1);
            if (!seenBg[b]) { seenBg[b] = 1; bg.push(b); }
        }
        const stems = jaVariants(it.ja).map(function (v) { return v.replace(/^[をにがのとへで]+/, '').replace(/(をする|する)$/, ''); }).filter(function (s) { return s.length >= 2; });
        meta[i] = { w: w, bg: bg, pos: normPos(it.pos, it.ja), len: w.length, stems: stems, en: it.en.toLowerCase() };
        bg.forEach(function (b) { (inv[b] || (inv[b] = [])).push(i); });
    }
    const synonymous = function (a, b) {
        for (let x = 0; x < a.stems.length; x++) for (let y = 0; y < b.stems.length; y++) {
            const s = a.stems[x], t = b.stems[y];
            if (s === t) return true;
            if (Math.min(s.length, t.length) >= 3 && (s.indexOf(t) >= 0 || t.indexOf(s) >= 0)) return true;
        }
        return false;
    };
    const cnt = new Int16Array(n);
    const byPos = {};
    meta.forEach(function (m, i) { (byPos[m.pos] || (byPos[m.pos] = [])).push(i); });
    for (let i = 0; i < n; i++) {
        const a = meta[i];
        const touched = [];
        for (let k = 0; k < a.bg.length; k++) {
            const lst = inv[a.bg[k]];
            for (let t = 0; t < lst.length; t++) {
                const j = lst[t];
                if (j === i) continue;
                if (cnt[j] === 0) touched.push(j);
                cnt[j]++;
            }
        }
        const scored = [];
        for (let t = 0; t < touched.length; t++) {
            const j = touched[t], b = meta[j];
            const dice = 2 * cnt[j] / (a.bg.length + b.bg.length || 1);
            let s = dice;
            if (a.pos === b.pos) s += 0.3;
            s += 0.2 * (1 - Math.min(1, Math.abs(a.len - b.len) / 6));
            if (a.w[0] === b.w[0]) s += 0.1;
            if (a.w.slice(-2) === b.w.slice(-2)) s += 0.15;
            scored.push([s, j]);
            cnt[j] = 0;
        }
        scored.sort(function (x, y) { return y[0] - x[0]; });
        const out = [];
        for (let t = 0; t < scored.length && out.length < 64; t++) {
            const j = scored[t][1], b = meta[j];
            if (b.en === a.en || synonymous(a, b)) continue;
            out.push(items[j].no);
        }
        if (out.length < 12) {       // 綴りの近い語が少ない語は、同品詞から長さの近い語で補う
            const pool = (byPos[a.pos] || []).slice().sort(function (x, y) { return Math.abs(meta[x].len - a.len) - Math.abs(meta[y].len - a.len) || x - y; });
            for (let t = 0; t < pool.length && out.length < 24; t++) {
                const j = pool[t];
                if (j === i || out.indexOf(items[j].no) >= 0) continue;
                if (meta[j].en === a.en || synonymous(a, meta[j])) continue;
                out.push(items[j].no);
            }
        }
        items[i].dist = out;
        if (onProgress && i % 200 === 199) onProgress(i + 1, n);
    }
    return items;
}

function englishRowId(matId, no) { return matId + '_r' + pad2(Math.ceil(no / 100)); }

function prepareEnglishMaterial(mat) {
    mat.byNo = {};
    mat.items.forEach(function (it) { mat.byNo[it.no] = it; });
    return mat;
}

// 6択（候補が5語に満たなければ4択）を作る。候補は上位ほど選ばれやすい。
function makeChoices(correctText, candidates, rng, want) {
    const texts = {}; texts[correctText] = 1;
    const opts = [];
    const pool = candidates.map(function (c, i) { return { t: c, w: 1 / (i + 4) }; });
    while (opts.length < want - 1 && pool.length) {
        const idx = pickIndexWeighted(pool.map(function (p) { return p.w; }), rng);
        const p = pool.splice(idx, 1)[0];
        if (texts[p.t]) continue;
        texts[p.t] = 1;
        opts.push(p.t);
    }
    const n = opts.length >= want - 1 ? want - 1 : (opts.length >= 3 ? 3 : opts.length);
    const all = [{ id: 'c0', text: correctText, correct: true }];
    for (let i = 0; i < n; i++) all.push({ id: 'c' + (i + 1), text: opts[i], correct: false });
    return shuffleArray(all, rng);
}

// ───────── 自作テスト（6.5） ─────────
function parseCustomText(text) {
    const lines = String(text || '').replace(/^﻿/, '').split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
    const errors = [], items = [], seen = {};
    if (!lines.length) return { items: items, errors: [{ line: 0, msg: 'データがありません' }] };
    const delim = lines[0].indexOf('\t') >= 0 ? '\t' : ',';
    let start = 0;
    if (/^(問題|question)$/i.test(parseCsvLine(lines[0], delim)[0].trim())) start = 1;
    for (let i = start; i < lines.length; i++) {
        const c = parseCsvLine(lines[i], delim).map(function (s) { return s.trim(); });
        if (c.length < 2 || !c[0] || !c[1]) { errors.push({ line: i + 1, msg: '「問題」と「答え」の2列が必要です' }); continue; }
        if (c[0].length > 200 || c[1].length > 200) { errors.push({ line: i + 1, msg: '長すぎます（200文字まで）' }); continue; }
        let key;
        const fid = (c[3] || '').toLowerCase();
        if (fid) key = /^[0-9a-z]{1,15}$/.test(fid) ? 'f' + fid : hashStr('id|' + fid);
        else key = hashStr(c[0] + '|' + c[1]);
        if (seen[key]) { errors.push({ line: i + 1, msg: '同じ問題が重複しています' }); continue; }
        seen[key] = true;
        items.push({ key: key, q: c[0], a: c[1], unit: c[2] || '' });
    }
    if (items.length > 2000) { items.length = 2000; errors.push({ line: 0, msg: '2000問を超える分は取り込みません' }); }
    return { items: items, errors: errors };
}

// ───────── 数学（6.4）：式のひな形と変数の範囲から、毎回新しい問題を作る ─────────
const MATH_FUNCS = {
    gcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = b; b = a % b; a = t; } return a; },
    lcm: function (a, b) { return a === 0 || b === 0 ? 0 : Math.abs(a * b) / MATH_FUNCS.gcd(a, b); },
    fact: function (n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; },
    perm: function (n, r) { let v = 1; for (let i = 0; i < r; i++) v *= (n - i); return v; },
    comb: function (n, r) { return MATH_FUNCS.perm(n, r) / MATH_FUNCS.fact(r); },
    abs: Math.abs, max: Math.max, min: Math.min, floor: Math.floor, ceil: Math.ceil
};
// 文字列の式を、eval を使わずに計算する（教材データを実行しないため）
function evalExpr(src, env) {
    const toks = String(src).match(/\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*|[-+*/%^(),]/g) || [];
    let p = 0;
    const peek = function () { return toks[p]; };
    const next = function () { return toks[p++]; };
    function parseExpr() {
        let v = parseTerm();
        while (peek() === '+' || peek() === '-') { const op = next(); const r = parseTerm(); v = op === '+' ? v + r : v - r; }
        return v;
    }
    function parseTerm() {
        let v = parseUnary();
        while (peek() === '*' || peek() === '/' || peek() === '%') {
            const op = next(); const r = parseUnary();
            v = op === '*' ? v * r : (op === '/' ? v / r : v % r);
        }
        return v;
    }
    function parseUnary() {
        if (peek() === '-') { next(); return -parseUnary(); }
        if (peek() === '+') { next(); return parseUnary(); }
        return parsePow();
    }
    function parsePow() {
        const b = parseAtom();
        if (peek() === '^') { next(); return Math.pow(b, parseUnary()); }
        return b;
    }
    function parseAtom() {
        const t = next();
        if (t === undefined) throw new Error('式が途中で終わっています');
        if (t === '(') { const v = parseExpr(); if (next() !== ')') throw new Error('かっこが閉じていません'); return v; }
        if (/^\d/.test(t)) return parseFloat(t);
        if (/^[A-Za-z_]/.test(t)) {
            if (peek() === '(') {
                next();
                const args = [];
                if (peek() !== ')') { args.push(parseExpr()); while (peek() === ',') { next(); args.push(parseExpr()); } }
                if (next() !== ')') throw new Error('かっこが閉じていません');
                const f = MATH_FUNCS[t];
                if (!f) throw new Error('未定義の関数: ' + t);
                return f.apply(null, args);
            }
            if (!Object.prototype.hasOwnProperty.call(env, t)) throw new Error('未定義の変数: ' + t);
            return env[t];
        }
        throw new Error('不正な記号: ' + t);
    }
    const v = parseExpr();
    if (p < toks.length) throw new Error('式の最後に余りがあります');
    return v;
}
function fmtNum(v) {
    const s = Number.isInteger(v) ? String(v) : String(parseFloat(v.toFixed(4)));
    return s.replace('-', '−');
}
function fmtFrac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    if (d === 1) return fmtNum(n);
    return (n < 0 ? '−' : '') + Math.abs(n) + '/' + d;
}
// {式} / {+式}（符号つき・前後に空白） / {%分子,分母}（分数）
function evalPlaceholder(inner, env) {
    inner = inner.trim();
    if (inner[0] === '%') {
        const parts = inner.slice(1).split(',');
        const n = evalExpr(parts[0], env), d = evalExpr(parts[1], env);
        return { value: n / d, text: fmtFrac(n, d) };
    }
    if (inner[0] === '+') {
        const v = evalExpr(inner.slice(1), env);
        return { value: v, text: (v < 0 ? '− ' : '+ ') + fmtNum(Math.abs(v)).replace('−', '') };
    }
    const v = evalExpr(inner, env);
    return { value: v, text: fmtNum(v) };
}
function renderTpl(tpl, env) {
    return String(tpl).replace(/\{([^{}]+)\}/g, function (m, inner) { return evalPlaceholder(inner, env).text; });
}
function tplValue(tpl, env) {
    const m = /^\{([^{}]+)\}$/.exec(tpl);
    return m ? evalPlaceholder(m[1], env).value : NaN;
}

// 数学の分野（まとめて選べる）。式のひな形ごとに groups で所属を指定する。分野を足すときはここに1行足すだけ。
const MATH_GROUPS = [
    { id: 'chu', name: '中学数学' },
    { id: '1a', name: '数学1A' },
    { id: '2b', name: '数学2B' },
    { id: '3c', name: '数学3C' }
];
const MATH_TEMPLATES = [
    { id: 'mlina', groups: ['chu'], name: '一次方程式（ax＋b＝c）', kind: 'num',
      vars: { x: [-9, 9], a: [2, 9], b: [-9, 9, 'nz'] }, derived: { c: 'a*x+b' },
      q: '{a}x {+b} = {c} のとき、x の値は？', val: 'x', ans: '{x}', ansLabel: 'x =',
      wrong: ['{-x}', '{x+1}', '{x-1}', '{(c+b)/a}'] },
    { id: 'mlinb', groups: ['chu'], name: '一次方程式（ax＋b＝cx＋d）', kind: 'num',
      vars: { x: [-8, 8], a: [2, 9], c: [1, 8], b: [-9, 9, 'nz'] }, derived: { d: 'a*x+b-c*x' }, where: ['a-c', 'd'],
      q: '{a}x {+b} = {c}x {+d} のとき、x の値は？', val: 'x', ans: '{x}', ansLabel: 'x =',
      wrong: ['{-x}', '{x+1}', '{x-1}', '{(d+b)/(a-c)}'] },
    { id: 'mneg', groups: ['chu'], name: '正負の数の計算', kind: 'num',
      vars: { a: [2, 9], b: [2, 9], c: [1, 20] },
      q: '(−{a}) × {b} {+c} ＝ ？', val: '-a*b+c', ans: '{-a*b+c}', ansLabel: '',
      wrong: ['{a*b+c}', '{-a*b-c}', '{-a*b+c+1}', '{-a*b+c-1}'] },
    { id: 'mfrac', groups: ['chu'], name: '分数のたし算', kind: 'num',
      vars: { a: [1, 5], b: [2, 8], c: [1, 5], d: [2, 8] }, where: ['b-d'],
      derived: { n: 'a*d+c*b', m: 'b*d', g: 'gcd(n,m)', pn: 'n/g', pm: 'm/g' },
      q: '{a}/{b} + {c}/{d} ＝ ？（約分して答える）', val: 'n/m', ans: '{%pn,pm}', ansLabel: '',
      wrong: ['{%a+c,b+d}', '{%a*c,b*d}', '{%n,b+d}', '{%pn+1,pm}'] },
    { id: 'mfac', groups: ['chu', '1a'], name: '因数分解（x²＋px＋q）', kind: 'expr',
      vars: { r: [-9, 9, 'nz'], t: [-9, 9, 'nz'] }, derived: { s: 'r+t', p: 'r*t' }, where: ['s', 'abs(s)-1'],
      q: 'x² {+s}x {+p} を因数分解せよ', ans: '(x {+r})(x {+t})',
      wrong: ['(x {+-r})(x {+-t})', '(x {+r})(x {+-t})', '(x {+s})(x {+p})'] },
    { id: 'mexp', groups: ['chu', '1a'], name: '展開（(x＋a)(x＋b)）', kind: 'expr',
      vars: { a: [-9, 9, 'nz'], b: [-9, 9, 'nz'] }, derived: { s: 'a+b', p: 'a*b' }, where: ['s', 'abs(s)-1'],
      q: '(x {+a})(x {+b}) を展開せよ', ans: 'x² {+s}x {+p}',
      wrong: ['x² {+s}x {+-p}', 'x² {+-s}x {+p}', 'x² {+-s}x {+-p}'] },
    { id: 'msqrt', groups: ['1a'], name: '平方根の簡単化', kind: 'expr',
      vars: { k: [2, 9], m: ['list', 2, 3, 5, 6, 7] },
      q: '√{k*k*m} を簡単にせよ', ans: '{k}√{m}',
      wrong: ['{m}√{k}', '{k*k}√{m}', '{k}√{k*m}', '{k*m}'] },
    { id: 'mquad', groups: ['1a'], name: '二次方程式の解', kind: 'num',
      vars: { r: [-9, 9, 'nz'], t: [-9, 9, 'nz'] }, derived: { s: '-(r+t)', p: 'r*t' }, where: ['r-t', 'r+t'],
      q: 'x² {+s}x {+p} = 0 の解のうち大きい方は？', val: 'max(r,t)', ans: '{max(r,t)}', ansLabel: 'x =',
      wrong: ['{min(r,t)}', '{-max(r,t)}', '{r+t}', '{max(r,t)+1}'] },
    { id: 'mdisc', groups: ['1a'], name: '判別式の値', kind: 'num',
      vars: { a: [1, 5], b: [-9, 9, 'nz'], c: [-9, 9, 'nz'] },
      q: '{a}x² {+b}x {+c} = 0 の判別式 D の値は？', val: 'b*b-4*a*c', ans: '{b*b-4*a*c}', ansLabel: 'D =',
      wrong: ['{b*b+4*a*c}', '{b*b-2*a*c}', '{4*a*c-b*b}', '{b-4*a*c}'] },
    { id: 'mcomb', groups: ['1a'], name: '組合せの数', kind: 'num',
      vars: { n: [5, 9], r: [2, 4] }, where: ['n-r-1'],
      q: '{n}個から{r}個を選ぶ組合せの数は？', val: 'comb(n,r)', ans: '{comb(n,r)}', ansLabel: '',
      wrong: ['{perm(n,r)}', '{comb(n,r)+n}', '{comb(n+1,r)}', '{comb(n,r-1)}'] },
    { id: 'mlog', groups: ['2b'], name: '対数の値', kind: 'num',
      vars: { b: [2, 5], k: [2, 5] }, derived: { x: 'b^k' },
      q: '底を {b} とする {x} の対数（log {x}）の値は？', val: 'k', ans: '{k}', ansLabel: '',
      wrong: ['{k+1}', '{k-1}', '{x/b}', '{b}'] },
    { id: 'mseq', groups: ['2b'], name: '等差数列の第n項', kind: 'num',
      vars: { a: [-5, 10], d: [2, 7], n: [6, 15] },
      q: '初項 {a}、公差 {d} の等差数列の第{n}項は？', val: 'a+(n-1)*d', ans: '{a+(n-1)*d}', ansLabel: '',
      wrong: ['{a+n*d}', '{a+(n-2)*d}', '{a*(n-1)+d}', '{a+(n-1)*d+d}'] },
    { id: 'mdiff', groups: ['2b'], name: '微分係数', kind: 'num',
      vars: { a: [1, 5], b: [-9, 9, 'nz'], c: [-9, 9, 'nz'], p: [-4, 4, 'nz'] },
      q: 'f(x) = {a}x² {+b}x {+c} のとき、f′({p}) の値は？', val: '2*a*p+b', ans: '{2*a*p+b}', ansLabel: '',
      wrong: ['{a*p*p+b*p+c}', '{a*p+b}', '{2*a*p-b}', '{2*a*p+c}'] },
    { id: 'mvec', groups: ['3c'], name: 'ベクトルの内積', kind: 'num',
      vars: { a: [-5, 5, 'nz'], b: [-5, 5, 'nz'], c: [-5, 5, 'nz'], d: [-5, 5, 'nz'] },
      q: 'ベクトル ({a}, {b}) と ({c}, {d}) の内積は？', val: 'a*c+b*d', ans: '{a*c+b*d}', ansLabel: '',
      wrong: ['{a*d+b*c}', '{a*c-b*d}', '{a*d-b*c}', '{a+b+c+d}'] },
    { id: 'mcplx', groups: ['3c'], name: '複素数の積', kind: 'expr',
      vars: { a: [1, 5], b: [-5, 5, 'nz'], c: [1, 5], d: [-5, 5, 'nz'] }, derived: { re: 'a*c-b*d', im: 'a*d+b*c' }, where: ['im', 're'],
      q: '({a} {+b}i)({c} {+d}i) を a＋bi の形で表せ', ans: '{re} {+im}i',
      wrong: ['{a*c+b*d} {+im}i', '{re} {+-im}i', '{a*c-b*d} {+a*d-b*c}i'] }
];

function canonExpr(s) {
    const t = String(s).replace(/\s+/g, '');
    const m = /^\((.+)\)\((.+)\)$/.exec(t);
    return m ? [m[1], m[2]].sort().join('|') : t;
}

// 種（seed）から同じ問題を再現できる（誤答した問題を再出題で同じ形にするため）
function genMath(tpl, seed) {
    const rng = mulberry32(seed || 1);
    let env = null;
    for (let attempt = 0; attempt < 300 && !env; attempt++) {
        const e = {};
        Object.keys(tpl.vars).forEach(function (k) {
            const spec = tpl.vars[k];
            if (spec[0] === 'list') { e[k] = spec[1 + Math.floor(rng() * (spec.length - 1))]; return; }
            let v = randInt(spec[0], spec[1], rng);
            let guard = 0;
            while (spec[2] === 'nz' && v === 0 && guard++ < 50) v = randInt(spec[0], spec[1], rng);
            e[k] = v;
        });
        Object.keys(tpl.derived || {}).forEach(function (k) { e[k] = evalExpr(tpl.derived[k], e); });
        let ok = true;
        (tpl.where || []).forEach(function (w) { if (Math.abs(evalExpr(w, e)) < 1e-9) ok = false; });
        if (ok) env = e;
    }
    if (!env) throw new Error('問題を作れませんでした: ' + tpl.id);
    const q = renderTpl(tpl.q, env);
    const ansText = renderTpl(tpl.ans, env);
    const val = tpl.kind === 'num' ? evalExpr(tpl.val, env) : NaN;
    const correctInt = tpl.kind === 'num' && Number.isInteger(val);
    const seen = {}; seen[tpl.kind === 'expr' ? canonExpr(ansText) : ansText] = 1;
    const wrongs = [];
    const addWrong = function (txt, v) {
        const key = tpl.kind === 'expr' ? canonExpr(txt) : txt;
        if (seen[key]) return;
        if (tpl.kind === 'num') {
            if (!isFinite(v) || Math.abs(v - val) < 1e-9) return;
            if (correctInt && !Number.isInteger(v)) return;
        }
        seen[key] = 1; wrongs.push(txt);
    };
    tpl.wrong.forEach(function (w) {
        try {
            const r = tpl.kind === 'num' ? evalPlaceholder(w.slice(1, -1), env) : { text: renderTpl(w, env), value: NaN };
            addWrong(r.text, r.value);
        } catch (e) { /* 計算できない誤りの候補は使わない */ }
    });
    if (tpl.kind === 'num') {                      // ±1 などで補う
        [1, -1, 2, -2, 3].forEach(function (d) {
            if (wrongs.length < 3) { const v = val + d; addWrong(correctInt ? fmtNum(v) : fmtNum(v), v); }
        });
    }
    return { q: q, answer: (tpl.ansLabel ? tpl.ansLabel + ' ' : '') + ansText, ansText: ansText, val: val, wrongs: wrongs.slice(0, 3), kind: tpl.kind };
}

// ───────── 教科の定義（出題方式の違いはここだけ） ─────────
function allowInputOf(ctx) { return !ctx.settings || ctx.settings.allowInput !== false; }

const SUBJECTS = {
    kanji: {
        id: 'kanji', label: '漢字', leveled: false, hand: 'default',
        dirs: [{ id: 0, label: '書き' }, { id: 1, label: '読み' }],
        formOf: function (item, dir, ds, ctx) {
            if (dir === 1) return 'input';                         // 読みは入力式
            return ctx.settings && ctx.settings.enableInput ? 'input' : 'write';   // 書きは書き込み型（手書き＋自己採点）
        },
        make: function (item, dir, ds, ctx) {
            let q = item.q, a = item.a;
            if (dir === 1) {
                const m = q.match(/"([^"]+)"/);
                if (m) { q = q.replace(/"([^"]+)"/, '"' + a + '"'); a = m[1]; }
                else { const t = q; q = a; a = t; }
            }
            const form = this.formOf(item, dir, ds, ctx);
            return { form: form, prompt: q, segs: splitQuotes(q), answer: a,
                     speak: { text: a, lang: 'ja-JP' }, dirLabel: dir === 1 ? '読み' : '書き',
                     hint: dir === 1 ? '読みを入力（ひらがな・カタカナどちらでも）' : (form === 'input' ? '漢字を入力' : '') };
        },
        judge: function (q, input, dir) {
            return dir === 1 ? normKana(input) === normKana(q.answer) && normKana(input) !== '' : normText(input) === normText(q.answer);
        }
    },

    english: {
        id: 'english', label: '英単語', leveled: true,
        dirs: [{ id: 0, label: '英→日' }, { id: 1, label: '日→英' }],
        hand: 'option',                                            // 手書きで答える設定にできる（自己採点）
        formOf: function (item, dir, ds, ctx) {
            if (ctx.hand) return 'write';
            return effectiveLevel(ds, allowInputOf(ctx)) >= 2 ? 'input' : 'choice';
        },
        make: function (item, dir, ds, ctx, seed) {
            const mat = ctx.english;
            const form = this.formOf(item, dir, ds, ctx);
            const rng = mulberry32(seed || newSeed());
            const prompt = dir === 0 ? item.en : item.ja;
            const answer = dir === 0 ? item.ja : item.en;
            const q = { form: form, prompt: prompt, segs: [{ t: prompt }], answer: answer, note: item.ex || '',
                        speak: { text: item.en, lang: 'en-US' }, speakOnPrompt: dir === 0, dirLabel: dir === 0 ? '英→日' : '日→英',
                        hint: form === 'input' ? (dir === 0 ? '意味を日本語で入力' : '英単語を入力') : '' };
            if (form === 'choice') {
                const correctText = dir === 0 ? jaShort(item.ja) : item.en;
                const cands = [];
                (item.dist || []).forEach(function (no) {
                    const it = mat.byNo[no];
                    if (it) cands.push(dir === 0 ? jaShort(it.ja) : it.en);
                });
                q.choices = makeChoices(correctText, cands, rng, 6);
                q.choiceCorrectText = correctText;
            } else {
                q.accepts = dir === 0 ? [].concat.apply([], jaVariants(item.ja).map(jaForms)) : enForms(item.en);
            }
            return q;
        },
        judge: function (q, input, dir) {
            const t = dir === 0 ? normJa(input) : normEn(input);
            return t !== '' && q.accepts.indexOf(t) >= 0;
        }
    },

    custom: {
        id: 'custom', label: '自作テスト', leveled: true, hand: 'option',
        dirs: [{ id: 0, label: '問題→答え' }, { id: 1, label: '答え→問題' }],
        formOf: function (item, dir, ds, ctx) {
            if (ctx.hand) return 'write';
            const n = ctx.itemCount || 0;
            if (n < 4) return 'input';                              // 6.5 項目が少ないときは入力式に切り替え
            return effectiveLevel(ds, allowInputOf(ctx)) >= 2 ? 'input' : 'choice';
        },
        make: function (item, dir, ds, ctx, seed) {
            const form = this.formOf(item, dir, ds, ctx);
            const rng = mulberry32(seed || newSeed());
            const prompt = dir === 0 ? item.q : item.a;
            const answer = dir === 0 ? item.a : item.q;
            const q = { form: form, prompt: prompt, segs: [{ t: prompt }], answer: answer, note: '', speak: null,
                        dirLabel: dir === 0 ? '問題→答え' : '答え→問題', hint: form === 'input' ? '答えを入力' : '' };
            if (form === 'choice') {
                const others = ctx.items.filter(function (o) { return o.key !== item.key; });
                const want = ctx.itemCount >= 6 ? 6 : 4;
                const texts = shuffleArray(others.map(function (o) { return dir === 0 ? o.a : o.q; }), rng);
                const uniq = [], seen = {}; seen[answer] = 1;
                texts.forEach(function (t) { if (!seen[t]) { seen[t] = 1; uniq.push(t); } });
                // 長さの近いものを優先して並べる
                uniq.sort(function (x, y) { return Math.abs(x.length - answer.length) - Math.abs(y.length - answer.length); });
                q.choices = makeChoices(answer, uniq.slice(0, 40), rng, want);
                if (q.choices.length < 3) { q.form = 'input'; q.accepts = [normText(answer)]; delete q.choices; }
            } else { q.accepts = [normText(answer)]; }
            return q;
        },
        judge: function (q, input) { const t = normText(input); return t !== '' && q.accepts.indexOf(t) >= 0; }
    },

    math: {
        id: 'math', label: '数学（計算）', leveled: true, scratch: true,      // 計算用の手書きメモを出せる
        dirs: [{ id: 0, label: '計算' }],
        formOf: function (item, dir, ds, ctx) {
            if (item.tpl.kind === 'expr') return 'choice';          // 式を答える型は選択肢のみ
            return effectiveLevel(ds, allowInputOf(ctx)) >= 2 ? 'input' : 'choice';
        },
        make: function (item, dir, ds, ctx, seed) {
            const g = genMath(item.tpl, seed);
            const form = this.formOf(item, dir, ds, ctx);
            const q = { form: form, prompt: g.q, segs: [{ t: g.q }], answer: g.answer, note: '', speak: null,
                        dirLabel: item.tpl.name, val: g.val, mathKind: g.kind,
                        hint: form === 'input' ? '整数・小数・分数（例 3/4）で入力' : '' };
            if (form === 'choice') {
                const rng = mulberry32((seed || 1) ^ 0x9e3779b9);
                const all = [{ id: 'c0', text: g.ansText, correct: true }];
                g.wrongs.forEach(function (w, i) { all.push({ id: 'c' + (i + 1), text: w, correct: false }); });
                q.choices = shuffleArray(all, rng);
            }
            return q;
        },
        judge: function (q, input) {
            const v = parseNumber(input);
            return isFinite(v) && Math.abs(v - q.val) < 1e-6 * Math.max(1, Math.abs(q.val));
        }
    }
};

// 設定画面の保存ファイル用などの表示名
function rowLabel(rowId) {
    let m;
    if ((m = /^(.+)_r(\d+)$/.exec(rowId))) { const k = Number(m[2]); return '英単語 ' + ((k - 1) * 100 + 1) + '〜' + (k * 100); }
    if (rowId === 'math_basic') return '数学（計算）';
    if (rowId === 'sample_kanji' || rowId === 'en_sample') return 'サンプル';
    if (rowId.indexOf('my_') === 0) return '自作テスト';
    const ps = PROBLEM_SETS.filter(function (s) { return s.id === rowId; })[0];
    return ps ? ps.name : rowId;
}
