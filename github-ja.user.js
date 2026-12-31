// ==UserScript==
// @name         GitHub 日本語化
// @namespace    https://github.com/ModderOwO/github-i18n-plugin-ja
// @author       k1995 (原作), ModderOwO
// @version      2.0.0
// @description  GitHubの画面表示を日本語化します
// @match        https://github.com/*
// @match        https://gist.github.com/*
// @run-at       document-idle
// @resource     ja https://raw.githubusercontent.com/ModderOwO/github-i18n-plugin-ja/master/locales/ja.json
// @updateURL    https://raw.githubusercontent.com/ModderOwO/github-i18n-plugin-ja/master/github-ja.user.js
// @downloadURL  https://raw.githubusercontent.com/ModderOwO/github-i18n-plugin-ja/master/github-ja.user.js
// @grant        GM_getResourceText
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  // ===== 辞書は locales/ja.json から読み込みます（キーは小文字） =====
  let entries = {};
  try {
    entries = JSON.parse(GM_getResourceText('ja')).dict;
  } catch (e) {
    console.error('[GitHub日本語化] 辞書を読み込めませんでした', e);
  }

  // ===== 数字などを含む文言 =====
  const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const CITIES = {
    'casablanca': 'カサブランカ',
    'edinburgh': 'エディンバラ',
    'lisbon': 'リスボン',
    'london': 'ロンドン',
    'monrovia': 'モンロビア',
    'utc': 'UTC',
    'amsterdam': 'アムステルダム',
    'belgrade': 'ベオグラード',
    'berlin': 'ベルリン',
    'bern': 'ベルン',
    'bratislava': 'ブラチスラバ',
    'brussels': 'ブリュッセル',
    'budapest': 'ブダペスト',
    'copenhagen': 'コペンハーゲン',
    'dublin': 'ダブリン',
    'ljubljana': 'リュブリャナ',
    'madrid': 'マドリード',
    'paris': 'パリ',
    'prague': 'プラハ',
    'rome': 'ローマ',
    'sarajevo': 'サラエボ',
    'skopje': 'スコピエ',
    'stockholm': 'ストックホルム',
    'vienna': 'ウィーン',
    'warsaw': 'ワルシャワ',
    'west central africa': '西中央アフリカ',
    'zagreb': 'ザグレブ',
    'zurich': 'チューリッヒ',
    'athens': 'アテネ',
    'bucharest': 'ブカレスト',
    'cairo': 'カイロ',
    'harare': 'ハラレ',
    'helsinki': 'ヘルシンキ',
    'jerusalem': 'エルサレム',
    'kaliningrad': 'カリーニングラード',
    'kyiv': 'キーウ',
    'pretoria': 'プレトリア',
    'riga': 'リガ',
    'sofia': 'ソフィア',
    'tallinn': 'タリン',
    'vilnius': 'ビリニュス',
    'baghdad': 'バグダッド',
    'istanbul': 'イスタンブール',
    'kuwait': 'クウェート',
    'minsk': 'ミンスク',
    'moscow': 'モスクワ',
    'nairobi': 'ナイロビ',
    'riyadh': 'リヤド',
    'st. petersburg': 'サンクトペテルブルク',
    'volgograd': 'ボルゴグラード',
    'tehran': 'テヘラン',
    'abu dhabi': 'アブダビ',
    'baku': 'バクー',
    'muscat': 'マスカット',
    'samara': 'サマラ',
    'tbilisi': 'トビリシ',
    'yerevan': 'エレバン',
    'kabul': 'カブール',
    'almaty': 'アルマトイ',
    'astana': 'アスタナ',
    'ekaterinburg': 'エカテリンブルク',
    'islamabad': 'イスラマバード',
    'karachi': 'カラチ',
    'tashkent': 'タシケント',
    'chennai': 'チェンナイ',
    'kolkata': 'コルカタ',
    'mumbai': 'ムンバイ',
    'new delhi': 'ニューデリー',
    'sri jayawardenepura': 'スリジャヤワルダナプラ',
    'kathmandu': 'カトマンズ',
    'dhaka': 'ダッカ',
    'urumqi': 'ウルムチ',
    'rangoon': 'ヤンゴン',
    'bangkok': 'バンコク',
    'hanoi': 'ハノイ',
    'jakarta': 'ジャカルタ',
    'krasnoyarsk': 'クラスノヤルスク',
    'novosibirsk': 'ノボシビルスク',
    'beijing': '北京',
    'chongqing': '重慶',
    'hong kong': '香港',
    'irkutsk': 'イルクーツク',
    'kuala lumpur': 'クアラルンプール',
    'perth': 'パース',
    'singapore': 'シンガポール',
    'taipei': '台北',
    'ulaanbaatar': 'ウランバートル',
    'osaka': '大阪',
    'sapporo': '札幌',
    'seoul': 'ソウル',
    'tokyo': '東京',
    'yakutsk': 'ヤクーツク',
    'adelaide': 'アデレード',
    'darwin': 'ダーウィン',
    'brisbane': 'ブリスベン',
    'canberra': 'キャンベラ',
    'guam': 'グアム',
    'hobart': 'ホバート',
    'melbourne': 'メルボルン',
    'port moresby': 'ポートモレスビー',
    'sydney': 'シドニー',
    'vladivostok': 'ウラジオストク',
    'magadan': 'マガダン',
    'new caledonia': 'ニューカレドニア',
    'solomon is.': 'ソロモン諸島',
    'srednekolymsk': 'スレドネコリムスク',
    'auckland': 'オークランド',
    'fiji': 'フィジー',
    'kamchatka': 'カムチャツカ',
    'marshall is.': 'マーシャル諸島',
    'wellington': 'ウェリントン',
    'chatham is.': 'チャタム諸島',
    "nuku'alofa": 'ヌクアロファ',
    'samoa': 'サモア',
    'tokelau is.': 'トケラウ諸島',
    'azores': 'アゾレス諸島',
    'cape verde is.': 'カーボベルデ',
    'greenland': 'グリーンランド',
    'mid-atlantic': '中部大西洋',
    'asuncion': 'アスンシオン',
    'brasilia': 'ブラジリア',
    'buenos aires': 'ブエノスアイレス',
    'montevideo': 'モンテビデオ',
    'newfoundland': 'ニューファンドランド',
    'atlantic time (canada)': '大西洋時間（カナダ）',
    'caracas': 'カラカス',
    'georgetown': 'ジョージタウン',
    'la paz': 'ラパス',
    'puerto rico': 'プエルトリコ',
    'santiago': 'サンティアゴ',
    'bogota': 'ボゴタ',
    'eastern time (us & canada)': '東部時間（米国・カナダ）',
    'indiana (east)': 'インディアナ（東部）',
    'lima': 'リマ',
    'manitoba': 'マニトバ',
    'quito': 'キト',
    'alberta': 'アルバータ',
    'central america': '中央アメリカ',
    'central time (us & canada)': '中部時間（米国・カナダ）',
    'chihuahua': 'チワワ',
    'guadalajara': 'グアダラハラ',
    'mexico city': 'メキシコシティ',
    'monterrey': 'モンテレイ',
    'northwest territories': 'ノースウェスト準州',
    'saskatchewan': 'サスカチュワン',
    'arizona': 'アリゾナ',
    'mazatlan': 'マサトラン',
    'mountain time (us & canada)': '山岳部時間（米国・カナダ）',
    'pacific time (canada)': '太平洋時間（カナダ）',
    'pacific time (us & canada)': '太平洋時間（米国・カナダ）',
    'tijuana': 'ティフアナ',
    'alaska': 'アラスカ',
    'hawaii': 'ハワイ',
    'american samoa': 'アメリカ領サモア',
    'midway island': 'ミッドウェー島',
    'international date line west': '国際日付変更線西側'
  };
  const PATTERNS = [
    [/^(\(GMT[+-]\d\d:\d\d\)) (.+)$/, (all, zone, city) => `${zone} ${CITIES[city.toLowerCase()] || city}`],
    [/^(?:on )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{1,2}), (\d{4})$/i,
      (all, mon, day, year) => `${year}年${MONTHS.indexOf(mon.toLowerCase()) + 1}月${day}日`],
    [/^@(\S+)'s profile$/, '@$1のプロフィール'],
    [/^Actions for (\S+)'s comment(?:, (.+))?$/, (all, user, when) => `${user}のコメントの操作${when ? `（${when}）` : ''}`],
    [/^Filter by label (.+)$/, 'ラベル「$1」で絞り込み'],
    [/^Filter by assignee (\S+)$/, '担当者「$1」で絞り込み'],
    [/^(\S+) is assigned$/, '担当者: $1'],
    [/^(\d+) linked pull requests?$/i, '関連プルリクエスト$1件'],
    [/^Page (\d+)$/, '$1ページ'],
    [/^This user has previously committed to the (\S+) repository\.$/, 'このユーザーは$1リポジトリにコミットしたことがあります。'],
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{1,2}), (\d{4}),? (\d{1,2}:\d{2})( GMT[+-][\d:]+)?$/i,
      (all, mon, day, year, time, zone) =>
        `${year}年${MONTHS.indexOf(mon.toLowerCase()) + 1}月${day}日 ${time}${zone || ''}`],
    [/^(\d+) months?$/i, '$1か月'],
    [/^(\d+) years?$/i, '$1年'],
    [/^([\d.,]+[km]?) stars?$/i, 'スター $1'],
    [/^([\d.,]+[km]?) forks?$/i, 'フォーク $1'],
    [/^([\d.,]+[km]?) watching$/i, 'ウォッチ $1'],
    [/^([\d.,]+) commits?$/i, '$1件のコミット'],
    [/^([\d.,]+) open$/i, 'オープン $1'],
    [/^([\d.,]+) closed$/i, 'クローズ $1'],
    [/^\+ ([\d.,]+) releases?$/i, '他$1件のリリース'],
    [/^\+ ([\d.,]+) contributors$/i, '他$1人'],
  ];

  // ===== 翻訳しない場所（ユーザーが書いた内容・コード・名前） =====
  const SKIP = [
    'script', 'style', 'svg', 'code', 'pre', 'textarea', '[contenteditable="true"]',
    '.markdown-body', '.comment-body', '.markdown-title', '.commit-title',
    '.blob-code', '.react-code-lines', '.react-blob-print-hide', '.cm-editor', '.CodeMirror',
    '.react-directory-filename-column', '.react-directory-commit-message', '[role="tree"]',
    'query-builder', '[class*="QueryBuilder"]', '[class*="styled-input"]',
    '.topic-tag', '.IssueLabel', '[itemprop="name"]', '[itemprop="about"]',
    '[data-testid="issue-title"]', '[data-testid="issue-pr-title-link"]',
  ].join(',');

  const ATTRS = ['placeholder', 'aria-label', 'title', 'data-content'];
  const normalize = (s) => s.replace(/\s+/g, ' ').trim().toLowerCase();

  const dict = new Map();
  for (const [key, value] of Object.entries(entries)) dict.set(normalize(key), value);

  const missing = new Set();
  const IGNORE = /@|#\d|^[a-z]$|^(alt|control|shift)\b/i;

  function translate(text) {
    const src = text.replace(/\s+/g, ' ').trim();
    if (!src || !/[a-z]/i.test(src)) return null;
    let out = dict.get(src.toLowerCase());
    if (out === undefined) {
      const hit = PATTERNS.find(([re]) => re.test(src));
      if (hit) out = src.replace(hit[0], hit[1]);
    }
    if (out === undefined) {
      if (src.length <= 60 && !IGNORE.test(src) && /^[\x20-\x7e…’]+$/.test(src)) missing.add(src);
      return null;
    }
    if (out === src) return null;
    // 前後の空白は残す
    return text.match(/^\s*/)[0] + out + text.match(/\s*$/)[0];
  }

  function translateText(node) {
    const out = translate(node.nodeValue);
    if (out === null) return;
    const parent = node.parentElement;
    if (parent && parent.tagName === 'OPTION' && !parent.hasAttribute('value')) {
      parent.setAttribute('value', parent.value);
    }
    node.nodeValue = out;
  }

  function translateAttrs(el) {
    for (const name of ATTRS) {
      const value = el.getAttribute(name);
      const out = value && translate(value);
      if (out) el.setAttribute(name, out);
    }
    // name付きのボタンはvalueが送信されるため変更しない
    if (el.tagName === 'INPUT' && /^(button|submit)$/.test(el.type) && !el.name) {
      const out = translate(el.value);
      if (out) el.value = out;
    }
    // 日時はGitHub標準の機能で日本語表示になる
    if (el.tagName === 'RELATIVE-TIME' && el.getAttribute('lang') !== 'ja') {
      el.setAttribute('lang', 'ja');
    }
  }

  // 入力欄の中身は対象外だが、placeholderは翻訳する
  function isSkipped(el) {
    if (el.tagName === 'TEXTAREA') el = el.parentElement;
    return !!(el && el.closest(SKIP));
  }

  function walk(root) {
    if (!root.isConnected) return;
    if (root.nodeType === Node.TEXT_NODE) {
      if (root.parentElement && !isSkipped(root.parentElement)) translateText(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || isSkipped(root)) return;
    translateAttrs(root);
    if (root.tagName === 'TEXTAREA') return;
    for (const child of root.childNodes) walk(child);
  }

  // 変化した部分だけをまとめて翻訳する（画面が重くならないように）
  const queue = new Set();
  let scheduled = false;
  function enqueue(node) {
    queue.add(node);
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      const nodes = [...queue];
      queue.clear();
      nodes.forEach(walk);
    }, 50);
  }

  new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'childList') m.addedNodes.forEach(enqueue);
      else enqueue(m.target);
    }
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRS, 'value', 'lang'],
  });

  walk(document.body);

  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('未翻訳の単語をコピー', () => {
      GM_setClipboard([...missing].sort().map((s) => s + '=').join('\n'));
      alert(missing.size + '件をコピーしました');
    });
  }
})();
