// ╔══════════════════════════════════════════════════════════════╗
// ║  通信・保存・同期（設計書 第8章・第9章）                     ║
// ╚══════════════════════════════════════════════════════════════╝

// 個人GASエンドポイント（学校側は GAS の中継関数 relayToPersonalGAS 経由）
const PERSONAL_GAS_URL = "https://script.google.com/macros/s/AKfycbwZwrzOecbeFLmTc8hNUq4nLY-tnBYrP4Q8--0B2LAp6TfLYeRJZb4KWVpJ-rncBw/exec";

// 英単語帳（ターゲット1900）は実験段階のため data/target1900.js として同梱している。
// 本番では著作権の扱い（設計書6.2・11.6）を確認し、同梱をやめる場合は index.html の該当 script 行を外す（取り込み機能で代替できる）。
const EMBEDDED_ENGLISH_CSV = (typeof BUNDLED_ENGLISH_CSV === 'string') ? BUNDLED_ENGLISH_CSV : '';   // data/target1900.js（実験段階のため同梱）

const RANK_OPEN_REFRESH_MS = 30000;   // ランキング表示中の自動更新間隔
const RETRY_SYNC_MS = 30000;          // 送信に失敗したときの再送間隔
const SYNC_EVERY_ANSWERS = 5;         // 5問ごとにまとめて送信（8.3）
const NEXT_DELAY_MS = 800;            // 誤答後、次へ進めるようになるまでの最短時間（4.2）
const CORRECT_AUTO_NEXT_MS = 700;     // 正解後に自動で次へ進むまでの時間

const AUTH_USER_KEY = 'auth_user_kanji_app';
const LAST_UID_KEY = 'last_uid_v2';
const UNSENT_KEY = 'unsent_v2';
const RESUME_KEY = 'resume_v2';

// ブラウザの保存（localStorage）。使えない環境でも落ちないようにする
const safeStorage = {
    getItem: function (key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    setItem: function (key, val) { try { localStorage.setItem(key, val); } catch (e) {} },
    removeItem: function (key) { try { localStorage.removeItem(key); } catch (e) {} }
};

// 教材（容量が大きい）は IndexedDB に保存する（8.5）。使えない環境では、このタブの間だけメモリに持つ。
const IDB = {
    db: null, tried: false, persistent: false, mem: {},
    open: function () {
        const self = this;
        if (self.tried) return Promise.resolve(self.db);
        self.tried = true;
        return new Promise(function (resolve) {
            try {
                const r = indexedDB.open('practice_site_v2', 1);
                r.onupgradeneeded = function () { r.result.createObjectStore('materials'); };
                r.onsuccess = function () { self.db = r.result; self.persistent = true; resolve(self.db); };
                r.onerror = function () { resolve(null); };
                r.onblocked = function () { resolve(null); };
            } catch (e) { resolve(null); }
        });
    },
    tx: function (mode, fn) {
        const self = this;
        return self.open().then(function (db) {
            if (!db) return undefined;
            return new Promise(function (resolve) {
                try {
                    const t = db.transaction('materials', mode);
                    const st = t.objectStore('materials');
                    const req = fn(st);
                    t.oncomplete = function () { resolve(req ? req.result : undefined); };
                    t.onerror = function () { resolve(undefined); };
                    t.onabort = function () { resolve(undefined); };
                } catch (e) { resolve(undefined); }
            });
        });
    },
    get: function (key) {
        if (Object.prototype.hasOwnProperty.call(this.mem, key)) return Promise.resolve(this.mem[key]);
        const self = this;
        return this.tx('readonly', function (st) { return st.get(key); }).then(function (v) { if (v !== undefined) self.mem[key] = v; return v; });
    },
    set: function (key, val) { this.mem[key] = val; return this.tx('readwrite', function (st) { return st.put(val, key); }); },
    del: function (key) { delete this.mem[key]; return this.tx('readwrite', function (st) { return st.delete(key); }); },
    keys: function () {
        const self = this;
        return this.tx('readonly', function (st) { return st.getAllKeys(); }).then(function (ks) {
            const set = {};
            (ks || []).forEach(function (k) { set[k] = 1; });
            Object.keys(self.mem).forEach(function (k) { set[k] = 1; });
            return Object.keys(set);
        });
    },
    clear: function () { this.mem = {}; return this.tx('readwrite', function (st) { return st.clear(); }); }
};

// ───────── 通信 ─────────
function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
        const t = setTimeout(function () { reject(new Error('timeout')); }, ms);
        promise.then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
    });
}

function jsonpRequest(payload) {
    return new Promise(function (resolve, reject) {
        const callbackName = 'gas_cb_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
        const script = document.createElement('script');
        const timeout = setTimeout(function () { cleanup(); reject(new Error('通信がタイムアウトしました。')); }, 12000);
        function cleanup() {
            clearTimeout(timeout);
            delete window[callbackName];
            if (script.parentNode) script.parentNode.removeChild(script);
        }
        window[callbackName] = function (data) { cleanup(); resolve(data); };
        script.onerror = function () { cleanup(); reject(new Error('通信に失敗しました')); };
        const query = encodeURIComponent(JSON.stringify(payload));
        script.src = PERSONAL_GAS_URL + '?callback=' + callbackName + '&payload=' + query + '&_t=' + Date.now();
        document.body.appendChild(script);
    });
}

function isSchoolRelay() { return typeof google !== 'undefined' && google.script && google.script.run; }

function sendApiRequest(payload) {
    // 学校側（Apps Script 経由の中継）
    if (isSchoolRelay()) {
        return new Promise(function (resolve, reject) {
            google.script.run
                .withSuccessHandler(function (res) {
                    try { resolve(typeof res === 'string' ? JSON.parse(res) : res); }
                    catch (e) { resolve(res); }
                })
                .withFailureHandler(function (err) { reject(err); })
                .relayToPersonalGAS(payload);
        });
    }
    // 個人側：POST（本文サイズ無制限）。失敗時のみ小さな通信は JSONP で再試行
    const body = JSON.stringify(payload);
    return withTimeout(
        fetch(PERSONAL_GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body }).then(function (r) { return r.json(); }),
        20000
    ).catch(function (err) {
        if (body.length < 6000) return jsonpRequest(payload);
        throw err;
    });
}

// ───────── 進捗ストア（8.3 同期規則・8.5 端末内の保存規則） ─────────
// ・解答は端末内にためて、5問ごと・セット終了時・画面を閉じるときにまとめて送る
// ・送れなかった分は端末（localStorage）に残し、送信が成功したら消す
// ・サーバーの値の写し（成績など）は端末に保存しない
function ProgressStore(o) {
    this.o = o;
    this.user = null;
    this.synced = {};         // setId -> Map(key -> enc)  サーバーと一致が確認できた進捗
    this.dirty = {};          // setId -> Map(key -> enc)  まだ送っていない変更
    this.count = {};          // setId -> n                まだ送っていないランキング用の回数
    this.loaded = {};         // setId -> 読み込んだ時刻
    this.loading = {};
    this.needsReload = {};
    this.syncing = false;
    this.failedAt = 0;
    this.answersSinceSync = 0;
    this._pt = null;
}
ProgressStore.prototype.uid = function () { return this.user ? String(this.user.classNum).trim() + '|' + String(this.user.studentNum).trim() : ''; };
ProgressStore.prototype.cred = function () { const u = this.user; return { classNum: u.classNum, studentNum: u.studentNum, token: u.token }; };
ProgressStore.prototype.setUser = function (u) { this.user = u; };
ProgressStore.prototype.resetAll = function () {
    this.synced = {}; this.dirty = {}; this.count = {}; this.loaded = {}; this.loading = {}; this.needsReload = {};
    this.answersSinceSync = 0; this.failedAt = 0;
    this.o.storage.removeItem(UNSENT_KEY);
};
ProgressStore.prototype.encOf = function (setId, key) {
    const d = this.dirty[setId];
    if (d && d.has(key)) return d.get(key);
    const s = this.synced[setId];
    return s ? s.get(key) : undefined;
};
ProgressStore.prototype.put = function (setId, key, enc) {
    const s = this.synced[setId];
    const base = (s && s.get(key)) || DEFAULT_ENC;
    if (!this.dirty[setId]) this.dirty[setId] = new Map();
    const d = this.dirty[setId];
    if (enc !== base) d.set(key, enc); else d.delete(key);
    this.persist();
};
ProgressStore.prototype.addCount = function (setId, n) {
    this.count[setId] = (this.count[setId] || 0) + (n || 1);
    this.persist();
};
ProgressStore.prototype.hasPending = function () {
    const self = this;
    return Object.keys(this.dirty).some(function (k) { return self.dirty[k] && self.dirty[k].size > 0; }) ||
           Object.keys(this.count).some(function (k) { return self.count[k] > 0; });
};
ProgressStore.prototype.persist = function () {
    const self = this;
    if (!this.user) return;
    clearTimeout(this._pt);
    this._pt = setTimeout(function () { self.persistNow(); }, 250);
};
ProgressStore.prototype.persistNow = function () {
    clearTimeout(this._pt);
    if (!this.user) return;
    const dirty = {}, count = {};
    const self = this;
    Object.keys(this.dirty).forEach(function (s) { const m = self.dirty[s]; if (m && m.size) dirty[s] = Array.from(m.entries()); });
    Object.keys(this.count).forEach(function (s) { if (self.count[s] > 0) count[s] = self.count[s]; });
    if (Object.keys(dirty).length === 0 && Object.keys(count).length === 0) { this.o.storage.removeItem(UNSENT_KEY); return; }
    this.o.storage.setItem(UNSENT_KEY, JSON.stringify({ uid: this.uid(), dirty: dirty, count: count }));
};
// 同じ利用者の未送信分だけを戻す。別の利用者のものは送らずに消す（8.5）
ProgressStore.prototype.restore = function () {
    const raw = this.o.storage.getItem(UNSENT_KEY);
    if (!raw || !this.user) return false;
    try {
        const obj = JSON.parse(raw);
        if (!obj || obj.uid !== this.uid()) { this.o.storage.removeItem(UNSENT_KEY); return false; }
        const self = this;
        Object.keys(obj.dirty || {}).forEach(function (s) {
            self.dirty[s] = new Map((obj.dirty[s] || []).filter(function (e) { return /^[0-9a-z]{1,16}$/.test(e[0]) && /^[0-9,]+$/.test(String(e[1])); }));
        });
        Object.keys(obj.count || {}).forEach(function (s) { self.count[s] = Math.max(0, Math.floor(Number(obj.count[s]) || 0)); });
        return true;
    } catch (e) { this.o.storage.removeItem(UNSENT_KEY); return false; }
};
ProgressStore.prototype.ensureLoaded = function (setId, force) {
    const self = this;
    if (!this.user) return Promise.resolve(true);
    if (!force && this.loaded[setId]) return Promise.resolve(true);
    if (this.loading[setId]) return this.loading[setId];
    const p = (async function () {
        try {
            const res = await self.o.api(Object.assign({ action: 'load_progress', setId: setId }, self.cred()));
            if (res && res.status === 'success') {
                self.synced[setId] = new Map(Object.entries(res.progress || {}));
                self.loaded[setId] = Date.now();
                self.needsReload[setId] = false;
                return true;
            }
            if (res && res.code === 'auth') self.o.onAuthExpired();
        } catch (e) { /* 通信失敗：あとで再試行する */ }
        self.needsReload[setId] = true;
        if (!self.synced[setId]) self.synced[setId] = new Map();
        return false;
    })();
    this.loading[setId] = p;
    const clear = function () { delete self.loading[setId]; };
    p.then(clear, clear);
    return p;
};
// まとめて送信。画面の操作は通信の完了を待たない（呼び出し側は await しなくてよい）
ProgressStore.prototype.sync = async function () {
    const self = this;
    if (!this.user || this.syncing) return false;
    this.syncing = true;
    let ok = true;
    try {
        const setIds = Array.from(new Set(Object.keys(this.dirty).concat(Object.keys(this.count))));
        for (let si = 0; si < setIds.length && ok; si++) {
            const setId = setIds[si];
            const dirty = this.dirty[setId];
            const cnt = this.count[setId] || 0;
            if ((!dirty || dirty.size === 0) && cnt === 0) continue;
            const entries = dirty ? Array.from(dirty.entries()) : [];
            const batches = [];
            for (let i = 0; i < entries.length; i += 300) batches.push(entries.slice(i, i + 300));
            if (batches.length === 0) batches.push([]);
            for (let b = 0; b < batches.length; b++) {
                const res = await this.o.api(Object.assign({
                    action: 'sync_and_log', userName: this.user.name, setId: setId, setName: this.o.setNameOf(setId),
                    changes: Object.fromEntries(batches[b]), countDelta: b === 0 ? cnt : 0, clientEnv: isSchoolRelay() ? 'chromebook' : 'github'
                }, this.cred()));
                if (!res || res.status !== 'success') {
                    if (res && res.code === 'auth') this.o.onAuthExpired();
                    ok = false; break;
                }
                if (!this.synced[setId]) this.synced[setId] = new Map();
                const synced = this.synced[setId];
                batches[b].forEach(function (e) { synced.set(e[0], e[1]); if (dirty && dirty.get(e[0]) === e[1]) dirty.delete(e[0]); });
                if (b === 0) this.count[setId] = Math.max(0, (this.count[setId] || 0) - cnt);
            }
        }
    } catch (e) { ok = false; }
    finally {
        this.syncing = false;
        this.failedAt = ok ? 0 : Date.now();
        if (ok) this.answersSinceSync = 0;
        this.persistNow();
    }
    return ok;
};

// ───────── 効果音（本体に含める。外部ファイルは使わず、その場で合成する） ─────────
const Sound = {
    ctx: null, enabled: true,
    _ctx: function () {
        if (!this.ctx) {
            try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); } catch (e) {}
        }
        if (this.ctx && this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) {} }
        return this.ctx;
    },
    tone: function (freq, start, dur, type, vol) {
        const c = this._ctx();
        if (!c) return;
        try {
            const o = c.createOscillator(), g = c.createGain();
            o.type = type || 'sine'; o.frequency.value = freq;
            const t0 = c.currentTime + start;
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
            o.connect(g); g.connect(c.destination);
            o.start(t0); o.stop(t0 + dur + 0.02);
        } catch (e) {}
    },
    play: function (kind) {
        if (!this.enabled) return;
        if (kind === 'ok') { this.tone(880, 0, 0.14, 'sine'); this.tone(1320, 0.09, 0.2, 'sine'); }
        else if (kind === 'ng') { this.tone(200, 0, 0.22, 'sawtooth', 0.07); this.tone(150, 0.12, 0.25, 'sawtooth', 0.07); }
        else if (kind === 'clear') { [523, 659, 784, 1047].forEach(function (f, i) { Sound.tone(f, i * 0.11, 0.25, 'triangle', 0.14); }); }
    }
};

function speakText(text, lang, rateValue) {
    if (!text || !('speechSynthesis' in window)) return;
    try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang || 'ja-JP';
        u.rate = rateValue || 1.0;
        window.speechSynthesis.speak(u);
    } catch (e) {}
}

// ───────── 教材の保存（IndexedDB） ─────────
const Materials = {
    EN_KEY: 'english_t1900',
    async loadEnglish() {
        const m = await IDB.get(this.EN_KEY);
        if (!m || !m.items) return null;
        if (!m.items[0] || !m.items[0].dist) buildDistractors(m.items);
        return prepareEnglishMaterial(m);
    },
    async saveEnglish(m) {
        const clean = { id: m.id, title: m.title, version: m.version, importedAt: m.importedAt, items: m.items };
        await IDB.set(this.EN_KEY, clean);
    },
    async listCustom() {
        const ks = (await IDB.keys()).filter(function (k) { return k.indexOf('my_') === 0; });
        const out = [];
        for (let i = 0; i < ks.length; i++) { const t = await IDB.get(ks[i]); if (t && t.items) out.push(t); }
        out.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
        return out;
    },
    async saveCustom(t) { await IDB.set(t.id, t); },
    async deleteCustom(id) { await IDB.del(id); }
};

// 英単語CSVから教材を作る（選択肢の候補もここで事前に作る）
async function buildEnglishMaterial(rows, prev, onProgress) {
    const items = rows.map(function (r) { return { no: r.no, en: r.en, ja: r.ja, pos: normPos(r.pos, r.ja), ex: r.ex || '' }; });
    buildDistractors(items, onProgress);
    return prepareEnglishMaterial({ id: 'en_t1900', title: '英単語（ターゲット1900）', version: (prev && prev.version ? prev.version : 0) + 1, importedAt: Date.now(), items: items });
}

// テスト・検証用
if (typeof module !== 'undefined' && module.exports) { /* Node から読み込む場合は tests で new Function する */ }
