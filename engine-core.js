// ╔══════════════════════════════════════════════════════════════╗
// ║  共通エンジン（設計書 第5章・第8章）                         ║
// ║  画面に依存しない素のJS。出題の重み・習熟段階・再出題・      ║
// ║  セット進行・進捗の符号化をここにまとめている。              ║
// ╚══════════════════════════════════════════════════════════════╝

// ───────── 定数（付録B「式と定数」） ─────────
const DAY_MS = 86400000;
const EPOCH_MS = Date.UTC(2020, 0, 1);
const EPOCH_DAYS = EPOCH_MS / DAY_MS;
const DEFAULT_ENC = "0,0,0,0,0,0,0,0";     // 進捗が何もない状態（サーバー側の規約と同じ）
const MIN_ANSWER_MS = 1200;                  // 5.7 これ未満の解答は無効（連打対策）
const MAX_ANSWER_MS = 60000;                 // 5.7 解答時間の上限
const FAST_SLOW = { choice: [2000, 5000], input: [4000, 10000] };   // 5.3 速い・遅いの基準
const UNSEEN_MULT = 4;                       // 未出題の倍率
const ERR_CAP = 12;                          // 誤答因子の上限
const ELAPSED_CAP = 4;                       // 経過因子の上限
const RECENT_SEC = 600, RECENT_MULT = 0.05;  // 直近の除外
const FAST_FLOOR = 0.25;                     // 速さの下限
const REASK_GAP = [2, 4];                    // 再出題は2〜4問後
const SET_EXT_MAX = 2;                       // 再出題のためのセット延長は最大2問
const SET_LENGTHS = [5, 10, 20];
const DEFAULT_SET_LEN = 10;
const MAX_STATE_ITEMS_PER_SET = 3000;

// ───────── 日付・乱数・文字列の道具 ─────────
function pad2(n) { return n < 10 ? '0' + n : '' + n; }
function dayStr(ts) { const d = new Date(ts); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
// 端末の暦日を、2020-01-01 からの通し日数にする
function dayNum(ts) { const d = new Date(ts); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY_MS) - EPOCH_DAYS; }
function dayNumFromStr(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return NaN;
    return Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / DAY_MS) - EPOCH_DAYS;
}
function dayStrFromNum(n) { return new Date((n + EPOCH_DAYS) * DAY_MS).toISOString().slice(0, 10); }
function toMin(ts) { return ts > EPOCH_MS ? Math.max(1, Math.round((ts - EPOCH_MS) / 60000)) : 0; }
function fromMin(m) { return m > 0 ? EPOCH_MS + m * 60000 : 0; }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function cap(v, m) { v = Math.floor(Number(v) || 0); return v < 0 ? 0 : (v > m ? m : v); }

function newSeed() { return (Math.random() * 4294967296) >>> 0; }
// 軽量な擬似乱数（Math.random は種を指定できないため自前で実装。数学の再出題で使う）
function mulberry32(a) {
    return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
function shuffleArray(arr, rng) {
    const r = rng || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
}
function pickIndexWeighted(weights, rng) {
    let total = 0;
    for (let i = 0; i < weights.length; i++) total += weights[i];
    const r = rng || Math.random;
    if (!(total > 0)) return Math.floor(r() * weights.length);
    let x = r() * total;
    for (let i = 0; i < weights.length; i++) { x -= weights[i]; if (x < 0) return i; }
    return weights.length - 1;
}
function randInt(lo, hi, rng) { return lo + Math.floor((rng || Math.random)() * (hi - lo + 1)); }

function hashStr(str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
        const ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

// ───────── 入力の正規化（6.1「入力の正規化規則」） ─────────
function nfkc(s) { s = String(s == null ? '' : s); try { return s.normalize('NFKC'); } catch (e) { return s; } }
function toHira(s) { return s.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }
// 読み：ひらがな・カタカナの揺れを統一し、空白や中点を無視
function normKana(s) { return toHira(nfkc(s)).replace(/[\s・·、,.。]/g, '').toLowerCase(); }
// 英語：大小文字と前後・連続する空白を無視
function normEn(s) { return nfkc(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim(); }
function normText(s) { return nfkc(s).toLowerCase().replace(/\s+/g, ' ').trim(); }
function normJa(s) { return nfkc(s).replace(/[\s・]/g, ''); }

// 数値：整数・小数・分数を同値として扱う（6.1 数学）
function parseNumber(s) {
    let t = nfkc(s).replace(/[−‐‑–—ー－]/g, '-').replace(/\s+/g, '');
    t = t.replace(/^[a-zA-Z]=/, '');
    let m = /^([+-]?\d+(?:\.\d+)?)$/.exec(t);
    if (m) return Number(m[1]);
    m = /^([+-]?\d+)\/(\d+)$/.exec(t);
    if (m && Number(m[2]) !== 0) return Number(m[1]) / Number(m[2]);
    return NaN;
}

// ───────── 項目ごとの状態（5.2）と、進捗文字列への符号化（8.2） ─────────
// 進捗は「項目キー → 数字とカンマだけの文字列」としてサーバーに保存する（現行GASの規約）。
// 先頭8個は従来の互換部分（書き/読みの ok,star,誤答数,連続誤答）。9個目以降が新しい状態。
const EXT_N = 11;
function newDS() {
    return { asked: 0, correct: 0, err: 0, lastAsked: 0, lastWrong: 0, lastOkDay: 0, okDays: 0,
             msEma: 0, streak: 0, level: 0, errSeed: 0,
             star: false, wrongCount: 0, consecutiveWrong: 0, ok: false, legacy: false };
}
function newStates() { return [newDS(), newDS()]; }

function encodeStates(st) {
    const nums = [];
    for (let d = 0; d < 2; d++) {
        const s = st[d];
        nums.push(s.ok ? 1 : 0, s.star ? 1 : 0, cap(s.wrongCount, 999), cap(s.consecutiveWrong, 999));
    }
    const ext = [];
    for (let d = 0; d < 2; d++) {
        const s = st[d];
        ext.push(cap(s.asked, 99999), cap(s.correct, 99999), cap(Math.round(s.err * 100), 99999),
                 toMin(s.lastAsked), toMin(s.lastWrong), cap(s.lastOkDay, 99999), cap(s.okDays, 99),
                 cap(s.msEma, 99999), cap(s.streak, 999), cap(s.level, 3), cap(s.errSeed, 4294967295));
    }
    while (ext.length && ext[ext.length - 1] === 0) ext.pop();
    return nums.concat(ext).join(',');
}

function decodeStates(enc) {
    const v = String(enc == null ? '' : enc).split(',').map(function (x) { return Number(x) || 0; });
    const st = newStates();
    for (let d = 0; d < 2; d++) {
        const s = st[d], o = d * 4, e = 8 + d * EXT_N;
        s.ok = !!v[o]; s.star = !!v[o + 1]; s.wrongCount = v[o + 2] || 0; s.consecutiveWrong = v[o + 3] || 0;
        const asked = v[e] || 0;
        if (asked > 0) {
            s.asked = asked; s.correct = v[e + 1] || 0; s.err = (v[e + 2] || 0) / 100;
            s.lastAsked = fromMin(v[e + 3] || 0); s.lastWrong = fromMin(v[e + 4] || 0);
            s.lastOkDay = v[e + 5] || 0; s.okDays = v[e + 6] || 0; s.msEma = v[e + 7] || 0;
            s.streak = v[e + 8] || 0; s.level = v[e + 9] || 0; s.errSeed = v[e + 10] || 0;
        } else if (s.ok || s.wrongCount > 0) {
            // 旧サイトの記録（出題日時などを持たない）を、新しい状態へ引き継ぐ（12.3）
            s.legacy = true;
            s.asked = Math.max(1, s.wrongCount + (s.ok ? 1 : 0));
            s.correct = s.ok ? 1 : 0;
            s.err = s.wrongCount;
            s.level = 1;
        }
    }
    return st;
}

// 状態を持たない側（既定値）かどうか
function isDefaultEnc(enc) { return !enc || enc === DEFAULT_ENC; }

// ───────── 重みの式（5.3） ─────────
// w = 未出題 × 誤答 × 経過 × 直近 × 遅さ × 速さ
function itemWeight(ds, form, now) {
    const seen = ds.asked > 0 || ds.legacy;
    if (!seen) return UNSEEN_MULT;
    const days = ds.lastAsked ? Math.max(0, (now - ds.lastAsked) / DAY_MS) : 7;
    const errEff = ds.err * Math.pow(0.5, days / 7);
    const fErr = Math.min(ERR_CAP, 1 + 3 * errEff);
    const fElapsed = Math.min(ELAPSED_CAP, 1 + days / 10);
    const fRecent = (ds.lastAsked && now - ds.lastAsked < RECENT_SEC * 1000) ? RECENT_MULT : 1;
    let fSlow = 1, fFast = 1;
    const fs = FAST_SLOW[form];
    if (fs) {
        if (ds.msEma > 0) fSlow = 1 + 2 * clamp((ds.msEma - fs[0]) / (fs[1] - fs[0]), 0, 1);
        fFast = Math.max(FAST_FLOOR, 1 / (1 + 0.35 * ds.streak));
    }
    return fErr * fElapsed * fRecent * fSlow * fFast;
}

function effectiveLevel(ds, allowInput) { return allowInput ? ds.level : Math.min(ds.level, 1); }

// 初回の解答だけで状態を更新する（5.4）。grade: 'ok' | 'tri'(△) | 'ng'(×/不正解) | 'skip'(わからない)
function applyFirstAnswer(ds, o) {
    const now = o.now;
    const prevAsked = ds.asked;
    const days = ds.lastAsked ? Math.max(0, (now - ds.lastAsked) / DAY_MS) : (prevAsked > 0 ? 7 : 0);
    ds.err = ds.err * Math.pow(0.5, days / 7);          // 誤答は半減期7日で連続的に減る
    const isOk = o.grade === 'ok';
    ds.asked += 1;
    if (isOk) ds.correct += 1;
    else ds.err += (o.grade === 'tri' ? 0.5 : 1);
    ds.err = Math.min(ds.err, 999);
    // 従来の記録欄（互換）
    ds.ok = isOk;
    if (isOk) ds.consecutiveWrong = 0; else { ds.wrongCount += 1; ds.consecutiveWrong += 1; }
    ds.lastAsked = now;
    if (!isOk) { ds.lastWrong = now; ds.errSeed = o.seed || 0; } else { ds.errSeed = 0; }
    // 解答時間（書き込み型は自己採点のため使わない）
    const fs = FAST_SLOW[o.form];
    if (fs && o.grade !== 'skip' && o.ms >= MIN_ANSWER_MS) {
        const ms = Math.min(o.ms, MAX_ANSWER_MS);
        ds.msEma = ds.msEma > 0 ? Math.round(ds.msEma * 0.6 + ms * 0.4) : Math.round(ms);
    }
    if (isOk && fs && ds.msEma > 0 && ds.msEma <= fs[0]) ds.streak += 1; else ds.streak = 0;
    // 習熟段階 L0〜L3（5.5）
    const before = ds.level;
    if (o.leveled) {
        const today = dayNum(now);
        const maxLevel = (o.allowInput && o.form !== 'write') ? 3 : 1;   // 自己採点の書き込み型では習熟Lv2以上に上げない
        if (prevAsked === 0) {
            ds.level = 1; ds.okDays = isOk ? 1 : 0; ds.lastOkDay = isOk ? today : 0;   // L0→L1：初回の出題後（正誤を問わない）
        } else if (!isOk) {
            ds.level = Math.max(1, ds.level - 1); ds.okDays = 0;                        // 誤答で1段階下がる（L1は据え置き）
        } else if (ds.level <= 1) {
            ds.level = 1;
            if (ds.lastOkDay !== today) { ds.okDays += 1; ds.lastOkDay = today; }        // 選択式で別の日に2回連続で正解
            if (ds.okDays >= 2 && maxLevel >= 2) { ds.level = 2; ds.okDays = 0; }
        } else if (ds.level === 2) {
            ds.okDays += 1; ds.lastOkDay = today;                                        // 入力式で2回連続で正解
            if (ds.okDays >= 2) { ds.level = 3; ds.okDays = 0; }
        } else { ds.lastOkDay = today; }
    }
    return { levelBefore: before, levelAfter: ds.level };
}

// 定着の目安（進み具合の表示用）
function isSettled(ds, leveled) {
    if (leveled) return ds.level >= 3 || (ds.level >= 2 && ds.okDays >= 1);
    return ds.asked >= 2 && ds.consecutiveWrong === 0 && ds.ok && ds.correct >= 2;
}

// ───────── セットの進行（5.1・5.4・5.6） ─────────
// pair = { item, dir }。item.st[dir] がその状態。
function stateOf(pair) { return pair.item.st[pair.dir]; }

function createSession(o) {
    return {
        cfg: o.cfg, pairs: o.pairs, formOf: o.formOf, rng: o.rng || Math.random,
        len: o.len || 0, timer: !!o.timer, slot: 0, ext: 0, used: {}, results: [], reask: [], cur: null,
        startedAt: o.now || Date.now(), exam: o.exam || null, studyMs: 0
    };
}

function findResult(S, k, d) {
    for (let i = 0; i < S.results.length; i++) if (S.results[i].k === k && S.results[i].d === d) return S.results[i];
    return null;
}

// 次の問題を決める。再出題（予定した順番に割り込む）→ 重みつき抽選 の順。
function pickNext(S, now) {
    const takeReask = function (force) {
        let best = -1;
        for (let i = 0; i < S.reask.length; i++) {
            const r = S.reask[i];
            if ((force || r.due <= S.slot) && (best < 0 || r.due < S.reask[best].due)) best = i;
        }
        return best < 0 ? null : S.reask.splice(best, 1)[0];
    };
    const reaskCur = function (r) {
        for (let i = 0; i < S.pairs.length; i++) {
            const p = S.pairs[i];
            if (p.item.key === r.k && p.dir === r.d) {
                S.cur = { pair: p, isReask: true, reaskInfo: r, seed: r.seed || 0, shownAt: now };
                return S.cur;
            }
        }
        return null;
    };

    const finished = !S.timer && S.slot >= S.len + S.ext;
    let r = null;
    if (finished) {
        if (S.ext < SET_EXT_MAX && S.reask.length) { S.ext += 1; r = takeReask(true); }
        if (!r) { S.cur = null; return null; }
    } else {
        r = takeReask(false);
    }
    if (r && reaskCur(r)) return S.cur;

    const eligible = function (p) {
        if (S.used[p.item.key]) return false;
        if (S.exam && S.exam.quota - S.exam.newDone <= 0) {
            const ds = stateOf(p);
            if (ds.asked === 0 && !ds.legacy) return false;     // 5.6 その日の新規枠を使い切ったら新規は出さない
        }
        return true;
    };
    let cands = S.pairs.filter(eligible);
    if (cands.length === 0 && S.timer && Object.keys(S.used).length > 0) {
        S.used = {};                                             // タイマー学習では一巡したら出題済みを解く
        cands = S.pairs.filter(eligible);
    }
    if (cands.length === 0) {
        r = takeReask(true);
        if (r && reaskCur(r)) return S.cur;
        S.cur = null;
        return null;
    }
    const weights = cands.map(function (p) { return itemWeight(stateOf(p), S.formOf(p), now); });
    const pick = cands[pickIndexWeighted(weights, S.rng)];
    S.cur = { pair: pick, isReask: false, seed: newSeed(), shownAt: now };
    return S.cur;
}

// 解答を記録する。o = { grade, ms, now, form, leveled, allowInput }
function recordAnswer(S, o) {
    const cur = S.cur;
    const pair = cur.pair, ds = stateOf(pair), key = pair.item.key;
    const out = { isReask: cur.isReask, valid: true, grade: o.grade, changed: false, reviewed: false, gaveUp: false, wasNew: false };
    if (cur.isReask) {
        // 再出題の結果は、状態（出題回数・正解数・誤答・連続・段階）には反映しない
        const r = cur.reaskInfo;
        const entry = findResult(S, r.k, r.d);
        r.used += 1;
        if (o.grade === 'ok') { if (entry) entry.reviewed = true; out.reviewed = true; }
        else if (r.used < r.max) {
            S.reask.push({ k: r.k, d: r.d, due: S.slot + randInt(REASK_GAP[0], REASK_GAP[1], S.rng), used: r.used, max: r.max, seed: r.seed });
        } else { if (entry) entry.gaveUp = true; out.gaveUp = true; }
    } else {
        const valid = o.grade === 'skip' || o.ms >= MIN_ANSWER_MS;
        out.valid = valid;
        const entry = { k: key, d: pair.dir, grade: o.grade, ms: Math.round(o.ms || 0), valid: valid, reviewed: false, gaveUp: false, seed: cur.seed };
        S.used[key] = true;
        S.results.push(entry);
        if (valid) {
            out.wasNew = ds.asked === 0 && !ds.legacy;
            const lv = applyFirstAnswer(ds, { grade: o.grade, ms: o.ms, now: o.now, form: o.form, leveled: !!o.leveled, allowInput: !!o.allowInput, seed: cur.seed });
            out.changed = true; out.levelBefore = lv.levelBefore; out.levelAfter = lv.levelAfter;
            if (out.wasNew && S.exam) S.exam.newDone += 1;
            if (o.grade === 'ng' || o.grade === 'tri') {
                S.reask.push({ k: key, d: pair.dir, due: S.slot + randInt(REASK_GAP[0], REASK_GAP[1], S.rng), used: 0, max: o.grade === 'tri' ? 1 : 2, seed: cur.seed });
            }
        }
    }
    S.slot += 1;
    S.cur = null;
    return out;
}

function summarize(S) {
    const valid = S.results.filter(function (r) { return r.valid; });
    const ok = valid.filter(function (r) { return r.grade === 'ok'; }).length;
    return {
        total: valid.length, ok: ok, voided: S.results.length - valid.length,
        rate: valid.length ? ok / valid.length : 0,
        wrongs: valid.filter(function (r) { return r.grade !== 'ok'; }),
        reviewed: valid.filter(function (r) { return r.reviewed; }).length
    };
}

// 中断・再開用（4.2。1日で破棄）
function serializeSession(S) {
    return { cfg: S.cfg, slot: S.slot, ext: S.ext, used: Object.keys(S.used), results: S.results, reask: S.reask,
             startedAt: S.startedAt, exam: S.exam, studyMs: S.studyMs, len: S.len, timer: S.timer };
}
function restoreSession(data, pairs, formOf, rng) {
    const S = createSession({ cfg: data.cfg, pairs: pairs, formOf: formOf, rng: rng, len: data.len, timer: data.timer, now: data.startedAt, exam: data.exam });
    S.slot = data.slot || 0; S.ext = data.ext || 0;
    (data.used || []).forEach(function (k) { S.used[k] = true; });
    S.results = data.results || []; S.reask = data.reask || []; S.studyMs = data.studyMs || 0;
    return S;
}

// 試験日からの逆算（5.6）：その日の新規枠
function examQuota(unseenCount, daysLeft) {
    if (daysLeft <= 2) return 0;
    return Math.ceil(unseenCount / (daysLeft - 2));
}

// 連続学習日数（4.2：週に1日の休みは許容する）
function calcStreak(daily, now) {
    const today = dayNum(now);
    const active = function (n) { const r = daily[dayStrFromNum(n)]; return !!(r && (r.sets > 0 || r.count > 0)); };
    let d = today;
    if (!active(d)) d = today - 1;       // 今日まだ学習していなくても、連続は途切れない
    let count = 0;
    const forgiven = [];
    for (let i = 0; i < 400; i++, d--) {
        if (active(d)) { count++; continue; }
        if (forgiven.some(function (m) { return m - d < 7; })) break;
        if (!active(d - 1)) break;
        forgiven.push(d);
    }
    return count;
}
