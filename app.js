const {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useReducer
} = React;

// ── 新しく使うアイコン ──
const IconBack = ({
  size = 20,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("line", {
  x1: "19",
  y1: "12",
  x2: "5",
  y2: "12"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "12 19 5 12 12 5"
}));
const IconPlay = ({
  size = 20,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("polygon", {
  points: "6 3 20 12 6 21 6 3"
}));
const IconFlame = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"
}));
const IconClock = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "10"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "12 6 12 12 16 14"
}));
const IconUpload = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "17 8 12 3 7 8"
}), /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "3",
  x2: "12",
  y2: "15"
}));
const IconPlus = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "5",
  x2: "12",
  y2: "19"
}), /*#__PURE__*/React.createElement("line", {
  x1: "5",
  y1: "12",
  x2: "19",
  y2: "12"
}));

// ── 小さな部品 ──
const SUBJECT_INFO = {
  kanji: {
    label: '漢字',
    sub: '書き取り・読み',
    color: 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300 border-rose-200/70 dark:border-rose-900/40',
    mark: '字'
  },
  english: {
    label: '英単語',
    sub: 'ターゲット1900',
    color: 'bg-sky-50 text-sky-700 dark:bg-sky-950/30 dark:text-sky-300 border-sky-200/70 dark:border-sky-900/40',
    mark: 'A'
  },
  math: {
    label: '数学',
    sub: '中学〜数学3C・分野で選ぶ',
    color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-900/40',
    mark: '∑'
  },
  custom: {
    label: '自作テスト',
    sub: '自分で作った問題',
    color: 'bg-violet-50 text-violet-700 dark:bg-violet-950/30 dark:text-violet-300 border-violet-200/70 dark:border-violet-900/40',
    mark: '✎'
  }
};
// 科目の一覧（ホームの並び順）。科目を足すときは、engine2.js の SUBJECTS に出題の定義を足し、
// ここに表示用の情報を1行足し、下の fieldRenderers に設定欄を足す。ホームの表示は自動で増える。
const SUBJECT_ORDER = ['kanji', 'english', 'math', 'custom'];
const LEVEL_STYLE = ['bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300', 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300', 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300', 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'];
const Toggle = ({
  checked,
  onChange
}) => /*#__PURE__*/React.createElement("label", {
  className: "relative inline-flex items-center cursor-pointer shrink-0 mt-1"
}, /*#__PURE__*/React.createElement("input", {
  type: "checkbox",
  className: "sr-only peer",
  checked: !!checked,
  onChange: e => onChange(e.target.checked)
}), /*#__PURE__*/React.createElement("div", {
  className: "w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
}));
const ToggleRow = ({
  title,
  desc,
  checked,
  onChange,
  border = true
}) => /*#__PURE__*/React.createElement("div", {
  className: `flex items-start justify-between gap-4 ${border ? 'border-t border-slate-100 dark:border-slate-700 pt-4' : ''}`
}, /*#__PURE__*/React.createElement("div", {
  className: "space-y-0.5"
}, /*#__PURE__*/React.createElement("span", {
  className: "font-semibold text-sm"
}, title), desc && /*#__PURE__*/React.createElement("p", {
  className: "text-xs text-slate-400 dark:text-slate-500 leading-normal"
}, desc)), /*#__PURE__*/React.createElement(Toggle, {
  checked: checked,
  onChange: onChange
}));
const Seg = ({
  value,
  options,
  onChange,
  small
}) => /*#__PURE__*/React.createElement("div", {
  className: "flex bg-slate-100 dark:bg-slate-900/60 rounded-xl p-1 gap-1"
}, options.map(o => /*#__PURE__*/React.createElement("button", {
  key: String(o.v),
  type: "button",
  onClick: () => onChange(o.v),
  disabled: o.disabled,
  className: `flex-1 ${small ? 'py-1' : 'py-1.5'} px-1 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${o.disabled ? 'opacity-40' : ''} ${value === o.v ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`
}, o.l)));
const Modal = ({
  onClose,
  children,
  wide,
  tall
}) => /*#__PURE__*/React.createElement("div", {
  className: "fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4",
  onClick: e => e.target === e.currentTarget && onClose && onClose()
}, /*#__PURE__*/React.createElement("div", {
  className: `bg-white dark:bg-slate-800 w-full ${wide ? 'max-w-2xl' : 'max-w-md'} ${tall ? 'h-[85vh]' : 'max-h-[90vh]'} flex flex-col rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-700`
}, children));
const IconSettings = ({
  size = 22,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "3"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
}));
const IconVolume2 = ({
  size = 22,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("polygon", {
  points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M15.54 8.46a5 5 0 0 1 0 7.07"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19.07 4.93a10 10 0 0 1 0 14.14"
}));
const IconMic = ({
  size = 20,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19 10v2a7 7 0 0 1-14 0v-2"
}), /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "19",
  x2: "12",
  y2: "23"
}), /*#__PURE__*/React.createElement("line", {
  x1: "8",
  y1: "23",
  x2: "16",
  y2: "23"
}));
const IconStar = ({
  size = 22,
  className = "",
  fill = "none"
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: fill,
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("polygon", {
  points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
}));
const IconCheckCircle = ({
  size = 22,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "22 4 12 14.01 9 11.01"
}));
const IconX = ({
  size = 20,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("line", {
  x1: "18",
  y1: "6",
  x2: "6",
  y2: "18"
}), /*#__PURE__*/React.createElement("line", {
  x1: "6",
  y1: "6",
  x2: "18",
  y2: "18"
}));
const IconTrash = ({
  size = 16,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("polyline", {
  points: "3 6 5 6 21 6"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
}));
const IconSave = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "17 21 17 13 7 13 7 21"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "7 3 7 8 15 8"
}));
const IconFolderOpen = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
}));
const IconTrophy = ({
  size = 22,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 8 4 8.5 4.5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 16 4 15.5 4.5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M4 22h16"
}), /*#__PURE__*/React.createElement("path", {
  d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"
}), /*#__PURE__*/React.createElement("path", {
  d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"
}), /*#__PURE__*/React.createElement("path", {
  d: "M18 2H6v7a6 6 0 0 0 12 0V2Z"
}));
const IconBookOpen = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
}));
const IconRotateCcw = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("polyline", {
  points: "1 4 1 10 7 10"
}), /*#__PURE__*/React.createElement("path", {
  d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10"
}));
const IconEdit = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
}), /*#__PURE__*/React.createElement("path", {
  d: "M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"
}));
const IconList = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("line", {
  x1: "8",
  y1: "6",
  x2: "21",
  y2: "6"
}), /*#__PURE__*/React.createElement("line", {
  x1: "8",
  y1: "12",
  x2: "21",
  y2: "12"
}), /*#__PURE__*/React.createElement("line", {
  x1: "8",
  y1: "18",
  x2: "21",
  y2: "18"
}), /*#__PURE__*/React.createElement("line", {
  x1: "3",
  y1: "6",
  x2: "3.01",
  y2: "6"
}), /*#__PURE__*/React.createElement("line", {
  x1: "3",
  y1: "12",
  x2: "3.01",
  y2: "12"
}), /*#__PURE__*/React.createElement("line", {
  x1: "3",
  y1: "18",
  x2: "3.01",
  y2: "18"
}));
const IconUser = ({
  size = 18,
  className = ""
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: `shrink-0 ${className}`
}, /*#__PURE__*/React.createElement("path", {
  d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "7",
  r: "4"
}));
const speechRates = [{
  label: '遅め',
  value: 0.6
}, {
  label: '少し遅め',
  value: 0.8
}, {
  label: '標準',
  value: 1.0
}];
const fontSizesQ = [{
  label: '極小',
  class: 'text-sm sm:text-base'
}, {
  label: '小',
  class: 'text-base sm:text-lg'
}, {
  label: '中',
  class: 'text-lg sm:text-xl font-bold'
}, {
  label: '大',
  class: 'text-xl sm:text-2xl font-bold'
}, {
  label: '特大',
  class: 'text-2xl sm:text-3xl font-bold'
}];
const fontSizesA = [{
  label: '極小',
  class: 'text-lg sm:text-xl font-bold'
}, {
  label: '小',
  class: 'text-xl sm:text-2xl font-bold'
}, {
  label: '中',
  class: 'text-2xl sm:text-3xl font-bold'
}, {
  label: '大',
  class: 'text-3xl sm:text-4xl font-bold'
}, {
  label: '特大',
  class: 'text-4xl sm:text-5xl font-bold'
}];
const DEFAULT_SETTINGS = {
  darkMode: true,
  autoSpeak: false,
  rateIndex: 2,
  fontSizeQIndex: 2,
  fontSizeAIndex: 2,
  reverseMode: false,
  showCanvas: true,
  showSpeakButton: false,
  enableDictation: false,
  enableKeyboardSpeak: false,
  enableInput: false,
  canvasPosition: 'right',
  displayScale: 1.0
};
const DEFAULT_PRESETS = [{
  id: 'preset_kanji_normal',
  name: '漢字ノーマル',
  settings: {
    darkMode: false,
    autoSpeak: false,
    rateIndex: 2,
    fontSizeQIndex: 2,
    fontSizeAIndex: 2,
    reverseMode: false,
    showCanvas: false,
    showSpeakButton: true,
    enableDictation: false,
    enableKeyboardSpeak: true,
    enableInput: false,
    canvasPosition: 'overlay',
    displayScale: 1.0
  }
}, {
  id: 'preset_kanji_write',
  name: '漢字手書き',
  settings: {
    darkMode: false,
    autoSpeak: false,
    rateIndex: 2,
    fontSizeQIndex: 2,
    fontSizeAIndex: 2,
    reverseMode: false,
    showCanvas: true,
    showSpeakButton: true,
    enableDictation: false,
    enableKeyboardSpeak: true,
    enableInput: false,
    canvasPosition: 'overlay',
    displayScale: 1.0
  }
}, {
  id: 'preset_english_normal',
  name: '英文/英単語ノーマル',
  settings: {
    darkMode: false,
    autoSpeak: false,
    rateIndex: 2,
    fontSizeQIndex: 2,
    fontSizeAIndex: 1,
    reverseMode: false,
    showCanvas: false,
    showSpeakButton: true,
    enableDictation: false,
    enableKeyboardSpeak: true,
    enableInput: true,
    canvasPosition: 'overlay',
    displayScale: 1.0
  }
}, {
  id: 'preset_english_write',
  name: '英単語手書き',
  settings: {
    darkMode: false,
    autoSpeak: false,
    rateIndex: 2,
    fontSizeQIndex: 2,
    fontSizeAIndex: 1,
    reverseMode: false,
    showCanvas: true,
    showSpeakButton: true,
    enableDictation: false,
    enableKeyboardSpeak: true,
    enableInput: false,
    canvasPosition: 'overlay',
    displayScale: 1.0
  }
}, {
  id: 'preset_english_type',
  name: '英単語手打ち',
  settings: {
    darkMode: false,
    autoSpeak: false,
    rateIndex: 2,
    fontSizeQIndex: 2,
    fontSizeAIndex: 1,
    reverseMode: false,
    showCanvas: false,
    showSpeakButton: true,
    enableDictation: false,
    enableKeyboardSpeak: true,
    enableInput: true,
    canvasPosition: 'overlay',
    displayScale: 1.0
  }
}, {
  id: 'preset_english_listen',
  name: '英単語/英文聞き取り',
  settings: {
    darkMode: false,
    autoSpeak: false,
    rateIndex: 2,
    fontSizeQIndex: 2,
    fontSizeAIndex: 1,
    reverseMode: false,
    showCanvas: false,
    showSpeakButton: true,
    enableDictation: true,
    enableKeyboardSpeak: true,
    enableInput: false,
    canvasPosition: 'overlay',
    displayScale: 1.0
  }
}];
Object.assign(DEFAULT_SETTINGS, {
  soundOn: true,
  showScratch: true,
  allowInput: true,
  autoNext: true,
  showStreak: true,
  showGoal: true,
  goalSets: 1,
  timerStudyMin: 25,
  timerBreakMin: 5,
  timerLongMin: 20
});
const DEFAULT_META = {
  subj: {},
  last: null,
  daily: {},
  exam: {}
};
function defaultCfg(subjectId, targetId) {
  if (subjectId === 'kanji') return {
    setId: targetId || PROBLEM_SETS[0].id,
    dir: 0,
    len: DEFAULT_SET_LEN,
    timer: false,
    filter: 'all',
    examDate: ''
  };
  if (subjectId === 'english') return {
    from: 1,
    to: 100,
    dir: 0,
    len: DEFAULT_SET_LEN,
    timer: false,
    filter: 'all',
    examDate: '',
    hand: false
  };
  if (subjectId === 'math') return {
    tpls: [],
    len: DEFAULT_SET_LEN,
    timer: false,
    filter: 'all'
  }; // 何も選ばない状態が初期値
  return {
    testId: '',
    dir: 0,
    len: DEFAULT_SET_LEN,
    timer: false,
    filter: 'all',
    hand: false
  };
}
const fmtMMSS = ms => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
};
function App() {
  const [, bump] = useReducer(x => x + 1, 0);

  // ── 起動・ログイン ──
  const [bootDone, setBootDone] = useState(false);
  const bootPromiseRef = useRef(null);
  const [authUser, setAuthUser] = useState(() => {
    try {
      const u = JSON.parse(safeStorage.getItem(AUTH_USER_KEY));
      return u && u.classNum && u.studentNum && u.token ? u : null;
    } catch (e) {
      return null;
    }
  });
  const [loginClassNum, setLoginClassNum] = useState('');
  const [loginStudentNum, setLoginStudentNum] = useState('');
  const [loginPin, setLoginPin] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const authRef = useRef(authUser);
  authRef.current = authUser;

  // ── 設定・個人データ（ログイン中はサーバーに自動保存） ──
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [presets, setPresets] = useState(DEFAULT_PRESETS);
  const [meta, setMeta] = useState(DEFAULT_META);
  const settingsRef = useRef(DEFAULT_SETTINGS);
  const presetsRef = useRef(DEFAULT_PRESETS);
  const metaRef = useRef(DEFAULT_META);
  const surveyDoneRef = useRef({});
  const prefsLoadedRef = useRef(false);
  const prefsTimerRef = useRef(null);
  settingsRef.current = settings;
  presetsRef.current = presets;
  const [targetTestInfo, setTargetTestInfo] = useState({
    id: '3-5',
    name: '漢字テスト 3年⑤'
  });
  const [selectedTargetId, setSelectedTargetId] = useState('3-5');

  // ── 教材 ──
  const [english, setEnglish] = useState(null); // 取り込んだ英単語帳（IndexedDB）
  const [customs, setCustoms] = useState([]); // 自作テスト
  const [customTexts, setCustomTexts] = useState({}); // 漢字の問題データ編集（この画面を開いている間のみ）
  const sampleEnglish = useMemo(() => {
    const items = ENGLISH_SAMPLE.items.map(it => ({
      ...it
    }));
    buildDistractors(items);
    return prepareEnglishMaterial({
      ...ENGLISH_SAMPLE,
      items
    });
  }, []);

  // ── 画面 ──
  const [screen, setScreen] = useState('home'); // home | config | quiz | result | break
  const [subjectId, setSubjectId] = useState('kanji');
  const [cfg, setCfg] = useState(null);
  const [starting, setStarting] = useState(false);
  const [modals, setModals] = useState({
    menu: false,
    list: false,
    edit: false,
    leaderboard: false,
    importEn: false,
    custom: false
  });
  const [activeTab, setActiveTab] = useState('study');
  const [toast, setToast] = useState({
    message: '',
    visible: false
  });
  const [statTick, setStatTick] = useState(0);
  const [listFilter, setListFilter] = useState('all');
  const [listData, setListData] = useState(null);
  const [tempRawText, setTempRawText] = useState('');
  const [presetName, setPresetName] = useState('');
  const [showPresetSave, setShowPresetSave] = useState(false);
  const [mathOpen, setMathOpen] = useState(false);

  // ── ランキング・アンケート ──
  const [leaderboardScope, setLeaderboardScope] = useState('class');
  const [leaderboardType, setLeaderboardType] = useState('today');
  const [rankingData, setRankingData] = useState(null);
  const [rankingsRefreshing, setRankingsRefreshing] = useState(false);
  const [surveyModal, setSurveyModal] = useState(null);
  const [surveyPrevTest, setSurveyPrevTest] = useState(PROBLEM_SETS[0].name);
  const [surveyScore, setSurveyScore] = useState('');

  // ── 出題中の状態 ──
  const Sref = useRef(null); // セット（共通エンジンの状態）
  const [qs, setQs] = useState(null); // 今の問題の表示状態
  const qsRef = useRef(null);
  qsRef.current = qs;
  const [result, setResult] = useState(null);
  const detailRef = useRef({});
  const timerRef = useRef(null);
  const autoNextRef = useRef(null);
  const canNextRef = useRef(null);
  const [tick, setTick] = useState(0);
  const [resumeInfo, setResumeInfo] = useState(null);

  // ── 手書きキャンバス ──
  const canvasRef = useRef(null);
  const canvasRightRef = useRef(null);
  const isDrawing = useRef(false);
  const lastX = useRef(0);
  const lastY = useRef(0);
  const lastTime = useRef(0);
  const currentStrokeWidth = useRef(4.0);
  const activeCanvasRef = useRef(null);

  // ── 進捗ストア ──
  const prRef = useRef(null);
  const handleAuthExpiredRef = useRef(null);
  if (!prRef.current) {
    prRef.current = new ProgressStore({
      api: sendApiRequest,
      storage: safeStorage,
      setNameOf: rowLabel,
      onAuthExpired: () => {
        if (handleAuthExpiredRef.current) handleAuthExpiredRef.current();
      }
    });
  }
  const PR = prRef.current;
  PR.setUser(authUser);
  const isGuest = !authUser;
  const credOf = u => ({
    classNum: u.classNum,
    studentNum: u.studentNum,
    token: u.token
  });
  const uidOf = u => u ? String(u.classNum).trim() + '|' + String(u.studentNum).trim() : '';
  const isAdmin = authUser && String(authUser.classNum).trim() === "1" && String(authUser.studentNum).trim() === "28";
  const showToast = msg => {
    setToast({
      message: msg,
      visible: true
    });
    setTimeout(() => setToast({
      message: '',
      visible: false
    }), 2200);
  };
  useEffect(() => {
    if (settings.darkMode) document.documentElement.classList.add('dark');else document.documentElement.classList.remove('dark');
  }, [settings.darkMode]);
  useEffect(() => {
    Sound.enabled = settings.soundOn !== false;
  }, [settings.soundOn]);

  // ════════════ 個人設定のDB保存（設定・プリセット・連続日数・試験日など） ════════════
  const buildPrefs = () => {
    const m = metaRef.current;
    const keep = {};
    Object.keys(m.daily).sort().slice(-35).forEach(k => {
      keep[k] = m.daily[k];
    });
    return {
      settings: settingsRef.current,
      presets: presetsRef.current,
      surveyDone: surveyDoneRef.current,
      v2: {
        subj: m.subj,
        last: m.last,
        daily: keep,
        exam: m.exam
      }
    };
  };
  const applyPrefs = prefs => {
    const p = prefs || {};
    const ns = {
      ...DEFAULT_SETTINGS,
      ...(p.settings || {})
    };
    settingsRef.current = ns;
    setSettings(ns);
    const np = Array.isArray(p.presets) && p.presets.length > 0 ? p.presets : DEFAULT_PRESETS;
    presetsRef.current = np;
    setPresets(np);
    surveyDoneRef.current = p.surveyDone || {};
    const v = p.v2 || {};
    const nm = {
      subj: v.subj || {},
      last: v.last || null,
      daily: v.daily || {},
      exam: v.exam || {}
    };
    metaRef.current = nm;
    setMeta(nm);
  };
  const schedulePrefsSave = () => {
    if (!authRef.current || !prefsLoadedRef.current) return;
    clearTimeout(prefsTimerRef.current);
    prefsTimerRef.current = setTimeout(() => {
      const user = authRef.current;
      if (!user) return;
      sendApiRequest({
        action: 'save_prefs',
        ...credOf(user),
        prefs: buildPrefs()
      }).then(res => {
        if (res && res.code === 'auth') handleAuthExpired();
      }).catch(() => {});
    }, 1500);
  };
  const commitSettings = ns => {
    settingsRef.current = ns;
    setSettings(ns);
    schedulePrefsSave();
  };
  const commitPresets = np => {
    presetsRef.current = np;
    setPresets(np);
    schedulePrefsSave();
  };
  const commitMeta = fn => {
    const nm = fn(metaRef.current);
    metaRef.current = nm;
    setMeta(nm);
    schedulePrefsSave();
  };
  const updateSetting = (key, value) => commitSettings({
    ...settingsRef.current,
    [key]: value
  });

  // ════════════ 端末内データの管理（8.5） ════════════
  // 別の利用者に切り替わったとき、前の利用者の端末内データを送らずに消す
  const purgeLocalData = async () => {
    PR.resetAll();
    safeStorage.removeItem(RESUME_KEY);
    await IDB.clear();
    setEnglish(null);
    setCustoms([]);
    Sref.current = null;
  };
  const loadMaterials = async user => {
    let en = await Materials.loadEnglish();
    // 同梱のCSV（data/target1900.js）を、ログイン中の端末に自動で登録する。CSVが更新されたら作り直す
    if (user && EMBEDDED_ENGLISH_CSV) {
      const srcHash = hashStr(EMBEDDED_ENGLISH_CSV);
      if (!en || en.srcHash && en.srcHash !== srcHash) {
        const parsed = parseEnglishCsv(EMBEDDED_ENGLISH_CSV);
        if (parsed.rows.length) {
          en = await buildEnglishMaterial(parsed.rows, en || null);
          en.srcHash = srcHash;
          await Materials.saveEnglish(en);
        }
      }
    }
    setEnglish(en);
    const all = await Materials.listCustom();
    const uid = uidOf(user);
    setCustoms(user ? all.filter(t => t.owner === uid) : []);
  };
  const refreshResume = user => {
    try {
      const raw = safeStorage.getItem(RESUME_KEY);
      if (!raw || !user) {
        setResumeInfo(null);
        return;
      }
      const d = JSON.parse(raw);
      if (!d || d.uid !== uidOf(user) || d.day !== dayStr(Date.now()) || !d.sess) {
        safeStorage.removeItem(RESUME_KEY);
        setResumeInfo(null);
        return;
      }
      setResumeInfo(d);
    } catch (e) {
      setResumeInfo(null);
    }
  };

  // ════════════ ログイン／ログアウト ════════════
  const resetSessionUi = () => {
    Sref.current = null;
    setQs(null);
    setResult(null);
    timerRef.current = null;
    clearTimeout(autoNextRef.current);
    clearTimeout(canNextRef.current);
  };
  const handleAuthExpired = () => {
    safeStorage.removeItem(AUTH_USER_KEY);
    authRef.current = null;
    prefsLoadedRef.current = false;
    PR.setUser(null);
    applyPrefs(null);
    setAuthUser(null);
    resetSessionUi();
    setScreen('home');
    setShowLoginPopup(true);
    showToast("ログインの有効期限が切れました。もう一度ログインしてください");
  };
  handleAuthExpiredRef.current = handleAuthExpired;
  const handleLogin = async e => {
    if (e) e.preventDefault();
    if (!loginClassNum || !loginStudentNum || !loginPin) {
      showToast("組、番号、暗証番号を入力してください");
      return;
    }
    setLoginLoading(true);
    try {
      const res = await sendApiRequest({
        action: 'auth',
        classNum: String(loginClassNum).trim(),
        studentNum: String(loginStudentNum).trim(),
        pin: String(loginPin).trim()
      });
      if (res && res.status === 'success' && res.name && res.token) {
        const userObj = {
          classNum: loginClassNum,
          studentNum: loginStudentNum,
          name: res.name,
          token: res.token
        };
        const prev = safeStorage.getItem(LAST_UID_KEY);
        const uid = uidOf(userObj);
        if (prev && prev !== uid) await purgeLocalData();else PR.resetAll();
        resetSessionUi();
        applyPrefs(res.prefs);
        prefsLoadedRef.current = true;
        if (res.targetInfo) {
          setTargetTestInfo(res.targetInfo);
          setSelectedTargetId(res.targetInfo.id);
        }
        authRef.current = userObj;
        PR.setUser(userObj);
        safeStorage.setItem(AUTH_USER_KEY, JSON.stringify(userObj));
        safeStorage.setItem(LAST_UID_KEY, uid);
        setAuthUser(userObj);
        setLoginPin('');
        setShowLoginPopup(false);
        setScreen('home');
        showToast(res.isFirstTime ? `暗証番号を登録しました！(${res.name})` : `${res.name} さん、ログインしました！`);
        loadMaterials(userObj);
        refreshResume(userObj);
        if (res.targetInfo) checkAndPromptSurvey(userObj, res.targetInfo.id);
      } else {
        showToast(res && res.message || "組・番号または暗証番号が違います");
      }
    } catch (err) {
      showToast("通信エラーが発生しました");
    } finally {
      setLoginLoading(false);
    }
  };
  const handleLogout = async () => {
    if (!window.confirm("ログアウトしますか？\n（未送信の記録を先に送信し、この端末の英単語教材データを消します）")) return;
    await PR.sync();
    safeStorage.removeItem(AUTH_USER_KEY);
    safeStorage.removeItem(LAST_UID_KEY);
    authRef.current = null;
    prefsLoadedRef.current = false;
    await purgeLocalData();
    PR.setUser(null);
    applyPrefs(null);
    setAuthUser(null);
    setResumeInfo(null);
    resetSessionUi();
    setScreen('home');
    setModals(prev => ({
      ...prev,
      leaderboard: false,
      menu: false
    }));
    showToast("ログアウトしました");
  };

  // ════════════ 起動（0〜3秒の乱数の待ちで、クラス一斉の起動を分散させる：12.2） ════════════
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      const user = authRef.current;
      let res = null;
      try {
        res = await withTimeout(sendApiRequest(user ? {
          action: 'load_user',
          ...credOf(user)
        } : {
          action: 'get_target'
        }), 8000);
      } catch (e) {}
      if (cancelled) return;
      if (res) {
        if (user) {
          if (res.status === 'success') {
            applyPrefs(res.prefs);
            prefsLoadedRef.current = true;
          } else if (res.code === 'auth') {
            safeStorage.removeItem(AUTH_USER_KEY);
            authRef.current = null;
            PR.setUser(null);
            setAuthUser(null);
          }
        }
        if (res.targetInfo) {
          setTargetTestInfo(res.targetInfo);
          setSelectedTargetId(res.targetInfo.id);
        }
      } else if (user) {
        showToast("通信できませんでした。電波の良い場所で再読み込みしてください");
      }
      const u2 = authRef.current;
      if (u2) {
        const prev = safeStorage.getItem(LAST_UID_KEY);
        if (prev && prev !== uidOf(u2)) await purgeLocalData();
        safeStorage.setItem(LAST_UID_KEY, uidOf(u2));
        PR.restore();
        if (PR.hasPending()) PR.sync();
      }
      await loadMaterials(u2);
      refreshResume(u2);
      setBootDone(true);
    };
    const delay = isSchoolRelay() ? Math.floor(Math.random() * 3000) : 0;
    const t = setTimeout(() => {
      bootPromiseRef.current = run();
    }, delay);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, []);
  const ensureBoot = async () => {
    if (bootDone) return;
    for (let i = 0; i < 100 && !bootPromiseRef.current; i++) await new Promise(r => setTimeout(r, 100));
    if (bootPromiseRef.current) await bootPromiseRef.current;
  };

  // 自動の再送（送信に失敗した分だけ）＋ 画面を離れるときにまとめて送信
  useEffect(() => {
    const timer = setInterval(() => {
      if (!authRef.current) return;
      if (PR.hasPending() && PR.failedAt && Date.now() - PR.failedAt > RETRY_SYNC_MS) PR.sync();
    }, 10000);
    const flush = () => {
      PR.persistNow();
      if (authRef.current && PR.hasPending()) PR.sync();
    };
    const onVis = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', flush);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', flush);
    };
  }, []);

  // ════════════ ランキング ════════════
  const fetchRankings = async ({
    silent = false,
    afterSync = false
  } = {}) => {
    if (!silent) setRankingsRefreshing(true);
    try {
      if (afterSync && authRef.current && PR.hasPending()) await PR.sync();
      const res = await sendApiRequest({
        action: 'ranking'
      });
      if (res && res.all) {
        setRankingData(res);
        if (res.targetInfo) setTargetTestInfo(res.targetInfo);
      }
    } catch (e) {
      if (!silent) showToast("ランキング取得に失敗しました");
    } finally {
      if (!silent) setRankingsRefreshing(false);
    }
  };
  useEffect(() => {
    if (!modals.leaderboard) return;
    const timer = setInterval(() => fetchRankings({
      silent: true
    }), RANK_OPEN_REFRESH_MS);
    return () => clearInterval(timer);
  }, [modals.leaderboard]);
  const openLeaderboard = () => {
    setModals(prev => ({
      ...prev,
      leaderboard: true
    }));
    fetchRankings({
      silent: !!rankingData,
      afterSync: true
    });
  };
  const handleSetTarget = async () => {
    const targetObj = PROBLEM_SETS.find(s => s.id === selectedTargetId);
    if (!targetObj || !authUser) return;
    try {
      const res = await sendApiRequest({
        action: 'set_target',
        ...credOf(authUser),
        targetId: targetObj.id,
        targetName: targetObj.name
      });
      if (res && res.status === 'success') {
        setTargetTestInfo({
          id: targetObj.id,
          name: targetObj.name
        });
        showToast(`「今回」を【${targetObj.name}】に設定しました！`);
        fetchRankings({
          afterSync: true
        });
      } else if (res && res.code === 'auth') handleAuthExpired();else showToast(res && res.message || "設定に失敗しました");
    } catch (e) {
      showToast("設定に失敗しました");
    }
  };

  // ════════════ アンケート ════════════
  const checkAndPromptSurvey = (userObj, setId) => {
    if (!userObj || surveyDoneRef.current[setId]) return;
    const setObj = PROBLEM_SETS.find(s => s.id === setId);
    if (!setObj) return;
    setSurveyModal({
      user: userObj,
      setId: setId,
      setName: setObj.name
    });
  };
  const markSurveyDone = setId => {
    surveyDoneRef.current = {
      ...surveyDoneRef.current,
      [setId]: true
    };
    schedulePrefsSave();
  };
  const handleSurveySubmit = async e => {
    if (e) e.preventDefault();
    if (!surveyScore) {
      showToast("点数を入力してください");
      return;
    }
    markSurveyDone(surveyModal.setId);
    try {
      await sendApiRequest({
        action: 'survey_score',
        ...credOf(surveyModal.user),
        userName: surveyModal.user.name,
        currentTestName: surveyModal.setName,
        previousTestName: surveyPrevTest,
        score: Number(surveyScore)
      });
      showToast("ご協力ありがとうございました！");
    } catch (err) {}
    setSurveyScore('');
    setSurveyModal(null);
  };
  const handleSurveySkip = () => {
    markSurveyDone(surveyModal.setId);
    setSurveyModal(null);
  };

  // ════════════ 教材の組み立て ════════════
  const kanjiSetFor = c => isGuest && GUEST_SAMPLE_ONLY ? KANJI_SAMPLE_SET : PROBLEM_SETS.find(s => s.id === c.setId) || PROBLEM_SETS[0];
  const englishMat = isGuest ? sampleEnglish : english;
  const customsAvailable = !isGuest;
  const buildScope = (sid, c) => {
    if (sid === 'kanji') {
      const set = kanjiSetFor(c);
      const text = !isGuest && customTexts[set.id] !== undefined ? customTexts[set.id] : set.data;
      return {
        items: parseProblemData(text).map(it => ({
          ...it,
          row: set.id
        })),
        rows: [set.id],
        title: set.name,
        ctx: {},
        scopeKey: set.id
      };
    }
    if (sid === 'english') {
      const mat = englishMat;
      if (!mat) return null;
      const from = Math.max(1, Number(c.from) || 1),
        to = Math.max(from, Number(c.to) || from);
      const items = mat.items.filter(it => it.no >= from && it.no <= to).map(it => ({
        key: 'w' + it.no,
        no: it.no,
        en: it.en,
        ja: it.ja,
        ex: it.ex,
        dist: it.dist,
        row: isGuest ? 'en_sample' : englishRowId(mat.id, it.no)
      }));
      const rows = Array.from(new Set(items.map(i => i.row)));
      return {
        items,
        rows,
        title: `英単語 ${from}〜${to}`,
        ctx: {
          english: mat
        },
        scopeKey: from + '-' + to,
        hand: false
      };
    }
    if (sid === 'math') {
      const ids = c.tpls || [];
      const items = MATH_TEMPLATES.filter(t => ids.indexOf(t.id) >= 0).map(t => ({
        key: t.id,
        tpl: t,
        row: 'math_basic'
      }));
      return {
        items,
        rows: ['math_basic'],
        title: '数学（計算）',
        ctx: {},
        scopeKey: ids.join('')
      };
    }
    const test = customs.find(t => t.id === c.testId);
    if (!test) return null;
    return {
      items: test.items.map(it => ({
        ...it,
        row: test.id
      })),
      rows: [test.id],
      title: test.title,
      ctx: {},
      scopeKey: test.id,
      hand: !!test.hand
    };
  };
  const attachStates = items => {
    items.forEach(it => {
      const enc = PR.encOf(it.row, it.key);
      it.st = enc ? decodeStates(enc) : newStates();
    });
    return items;
  };
  const dirsOf = (sid, c) => sid === 'math' ? [0] : c.dir === 2 ? [0, 1] : [c.dir === 1 ? 1 : 0];
  const mkCtx = sc => {
    const S = Sref.current;
    const base = S && S.sc || sc || {
      ctx: {},
      items: []
    };
    return {
      settings: settingsRef.current,
      english: base.ctx.english,
      items: base.items,
      itemCount: base.items.length,
      hand: !!(base.hand || S && S.cfg && S.cfg.hand)
    };
  };
  const filterPass = (ds, f) => f === 'star' ? ds.star : f === 'wrong1' ? (ds.wrongCount || 0) >= 1 : f === 'wrong2' ? (ds.consecutiveWrong || 0) >= 2 : true;

  // 設定画面・ホームの進み具合（習熟段階の人数、定着数）
  const scopeStats = useMemo(() => {
    if (screen !== 'config' || !cfg) return null;
    const sc = buildScope(subjectId, cfg);
    if (!sc) return null;
    attachStates(sc.items);
    const leveled = SUBJECTS[subjectId].leveled;
    const dirs = dirsOf(subjectId, cfg);
    const out = {
      total: sc.items.length * dirs.length,
      lv: [0, 0, 0, 0],
      settled: 0,
      unseen: 0,
      weak: 0,
      star: 0
    };
    sc.items.forEach(it => dirs.forEach(d => {
      const ds = it.st[d];
      const seen = ds.asked > 0 || ds.legacy;
      if (!seen) out.unseen++;
      if (leveled) out.lv[seen ? Math.min(3, Math.max(1, effectiveLevel(ds, settings.allowInput !== false))) : 0]++;
      if (isSettled(ds, leveled)) out.settled++;
      if (ds.wrongCount > 0 && !ds.ok) out.weak++;
      if (ds.star) out.star++;
    }));
    return out;
  }, [screen, cfg, subjectId, statTick, english, customs, settings.allowInput]);
  useEffect(() => {
    if (screen !== 'config' || !cfg || !authUser) return;
    const sc = buildScope(subjectId, cfg);
    if (!sc) return;
    let alive = true;
    Promise.all(sc.rows.map(r => PR.ensureLoaded(r))).then(() => {
      if (alive) setStatTick(t => t + 1);
    });
    return () => {
      alive = false;
    };
  }, [screen, subjectId, cfg && cfg.setId, cfg && cfg.from, cfg && cfg.to, cfg && cfg.testId, authUser]);

  // ════════════ 出題 ════════════
  const clearCanvas = () => {
    [canvasRef.current, canvasRightRef.current].forEach(c => {
      if (!c) return;
      c.getContext('2d').clearRect(0, 0, c.width, c.height);
    });
  };
  const saveResume = () => {
    const S = Sref.current,
      user = authRef.current;
    if (!S || !user || S.timer) return;
    try {
      safeStorage.setItem(RESUME_KEY, JSON.stringify({
        uid: uidOf(user),
        day: dayStr(Date.now()),
        subjectId: S.cfg.subjectId,
        cfg: S.cfg,
        sess: serializeSession(S)
      }));
    } catch (e) {}
  };
  const dailyAdd = patch => {
    const key = dayStr(Date.now());
    commitMeta(m => {
      const cur = m.daily[key] || {
        sets: 0,
        count: 0,
        ok: 0,
        sec: 0
      };
      return {
        ...m,
        daily: {
          ...m.daily,
          [key]: {
            sets: cur.sets + (patch.sets || 0),
            count: cur.count + (patch.count || 0),
            ok: cur.ok + (patch.ok || 0),
            sec: cur.sec + (patch.sec || 0)
          }
        }
      };
    });
  };
  const nextQuestion = () => {
    const S = Sref.current;
    if (!S) return;
    clearTimeout(autoNextRef.current);
    clearTimeout(canNextRef.current);
    const T = timerRef.current;
    if (S.timer && T && !T.onBreak && Date.now() - T.phaseStart >= T.studyMs) {
      startBreak();
      return;
    }
    const cur = pickNext(S, Date.now());
    if (!cur) {
      finishSession();
      return;
    }
    const subj = SUBJECTS[S.cfg.subjectId];
    const item = cur.pair.item,
      dir = cur.pair.dir;
    const q = subj.make(item, dir, item.st[dir], mkCtx(), cur.seed);
    setQs({
      q,
      dir,
      item,
      isReask: cur.isReask,
      phase: 'answering',
      chosen: null,
      pending: null,
      input: '',
      revealed: false,
      shownAt: Date.now(),
      grade: null,
      out: null,
      canNext: false,
      userAnswer: '',
      level: item.st[dir].level,
      slotNo: S.slot + 1
    });
    clearCanvas();
  };
  const submit = (grade, userAnswer, chosenId) => {
    const S = Sref.current,
      st = qsRef.current;
    if (!S || !S.cur || !st || st.phase !== 'answering') return;
    const cur = S.cur,
      pair = cur.pair,
      sid = S.cfg.subjectId,
      subj = SUBJECTS[sid];
    const now = Date.now();
    const ms = Math.min(now - st.shownAt, MAX_ANSWER_MS);
    const out = recordAnswer(S, {
      grade,
      ms,
      now,
      form: st.q.form,
      leveled: subj.leveled,
      allowInput: settingsRef.current.allowInput !== false
    });
    S.studyMs += ms;
    if (out.changed) PR.put(pair.item.row, pair.item.key, encodeStates(pair.item.st));
    if (!out.isReask && out.valid) {
      dailyAdd({
        count: 1,
        ok: grade === 'ok' ? 1 : 0,
        sec: Math.round(ms / 1000)
      });
      if (authRef.current) {
        if (grade === 'ok' && sid !== 'custom') PR.addCount(pair.item.row, 1); // ランキングは「初回で正解した数」。自作テストは対象外（4.5）
        PR.answersSinceSync += 1;
        if (PR.answersSinceSync >= SYNC_EVERY_ANSWERS) PR.sync();
      }
      if (S.exam) commitMeta(m => ({
        ...m,
        exam: {
          ...m.exam,
          [S.exam.key]: {
            day: S.exam.day,
            quota: S.exam.quota,
            newDone: S.exam.newDone
          }
        }
      }));
    }
    if (!out.isReask) detailRef.current[pair.item.key + '|' + pair.dir] = {
      prompt: st.q.prompt,
      answer: st.q.answer,
      user: userAnswer || ''
    };
    saveResume();
    if (settingsRef.current.soundOn !== false) Sound.play(grade === 'ok' ? 'ok' : grade === 'tri' ? 'ng' : 'ng');
    if (st.q.form === 'write') {
      nextQuestion();
      return;
    } // 書き込み型：自己採点のあと、そのまま次へ
    setQs({
      ...st,
      phase: 'feedback',
      grade,
      out,
      chosen: chosenId || null,
      userAnswer: userAnswer || '',
      canNext: grade === 'ok'
    });
    if (grade === 'ok') {
      if (settingsRef.current.autoNext !== false) autoNextRef.current = setTimeout(() => nextQuestion(), CORRECT_AUTO_NEXT_MS);
    } else {
      canNextRef.current = setTimeout(() => setQs(prev => prev ? {
        ...prev,
        canNext: true
      } : prev), NEXT_DELAY_MS); // 固定の待ち時間で急かさない（最短0.8秒後）
    }
  };
  const answerChoice = choice => submit(choice.correct ? 'ok' : 'ng', choice.text, choice.id);
  const answerInput = () => {
    const st = qsRef.current;
    if (!st || st.phase !== 'answering' || !st.input.trim()) return;
    const subj = SUBJECTS[Sref.current.cfg.subjectId];
    submit(subj.judge(st.q, st.input, st.dir) ? 'ok' : 'ng', st.input.trim());
  };
  const answerSkip = () => submit('skip', '');
  const goNext = () => {
    const st = qsRef.current;
    if (!st || st.phase !== 'feedback' || !st.canNext && st.grade !== 'ok') return;
    nextQuestion();
  };
  const revealWrite = () => {
    const st = qsRef.current;
    if (st && st.phase === 'answering' && !st.revealed) {
      setQs({
        ...st,
        revealed: true
      });
      if (settingsRef.current.autoSpeak && st.q.speak) speakText(st.q.speak.text, st.q.speak.lang, speechRates[settingsRef.current.rateIndex].value);
    }
  };
  const toggleStar = (item, dir) => {
    const ds = item.st[dir];
    ds.star = !ds.star;
    PR.put(item.row, item.key, encodeStates(item.st));
    bump();
    showToast(ds.star ? "要復習に追加しました" : "要復習から外しました");
  };

  // ── セットの開始・終了 ──
  const startSession = async (sid, cfgIn, resumeSess) => {
    if (starting) return;
    setStarting(true);
    try {
      await ensureBoot();
      const c = {
        ...defaultCfg(sid, targetTestInfo.id),
        ...cfgIn
      };
      if (isGuest) {
        if (sid === 'custom') {
          showToast('自作テストはログイン後に使えます');
          return;
        }
      }
      const sc = buildScope(sid, c);
      if (!sc || sc.items.length === 0) {
        showToast(sid === 'english' && !englishMat ? '英単語の教材を取り込んでください' : sid === 'math' ? '分野か種類を1つ以上選んでください' : '問題がありません');
        return;
      }
      const loaded = await Promise.all(sc.rows.map(r => PR.ensureLoaded(r)));
      if (loaded.some(x => !x)) {
        showToast("学習の記録を読み込めませんでした。通信を確認して、もう一度お試しください");
        return;
      }
      attachStates(sc.items);
      const dirs = dirsOf(sid, c);
      let pairs = [];
      sc.items.forEach(it => dirs.forEach(d => pairs.push({
        item: it,
        dir: d
      })));
      if (c.onlyKeys) {
        const set = {};
        c.onlyKeys.forEach(k => {
          set[k] = 1;
        });
        pairs = pairs.filter(p => set[p.item.key + '|' + p.dir]);
      } else if (c.filter && c.filter !== 'all') pairs = pairs.filter(p => filterPass(p.item.st[p.dir], c.filter));
      if (pairs.length === 0) {
        showToast(c.filter === 'star' ? '★要復習の問題がありません' : '該当する問題がありません');
        return;
      }
      const subj = SUBJECTS[sid];
      const sc2 = {
        ...sc
      };
      const mk = () => ({
        settings: settingsRef.current,
        english: sc.ctx.english,
        items: sc.items,
        itemCount: sc.items.length,
        hand: !!(sc.hand || c.hand)
      });
      const formOf = p => subj.formOf(p.item, p.dir, p.item.st[p.dir], mk());
      const cfgSave = {
        ...c,
        subjectId: sid
      };
      let S;
      if (resumeSess) {
        S = restoreSession(resumeSess, pairs, formOf);
        S.cfg = cfgSave;
      } else {
        const len = c.timer ? 0 : Math.min(c.len || DEFAULT_SET_LEN, Math.max(pairs.length, 1) >= 1 ? 999 : 1);
        S = createSession({
          cfg: cfgSave,
          pairs,
          formOf,
          len: c.timer ? 0 : c.len || DEFAULT_SET_LEN,
          timer: !!c.timer,
          now: Date.now()
        });
        // 試験日からの逆算（5.6）
        if (c.examDate && !c.onlyKeys && sid !== 'math' && sid !== 'custom') {
          const daysLeft = dayNumFromStr(c.examDate) - dayNum(Date.now());
          if (daysLeft >= 0) {
            const key = sid + '|' + sc.scopeKey,
              today = dayStr(Date.now());
            const saved = metaRef.current.exam[key];
            let quota, newDone;
            if (saved && saved.day === today) {
              quota = saved.quota;
              newDone = saved.newDone || 0;
            } else {
              const unseen = pairs.filter(p => {
                const ds = p.item.st[p.dir];
                return ds.asked === 0 && !ds.legacy;
              }).length;
              quota = examQuota(unseen, daysLeft);
              newDone = 0;
              commitMeta(m => ({
                ...m,
                exam: {
                  ...m.exam,
                  [key]: {
                    day: today,
                    quota,
                    newDone
                  }
                }
              }));
            }
            S.exam = {
              key,
              day: today,
              quota,
              newDone,
              daysLeft
            };
          }
        }
      }
      S.sc = sc2;
      Sref.current = S;
      detailRef.current = {};
      const saveCfg = {
        ...c
      };
      delete saveCfg.onlyKeys;
      commitMeta(m => ({
        ...m,
        subj: {
          ...m.subj,
          [sid]: saveCfg
        },
        last: {
          subjectId: sid,
          cfg: saveCfg
        }
      }));
      if (S.timer) {
        const st = settingsRef.current;
        timerRef.current = {
          phaseStart: Date.now(),
          studyMs: (st.timerStudyMin || 25) * 60000,
          onBreak: false,
          breakMs: 0,
          breakStart: 0,
          cycle: 1,
          studyDone: 0
        };
      } else timerRef.current = null;
      setResult(null);
      setSubjectId(sid);
      setCfg(c);
      setScreen('quiz');
      nextQuestion();
    } finally {
      setStarting(false);
    }
  };
  const buildResultDetail = r => {
    const S = Sref.current;
    const d = detailRef.current[r.k + '|' + r.d];
    if (d) return d;
    const p = S.pairs.filter(x => x.item.key === r.k && x.dir === r.d)[0];
    if (!p) return {
      prompt: '',
      answer: '',
      user: ''
    };
    const q = SUBJECTS[S.cfg.subjectId].make(p.item, r.d, p.item.st[r.d], mkCtx(), r.seed);
    return {
      prompt: q.prompt,
      answer: q.answer,
      user: ''
    };
  };
  const finishSession = () => {
    const S = Sref.current;
    if (!S) return;
    clearTimeout(autoNextRef.current);
    clearTimeout(canNextRef.current);
    const sm = summarize(S);
    if (sm.total > 0) dailyAdd({
      sets: 1
    });
    safeStorage.removeItem(RESUME_KEY);
    setResumeInfo(null);
    if (authRef.current && PR.hasPending()) PR.sync();
    if (settingsRef.current.soundOn !== false && sm.total > 0) Sound.play('clear');
    const wrongs = sm.wrongs.map(r => ({
      ...r,
      ...buildResultDetail(r)
    }));
    setResult({
      sm,
      wrongs,
      cfg: S.cfg,
      studySec: Math.round(S.studyMs / 1000),
      timer: S.timer,
      exam: S.exam
    });
    setQs(null);
    setScreen('result');
  };
  const quitSession = () => {
    clearTimeout(autoNextRef.current);
    clearTimeout(canNextRef.current);
    const S = Sref.current;
    if (S && !S.timer && S.results.length > 0) {
      saveResume();
      refreshResume(authRef.current);
    } else if (S && S.timer && S.results.length > 0) {
      finishSession();
      return;
    }
    if (authRef.current && PR.hasPending()) PR.sync();
    setQs(null);
    setScreen('home');
  };

  // ── タイマー学習（5.9） ──
  const startBreak = () => {
    const T = timerRef.current,
      st = settingsRef.current;
    if (!T) return;
    T.onBreak = true;
    T.breakStart = Date.now();
    T.breakMs = (T.cycle % 4 === 0 ? st.timerLongMin || 20 : st.timerBreakMin || 5) * 60000;
    T.studyDone += 1;
    setQs(null);
    setScreen('break');
  };
  const endBreak = () => {
    const T = timerRef.current;
    if (!T) return;
    T.onBreak = false;
    T.cycle += 1;
    T.phaseStart = Date.now();
    setScreen('quiz');
    nextQuestion();
  };
  useEffect(() => {
    if (screen !== 'break' && !(screen === 'quiz' && Sref.current && Sref.current.timer)) return;
    const t = setInterval(() => {
      setTick(x => x + 1);
      const T = timerRef.current;
      if (screen === 'break' && T && Date.now() - T.breakStart >= T.breakMs) endBreak();
    }, 500);
    return () => clearInterval(t);
  }, [screen]);
  const resumeSession = async () => {
    if (!resumeInfo) return;
    await startSession(resumeInfo.subjectId, resumeInfo.cfg, resumeInfo.sess);
  };
  const continueLearning = async () => {
    if (resumeInfo) {
      await resumeSession();
      return;
    }
    const last = meta.last;
    if (last && last.subjectId && !(isGuest && last.subjectId === 'custom')) {
      if (isGuest) {
        await startSession(last.subjectId, last.subjectId === 'kanji' ? {
          ...last.cfg,
          setId: KANJI_SAMPLE_SET.id
        } : last.cfg);
        return;
      }
      await startSession(last.subjectId, last.cfg);
    } else {
      await startSession('kanji', {
        ...defaultCfg('kanji', targetTestInfo.id),
        setId: targetTestInfo.id
      });
    }
  };
  const openConfig = sid => {
    const saved = meta.subj[sid];
    let c = {
      ...defaultCfg(sid, targetTestInfo.id),
      ...(saved || {})
    };
    if (sid === 'kanji' && !isGuest && !PROBLEM_SETS.some(s => s.id === c.setId)) c.setId = targetTestInfo.id;
    if (sid === 'custom' && (!c.testId || !customs.some(t => t.id === c.testId))) c.testId = customs[0] ? customs[0].id : '';
    c.filter = 'all';
    setSubjectId(sid);
    setCfg(c);
    setScreen('config');
  };

  // ════════════ 英単語の取込・自作テスト ════════════
  const [importState, setImportState] = useState({
    text: '',
    parsed: null,
    diff: null,
    busy: false,
    progress: 0,
    fileName: ''
  });
  const [customForm, setCustomForm] = useState({
    title: '',
    text: '',
    parsed: null,
    hand: false
  });
  const analyzeImport = (text, fileName) => {
    const parsed = parseEnglishCsv(text);
    const diff = english ? diffMaterial(english.items, parsed.rows) : null;
    setImportState(s => ({
      ...s,
      text,
      parsed,
      diff,
      fileName: fileName || s.fileName
    }));
  };
  const pickImportFile = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.txt,.tsv,text/csv,text/plain';
    input.onchange = e => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = ev => analyzeImport(String(ev.target.result || ''), f.name);
      reader.readAsText(f, 'utf-8');
    };
    input.click();
  };
  const commitImport = async () => {
    const p = importState.parsed;
    if (!p || p.rows.length === 0 || importState.busy) return;
    setImportState(s => ({
      ...s,
      busy: true,
      progress: 0
    }));
    await new Promise(r => setTimeout(r, 30));
    try {
      const mat = await buildEnglishMaterial(p.rows, english, (i, n) => {});
      await Materials.saveEnglish(mat);
      setEnglish(mat);
      showToast(`英単語 ${mat.items.length}語を取り込みました（版 ${mat.version}）`);
      setImportState({
        text: '',
        parsed: null,
        diff: null,
        busy: false,
        progress: 0,
        fileName: ''
      });
      setModals(prev => ({
        ...prev,
        importEn: false
      }));
    } catch (e) {
      showToast('取り込みに失敗しました');
      setImportState(s => ({
        ...s,
        busy: false
      }));
    }
  };
  const saveCustomTest = async () => {
    const title = customForm.title.trim();
    const parsed = customForm.parsed || parseCustomText(customForm.text);
    if (!title) {
      showToast('テストの名前を入力してください');
      return;
    }
    if (parsed.items.length < 2) {
      showToast('2問以上の問題が必要です');
      return;
    }
    const id = 'my_' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    const t = {
      id,
      title: title.slice(0, 40),
      items: parsed.items,
      owner: uidOf(authRef.current),
      createdAt: Date.now(),
      hand: !!customForm.hand
    };
    await Materials.saveCustom(t);
    setCustoms(prev => [t, ...prev]);
    setCustomForm({
      title: '',
      text: '',
      parsed: null,
      hand: false
    });
    showToast(`「${t.title}」を作りました（${t.items.length}問）`);
  };
  const deleteCustomTest = async t => {
    if (!window.confirm(`「${t.title}」を削除しますか？（学習の記録も使われなくなります）`)) return;
    await Materials.deleteCustom(t.id);
    setCustoms(prev => prev.filter(x => x.id !== t.id));
    if (cfg && cfg.testId === t.id) setCfg({
      ...cfg,
      testId: ''
    });
  };

  // ════════════ 問題リスト・データ管理 ════════════
  const openList = (sid, c) => {
    const sc = buildScope(sid, c);
    if (!sc) {
      showToast('問題がありません');
      return;
    }
    Promise.all(sc.rows.map(r => PR.ensureLoaded(r))).then(() => {
      attachStates(sc.items);
      setListData({
        sid,
        cfg: c,
        sc,
        dirs: dirsOf(sid, c)
      });
      setListFilter('all');
      setModals(prev => ({
        ...prev,
        menu: false,
        list: true
      }));
    });
  };
  const applyCustomData = () => {
    const sid = kanjiSetFor(cfg || defaultCfg('kanji', targetTestInfo.id)).id;
    setCustomTexts(prev => ({
      ...prev,
      [sid]: tempRawText
    }));
    setModals(prev => ({
      ...prev,
      edit: false
    }));
    showToast("問題データを更新しました");
  };
  const resetProgressFor = async (sid, c) => {
    const sc = buildScope(sid, c);
    if (!sc) return;
    if (!window.confirm(`「${sc.title}」の学習履歴(進捗・★マーク)を削除して最初からやり直しますか？`)) return;
    for (const row of sc.rows) {
      if (authRef.current) {
        try {
          const res = await sendApiRequest({
            action: 'reset_progress',
            ...credOf(authRef.current),
            setId: row
          });
          if (!res || res.status !== 'success') {
            if (res && res.code === 'auth') handleAuthExpired();else showToast("リセットに失敗しました");
            return;
          }
        } catch (e) {
          showToast("リセットに失敗しました");
          return;
        }
      }
      PR.dirty[row] = new Map();
      PR.synced[row] = new Map();
      PR.loaded[row] = Date.now();
    }
    PR.persistNow();
    setStatTick(t => t + 1);
    setModals(prev => ({
      ...prev,
      menu: false
    }));
    showToast("学習データをリセットしました");
  };
  const exportJSON = () => {
    const progress = {};
    Object.keys(PR.synced).concat(Object.keys(PR.dirty)).forEach(row => {
      if (progress[row]) return;
      const m = {};
      (PR.synced[row] || new Map()).forEach((v, k) => {
        m[k] = v;
      });
      (PR.dirty[row] || new Map()).forEach((v, k) => {
        m[k] = v;
      });
      progress[row] = m;
    });
    const data = {
      version: 3,
      exportedAt: new Date().toISOString(),
      settings,
      presets,
      progress
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `練習サイト_バックアップ_${dayStr(Date.now())}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('バックアップを保存しました');
  };
  const importJSON = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          if (!window.confirm("バックアップを読み込みますか？（同じ問題の記録は上書きされます）")) return;
          if (data.settings) commitSettings({
            ...DEFAULT_SETTINGS,
            ...data.settings
          });
          if (Array.isArray(data.presets) && data.presets.length > 0) commitPresets(data.presets);
          if (data.progress && data.version === 3) {
            Object.keys(data.progress).forEach(row => {
              if (!/^[A-Za-z0-9_-]{1,60}$/.test(row)) return;
              const m = data.progress[row] || {};
              Object.keys(m).slice(0, MAX_STATE_ITEMS_PER_SET).forEach(k => {
                if (/^[0-9a-z]{1,16}$/.test(k) && /^[0-9,]+$/.test(String(m[k]))) PR.put(row, k, String(m[k]));
              });
            });
            if (authRef.current) PR.sync();
          } else if (data.progress) showToast('古い形式のバックアップの進捗は読み込めません（設定のみ反映）');
          setStatTick(t => t + 1);
          showToast('読み込みました');
        } catch (err) {
          showToast('JSONの解析に失敗しました');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };
  const applyPreset = preset => {
    commitSettings({
      ...settingsRef.current,
      ...preset.settings
    });
    showToast(`プリセット「${preset.name}」を適用しました`);
  };
  const savePreset = () => {
    if (!presetName.trim()) return;
    const np = {
      id: `preset_${Date.now()}`,
      name: presetName.trim(),
      settings: {
        ...settingsRef.current
      }
    };
    commitPresets([...presetsRef.current, np]);
    setPresetName('');
    setShowPresetSave(false);
    showToast(`プリセット「${np.name}」を保存しました`);
  };
  const deletePreset = (id, e) => {
    e.stopPropagation();
    commitPresets(presetsRef.current.filter(p => p.id !== id));
    showToast('プリセットを削除しました');
  };

  // ════════════ 手書きキャンバス ════════════
  const draw = e => {
    const canvas = activeCanvasRef.current;
    if (!isDrawing.current || !canvas) return;
    e.preventDefault();
    const ctx = canvas.getContext('2d');
    let clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let clientY = e.touches ? e.touches[0].clientY : e.clientY;
    let pressure = e.touches && e.touches[0].force ? e.touches[0].force : e.pressure || 0.5;
    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);
    const now = Date.now();
    const dt = now - lastTime.current;
    const dist = Math.hypot(x - lastX.current, y - lastY.current);
    let speed = Math.min(dist / (dt || 1), 5);
    let targetWidth = 4.5;
    if (e.pointerType === 'pen' || e.touches) targetWidth = 1.5 + pressure * 8.5;else targetWidth = 6.8 - speed * 1.0;
    currentStrokeWidth.current = Math.max(1.5, Math.min(10.0, currentStrokeWidth.current * 0.72 + targetWidth * 0.28));
    ctx.lineWidth = currentStrokeWidth.current;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = document.documentElement.classList.contains('dark') ? '#60a5fa' : '#2563eb';
    ctx.beginPath();
    ctx.moveTo(lastX.current, lastY.current);
    ctx.lineTo(x, y);
    ctx.stroke();
    lastX.current = x;
    lastY.current = y;
    lastTime.current = now;
  };
  const startDrawing = e => {
    e.preventDefault();
    const canvas = e.target.closest('canvas');
    if (!canvas) return;
    activeCanvasRef.current = canvas;
    isDrawing.current = true;
    let clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const rect = canvas.getBoundingClientRect();
    lastX.current = (clientX - rect.left) * (canvas.width / rect.width);
    lastY.current = (clientY - rect.top) * (canvas.height / rect.height);
    lastTime.current = Date.now();
    currentStrokeWidth.current = 4.0;
  };
  const stopDrawing = e => {
    if (e) e.preventDefault();
    isDrawing.current = false;
  };
  const curForm = qs && qs.q ? qs.q.form : null;
  // 手書きキャンバス：書き込み型の問題では「手書きキャンバス」の設定、科目が計算用メモを持つとき（数学）は「計算用メモ」の設定に従う
  const curScratch = !!(screen === 'quiz' && Sref.current && SUBJECTS[Sref.current.cfg.subjectId].scratch && curForm && curForm !== 'write' && settings.showScratch !== false);
  const canvasOn = screen === 'quiz' && !!qs && (curForm === 'write' && settings.showCanvas || curScratch);
  const isSidePanel = canvasOn && settings.canvasPosition !== 'overlay';
  useEffect(() => {
    const setupCanvas = canvas => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = rect.width * 2;
      canvas.height = rect.height * 2;
      const ctx = canvas.getContext('2d');
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = document.documentElement.classList.contains('dark') ? '#60a5fa' : '#2563eb';
    };
    if (canvasOn) {
      const timer = setTimeout(() => {
        setupCanvas(canvasRef.current);
        setupCanvas(canvasRightRef.current);
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [screen, curForm, canvasOn, settings.showCanvas, settings.darkMode, settings.canvasPosition, settings.displayScale, qs && qs.slotNo]);

  // ════════════ キーボード（4.2：選択肢は1〜6キーと決定キー） ════════════
  const keyHandlerRef = useRef(null);
  keyHandlerRef.current = e => {
    const tag = e.target && e.target.tagName || '';
    if (tag === 'TEXTAREA' || tag === 'SELECT') return;
    const anyModal = Object.values(modals).some(Boolean) || surveyModal || showLoginPopup;
    if (anyModal || screen !== 'quiz' || !qs) return;
    if (tag === 'INPUT') return;
    const st = qs;
    if (e.code === 'KeyS' && st.item) {
      e.preventDefault();
      toggleStar(st.item, st.dir);
      return;
    }
    if (st.phase === 'feedback') {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        goNext();
      } else if (e.code === 'KeyP' && settings.enableKeyboardSpeak && st.q.speak) speakText(st.q.speak.text, st.q.speak.lang);
      return;
    }
    if (st.q.form === 'choice') {
      const m = /^(Digit|Numpad)([1-6])$/.exec(e.code);
      if (m) {
        e.preventDefault();
        const idx = Number(m[2]) - 1;
        if (idx < st.q.choices.length) {
          if (st.pending === idx) answerChoice(st.q.choices[idx]);else setQs({
            ...st,
            pending: idx
          });
        }
      } else if ((e.code === 'Enter' || e.code === 'Space') && st.pending !== null) {
        e.preventDefault();
        answerChoice(st.q.choices[st.pending]);
      }
    } else if (st.q.form === 'write') {
      if (!st.revealed) {
        if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp' || e.code === 'ArrowDown') {
          e.preventDefault();
          revealWrite();
        }
      } else if (e.code === 'ArrowRight' || e.code === 'Digit1') {
        e.preventDefault();
        submit('ok');
      } else if (e.code === 'ArrowDown' || e.code === 'Digit2') {
        e.preventDefault();
        submit('tri');
      } else if (e.code === 'ArrowLeft' || e.code === 'Digit3') {
        e.preventDefault();
        submit('ng');
      }
    }
  };
  useEffect(() => {
    const h = e => keyHandlerRef.current(e);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  // 今日の目標・連続日数
  const todayKey = dayStr(Date.now());
  const todayRec = meta.daily[todayKey] || {
    sets: 0,
    count: 0,
    ok: 0,
    sec: 0
  };
  const streak = useMemo(() => calcStreak(meta.daily, Date.now()), [meta.daily]);
  const goalSets = Math.max(1, Number(settings.goalSets) || 1);

  // ════════════════════════════════════════════════════════
  //  描画
  // ════════════════════════════════════════════════════════
  const classSizeQ = (fontSizesQ[settings.fontSizeQIndex] || fontSizesQ[2]).class;
  const classSizeA = (fontSizesA[settings.fontSizeAIndex] || fontSizesA[2]).class;
  const currentMonthName = `${new Date().getMonth() + 1}月`;
  const individualRankings = rankingData && rankingData.all && rankingData.all[leaderboardType] || [];
  const classRankings = (rankingData && rankingData.classRankings || []).slice().sort((a, b) => (Number(b.avgScore) || 0) - (Number(a.avgScore) || 0));
  const rateOf = () => (speechRates[settings.rateIndex] || speechRates[2]).value;
  const speakQ = q => {
    if (q && q.speak) speakText(q.speak.text, q.speak.lang, rateOf());
  };
  const inputCls = "w-full px-3 py-2 rounded-xl border text-sm font-bold bg-white dark:bg-slate-800 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-400";
  const btnPrimary = "w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-[0_3px_0_#1e40af] active:translate-y-[3px] active:shadow-none transition-all disabled:opacity-50";
  const btnSub = "py-2.5 px-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold rounded-xl text-sm transition-colors";
  const renderLoginForm = () => /*#__PURE__*/React.createElement("form", {
    onSubmit: handleLogin,
    className: "bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-700 space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-slate-600 dark:text-slate-300 block"
  }, "\u751F\u5F92\u30ED\u30B0\u30A4\u30F3\uFF08\u521D\u56DE\u5165\u529B\u306E\u6697\u8A3C\u756A\u53F7\u304C\u767B\u9332\u3055\u308C\u307E\u3059\uFF09"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    placeholder: "\u7D44 (\u4F8B: 1)",
    value: loginClassNum,
    onChange: e => setLoginClassNum(e.target.value),
    className: inputCls
  }), /*#__PURE__*/React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    placeholder: "\u756A\u53F7 (\u4F8B: 15)",
    value: loginStudentNum,
    onChange: e => setLoginStudentNum(e.target.value),
    className: inputCls
  })), /*#__PURE__*/React.createElement("input", {
    type: "password",
    maxLength: 4,
    inputMode: "numeric",
    autoComplete: "off",
    placeholder: "\u6697\u8A3C\u756A\u53F7 (4\u6841)",
    value: loginPin,
    onChange: e => setLoginPin(e.target.value),
    className: inputCls
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: loginLoading,
    className: "w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm disabled:opacity-60"
  }, loginLoading ? '照合中...' : 'ログイン'));
  const renderRankingList = () => {
    if (!rankingData) return /*#__PURE__*/React.createElement("div", {
      className: "text-center py-8 text-slate-400 text-xs font-bold"
    }, rankingsRefreshing ? '集計中...' : 'ランキングを読み込めませんでした');
    if (leaderboardScope === 'class') {
      if (classRankings.length === 0) return /*#__PURE__*/React.createElement("div", {
        className: "text-center py-8 text-slate-400 text-xs font-bold"
      }, "\u30AF\u30E9\u30B9\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093");
      return classRankings.map((c, i) => /*#__PURE__*/React.createElement("div", {
        key: i,
        className: `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold ${i === 0 ? 'bg-amber-100/60 text-amber-900 dark:bg-amber-950/40 dark:text-amber-300' : 'bg-slate-50 dark:bg-slate-900/40'}`
      }, /*#__PURE__*/React.createElement("span", {
        className: "w-5 text-center text-sm"
      }, i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`), /*#__PURE__*/React.createElement("span", {
        className: "flex-1 text-sm"
      }, c.className), /*#__PURE__*/React.createElement("div", {
        className: "text-right"
      }, /*#__PURE__*/React.createElement("span", {
        className: "text-amber-600 dark:text-amber-400 font-bold block"
      }, "\u5E73\u5747 ", c.avgScore, "\u554F"), /*#__PURE__*/React.createElement("span", {
        className: "text-[10px] text-slate-400 font-normal"
      }, "\u5408\u8A08 ", c.totalScore, "\u554F (", c.userCount, "\u4EBA)"))));
    }
    if (individualRankings.length === 0) return /*#__PURE__*/React.createElement("div", {
      className: "text-center py-8 text-slate-400 text-xs font-bold"
    }, "\u307E\u3060\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093");
    const myPrefix = authUser ? `${String(authUser.classNum).trim()}組${String(authUser.studentNum).trim()}番 ` : null;
    return individualRankings.map((r, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      className: `flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold ${i === 0 ? 'bg-amber-100/60 text-amber-900 dark:bg-amber-950/40 dark:text-amber-300' : i === 1 ? 'bg-slate-200/60 text-slate-800 dark:bg-slate-700/50 dark:text-slate-200' : i === 2 ? 'bg-orange-100/50 text-orange-900 dark:bg-orange-950/30 dark:text-orange-300' : 'bg-slate-50 dark:bg-slate-900/40'} ${myPrefix && String(r.name).startsWith(myPrefix) ? 'ring-2 ring-blue-400' : ''}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "w-5 text-center"
    }, i + 1), /*#__PURE__*/React.createElement("span", {
      className: "flex-1 truncate"
    }, r.name, " \u3055\u3093"), /*#__PURE__*/React.createElement("span", {
      className: "text-amber-600 dark:text-amber-400 shrink-0"
    }, r.score || 0, "\u554F")));
  };

  // ── 共通ヘッダー ──
  const renderHeader = () => /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-800 pb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-1 mr-2 min-w-0"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base sm:text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100"
  }, "\u30C6\u30B9\u30C8\u7B49\u7DF4\u7FD2\u30B5\u30A4\u30C8"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 mt-0.5"
  }, authUser ? /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-slate-400 truncate max-w-[180px]"
  }, authUser.name, " \u3055\u3093") : /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowLoginPopup(true),
    className: "text-[11px] font-bold text-blue-600 dark:text-blue-400 underline"
  }, "\u30ED\u30B0\u30A4\u30F3"))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5 shrink-0"
  }, /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u30E9\u30F3\u30AD\u30F3\u30B0",
    onClick: openLeaderboard,
    className: "p-2 rounded-xl text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-all"
  }, /*#__PURE__*/React.createElement(IconTrophy, {
    size: 22
  })), /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u8A2D\u5B9A",
    onClick: () => setModals({
      ...modals,
      menu: true
    }),
    className: "p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
  }, /*#__PURE__*/React.createElement(IconSettings, {
    size: 22
  }))));

  // ── ホーム ──
  const lastLabel = () => {
    const l = meta.last;
    if (!l) return '漢字 ' + (isGuest ? 'サンプル' : (PROBLEM_SETS.find(s => s.id === targetTestInfo.id) || PROBLEM_SETS[0]).name);
    const info = SUBJECT_INFO[l.subjectId];
    let d = '';
    if (l.subjectId === 'kanji') {
      const s = PROBLEM_SETS.find(x => x.id === l.cfg.setId);
      d = isGuest ? 'サンプル' : s ? s.name : '';
    } else if (l.subjectId === 'english') d = `${l.cfg.from}〜${l.cfg.to}`;else if (l.subjectId === 'custom') {
      const t = customs.find(x => x.id === l.cfg.testId);
      d = t ? t.title : '';
    }
    return `${info.label} ${d}`.trim();
  };
  const renderHome = () => {
    const goalDone = todayRec.sets >= goalSets;
    return /*#__PURE__*/React.createElement("div", {
      className: "space-y-4"
    }, isGuest && bootDone && /*#__PURE__*/React.createElement("div", {
      className: "bg-blue-50 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-800/40 rounded-2xl p-3 text-xs text-blue-800 dark:text-blue-200 leading-relaxed"
    }, /*#__PURE__*/React.createElement("b", null, "\u30ED\u30B0\u30A4\u30F3\u306A\u3057\u3067\u4F53\u9A13\u4E2D\u3067\u3059\u3002"), "\u30B5\u30F3\u30D7\u30EB\u554F\u984C\u3060\u3051\u304C\u4F7F\u3048\u307E\u3059\u3002\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u5168\u7BC4\u56F2\u30FB\u8A18\u9332\u306E\u4FDD\u5B58\u30FB\u30E9\u30F3\u30AD\u30F3\u30B0\u304C\u4F7F\u3048\u307E\u3059\u3002", /*#__PURE__*/React.createElement("button", {
      onClick: () => setShowLoginPopup(true),
      className: "ml-1 font-bold underline"
    }, "\u30ED\u30B0\u30A4\u30F3")), /*#__PURE__*/React.createElement("button", {
      disabled: starting || !bootDone,
      onClick: continueLearning,
      className: btnPrimary + " text-left px-5 flex items-center gap-3"
    }, /*#__PURE__*/React.createElement(IconPlay, {
      size: 22
    }), /*#__PURE__*/React.createElement("span", {
      className: "flex-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: "block text-base"
    }, resumeInfo ? '続きから始める' : '続けて学習する'), /*#__PURE__*/React.createElement("span", {
      className: "block text-[11px] font-normal opacity-80"
    }, bootDone ? resumeInfo ? `${resumeInfo.sess.slot}問まで進んでいます` : lastLabel() : '読み込み中...'))), (settings.showGoal || settings.showStreak) && /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, settings.showGoal && /*#__PURE__*/React.createElement("div", {
      className: "bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-3 border border-slate-100 dark:border-slate-800"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] font-bold text-slate-400"
    }, "\u4ECA\u65E5\u306E\u76EE\u6A19"), /*#__PURE__*/React.createElement("div", {
      className: "mt-1 flex items-baseline gap-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: `text-2xl font-bold ${goalDone ? 'text-emerald-500' : 'text-slate-700 dark:text-slate-100'}`
    }, Math.min(todayRec.sets, 99)), /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-slate-400 font-bold"
    }, "/ ", goalSets, " \u30BB\u30C3\u30C8")), /*#__PURE__*/React.createElement("div", {
      className: "h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      className: `h-full ${goalDone ? 'bg-emerald-500' : 'bg-blue-500'}`,
      style: {
        width: Math.min(100, todayRec.sets / goalSets * 100) + '%'
      }
    }))), settings.showStreak && /*#__PURE__*/React.createElement("div", {
      className: "bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-3 border border-slate-100 dark:border-slate-800"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] font-bold text-slate-400"
    }, "\u9023\u7D9A\u5B66\u7FD2"), /*#__PURE__*/React.createElement("div", {
      className: "mt-1 flex items-center gap-1.5"
    }, /*#__PURE__*/React.createElement(IconFlame, {
      size: 22,
      className: streak > 0 ? 'text-orange-500' : 'text-slate-300 dark:text-slate-600'
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-2xl font-bold text-slate-700 dark:text-slate-100"
    }, streak), /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-slate-400 font-bold"
    }, "\u65E5")), /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] text-slate-400 mt-1"
    }, "\u90311\u65E5\u306E\u4F11\u307F\u306FOK"))), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-2 gap-3"
    }, SUBJECT_ORDER.map(sid => {
      const info = SUBJECT_INFO[sid];
      const locked = isGuest && sid === 'custom';
      return /*#__PURE__*/React.createElement("button", {
        key: sid,
        disabled: locked,
        onClick: () => openConfig(sid),
        className: `text-left p-4 rounded-2xl border transition-all active:scale-[0.98] ${info.color} ${locked ? 'opacity-40' : 'hover:shadow-md'}`
      }, /*#__PURE__*/React.createElement("div", {
        className: "text-2xl font-bold leading-none mb-2"
      }, info.mark), /*#__PURE__*/React.createElement("div", {
        className: "font-bold text-sm"
      }, info.label), /*#__PURE__*/React.createElement("div", {
        className: "text-[10px] opacity-75 mt-0.5"
      }, locked ? 'ログイン後に使えます' : sid === 'english' && !isGuest && !english ? '教材を取り込んでください' : info.sub));
    })), authUser && PR.hasPending() && PR.failedAt > 0 && /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] text-amber-600 dark:text-amber-400 font-bold text-center"
    }, "\u8A18\u9332\u306E\u9001\u4FE1\u5F85\u3061\u304C\u3042\u308A\u307E\u3059\uFF08\u901A\u4FE1\u304C\u623B\u308B\u3068\u81EA\u52D5\u3067\u9001\u308A\u307E\u3059\uFF09"));
  };

  // ── 設定（出題前） ──
  const setC = patch => setCfg(prev => ({
    ...prev,
    ...patch
  }));
  const renderStats = () => {
    const s = scopeStats;
    if (!s) return null;
    const leveled = SUBJECTS[subjectId].leveled;
    const parts = leveled ? [['未', s.lv[0], 'bg-slate-300 dark:bg-slate-600'], ['Lv1', s.lv[1], 'bg-sky-400'], ['Lv2', s.lv[2], 'bg-indigo-400'], ['Lv3', s.lv[3], 'bg-emerald-400']] : [['未', s.unseen, 'bg-slate-300 dark:bg-slate-600'], ['学習中', Math.max(0, s.total - s.unseen - s.settled), 'bg-sky-400'], ['定着', s.settled, 'bg-emerald-400']];
    return /*#__PURE__*/React.createElement("div", {
      className: "bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-3 border border-slate-100 dark:border-slate-800"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex h-2.5 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700"
    }, parts.map(p => /*#__PURE__*/React.createElement("div", {
      key: p[0],
      className: p[2],
      style: {
        width: (s.total ? p[1] / s.total * 100 : 0) + '%'
      }
    }))), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap gap-x-3 gap-y-0.5 mt-2 text-[11px] font-bold text-slate-500 dark:text-slate-400"
    }, parts.map(p => /*#__PURE__*/React.createElement("span", {
      key: p[0]
    }, /*#__PURE__*/React.createElement("span", {
      className: `inline-block w-2 h-2 rounded-full mr-1 ${p[2]}`
    }), p[0], " ", p[1])), /*#__PURE__*/React.createElement("span", {
      className: "ml-auto text-slate-400"
    }, "\u8A08 ", s.total)), leveled && /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] text-slate-400 mt-1"
    }, "Lv3\u306F\u300C\u5165\u529B\u5F0F\u3067\u9023\u7D9A\u3057\u3066\u6B63\u89E3\u300D\u3057\u305F\u554F\u984C\u3067\u3059\uFF08\u5B9A\u7740 ", s.settled, "\uFF09"));
  };
  const filterOptions = [{
    v: 'all',
    l: 'すべて'
  }, {
    v: 'star',
    l: '★要復習'
  }, {
    v: 'wrong1',
    l: '直近×'
  }, {
    v: 'wrong2',
    l: '連続×'
  }];
  const renderConfig = () => {
    if (!cfg) return null;
    const info = SUBJECT_INFO[subjectId];
    const sc = screen === 'config' ? buildScope(subjectId, cfg) : null;
    const noEnglish = subjectId === 'english' && !englishMat;
    const maxNo = englishMat ? Math.max(...englishMat.items.map(i => i.no)) : 0;
    const blocks = [];
    if (englishMat) for (let s = 1; s <= maxNo; s += 100) blocks.push([s, Math.min(s + 99, maxNo)]);
    return /*#__PURE__*/React.createElement("div", {
      className: "space-y-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("button", {
      "aria-label": "\u623B\u308B",
      onClick: () => setScreen('home'),
      className: "p-2 -ml-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
    }, /*#__PURE__*/React.createElement(IconBack, null)), /*#__PURE__*/React.createElement("h2", {
      className: "font-bold text-base"
    }, info.label)), subjectId === 'kanji' && /*#__PURE__*/React.createElement("div", {
      className: "space-y-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "\u30C6\u30B9\u30C8\u7BC4\u56F2"), /*#__PURE__*/React.createElement("select", {
      value: isGuest ? KANJI_SAMPLE_SET.id : cfg.setId,
      disabled: isGuest,
      onChange: e => setC({
        setId: e.target.value
      }),
      className: inputCls
    }, isGuest ? /*#__PURE__*/React.createElement("option", {
      value: KANJI_SAMPLE_SET.id
    }, KANJI_SAMPLE_SET.name) : Array.from(new Set(PROBLEM_SETS.map(s => s.group || 'テスト'))).map(g => /*#__PURE__*/React.createElement("optgroup", {
      key: g,
      label: g
    }, PROBLEM_SETS.filter(s => (s.group || 'テスト') === g).map(s => /*#__PURE__*/React.createElement("option", {
      key: s.id,
      value: s.id
    }, s.name)))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "\u51FA\u984C\u306E\u5411\u304D"), /*#__PURE__*/React.createElement(Seg, {
      value: cfg.dir,
      onChange: v => setC({
        dir: v
      }),
      options: [{
        v: 0,
        l: '書き'
      }, {
        v: 1,
        l: '読み'
      }, {
        v: 2,
        l: '両方'
      }]
    }))), subjectId === 'english' && (noEnglish ? /*#__PURE__*/React.createElement("div", {
      className: "bg-sky-50 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-900/40 rounded-2xl p-4 text-sm space-y-2"
    }, /*#__PURE__*/React.createElement("p", {
      className: "font-bold text-sky-800 dark:text-sky-200"
    }, "\u82F1\u5358\u8A9E\u306E\u6559\u6750\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093"), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-sky-700 dark:text-sky-300 leading-relaxed"
    }, isGuest ? 'ログインすると、同梱の英単語帳（ターゲット1900）が使えます。' : 'CSVファイル（no, en, ja の3列）を取り込むと使えます。'), !isGuest && /*#__PURE__*/React.createElement("button", {
      onClick: () => setModals({
        ...modals,
        importEn: true
      }),
      className: "w-full py-2.5 bg-sky-600 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2"
    }, /*#__PURE__*/React.createElement(IconUpload, null), " CSV\u3092\u53D6\u308A\u8FBC\u3080")) : /*#__PURE__*/React.createElement("div", {
      className: "space-y-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "\u7BC4\u56F2\uFF08\u756A\u53F7\uFF09", isGuest && /*#__PURE__*/React.createElement("span", {
      className: "font-normal text-slate-400"
    }, "\u3000\u203B\u30B5\u30F3\u30D7\u30EB\u306F5\u8A9E\u306E\u307F")), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "1",
      value: cfg.from,
      onChange: e => setC({
        from: e.target.value === '' ? '' : Number(e.target.value)
      }),
      className: inputCls
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-slate-400 font-bold"
    }, "\u301C"), /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "1",
      value: cfg.to,
      onChange: e => setC({
        to: e.target.value === '' ? '' : Number(e.target.value)
      }),
      className: inputCls
    })), !isGuest && /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap gap-1.5 mt-2"
    }, blocks.map(b => /*#__PURE__*/React.createElement("button", {
      key: b[0],
      onClick: () => setC({
        from: b[0],
        to: b[1]
      }),
      className: `px-2 py-1 rounded-lg text-[11px] font-bold border ${Number(cfg.from) === b[0] && Number(cfg.to) === b[1] ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'}`
    }, b[0], "\u301C", b[1])))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "\u51FA\u984C\u306E\u5411\u304D"), /*#__PURE__*/React.createElement(Seg, {
      value: cfg.dir,
      onChange: v => setC({
        dir: v
      }),
      options: [{
        v: 0,
        l: '英→日'
      }, {
        v: 1,
        l: '日→英'
      }, {
        v: 2,
        l: '両方'
      }]
    })), /*#__PURE__*/React.createElement(ToggleRow, {
      border: false,
      title: "\u624B\u66F8\u304D\u3067\u7B54\u3048\u308B\uFF08\u81EA\u5DF1\u63A1\u70B9\uFF09",
      desc: "\u624B\u66F8\u304D\u30AD\u30E3\u30F3\u30D0\u30B9\u306B\u66F8\u3044\u3066\u3001\u6B63\u89E3\u3092\u898B\u3066 \u25CB\u25B3\xD7 \u3092\u81EA\u5206\u3067\u3064\u3051\u307E\u3059",
      checked: cfg.hand,
      onChange: v => setC({
        hand: v
      })
    }))), subjectId === 'math' && (() => {
      const sel = cfg.tpls || [];
      const inGroup = g => MATH_TEMPLATES.filter(t => t.groups.indexOf(g.id) >= 0);
      const toggleGroup = g => {
        const ids = inGroup(g).map(t => t.id);
        const all = ids.every(i => sel.indexOf(i) >= 0);
        setC({
          tpls: all ? sel.filter(x => ids.indexOf(x) < 0) : Array.from(new Set(sel.concat(ids)))
        });
      };
      const toggleOne = id => setC({
        tpls: sel.indexOf(id) >= 0 ? sel.filter(x => x !== id) : sel.concat([id])
      });
      return /*#__PURE__*/React.createElement("div", {
        className: "space-y-2.5"
      }, /*#__PURE__*/React.createElement("div", {
        className: "flex items-center justify-between"
      }, /*#__PURE__*/React.createElement("label", {
        className: "text-xs font-bold text-slate-500"
      }, "\u51FA\u984C\u3059\u308B\u5206\u91CE\uFF08\u307E\u3068\u3081\u3066\u9078\u3079\u307E\u3059\uFF09"), sel.length > 0 && /*#__PURE__*/React.createElement("button", {
        onClick: () => setC({
          tpls: []
        }),
        className: "text-[11px] font-bold text-slate-400 underline"
      }, "\u9078\u629E\u3092\u30AF\u30EA\u30A2")), /*#__PURE__*/React.createElement("div", {
        className: "grid grid-cols-2 gap-2"
      }, MATH_GROUPS.map(g => {
        const ids = inGroup(g).map(t => t.id),
          n = ids.filter(i => sel.indexOf(i) >= 0).length;
        const full = n === ids.length,
          part = n > 0 && !full;
        return /*#__PURE__*/React.createElement("button", {
          key: g.id,
          onClick: () => toggleGroup(g),
          className: `text-left px-3 py-2.5 rounded-xl border-2 transition-all ${full ? 'bg-emerald-600 border-emerald-600 text-white' : part ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-800 dark:text-emerald-200' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`
        }, /*#__PURE__*/React.createElement("div", {
          className: "font-bold text-sm"
        }, g.name), /*#__PURE__*/React.createElement("div", {
          className: `text-[10px] ${full ? 'opacity-80' : 'text-slate-400'}`
        }, n, " / ", ids.length, " \u7A2E\u985E"));
      })), /*#__PURE__*/React.createElement("button", {
        onClick: () => setMathOpen(!mathOpen),
        className: "text-[11px] font-bold text-emerald-700 dark:text-emerald-400 underline"
      }, mathOpen ? '種類の一覧を閉じる' : '種類を個別に選ぶ'), mathOpen && MATH_GROUPS.map(g => /*#__PURE__*/React.createElement("div", {
        key: g.id,
        className: "space-y-1"
      }, /*#__PURE__*/React.createElement("div", {
        className: "text-[11px] font-bold text-slate-400"
      }, g.name), inGroup(g).map(t => {
        const on = sel.indexOf(t.id) >= 0;
        return /*#__PURE__*/React.createElement("label", {
          key: t.id,
          className: `flex items-center gap-3 px-3 py-2 rounded-xl border cursor-pointer text-xs font-bold ${on ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'}`
        }, /*#__PURE__*/React.createElement("input", {
          type: "checkbox",
          checked: on,
          onChange: () => toggleOne(t.id),
          className: "accent-emerald-600"
        }), t.name);
      }))), sel.length === 0 && /*#__PURE__*/React.createElement("p", {
        className: "text-[11px] text-amber-600 dark:text-amber-400 font-bold"
      }, "\u5206\u91CE\u304B\u7A2E\u985E\u30921\u3064\u4EE5\u4E0A\u9078\u3076\u3068\u59CB\u3081\u3089\u308C\u307E\u3059"));
    })(), subjectId === 'custom' && (customs.length === 0 ? /*#__PURE__*/React.createElement("div", {
      className: "bg-violet-50 dark:bg-violet-950/30 border border-violet-200/70 dark:border-violet-900/40 rounded-2xl p-4 text-sm space-y-2"
    }, /*#__PURE__*/React.createElement("p", {
      className: "font-bold text-violet-800 dark:text-violet-200"
    }, "\u81EA\u4F5C\u30C6\u30B9\u30C8\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093"), /*#__PURE__*/React.createElement("button", {
      onClick: () => setModals({
        ...modals,
        custom: true
      }),
      className: "w-full py-2.5 bg-violet-600 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2"
    }, /*#__PURE__*/React.createElement(IconPlus, null), " \u30C6\u30B9\u30C8\u3092\u4F5C\u308B")) : /*#__PURE__*/React.createElement("div", {
      className: "space-y-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "\u30C6\u30B9\u30C8"), /*#__PURE__*/React.createElement("select", {
      value: cfg.testId,
      onChange: e => setC({
        testId: e.target.value
      }),
      className: inputCls
    }, customs.map(t => /*#__PURE__*/React.createElement("option", {
      key: t.id,
      value: t.id
    }, t.title, "\uFF08", t.items.length, "\u554F\uFF09")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "\u51FA\u984C\u306E\u5411\u304D"), /*#__PURE__*/React.createElement(Seg, {
      value: cfg.dir,
      onChange: v => setC({
        dir: v
      }),
      options: [{
        v: 0,
        l: '問→答'
      }, {
        v: 1,
        l: '答→問'
      }, {
        v: 2,
        l: '両方'
      }]
    })), !(customs.find(t => t.id === cfg.testId) || {}).hand && /*#__PURE__*/React.createElement(ToggleRow, {
      border: false,
      title: "\u624B\u66F8\u304D\u3067\u7B54\u3048\u308B\uFF08\u81EA\u5DF1\u63A1\u70B9\uFF09",
      desc: "\u624B\u66F8\u304D\u30AD\u30E3\u30F3\u30D0\u30B9\u306B\u66F8\u3044\u3066\u3001\u6B63\u89E3\u3092\u898B\u3066 \u25CB\u25B3\xD7 \u3092\u81EA\u5206\u3067\u3064\u3051\u307E\u3059",
      checked: cfg.hand,
      onChange: v => setC({
        hand: v
      })
    }), /*#__PURE__*/React.createElement("button", {
      onClick: () => setModals({
        ...modals,
        custom: true
      }),
      className: "text-xs font-bold text-violet-600 dark:text-violet-400 underline"
    }, "\u81EA\u4F5C\u30C6\u30B9\u30C8\u3092\u4F5C\u308B\u30FB\u7BA1\u7406\u3059\u308B"))), !noEnglish && sc && sc.items.length > 0 && renderStats(), !noEnglish && !(subjectId === 'custom' && customs.length === 0) && /*#__PURE__*/React.createElement("div", {
      className: "space-y-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "1\u30BB\u30C3\u30C8\u306E\u554F\u984C\u6570"), /*#__PURE__*/React.createElement(Seg, {
      value: cfg.timer ? 'timer' : cfg.len,
      onChange: v => v === 'timer' ? setC({
        timer: true
      }) : setC({
        timer: false,
        len: v
      }),
      options: [{
        v: 5,
        l: '5問'
      }, {
        v: 10,
        l: '10問'
      }, {
        v: 20,
        l: '20問'
      }, {
        v: 'timer',
        l: '⏱ タイマー'
      }]
    }), cfg.timer && /*#__PURE__*/React.createElement("p", {
      className: "text-[11px] text-slate-400 mt-1"
    }, settings.timerStudyMin, "\u5206\u5B66\u7FD2 \u2192 ", settings.timerBreakMin, "\u5206\u4F11\u61A9\u3092\u7E70\u308A\u8FD4\u3057\u307E\u3059\uFF08\u6642\u9593\u306F\u8A2D\u5B9A\u3067\u5909\u66F4\uFF09")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "\u5BFE\u8C61\u306E\u7D5E\u308A\u8FBC\u307F"), /*#__PURE__*/React.createElement(Seg, {
      small: true,
      value: cfg.filter,
      onChange: v => setC({
        filter: v
      }),
      options: filterOptions
    })), (subjectId === 'kanji' || subjectId === 'english') && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "text-xs font-bold text-slate-500 block mb-1"
    }, "\u8A66\u9A13\u65E5\uFF08\u4EFB\u610F\uFF09", /*#__PURE__*/React.createElement("span", {
      className: "font-normal text-slate-400"
    }, "\u3000\u5165\u308C\u308B\u30681\u65E5\u3042\u305F\u308A\u306E\u65B0\u898F\u306E\u554F\u984C\u6570\u3092\u81EA\u52D5\u3067\u6C7A\u3081\u307E\u3059")), /*#__PURE__*/React.createElement("input", {
      type: "date",
      value: cfg.examDate || '',
      onChange: e => setC({
        examDate: e.target.value
      }),
      className: inputCls
    })), /*#__PURE__*/React.createElement("button", {
      disabled: starting || !bootDone || subjectId === 'math' && (cfg.tpls || []).length === 0,
      onClick: () => startSession(subjectId, cfg),
      className: btnPrimary + " text-base"
    }, starting ? '準備中...' : bootDone ? 'はじめる' : '読み込み中...'), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap gap-3 justify-center text-[11px] font-bold text-slate-400"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => openList(subjectId, cfg),
      className: "underline"
    }, "\u554F\u984C\u30EA\u30B9\u30C8"), subjectId === 'english' && !isGuest && /*#__PURE__*/React.createElement("button", {
      onClick: () => setModals({
        ...modals,
        importEn: true
      }),
      className: "underline"
    }, "\u6559\u6750\u3092\u66F4\u65B0"), authUser && subjectId !== 'math' && /*#__PURE__*/React.createElement("button", {
      onClick: () => resetProgressFor(subjectId, cfg),
      className: "underline"
    }, "\u3053\u306E\u7BC4\u56F2\u306E\u8A18\u9332\u3092\u30EA\u30BB\u30C3\u30C8"))));
  };

  // ── 出題 ──
  const renderSegs = segs => (segs || []).map((s, i) => s.hl ? /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "underline decoration-2 decoration-blue-400 underline-offset-4 text-blue-700 dark:text-blue-300"
  }, s.t) : /*#__PURE__*/React.createElement("span", {
    key: i
  }, s.t));
  const renderCanvasOverlay = () => /*#__PURE__*/React.createElement("div", {
    className: `absolute inset-0 w-full h-full z-10 select-none ${settings.canvasPosition !== 'overlay' ? 'md:hidden' : ''}`
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: canvasRef,
    onPointerDown: startDrawing,
    onPointerMove: draw,
    onPointerUp: stopDrawing,
    onPointerLeave: stopDrawing,
    className: "w-full h-full touch-none cursor-crosshair"
  }), /*#__PURE__*/React.createElement("button", {
    onClick: clearCanvas,
    className: "absolute bottom-2 right-2 p-2 bg-white/80 dark:bg-slate-800/80 text-slate-400 hover:text-blue-500 rounded-lg shadow-sm border border-slate-200/40"
  }, /*#__PURE__*/React.createElement(IconTrash, {
    size: 15
  })));
  const renderQuiz = () => {
    const S = Sref.current;
    if (!S || !qs) return /*#__PURE__*/React.createElement("div", {
      className: "py-16 text-center text-sm font-bold text-slate-400 animate-pulse"
    }, "\u6E96\u5099\u4E2D...");
    const q = qs.q,
      T = timerRef.current;
    const subj = SUBJECTS[S.cfg.subjectId];
    const answering = qs.phase === 'answering';
    const wrongFb = qs.phase === 'feedback' && qs.grade !== 'ok';
    const total = S.len || 0;
    const timeLeft = S.timer && T && !T.onBreak ? Math.max(0, T.studyMs - (Date.now() - T.phaseStart)) : 0;
    return /*#__PURE__*/React.createElement("div", {
      className: "space-y-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("button", {
      "aria-label": "\u4E2D\u65AD",
      onClick: quitSession,
      className: "p-2 -ml-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
    }, /*#__PURE__*/React.createElement(IconBack, null)), /*#__PURE__*/React.createElement("div", {
      className: "flex-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between text-[11px] font-bold text-slate-400 mb-1"
    }, /*#__PURE__*/React.createElement("span", null, q.dirLabel, qs.isReask && /*#__PURE__*/React.createElement("span", {
      className: "ml-2 text-amber-500"
    }, "\u3082\u3046\u4E00\u5EA6")), /*#__PURE__*/React.createElement("span", null, S.timer ? /*#__PURE__*/React.createElement("span", {
      className: "inline-flex items-center gap-1"
    }, /*#__PURE__*/React.createElement(IconClock, {
      size: 12
    }), fmtMMSS(timeLeft)) : `${Math.min(S.slot, total + S.ext)} / ${total + S.ext}`)), /*#__PURE__*/React.createElement("div", {
      className: "h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      className: "h-full bg-blue-500 transition-all",
      style: {
        width: S.timer ? 100 - timeLeft / T.studyMs * 100 + '%' : S.results.filter(r => r.valid || true).length / Math.max(1, total + S.ext) * 100 + '%'
      }
    }))), subj.leveled && /*#__PURE__*/React.createElement("span", {
      className: `text-[10px] font-bold px-1.5 py-0.5 rounded-md ${LEVEL_STYLE[Math.min(3, qs.level || 0)]}`
    }, "Lv", Math.max(1, qs.level || 0))), /*#__PURE__*/React.createElement("div", {
      className: "relative min-h-[170px] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900/30 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/40 overflow-hidden shadow-inner"
    }, /*#__PURE__*/React.createElement("button", {
      "aria-label": "\u8981\u5FA9\u7FD2",
      onClick: () => toggleStar(qs.item, qs.dir),
      className: `absolute top-2 right-2 p-1.5 rounded-full active:scale-90 z-20 ${qs.item.st[qs.dir].star ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}`
    }, /*#__PURE__*/React.createElement(IconStar, {
      size: 22,
      fill: qs.item.st[qs.dir].star ? 'currentColor' : 'none'
    })), settings.showSpeakButton && q.speak && (q.speakOnPrompt || !answering || q.form !== 'write') && /*#__PURE__*/React.createElement("button", {
      "aria-label": "\u8AAD\u307F\u4E0A\u3052",
      onClick: () => speakQ(q),
      className: "absolute top-2 left-2 p-1.5 rounded-full active:scale-90 z-20 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30"
    }, /*#__PURE__*/React.createElement(IconVolume2, {
      size: 20
    })), q.form === 'write' && settings.showCanvas && renderCanvasOverlay(), /*#__PURE__*/React.createElement("div", {
      className: `${classSizeQ} leading-relaxed text-center break-words w-full px-8 mt-2 select-none pointer-events-none z-0 text-slate-700 dark:text-slate-200`
    }, renderSegs(q.segs)), q.hint && answering && /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] text-slate-400 mt-2 z-0 pointer-events-none"
    }, q.hint), q.form === 'write' && /*#__PURE__*/React.createElement("div", {
      className: "min-h-[56px] flex items-center justify-center w-full px-2 mt-3 select-none pointer-events-none z-0"
    }, qs.revealed ? /*#__PURE__*/React.createElement("div", {
      className: `${classSizeA} font-serif text-blue-700 dark:text-blue-400 text-center animate-reveal`
    }, q.answer) : /*#__PURE__*/React.createElement("div", {
      className: "h-6 w-16 bg-slate-200/60 dark:bg-slate-800/60 rounded-md animate-pulse"
    }))), curScratch && /*#__PURE__*/React.createElement("div", {
      className: `relative h-40 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 overflow-hidden select-none ${settings.canvasPosition !== 'overlay' ? 'md:hidden' : ''}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "absolute top-1.5 left-3 text-[10px] font-bold text-slate-300 dark:text-slate-600 pointer-events-none"
    }, "\u8A08\u7B97\u7528\u30E1\u30E2"), /*#__PURE__*/React.createElement("canvas", {
      ref: canvasRef,
      onPointerDown: startDrawing,
      onPointerMove: draw,
      onPointerUp: stopDrawing,
      onPointerLeave: stopDrawing,
      className: "w-full h-full touch-none cursor-crosshair"
    }), /*#__PURE__*/React.createElement("button", {
      onClick: clearCanvas,
      className: "absolute bottom-2 right-2 p-2 bg-white/80 dark:bg-slate-800/80 text-slate-400 hover:text-blue-500 rounded-lg shadow-sm border border-slate-200/40"
    }, /*#__PURE__*/React.createElement(IconTrash, {
      size: 15
    }))), q.form === 'choice' && /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 sm:grid-cols-2 gap-2"
    }, q.choices.map((c, i) => {
      const isChosen = qs.chosen === c.id;
      let cls = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-400';
      if (answering && qs.pending === i) cls = 'bg-blue-50 dark:bg-blue-950/40 border-blue-500';
      if (!answering) {
        if (c.correct) cls = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200';else if (isChosen) cls = 'bg-red-50 dark:bg-red-950/40 border-red-400 text-red-700 dark:text-red-300';else cls = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-60';
      }
      return /*#__PURE__*/React.createElement("button", {
        key: c.id,
        disabled: !answering,
        onClick: () => answerChoice(c),
        className: `flex items-center gap-2.5 text-left px-3 py-3 rounded-xl border-2 font-bold text-sm transition-all active:scale-[0.99] ${cls}`
      }, /*#__PURE__*/React.createElement("span", {
        className: "shrink-0 w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-400 text-[10px] flex items-center justify-center"
      }, i + 1), /*#__PURE__*/React.createElement("span", {
        className: "break-words min-w-0"
      }, c.text));
    })), q.form === 'input' && /*#__PURE__*/React.createElement("form", {
      onSubmit: e => {
        e.preventDefault();
        if (answering) answerInput();
      },
      className: "space-y-2"
    }, /*#__PURE__*/React.createElement("input", {
      autoFocus: answering,
      key: qs.slotNo + '-' + qs.dir,
      disabled: !answering,
      value: qs.input,
      onChange: e => setQs({
        ...qs,
        input: e.target.value
      }),
      autoComplete: "off",
      autoCapitalize: "none",
      autoCorrect: "off",
      spellCheck: "false",
      className: inputCls + " text-lg py-3",
      placeholder: "\u3053\u3053\u306B\u5165\u529B"
    }), answering && /*#__PURE__*/React.createElement("div", {
      className: "flex gap-2"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: answerSkip,
      className: btnSub
    }, "\u308F\u304B\u3089\u306A\u3044"), /*#__PURE__*/React.createElement("button", {
      type: "submit",
      disabled: !qs.input.trim(),
      className: "flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl disabled:opacity-40"
    }, "\u7B54\u3048\u308B"))), answering && q.form === 'choice' && /*#__PURE__*/React.createElement("div", {
      className: "flex gap-2"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: answerSkip,
      className: btnSub + " flex-1"
    }, "\u308F\u304B\u3089\u306A\u3044"), qs.pending !== null && /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => answerChoice(q.choices[qs.pending]),
      className: "flex-1 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm"
    }, "\u6C7A\u5B9A (Enter)")), q.form === 'write' && (!qs.revealed ? /*#__PURE__*/React.createElement("button", {
      onClick: revealWrite,
      className: btnPrimary + " flex flex-col items-center"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-base"
    }, "\u6B63\u89E3\u3092\u898B\u308B"), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-normal opacity-60 mt-0.5"
    }, "Space / Enter")) : /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-3 gap-2"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => submit('ng'),
      className: "py-3 bg-red-500 hover:bg-red-400 text-white font-bold rounded-xl shadow-[0_3px_0_#dc2626] active:translate-y-[3px] active:shadow-none flex flex-col items-center"
    }, /*#__PURE__*/React.createElement("span", null, "\xD7 \u3067\u304D\u306A\u3044"), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-normal opacity-60"
    }, "\u2190")), /*#__PURE__*/React.createElement("button", {
      onClick: () => submit('tri'),
      className: "py-3 bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-xl shadow-[0_3px_0_#d97706] active:translate-y-[3px] active:shadow-none flex flex-col items-center"
    }, /*#__PURE__*/React.createElement("span", null, "\u25B3 \u3042\u3084\u3057\u3044"), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-normal opacity-60"
    }, "\u2193")), /*#__PURE__*/React.createElement("button", {
      onClick: () => submit('ok'),
      className: "py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl shadow-[0_3px_0_#059669] active:translate-y-[3px] active:shadow-none flex flex-col items-center"
    }, /*#__PURE__*/React.createElement("span", null, "\u25CB \u3067\u304D\u305F"), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-normal opacity-60"
    }, "\u2192")))), qs.phase === 'feedback' && /*#__PURE__*/React.createElement("div", {
      className: `rounded-2xl p-3.5 border ${qs.grade === 'ok' ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50' : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/40'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: `font-bold text-sm ${qs.grade === 'ok' ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-600 dark:text-red-300'}`
    }, qs.grade === 'ok' ? '⭕ 正解！' : qs.grade === 'skip' ? '答えを確認しましょう' : '❌ 惜しい'), wrongFb && /*#__PURE__*/React.createElement("div", {
      className: "mt-2 space-y-1 text-sm"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-bold text-slate-400 mr-2"
    }, "\u6B63\u89E3"), /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-emerald-700 dark:text-emerald-300 break-words"
    }, q.answer)), qs.userAnswer && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-bold text-slate-400 mr-2"
    }, "\u3042\u306A\u305F\u306E\u7B54\u3048"), /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-red-600 dark:text-red-300 break-words"
    }, qs.userAnswer))), q.note && /*#__PURE__*/React.createElement("div", {
      className: "mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed"
    }, q.note), qs.out && qs.out.valid === false && /*#__PURE__*/React.createElement("div", {
      className: "mt-2 text-[11px] text-slate-400"
    }, "\u203B 1.2\u79D2\u3088\u308A\u65E9\u3044\u7B54\u3048\u306F\u3001\u8A18\u9332\u306B\u5165\u308A\u307E\u305B\u3093"), qs.out && qs.out.isReask && qs.grade === 'ok' && /*#__PURE__*/React.createElement("div", {
      className: "mt-1 text-[11px] text-emerald-600 dark:text-emerald-400"
    }, "\u5FA9\u7FD2\u3067\u304D\u307E\u3057\u305F"), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-2 mt-3"
    }, q.speak && settings.showSpeakButton && /*#__PURE__*/React.createElement("button", {
      onClick: () => speakQ(q),
      className: "p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-blue-500"
    }, /*#__PURE__*/React.createElement(IconVolume2, {
      size: 18
    })), /*#__PURE__*/React.createElement("button", {
      onClick: goNext,
      disabled: !qs.canNext,
      className: "flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-bold rounded-xl text-sm"
    }, "\u6B21\u3078\uFF08Space / Enter\uFF09"))));
  };
  const renderBreak = () => {
    const T = timerRef.current;
    const left = T ? Math.max(0, T.breakMs - (Date.now() - T.breakStart)) : 0;
    return /*#__PURE__*/React.createElement("div", {
      className: "py-10 flex flex-col items-center text-center gap-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center"
    }, /*#__PURE__*/React.createElement(IconClock, {
      size: 28
    })), /*#__PURE__*/React.createElement("h2", {
      className: "text-lg font-bold"
    }, "\u4F11\u61A9\u3057\u307E\u3057\u3087\u3046"), /*#__PURE__*/React.createElement("div", {
      className: "text-4xl font-bold tabular-nums text-slate-700 dark:text-slate-100"
    }, fmtMMSS(left)), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-400 leading-relaxed"
    }, "\u76EE\u3092\u4F11\u3081\u305F\u308A\u3001\u6C34\u3092\u98F2\u3093\u3060\u308A\u3001\u4F53\u3092\u52D5\u304B\u3057\u307E\u3057\u3087\u3046\u3002", /*#__PURE__*/React.createElement("br", null), "\u7D42\u308F\u308B\u3068\u81EA\u52D5\u3067\u518D\u958B\u3057\u307E\u3059\u3002"), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-2 w-full"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: endBreak,
      className: btnPrimary + " flex-1"
    }, "\u3059\u3050\u518D\u958B"), /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        const S = Sref.current;
        if (S && S.results.length) finishSession();else {
          setScreen('home');
        }
      },
      className: btnSub
    }, "\u7D42\u308F\u308B")));
  };
  const renderResult = () => {
    if (!result) return null;
    const {
      sm,
      wrongs
    } = result;
    const pct = Math.round(sm.rate * 100);
    const sid = result.cfg.subjectId;
    return /*#__PURE__*/React.createElement("div", {
      className: "space-y-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-center py-3"
    }, /*#__PURE__*/React.createElement(IconCheckCircle, {
      size: 44,
      className: `mx-auto ${pct >= 80 ? 'text-emerald-500' : pct >= 50 ? 'text-sky-500' : 'text-amber-500'}`
    }), /*#__PURE__*/React.createElement("h2", {
      className: "text-lg font-bold mt-2"
    }, result.timer ? 'おつかれさま！' : 'セット完了！'), /*#__PURE__*/React.createElement("div", {
      className: "mt-1 text-[11px] text-slate-400"
    }, "\u521D\u56DE\u306E\u6B63\u7B54\u7387\uFF08\u518D\u51FA\u984C\u306F\u542B\u307F\u307E\u305B\u3093\uFF09"), /*#__PURE__*/React.createElement("div", {
      className: "text-4xl font-bold mt-1 text-slate-700 dark:text-slate-100"
    }, pct, /*#__PURE__*/React.createElement("span", {
      className: "text-base ml-0.5"
    }, "%")), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-slate-500 mt-1"
    }, sm.ok, " / ", sm.total, " \u554F \u6B63\u89E3", sm.reviewed > 0 && `　復習できた ${sm.reviewed}問`), result.studySec > 0 && /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] text-slate-400 mt-1"
    }, "\u5B66\u7FD2\u6642\u9593 \u7D04", Math.max(1, Math.round(result.studySec / 60)), "\u5206"), sm.voided > 0 && /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] text-slate-400 mt-1"
    }, "\u65E9\u3059\u304E\u308B\u89E3\u7B54 ", sm.voided, "\u554F\u306F\u8A18\u9332\u3057\u3066\u3044\u307E\u305B\u3093")), settings.showGoal && /*#__PURE__*/React.createElement("div", {
      className: "text-center text-xs font-bold text-slate-500"
    }, "\u4ECA\u65E5 ", todayRec.sets, " / ", goalSets, " \u30BB\u30C3\u30C8", todayRec.sets >= goalSets && ' ✨ 達成', settings.showStreak && streak > 0 && `　🔥 ${streak}日連続`), wrongs.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-slate-500 mb-1.5"
    }, "\u9593\u9055\u3048\u305F\u554F\u984C"), /*#__PURE__*/React.createElement("div", {
      className: "space-y-1.5 max-h-56 overflow-y-auto"
    }, wrongs.map((w, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "bg-slate-50 dark:bg-slate-800/60 rounded-xl p-2.5 border border-slate-100 dark:border-slate-800 text-xs"
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-bold text-slate-700 dark:text-slate-200 break-words"
    }, w.prompt), /*#__PURE__*/React.createElement("div", {
      className: "mt-0.5"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-slate-400"
    }, "\u6B63\u89E3 "), /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-emerald-600 dark:text-emerald-400 break-words"
    }, w.answer), w.user && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "text-slate-400 ml-2"
    }, "\u7B54\u3048 "), /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-red-500 break-words"
    }, w.user))), w.reviewed && /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] text-emerald-500 font-bold mt-0.5"
    }, "\u2714 \u5FA9\u7FD2\u6E08\u307F"))))), isGuest && /*#__PURE__*/React.createElement("div", {
      className: "bg-blue-50 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-800/40 rounded-2xl p-3 text-xs text-blue-800 dark:text-blue-200"
    }, "\u3053\u306E\u7D50\u679C\u306F\u4FDD\u5B58\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002", /*#__PURE__*/React.createElement("button", {
      onClick: () => setShowLoginPopup(true),
      className: "font-bold underline ml-1"
    }, "\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u8A18\u9332\u3059\u308B")), /*#__PURE__*/React.createElement("div", {
      className: "space-y-2"
    }, !result.timer && /*#__PURE__*/React.createElement("button", {
      disabled: starting,
      onClick: () => startSession(sid, result.cfg),
      className: btnPrimary
    }, "\u3082\u30461\u30BB\u30C3\u30C8"), wrongs.length > 0 && !result.timer && /*#__PURE__*/React.createElement("button", {
      disabled: starting,
      onClick: () => startSession(sid, {
        ...result.cfg,
        filter: 'all',
        onlyKeys: wrongs.map(w => w.k + '|' + w.d),
        examDate: ''
      }),
      className: "w-full py-3 bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-xl"
    }, "\u9593\u9055\u3048\u305F\u554F\u984C\u3060\u3051\u3082\u3046\u4E00\u5EA6"), /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        setStatTick(t => t + 1);
        setScreen('home');
      },
      className: btnSub + " w-full"
    }, "\u30DB\u30FC\u30E0\u3078")));
  };

  // ── 画面の切り替え ──
  const cardBody = !bootDone && screen === 'home' ? /*#__PURE__*/React.createElement("div", {
    className: "py-16 text-center text-sm font-bold text-slate-400 animate-pulse"
  }, authUser ? '学習データを読み込み中...' : '読み込み中...') : screen === 'home' ? renderHome() : screen === 'config' ? renderConfig() : screen === 'quiz' ? renderQuiz() : screen === 'break' ? renderBreak() : renderResult();
  const sidePanel = isSidePanel && /*#__PURE__*/React.createElement("div", {
    className: "hidden md:block w-[300px] shrink-0 self-start sticky top-6",
    style: {
      order: settings.canvasPosition === 'left' ? 1 : 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200/60 dark:border-slate-800/80 p-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-slate-400 mb-2"
  }, "\u624B\u66F8\u304D\u30E1\u30E2"), /*#__PURE__*/React.createElement("div", {
    className: "relative bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden",
    style: {
      height: 300
    }
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: canvasRightRef,
    onPointerDown: startDrawing,
    onPointerMove: draw,
    onPointerUp: stopDrawing,
    onPointerLeave: stopDrawing,
    className: "w-full h-full touch-none cursor-crosshair"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: clearCanvas,
    className: "mt-2 w-full py-2 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-600 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(IconTrash, {
    size: 14
  }), " \u6D88\u53BB")));
  return /*#__PURE__*/React.createElement("div", {
    className: `min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex ${isSidePanel ? 'items-start pt-6' : 'items-center'} justify-center p-4 transition-colors duration-200`
  }, /*#__PURE__*/React.createElement("div", {
    className: `flex ${isSidePanel ? 'flex-col md:flex-row md:gap-5 items-center md:items-start' : 'flex-col items-center'} w-full ${isSidePanel ? 'max-w-lg md:max-w-[920px]' : 'max-w-lg'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: `flex flex-col items-center w-full ${isSidePanel ? 'md:max-w-lg md:flex-1' : ''}`,
    style: {
      order: isSidePanel && settings.canvasPosition === 'left' ? 2 : 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white dark:bg-slate-900 w-full p-5 sm:p-7 rounded-3xl shadow-lg border border-slate-200/60 dark:border-slate-800/80 relative",
    style: {
      zoom: settings.displayScale
    }
  }, screen !== 'quiz' && renderHeader(), cardBody)), sidePanel), toast.visible && /*#__PURE__*/React.createElement("div", {
    className: "fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-800 dark:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-xl z-[70] max-w-[90vw] text-center"
  }, toast.message), bootDone && !authUser && showLoginPopup && /*#__PURE__*/React.createElement(Modal, {
    onClose: () => setShowLoginPopup(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-6 space-y-4 overflow-y-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-12 bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-2"
  }, /*#__PURE__*/React.createElement(IconUser, {
    size: 24
  })), /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u59CB\u3081\u3088\u3046"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed"
  }, "\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u3001\u5B66\u7FD2\u306E\u9032\u307F\u5177\u5408\u304C\u81EA\u52D5\u3067\u4FDD\u5B58\u3055\u308C\u3001\u30B9\u30DE\u30DB\u3068Chromebook\u306E\u3069\u3061\u3089\u3067\u3082\u7D9A\u304D\u304B\u3089\u5B66\u7FD2\u3067\u304D\u307E\u3059\u3002\u30E9\u30F3\u30AD\u30F3\u30B0\u306B\u3082\u53C2\u52A0\u3067\u304D\u307E\u3059\u3002")), renderLoginForm(), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowLoginPopup(false),
    className: "w-full py-2 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-bold rounded-xl text-xs"
  }, "\u30ED\u30B0\u30A4\u30F3\u305B\u305A\u306B\u4F7F\u3046\uFF08\u30B5\u30F3\u30D7\u30EB\u554F\u984C\u306E\u307F\u30FB\u8A18\u9332\u306F\u4FDD\u5B58\u3055\u308C\u307E\u305B\u3093\uFF09"))), modals.leaderboard && /*#__PURE__*/React.createElement(Modal, {
    onClose: () => setModals({
      ...modals,
      leaderboard: false
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-700 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(IconTrophy, {
    size: 20,
    className: "text-amber-500"
  }), /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u30E9\u30F3\u30AD\u30F3\u30B0 (\u521D\u56DE\u3067\u6B63\u89E3\u3057\u305F\u554F\u984C\u6570)")), /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u9589\u3058\u308B",
    onClick: () => setModals({
      ...modals,
      leaderboard: false
    }),
    className: "p-1 text-slate-400"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-3 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-700 shrink-0"
  }, /*#__PURE__*/React.createElement(Seg, {
    value: leaderboardScope,
    onChange: setLeaderboardScope,
    options: [{
      v: 'individual',
      l: '個人ランキング'
    }, {
      v: 'class',
      l: '🏆 クラス対抗（平均）'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-5 overflow-y-auto space-y-4 flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-xl border border-amber-200 dark:border-amber-800/40 text-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-amber-700 dark:text-amber-300 font-bold block"
  }, "\u2605 \u73FE\u5728\u306E\u5BFE\u8C61\u30C6\u30B9\u30C8"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-amber-900 dark:text-amber-100"
  }, targetTestInfo.name)), !authUser ? renderLoginForm() : /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center bg-blue-50/70 dark:bg-blue-950/40 p-3 rounded-xl border border-blue-200 dark:border-blue-800/40 text-xs"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] text-blue-500 font-bold block"
  }, "\u30ED\u30B0\u30A4\u30F3\u4E2D"), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-blue-900 dark:text-blue-200"
  }, authUser.classNum, "\u7D44", authUser.studentNum, "\u756A ", authUser.name, " \u3055\u3093")), /*#__PURE__*/React.createElement("button", {
    onClick: handleLogout,
    className: "px-2.5 py-1 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:text-red-500 font-bold rounded-lg border dark:border-slate-700 text-[10px]"
  }, "\u30ED\u30B0\u30A2\u30A6\u30C8")), isAdmin && /*#__PURE__*/React.createElement("div", {
    className: "bg-rose-50 dark:bg-rose-950/30 p-3 rounded-2xl border border-rose-200 dark:border-rose-800/40 space-y-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-rose-700 dark:text-rose-300 block"
  }, "\uD83D\uDC51 \u7BA1\u7406\u8005\u30E1\u30CB\u30E5\u30FC (1\u7D4428\u756A\u5C02\u7528)"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1.5 items-center"
  }, /*#__PURE__*/React.createElement("select", {
    value: selectedTargetId,
    onChange: e => setSelectedTargetId(e.target.value),
    className: "flex-1 px-3 py-2 rounded-xl border border-rose-300 dark:border-rose-700 text-xs font-bold bg-white dark:bg-slate-800"
  }, PROBLEM_SETS.map(s => /*#__PURE__*/React.createElement("option", {
    key: s.id,
    value: s.id
  }, s.name))), /*#__PURE__*/React.createElement("button", {
    onClick: handleSetTarget,
    className: "px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs shrink-0"
  }, "\u4ECA\u56DE\u306B\u8A2D\u5B9A"))), leaderboardScope === 'individual' && /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto no-scrollbar"
  }, /*#__PURE__*/React.createElement(Seg, {
    small: true,
    value: leaderboardType,
    onChange: setLeaderboardType,
    options: [{
      v: 'today',
      l: '本日'
    }, {
      v: 'week',
      l: '今週'
    }, {
      v: 'month',
      l: currentMonthName
    }, {
      v: 'current',
      l: '今回'
    }, {
      v: 'total',
      l: '累計'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5 min-h-[160px] max-h-60 overflow-y-auto"
  }, renderRankingList())), /*#__PURE__*/React.createElement("div", {
    className: "p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-700 flex gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => fetchRankings({
      afterSync: true
    }),
    disabled: rankingsRefreshing,
    className: "flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs disabled:opacity-60"
  }, rankingsRefreshing ? '更新中...' : 'ランキングを更新'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setModals({
      ...modals,
      leaderboard: false
    }),
    className: "py-2.5 px-5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl"
  }, "\u9589\u3058\u308B"))), modals.menu && /*#__PURE__*/React.createElement(Modal, {
    onClose: () => setModals({
      ...modals,
      menu: false
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-700 shrink-0"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u8A2D\u5B9A"), /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u9589\u3058\u308B",
    onClick: () => setModals({
      ...modals,
      menu: false
    }),
    className: "p-1 text-slate-400"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-2 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-700 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1"
  }, [['study', '学習設定'], ['display', '画面表示'], ['preset', 'プリセット'], ['data', 'データ']].map(t => /*#__PURE__*/React.createElement("button", {
    key: t[0],
    onClick: () => setActiveTab(t[0]),
    className: `flex-1 py-2 text-xs font-bold rounded-xl transition-all ${activeTab === t[0] ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`
  }, t[1])))), /*#__PURE__*/React.createElement("div", {
    className: "p-5 overflow-y-auto space-y-4 flex-1"
  }, activeTab === 'study' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ToggleRow, {
    border: false,
    title: "\u52B9\u679C\u97F3",
    desc: "\u6B63\u89E3\u30FB\u4E0D\u6B63\u89E3\u30FB\u30BB\u30C3\u30C8\u5B8C\u4E86\u3067\u5C0F\u3055\u306A\u97F3\u304C\u9CF4\u308A\u307E\u3059",
    checked: settings.soundOn,
    onChange: v => updateSetting('soundOn', v)
  }), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u82F1\u5358\u8A9E\u30FB\u6570\u5B66\u3067\u5165\u529B\u5F0F\u306E\u554F\u984C\u3092\u51FA\u3059",
    desc: "\u5207\u308B\u3068\u9078\u629E\u5F0F\u3060\u3051\u306B\u306A\u308A\u3001\u7FD2\u719F\u306F\u9014\u4E2D\uFF08Lv1\uFF09\u307E\u3067\u306B\u306A\u308A\u307E\u3059",
    checked: settings.allowInput,
    onChange: v => updateSetting('allowInput', v)
  }), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u6F22\u5B57\u306E\u300C\u66F8\u304D\u300D\u3092\u5165\u529B\u5F0F\u3067\u7B54\u3048\u308B",
    desc: "\u5207\u308B\u3068\u624B\u66F8\u304D\uFF0B\u81EA\u5DF1\u63A1\u70B9\uFF08\u25CB\u25B3\xD7\uFF09\u3067\u7B54\u3048\u307E\u3059",
    checked: settings.enableInput,
    onChange: v => updateSetting('enableInput', v)
  }), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u6B63\u89E3\u3057\u305F\u3089\u81EA\u52D5\u3067\u6B21\u3078",
    desc: "\u6B63\u89E3\u306E 0.7 \u79D2\u5F8C\u306B\u6B21\u306E\u554F\u984C\u3078\u9032\u307F\u307E\u3059",
    checked: settings.autoNext,
    onChange: v => updateSetting('autoNext', v)
  }), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u4ECA\u65E5\u306E\u76EE\u6A19\u3092\u8868\u793A",
    checked: settings.showGoal,
    onChange: v => updateSetting('showGoal', v)
  }), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u9023\u7D9A\u5B66\u7FD2\u65E5\u6570\u3092\u8868\u793A",
    checked: settings.showStreak,
    onChange: v => updateSetting('showStreak', v)
  }), /*#__PURE__*/React.createElement("div", {
    className: "border-t border-slate-100 dark:border-slate-700 pt-4 space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm"
  }, "1\u65E5\u306E\u76EE\u6A19\u30BB\u30C3\u30C8\u6570"), /*#__PURE__*/React.createElement(Seg, {
    value: settings.goalSets,
    onChange: v => updateSetting('goalSets', v),
    options: [1, 2, 3, 5].map(n => ({
      v: n,
      l: n + 'セット'
    }))
  })), /*#__PURE__*/React.createElement("div", {
    className: "border-t border-slate-100 dark:border-slate-700 pt-4 space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm"
  }, "\u30BF\u30A4\u30DE\u30FC\u5B66\u7FD2\uFF08\u5B66\u7FD2\uFF0F\u4F11\u61A9\uFF09"), /*#__PURE__*/React.createElement(Seg, {
    value: settings.timerStudyMin,
    onChange: v => updateSetting('timerStudyMin', v),
    options: [10, 15, 25, 40].map(n => ({
      v: n,
      l: '学習' + n + '分'
    }))
  }), /*#__PURE__*/React.createElement(Seg, {
    value: settings.timerBreakMin,
    onChange: v => updateSetting('timerBreakMin', v),
    options: [3, 5, 10].map(n => ({
      v: n,
      l: '休憩' + n + '分'
    }))
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-400"
  }, "4\u56DE\u306B1\u56DE\u306F\u9577\u3081\u306E\u4F11\u61A9\uFF08", settings.timerLongMin, "\u5206\uFF09\u306B\u306A\u308A\u307E\u3059"))), activeTab === 'display' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ToggleRow, {
    border: false,
    title: "\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9",
    checked: settings.darkMode,
    onChange: v => updateSetting('darkMode', v)
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm"
  }, "\u554F\u984C\u306E\u6587\u5B57\u30B5\u30A4\u30BA"), /*#__PURE__*/React.createElement(Seg, {
    value: settings.fontSizeQIndex,
    onChange: v => updateSetting('fontSizeQIndex', v),
    options: fontSizesQ.map((f, i) => ({
      v: i,
      l: f.label
    }))
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm"
  }, "\u7B54\u3048\u306E\u6587\u5B57\u30B5\u30A4\u30BA"), /*#__PURE__*/React.createElement(Seg, {
    value: settings.fontSizeAIndex,
    onChange: v => updateSetting('fontSizeAIndex', v),
    options: fontSizesA.map((f, i) => ({
      v: i,
      l: f.label
    }))
  })), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm"
  }, "\u753B\u9762\u306E\u62E1\u5927\u7387\uFF08", Math.round(settings.displayScale * 100), "%\uFF09"), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "0.8",
    max: "1.6",
    step: "0.1",
    value: settings.displayScale,
    onChange: e => updateSetting('displayScale', Number(e.target.value)),
    className: "w-full accent-blue-600"
  })), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u624B\u66F8\u304D\u30AD\u30E3\u30F3\u30D0\u30B9\uFF08\u624B\u66F8\u304D\u3067\u7B54\u3048\u308B\u554F\u984C\uFF09",
    desc: "\u6F22\u5B57\u306E\u66F8\u304D\u306A\u3069\u3001\u624B\u66F8\u304D\u3067\u7B54\u3048\u308B\u554F\u984C\u306E\u3068\u304D\u306B\u8868\u793A\u3055\u308C\u307E\u3059",
    checked: settings.showCanvas,
    onChange: v => updateSetting('showCanvas', v)
  }), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u8A08\u7B97\u7528\u306E\u624B\u66F8\u304D\u30E1\u30E2\uFF08\u6570\u5B66\uFF09",
    desc: "\u6570\u5B66\u306E\u554F\u984C\u3067\u3001\u8A08\u7B97\u306E\u9014\u4E2D\u3092\u66F8\u304F\u30E1\u30E2\u6B04\u3092\u51FA\u3057\u307E\u3059",
    checked: settings.showScratch,
    onChange: v => updateSetting('showScratch', v)
  }), (settings.showCanvas || settings.showScratch) && /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm"
  }, "\u30AD\u30E3\u30F3\u30D0\u30B9\u306E\u4F4D\u7F6E"), /*#__PURE__*/React.createElement(Seg, {
    value: settings.canvasPosition,
    onChange: v => updateSetting('canvasPosition', v),
    options: [{
      v: 'overlay',
      l: '問題の上'
    }, {
      v: 'left',
      l: '左'
    }, {
      v: 'right',
      l: '右'
    }]
  })), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u8AAD\u307F\u4E0A\u3052\u30DC\u30BF\u30F3",
    checked: settings.showSpeakButton,
    onChange: v => updateSetting('showSpeakButton', v)
  }), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "\u7B54\u3048\u3092\u898B\u305F\u3068\u304D\u81EA\u52D5\u3067\u8AAD\u307F\u4E0A\u3052",
    checked: settings.autoSpeak,
    onChange: v => updateSetting('autoSpeak', v)
  }), /*#__PURE__*/React.createElement(ToggleRow, {
    title: "P\u30AD\u30FC\u3067\u8AAD\u307F\u4E0A\u3052",
    checked: settings.enableKeyboardSpeak,
    onChange: v => updateSetting('enableKeyboardSpeak', v)
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-sm"
  }, "\u8AAD\u307F\u4E0A\u3052\u306E\u901F\u3055"), /*#__PURE__*/React.createElement(Seg, {
    value: settings.rateIndex,
    onChange: v => updateSetting('rateIndex', v),
    options: speechRates.map((r, i) => ({
      v: i,
      l: r.label
    }))
  }))), activeTab === 'preset' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, presets.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => applyPreset(p),
    className: "flex-1 text-left px-3 py-2.5 bg-slate-50 dark:bg-slate-900/50 hover:bg-blue-50 dark:hover:bg-blue-950/30 border border-slate-200/70 dark:border-slate-700 rounded-xl text-sm font-bold"
  }, p.name), /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u524A\u9664",
    onClick: e => deletePreset(p.id, e),
    className: "p-2 text-slate-300 hover:text-red-500"
  }, /*#__PURE__*/React.createElement(IconTrash, null))))), showPresetSave ? /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    value: presetName,
    onChange: e => setPresetName(e.target.value),
    placeholder: "\u30D7\u30EA\u30BB\u30C3\u30C8\u540D",
    className: inputCls
  }), /*#__PURE__*/React.createElement("button", {
    onClick: savePreset,
    className: "px-4 bg-blue-600 text-white font-bold rounded-xl text-sm shrink-0"
  }, "\u4FDD\u5B58")) : /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowPresetSave(true),
    className: "w-full py-2.5 border-2 border-dashed border-slate-300 dark:border-slate-600 text-slate-500 font-bold rounded-xl text-sm flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(IconSave, null), " \u4ECA\u306E\u8A2D\u5B9A\u3092\u30D7\u30EA\u30BB\u30C3\u30C8\u306B\u4FDD\u5B58")), activeTab === 'data' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: exportJSON,
    className: btnSub + " flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(IconSave, null), " \u30D0\u30C3\u30AF\u30A2\u30C3\u30D7"), /*#__PURE__*/React.createElement("button", {
    onClick: importJSON,
    className: btnSub + " flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(IconFolderOpen, null), " \u8AAD\u307F\u8FBC\u307F")), !isGuest && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setModals({
        ...modals,
        menu: false,
        importEn: true
      });
    },
    className: btnSub + " w-full flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(IconUpload, null), " \u82F1\u5358\u8A9E\u306E\u6559\u6750\u3092\u53D6\u308A\u8FBC\u3080\uFF0F\u66F4\u65B0"), !isGuest && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setModals({
        ...modals,
        menu: false,
        custom: true
      });
    },
    className: btnSub + " w-full flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(IconPlus, null), " \u81EA\u4F5C\u30C6\u30B9\u30C8\u3092\u4F5C\u308B\u30FB\u7BA1\u7406"), !isGuest && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const set = kanjiSetFor(cfg || defaultCfg('kanji', targetTestInfo.id));
      setTempRawText(customTexts[set.id] !== undefined ? customTexts[set.id] : set.data);
      setModals({
        ...modals,
        menu: false,
        edit: true
      });
    },
    className: btnSub + " w-full flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(IconEdit, null), " \u6F22\u5B57\u306E\u554F\u984C\u30C7\u30FC\u30BF\u3092\u7DE8\u96C6\uFF08\u3053\u306E\u753B\u9762\u306E\u307F\uFF09"), authUser && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const c = cfg || defaultCfg('kanji', targetTestInfo.id);
      resetProgressFor(subjectId || 'kanji', c);
    },
    className: "w-full py-2.5 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-300 font-bold rounded-xl text-sm flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(IconRotateCcw, null), " \u4ECA\u306E\u7BC4\u56F2\u306E\u8A18\u9332\u3092\u30EA\u30BB\u30C3\u30C8"), authUser && /*#__PURE__*/React.createElement("button", {
    onClick: handleLogout,
    className: "w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold rounded-xl text-sm"
  }, "\u30ED\u30B0\u30A2\u30A6\u30C8"), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-400 leading-relaxed"
  }, "\u5B66\u7FD2\u306E\u8A18\u9332\u30FB\u8A2D\u5B9A\u306F\u30ED\u30B0\u30A4\u30F3\u4E2D\u3001\u81EA\u52D5\u7684\u306B\u30B5\u30FC\u30D0\u30FC\u3078\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u82F1\u5358\u8A9E\u306E\u6559\u6750\u3068\u81EA\u4F5C\u30C6\u30B9\u30C8\u306F\u3053\u306E\u7AEF\u672B\u306B\u3060\u3051\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002")))), modals.list && listData && (() => {
    const L = listData,
      leveled = SUBJECTS[L.sid].leveled;
    const rows = [];
    L.sc.items.forEach(it => L.dirs.forEach(d => {
      const ds = it.st[d],
        seen = ds.asked > 0 || ds.legacy;
      const label = L.sid === 'kanji' ? d === 1 ? it.a : it.q.replace(/"/g, '') : L.sid === 'english' ? d === 0 ? it.en : it.ja : L.sid === 'math' ? it.tpl.name : d === 0 ? it.q : it.a;
      const ans = L.sid === 'kanji' ? d === 1 ? '' : it.a : L.sid === 'english' ? d === 0 ? it.ja : it.en : L.sid === 'custom' ? d === 0 ? it.a : it.q : '';
      const lv = !seen ? 0 : Math.max(1, effectiveLevel(ds, settings.allowInput !== false));
      const pass = listFilter === 'all' || listFilter === 'star' && ds.star || listFilter === 'wrong' && ds.wrongCount > 0 || listFilter === 'unseen' && !seen;
      if (pass) rows.push({
        k: it.key + '|' + d,
        label,
        ans,
        lv,
        ds,
        seen
      });
    }));
    return /*#__PURE__*/React.createElement(Modal, {
      wide: true,
      tall: true,
      onClose: () => setModals({
        ...modals,
        list: false
      })
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-700 shrink-0"
    }, /*#__PURE__*/React.createElement("h3", {
      className: "text-base font-bold"
    }, "\u554F\u984C\u30EA\u30B9\u30C8\uFF08", L.sc.title, "\uFF09"), /*#__PURE__*/React.createElement("button", {
      "aria-label": "\u9589\u3058\u308B",
      onClick: () => setModals({
        ...modals,
        list: false
      }),
      className: "p-1 text-slate-400"
    }, /*#__PURE__*/React.createElement(IconX, {
      size: 20
    }))), /*#__PURE__*/React.createElement("div", {
      className: "p-3 border-b border-slate-100 dark:border-slate-700 shrink-0"
    }, /*#__PURE__*/React.createElement(Seg, {
      small: true,
      value: listFilter,
      onChange: setListFilter,
      options: [{
        v: 'all',
        l: 'すべて'
      }, {
        v: 'star',
        l: '★'
      }, {
        v: 'wrong',
        l: '間違えた'
      }, {
        v: 'unseen',
        l: '未学習'
      }]
    })), /*#__PURE__*/React.createElement("div", {
      className: "flex-1 overflow-y-auto p-3 space-y-1.5"
    }, rows.length === 0 && /*#__PURE__*/React.createElement("div", {
      className: "text-center text-xs text-slate-400 font-bold py-10"
    }, "\u8A72\u5F53\u3059\u308B\u554F\u984C\u306F\u3042\u308A\u307E\u305B\u3093"), rows.slice(0, 400).map(r => /*#__PURE__*/React.createElement("div", {
      key: r.k,
      className: "flex items-center gap-2 bg-slate-50 dark:bg-slate-900/40 rounded-xl px-3 py-2 text-xs"
    }, /*#__PURE__*/React.createElement("span", {
      className: "flex-1 min-w-0"
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-bold break-words"
    }, r.label), r.ans && /*#__PURE__*/React.createElement("span", {
      className: "text-slate-400 ml-2 break-words"
    }, r.ans)), r.ds.star && /*#__PURE__*/React.createElement("span", {
      className: "text-amber-400"
    }, /*#__PURE__*/React.createElement(IconStar, {
      size: 14,
      fill: "currentColor"
    })), r.ds.wrongCount > 0 && /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] text-red-500 font-bold"
    }, "\xD7", r.ds.wrongCount), leveled ? /*#__PURE__*/React.createElement("span", {
      className: `text-[10px] font-bold px-1.5 py-0.5 rounded-md ${LEVEL_STYLE[r.lv]}`
    }, r.lv === 0 ? '未' : 'Lv' + r.lv) : /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-bold text-slate-400"
    }, !r.seen ? '未' : r.ds.ok ? '○' : '学習中'))), rows.length > 400 && /*#__PURE__*/React.createElement("div", {
      className: "text-center text-[11px] text-slate-400 py-2"
    }, "\u5148\u982D\u306E400\u4EF6\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059")));
  })(), modals.edit && /*#__PURE__*/React.createElement(Modal, {
    wide: true,
    tall: true,
    onClose: () => setModals({
      ...modals,
      edit: false
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-700 shrink-0"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u554F\u984C\u30C7\u30FC\u30BF\u306E\u7DE8\u96C6"), /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u9589\u3058\u308B",
    onClick: () => setModals({
      ...modals,
      edit: false
    }),
    className: "p-1 text-slate-400"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 p-4 flex flex-col gap-2 min-h-0"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-400 leading-relaxed"
  }, "1\u884C\u306B1\u554F\u3002\u300C\u554F\u984C\u6587,\u7B54\u3048\u300D\u306E\u5F62\u3067\u3001\u554F\u984C\u6587\u306E\u4E2D\u306E\u7B54\u3048\u306B\u3042\u305F\u308B\u90E8\u5206\u3092 \"\u5F15\u7528\u7B26\" \u3067\u56F2\u307F\u307E\u3059\u3002\u30DA\u30FC\u30B8\u3092\u9589\u3058\u308B\u3068\u5143\u306B\u623B\u308A\u307E\u3059\u3002"), /*#__PURE__*/React.createElement("textarea", {
    value: tempRawText,
    onChange: e => setTempRawText(e.target.value),
    spellCheck: "false",
    className: "flex-1 min-h-0 w-full p-3 rounded-xl border text-xs font-mono bg-slate-50 dark:bg-slate-900 dark:border-slate-700 focus:outline-none"
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-4 border-t border-slate-100 dark:border-slate-700 flex gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: applyCustomData,
    className: "flex-1 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm"
  }, "\u53CD\u6620\u3059\u308B"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setModals({
      ...modals,
      edit: false
    }),
    className: btnSub
  }, "\u30AD\u30E3\u30F3\u30BB\u30EB"))), modals.importEn && /*#__PURE__*/React.createElement(Modal, {
    wide: true,
    onClose: () => !importState.busy && setModals({
      ...modals,
      importEn: false
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-700 shrink-0"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u82F1\u5358\u8A9E\u306E\u6559\u6750\u3092\u53D6\u308A\u8FBC\u3080"), /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u9589\u3058\u308B",
    onClick: () => !importState.busy && setModals({
      ...modals,
      importEn: false
    }),
    className: "p-1 text-slate-400"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-5 overflow-y-auto space-y-3 flex-1"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 dark:text-slate-400 leading-relaxed"
  }, "CSV\u30D5\u30A1\u30A4\u30EB\uFF081\u884C\u76EE\u304C ", /*#__PURE__*/React.createElement("code", {
    className: "font-mono"
  }, "no,en,ja"), "\u3001\u307E\u305F\u306F\u5217\u306E\u9806\u306B \u756A\u53F7\u30FB\u82F1\u8A9E\u30FB\u65E5\u672C\u8A9E\uFF09\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002\u53D6\u308A\u8FBC\u3093\u3060\u30C7\u30FC\u30BF\u306F", /*#__PURE__*/React.createElement("b", null, "\u3053\u306E\u7AEF\u672B\u306E\u4E2D\u3060\u3051"), "\u306B\u4FDD\u5B58\u3055\u308C\u3001\u30B5\u30FC\u30D0\u30FC\u3078\u306F\u9001\u3089\u308C\u307E\u305B\u3093\u3002"), english && /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-emerald-600 dark:text-emerald-400"
  }, "\u73FE\u5728\u306E\u6559\u6750\uFF1A", english.items.length, "\u8A9E\uFF08\u7248 ", english.version, "\uFF09"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: pickImportFile,
    className: btnSub + " flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(IconUpload, null), " \u30D5\u30A1\u30A4\u30EB\u3092\u9078\u3076"), importState.fileName && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-400 self-center truncate"
  }, importState.fileName)), /*#__PURE__*/React.createElement("textarea", {
    value: importState.text,
    onChange: e => analyzeImport(e.target.value),
    placeholder: "\u307E\u305F\u306F\u3001\u3053\u3053\u306B\u8CBC\u308A\u4ED8\u3051",
    spellCheck: "false",
    className: "w-full h-24 p-3 rounded-xl border text-xs font-mono bg-slate-50 dark:bg-slate-900 dark:border-slate-700 focus:outline-none"
  }), importState.parsed && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-3 border border-slate-100 dark:border-slate-800 text-xs space-y-1.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold"
  }, "\u8AAD\u307F\u53D6\u308A\u7D50\u679C\uFF1A", importState.parsed.rows.length, "\u8A9E / ", importState.parsed.total, "\u884C"), importState.diff && /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500"
  }, "\u524D\u56DE\u3068\u306E\u5DEE\uFF1A\u8FFD\u52A0 ", importState.diff.added, " \uFF0F \u5185\u5BB9\u5909\u66F4 ", importState.diff.changed, " \uFF0F \u524A\u9664 ", importState.diff.removed, " \uFF0F \u5909\u66F4\u306A\u3057 ", importState.diff.same), importState.parsed.errors.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "text-red-500"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold"
  }, "\u8AAD\u307F\u53D6\u308C\u306A\u304B\u3063\u305F\u884C\uFF1A", importState.parsed.errors.length, "\u4EF6"), importState.parsed.errors.slice(0, 5).map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "font-normal"
  }, e.line, "\u884C\u76EE\uFF1A", e.msg)))), importState.busy && /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-sky-600 animate-pulse"
  }, "\u9078\u629E\u80A2\u3092\u4F5C\u3063\u3066\u3044\u307E\u3059\u2026\uFF08\u6570\u79D2\u304B\u304B\u308A\u307E\u3059\uFF09")), /*#__PURE__*/React.createElement("div", {
    className: "p-4 border-t border-slate-100 dark:border-slate-700 flex gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: commitImport,
    disabled: !importState.parsed || importState.parsed.rows.length === 0 || importState.busy,
    className: "flex-1 py-2.5 bg-sky-600 text-white font-bold rounded-xl text-sm disabled:opacity-40"
  }, "\u53D6\u308A\u8FBC\u3080"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setModals({
      ...modals,
      importEn: false
    }),
    disabled: importState.busy,
    className: btnSub
  }, "\u9589\u3058\u308B"))), modals.custom && /*#__PURE__*/React.createElement(Modal, {
    wide: true,
    tall: true,
    onClose: () => setModals({
      ...modals,
      custom: false
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-700 shrink-0"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u81EA\u4F5C\u30C6\u30B9\u30C8"), /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u9589\u3058\u308B",
    onClick: () => setModals({
      ...modals,
      custom: false
    }),
    className: "p-1 text-slate-400"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-5 overflow-y-auto space-y-3 flex-1"
  }, /*#__PURE__*/React.createElement("input", {
    value: customForm.title,
    maxLength: 40,
    onChange: e => setCustomForm({
      ...customForm,
      title: e.target.value
    }),
    placeholder: "\u30C6\u30B9\u30C8\u306E\u540D\u524D\uFF08\u4F8B\uFF1A\u7406\u79D1 1\u7AE0\uFF09",
    className: inputCls
  }), /*#__PURE__*/React.createElement("textarea", {
    value: customForm.text,
    onChange: e => setCustomForm({
      ...customForm,
      text: e.target.value,
      parsed: parseCustomText(e.target.value)
    }),
    spellCheck: "false",
    placeholder: '1行に1問。「問題,答え」（タブ区切りもOK）\n光合成,植物が光を使って栄養を作るはたらき',
    className: "w-full h-40 p-3 rounded-xl border text-xs font-mono bg-slate-50 dark:bg-slate-900 dark:border-slate-700 focus:outline-none"
  }), customForm.parsed && /*#__PURE__*/React.createElement("div", {
    className: "text-xs bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3 border border-slate-100 dark:border-slate-800"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold"
  }, customForm.parsed.items.length, "\u554F\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3057\u305F"), /*#__PURE__*/React.createElement("div", {
    className: "text-slate-400 mt-0.5"
  }, customForm.parsed.items.length < 4 ? '3問以下は入力式になります' : customForm.parsed.items.length < 6 ? '4択で出題します' : '6択で出題します'), customForm.parsed.errors.slice(0, 5).map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "text-red-500"
  }, e.line, "\u884C\u76EE\uFF1A", e.msg))), /*#__PURE__*/React.createElement(ToggleRow, {
    border: false,
    title: "\u624B\u66F8\u304D\u3067\u7B54\u3048\u308B\u30C6\u30B9\u30C8",
    desc: "\u6F22\u5B57\u3084\u82F1\u5358\u8A9E\u306E\u66F8\u304D\u53D6\u308A\u306A\u3069\u3002\u624B\u66F8\u304D\u30AD\u30E3\u30F3\u30D0\u30B9\u306B\u66F8\u3044\u3066\u81EA\u5DF1\u63A1\u70B9\u3057\u307E\u3059",
    checked: customForm.hand,
    onChange: v => setCustomForm({
      ...customForm,
      hand: v
    })
  }), /*#__PURE__*/React.createElement("button", {
    onClick: saveCustomTest,
    className: "w-full py-2.5 bg-violet-600 text-white font-bold rounded-xl text-sm"
  }, "\u3053\u306E\u30C6\u30B9\u30C8\u3092\u4FDD\u5B58"), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-slate-400"
  }, "\u81EA\u4F5C\u30C6\u30B9\u30C8\u306F\u3053\u306E\u7AEF\u672B\u306B\u3060\u3051\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u30E9\u30F3\u30AD\u30F3\u30B0\u306B\u306F\u6570\u3048\u3089\u308C\u307E\u305B\u3093\u3002"), customs.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5 pt-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-slate-500"
  }, "\u4FDD\u5B58\u6E08\u307F"), customs.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    className: "flex items-center gap-2 bg-slate-50 dark:bg-slate-900/40 rounded-xl px-3 py-2 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex-1 font-bold truncate"
  }, t.title), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, t.items.length, "\u554F"), /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u524A\u9664",
    onClick: () => deleteCustomTest(t),
    className: "p-1 text-slate-300 hover:text-red-500"
  }, /*#__PURE__*/React.createElement(IconTrash, null))))))), surveyModal && /*#__PURE__*/React.createElement(Modal, {
    onClose: handleSurveySkip
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSurveySubmit,
    className: "p-6 space-y-4 overflow-y-auto"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u30A2\u30F3\u30B1\u30FC\u30C8\u306B\u3054\u5354\u529B\u304F\u3060\u3055\u3044"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed"
  }, "\u300C", surveyModal.setName, "\u300D\u306E\u524D\u306E\u6F22\u5B57\u30C6\u30B9\u30C8\u306E\u70B9\u6570\u3092\u6559\u3048\u3066\u304F\u3060\u3055\u3044\uFF08\u5B66\u7FD2\u52B9\u679C\u306E\u78BA\u8A8D\u306B\u4F7F\u3044\u307E\u3059\u3002\u7B54\u3048\u305F\u304F\u306A\u3051\u308C\u3070\u30B9\u30AD\u30C3\u30D7\u3067\u304D\u307E\u3059\uFF09\u3002")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-slate-500 block mb-1"
  }, "\u524D\u56DE\u306E\u30C6\u30B9\u30C8"), /*#__PURE__*/React.createElement("select", {
    value: surveyPrevTest,
    onChange: e => setSurveyPrevTest(e.target.value),
    className: inputCls
  }, PROBLEM_SETS.map(s => /*#__PURE__*/React.createElement("option", {
    key: s.id,
    value: s.name
  }, s.name)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "text-xs font-bold text-slate-500 block mb-1"
  }, "\u70B9\u6570"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "0",
    max: "100",
    value: surveyScore,
    onChange: e => setSurveyScore(e.target.value),
    className: inputCls,
    placeholder: "0\u301C100"
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "flex-1 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm"
  }, "\u9001\u4FE1"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleSurveySkip,
    className: btnSub
  }, "\u30B9\u30AD\u30C3\u30D7")))));
}
ReactDOM.createRoot(document.getElementById('root')).render( /*#__PURE__*/React.createElement(App, null));