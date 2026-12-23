// Full 66-Book Traditional Chinese CUV Bible Reader Page (bible.html)
// Supports Testament/Category/Book/Chapter browsing, prev/next across books, hash deep links (#JHN/3/16),
// book background guides, and optional inline person/glossary popover annotations.

(() => {
  const BOOKS = [
    // 舊約：摩西五經 (5)
    { usfm: "GEN", abbr: "創", name: "創世記", test: "OT", cat: "摩西五經", chapters: 50 },
    { usfm: "EXO", abbr: "出", name: "出埃及記", test: "OT", cat: "摩西五經", chapters: 40 },
    { usfm: "LEV", abbr: "利", name: "利未記", test: "OT", cat: "摩西五經", chapters: 27 },
    { usfm: "NUM", abbr: "民", name: "民數記", test: "OT", cat: "摩西五經", chapters: 36 },
    { usfm: "DEU", abbr: "申", name: "申命記", test: "OT", cat: "摩西五經", chapters: 34 },
    // 舊約：歷史書 (12)
    { usfm: "JOS", abbr: "書", name: "約書亞記", test: "OT", cat: "歷史書", chapters: 24 },
    { usfm: "JDG", abbr: "士", name: "士師記", test: "OT", cat: "歷史書", chapters: 21 },
    { usfm: "RUT", abbr: "得", name: "路得記", test: "OT", cat: "歷史書", chapters: 4 },
    { usfm: "1SA", abbr: "撒上", name: "撒母耳記上", test: "OT", cat: "歷史書", chapters: 31 },
    { usfm: "2SA", abbr: "撒下", name: "撒母耳記下", test: "OT", cat: "歷史書", chapters: 24 },
    { usfm: "1KI", abbr: "王上", name: "列王紀上", test: "OT", cat: "歷史書", chapters: 22 },
    { usfm: "2KI", abbr: "王下", name: "列王紀下", test: "OT", cat: "歷史書", chapters: 25 },
    { usfm: "1CH", abbr: "代上", name: "歷代志上", test: "OT", cat: "歷史書", chapters: 29 },
    { usfm: "2CH", abbr: "代下", name: "歷代志下", test: "OT", cat: "歷史書", chapters: 36 },
    { usfm: "EZR", abbr: "拉", name: "以斯拉記", test: "OT", cat: "歷史書", chapters: 10 },
    { usfm: "NEH", abbr: "尼", name: "尼希米記", test: "OT", cat: "歷史書", chapters: 13 },
    { usfm: "EST", abbr: "斯", name: "以斯帖記", test: "OT", cat: "歷史書", chapters: 10 },
    // 舊約：詩歌智慧書 (5)
    { usfm: "JOB", abbr: "伯", name: "約伯記", test: "OT", cat: "詩歌智慧書", chapters: 42 },
    { usfm: "PSA", abbr: "詩", name: "詩篇", test: "OT", cat: "詩歌智慧書", chapters: 150 },
    { usfm: "PRO", abbr: "箴", name: "箴言", test: "OT", cat: "詩歌智慧書", chapters: 31 },
    { usfm: "ECC", abbr: "傳", name: "傳道書", test: "OT", cat: "詩歌智慧書", chapters: 12 },
    { usfm: "SNG", abbr: "歌", name: "雅歌", test: "OT", cat: "詩歌智慧書", chapters: 8 },
    // 舊約：大先知書 (5)
    { usfm: "ISA", abbr: "賽", name: "以賽亞書", test: "OT", cat: "大先知書", chapters: 66 },
    { usfm: "JER", abbr: "耶", name: "耶利米書", test: "OT", cat: "大先知書", chapters: 52 },
    { usfm: "LAM", abbr: "哀", name: "耶利米哀歌", test: "OT", cat: "大先知書", chapters: 5 },
    { usfm: "EZK", abbr: "結", name: "以西結書", test: "OT", cat: "大先知書", chapters: 48 },
    { usfm: "DAN", abbr: "但", name: "但以理書", test: "OT", cat: "大先知書", chapters: 12 },
    // 舊約：小先知書 (12)
    { usfm: "HOS", abbr: "何", name: "何西阿書", test: "OT", cat: "小先知書", chapters: 14 },
    { usfm: "JOL", abbr: "珥", name: "約珥書", test: "OT", cat: "小先知書", chapters: 3 },
    { usfm: "AMO", abbr: "摩", name: "阿摩司書", test: "OT", cat: "小先知書", chapters: 9 },
    { usfm: "OBA", abbr: "俄", name: "俄巴底亞書", test: "OT", cat: "小先知書", chapters: 1 },
    { usfm: "JON", abbr: "拿", name: "約拿書", test: "OT", cat: "小先知書", chapters: 4 },
    { usfm: "MIC", abbr: "彌", name: "彌迦書", test: "OT", cat: "小先知書", chapters: 7 },
    { usfm: "NAM", abbr: "鴻", name: "那鴻書", test: "OT", cat: "小先知書", chapters: 3 },
    { usfm: "HAB", abbr: "哈", name: "哈巴谷書", test: "OT", cat: "小先知書", chapters: 3 },
    { usfm: "ZEP", abbr: "番", name: "西番雅書", test: "OT", cat: "小先知書", chapters: 3 },
    { usfm: "HAG", abbr: "該", name: "哈該書", test: "OT", cat: "小先知書", chapters: 2 },
    { usfm: "ZEC", abbr: "亞", name: "撒迦利亞書", test: "OT", cat: "小先知書", chapters: 14 },
    { usfm: "MAL", abbr: "瑪", name: "瑪拉基書", test: "OT", cat: "小先知書", chapters: 4 },
    // 新約：四福音與歷史 (5)
    { usfm: "MAT", abbr: "太", name: "馬太福音", test: "NT", cat: "四福音書", chapters: 28 },
    { usfm: "MRK", abbr: "可", name: "馬可福音", test: "NT", cat: "四福音書", chapters: 16 },
    { usfm: "LUK", abbr: "路", name: "路加福音", test: "NT", cat: "四福音書", chapters: 24 },
    { usfm: "JHN", abbr: "約", name: "約翰福音", test: "NT", cat: "四福音書", chapters: 21 },
    { usfm: "ACT", abbr: "徒", name: "使徒行傳", test: "NT", cat: "教會歷史", chapters: 28 },
    // 新約：保羅書信 (13)
    { usfm: "ROM", abbr: "羅", name: "羅馬書", test: "NT", cat: "保羅書信", chapters: 16 },
    { usfm: "1CO", abbr: "林前", name: "哥林多前書", test: "NT", cat: "保羅書信", chapters: 16 },
    { usfm: "2CO", abbr: "林後", name: "哥林多後書", test: "NT", cat: "保羅書信", chapters: 13 },
    { usfm: "GAL", abbr: "加", name: "加拉太書", test: "NT", cat: "保羅書信", chapters: 6 },
    { usfm: "EPH", abbr: "弗", name: "以弗所書", test: "NT", cat: "保羅書信", chapters: 6 },
    { usfm: "PHP", abbr: "腓", name: "腓立比書", test: "NT", cat: "保羅書信", chapters: 4 },
    { usfm: "COL", abbr: "西", name: "歌羅西書", test: "NT", cat: "保羅書信", chapters: 4 },
    { usfm: "1TH", abbr: "帖前", name: "帖撒羅尼迦前書", test: "NT", cat: "保羅書信", chapters: 5 },
    { usfm: "2TH", abbr: "帖後", name: "帖撒羅尼迦後書", test: "NT", cat: "保羅書信", chapters: 3 },
    { usfm: "1TI", abbr: "提前", name: "提摩太前書", test: "NT", cat: "保羅書信", chapters: 6 },
    { usfm: "2TI", abbr: "提後", name: "提摩太後書", test: "NT", cat: "保羅書信", chapters: 4 },
    { usfm: "TIT", abbr: "多", name: "提多書", test: "NT", cat: "保羅書信", chapters: 3 },
    { usfm: "PHM", abbr: "門", name: "腓利門書", test: "NT", cat: "保羅書信", chapters: 1 },
    // 新約：普通書信與啟示錄 (9)
    { usfm: "HEB", abbr: "來", name: "希伯來書", test: "NT", cat: "普通書信", chapters: 13 },
    { usfm: "JAS", abbr: "雅", name: "雅各書", test: "NT", cat: "普通書信", chapters: 5 },
    { usfm: "1PE", abbr: "彼前", name: "彼得前書", test: "NT", cat: "普通書信", chapters: 5 },
    { usfm: "2PE", abbr: "彼後", name: "彼得後書", test: "NT", cat: "普通書信", chapters: 3 },
    { usfm: "1JN", abbr: "約壹", name: "約翰一書", test: "NT", cat: "普通書信", chapters: 5 },
    { usfm: "2JN", abbr: "約貳", name: "約翰二書", test: "NT", cat: "普通書信", chapters: 1 },
    { usfm: "3JN", abbr: "約參", name: "約翰三書", test: "NT", cat: "普通書信", chapters: 1 },
    { usfm: "JUD", abbr: "猶", name: "猶大書", test: "NT", cat: "普通書信", chapters: 1 },
    { usfm: "REV", abbr: "啟", name: "啟示錄", test: "NT", cat: "預言啟示", chapters: 22 }
  ];

  const BEGINNER_PICKS = [
    { usfm: "GEN", chap: 1, title: "創世記 第 1 章", desc: "起初神創造天地與按神形像造人" },
    { usfm: "EXO", chap: 20, title: "出埃及記 第 20 章", desc: "神在西乃山頒布十誡" },
    { usfm: "2KI", chap: 22, title: "列王紀下 第 22 章", desc: "年輕約西亞王在聖殿尋見律法書" },
    { usfm: "JER", chap: 31, title: "耶利米書 第 31 章", desc: "廢墟中宣告寫在心版上的「新約」" },
    { usfm: "PSA", chap: 23, title: "詩篇 第 23 篇", desc: "大衛名詩：耶和華是我的牧者" },
    { usfm: "MAT", chap: 5, title: "馬太福音 第 5 章", desc: "耶穌登山寶訓與八福" },
    { usfm: "MRK", chap: 1, title: "馬可福音 第 1 章", desc: "節奏最明快：認識耶穌生平的最佳起點" },
    { usfm: "LUK", chap: 15, title: "路加福音 第 15 章", desc: "浪子回頭與失羊的動人比喻" },
    { usfm: "JHN", chap: 3, title: "約翰福音 第 3 章", desc: "尼哥底母夜訪與約翰福音 3:16" },
    { usfm: "ROM", chap: 8, title: "羅馬書 第 8 章", desc: "什麼都不能叫我們與神的愛隔絕" },
    { usfm: "1CO", chap: 13, title: "哥林多前書 第 13 章", desc: "愛的真諦：愛是恆久忍耐又有恩慈" },
    { usfm: "REV", chap: 21, title: "啟示錄 第 21 章", desc: "新天新地：神擦去一切眼淚的大結局" }
  ];

  const STORAGE_KEY = "bible_reader_pos_v1";
  const GLOSSARY_KEY = "bible_reader_glossary_v1";

  const bookMap = Object.fromEntries(BOOKS.map((b) => [b.usfm, b]));
  const $ = (id) => document.getElementById(id);

  const state = {
    usfm: "JHN",
    chap: 1,
    targetVerse: 0,
    catalogTab: "NT",
    selectedCatalogBook: "JHN",
    glossaryOn: true,
    currentVerses: [], // [{ num, text }]
    autoPlayNextPending: false
  };

  try {
    state.glossaryOn = localStorage.getItem(GLOSSARY_KEY) !== "0";
  } catch {}

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function restorePosition() {
    const rawHash = window.location.hash.replace(/^#/, "").trim();
    if (rawHash) {
      const [hUsfm, hChap, hVerse] = rawHash.split("/");
      const up = (hUsfm || "").toUpperCase();
      if (bookMap[up]) {
        state.usfm = up;
        const maxC = bookMap[up].chapters;
        const c = Number(hChap) || 1;
        state.chap = Math.max(1, Math.min(maxC, c));
        state.targetVerse = Number(hVerse) || 0;
        state.catalogTab = bookMap[up].test;
        state.selectedCatalogBook = up;
        return;
      }
    }

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && bookMap[saved.usfm]) {
        state.usfm = saved.usfm;
        state.chap = Math.max(1, Math.min(bookMap[saved.usfm].chapters, Number(saved.chap) || 1));
        state.catalogTab = bookMap[saved.usfm].test;
        state.selectedCatalogBook = saved.usfm;
        return;
      }
    } catch {}

    // Default for first-time visitor: Mark 1 (easiest beginner entry to Jesus' story)
    state.usfm = "MRK";
    state.chap = 1;
    state.catalogTab = "NT";
    state.selectedCatalogBook = "MRK";
  }

  function savePosition() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ usfm: state.usfm, chap: state.chap }));
    } catch {}
    const targetHash = state.targetVerse
      ? `#${state.usfm}/${state.chap}/${state.targetVerse}`
      : `#${state.usfm}/${state.chap}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
  }

  function populateBookSelect() {
    const sel = $("bookSelect");
    const groups = [];
    let currentCat = "";
    let currentGroup = null;

    for (const b of BOOKS) {
      const catLabel = `${b.test === "OT" ? "舊約" : "新約"}・${b.cat}`;
      if (catLabel !== currentCat) {
        currentCat = catLabel;
        currentGroup = { label: catLabel, items: [] };
        groups.push(currentGroup);
      }
      currentGroup.items.push(b);
    }

    sel.innerHTML = groups
      .map(
        (g) =>
          `<optgroup label="${esc(g.label)}">${g.items
            .map(
              (b) =>
                `<option value="${b.usfm}" ${b.usfm === state.usfm ? "selected" : ""}>${esc(b.name)}（${b.chapters}章）</option>`
            )
            .join("")}</optgroup>`
      )
      .join("");
  }

  function populateChapterSelect() {
    const book = bookMap[state.usfm];
    const sel = $("chapterSelect");
    const unit = book.usfm === "PSA" ? "篇" : "章";
    let html = "";
    for (let i = 1; i <= book.chapters; i++) {
      html += `<option value="${i}" ${i === state.chap ? "selected" : ""}>第 ${i} ${unit}</option>`;
    }
    sel.innerHTML = html;
  }

  function renderBookGuide(book) {
    const banner = $("bookGuideBanner");
    const guide = window.BIBLE_BOOK_GUIDES ? window.BIBLE_BOOK_GUIDES[book.abbr] : null;
    if (!guide) {
      banner.hidden = true;
      return;
    }

    const outlineHtml = (guide.outline || [])
      .slice(0, 4)
      .map((o) => `<li><strong>${esc(o.title)}</strong>：${esc(o.desc)}</li>`)
      .join("");

    banner.hidden = false;
    banner.innerHTML = `
      <div class="book-guide-head">
        <span>💡 <strong>${esc(book.name)}</strong> 背景小導讀（${esc(guide.author || "")}）</span>
        <button type="button" class="book-guide-toggle" id="toggleGuideBtn">展開書卷背景 ▾</button>
      </div>
      <div class="book-guide-body">
        <p class="book-guide-meta"><strong>✍️ 作者：</strong>${esc(guide.author)}　｜　<strong>⏳ 成書年代：</strong>${esc(guide.date)}</p>
        ${outlineHtml ? `<ul class="book-guide-outline">${outlineHtml}</ul>` : ""}
        ${guide.keyQuestion ? `<p class="book-guide-q"><strong>📌 讀這卷書必知：</strong>${esc(guide.keyQuestion)}</p>` : ""}
      </div>
    `;

    const btn = $("toggleGuideBtn");
    btn.addEventListener("click", () => {
      const collapsed = banner.classList.toggle("is-collapsed");
      btn.textContent = collapsed ? "展開書卷背景 ▾" : "收合 ▴";
    });
  }

  async function renderChapter() {
    if (window.BibleTTS && !state.autoPlayNextPending) {
      window.BibleTTS.stop();
    }
    const shouldAutoPlay = state.autoPlayNextPending;
    state.autoPlayNextPending = false;

    const book = bookMap[state.usfm];
    const unit = book.usfm === "PSA" ? "篇" : "章";

    $("bookSelect").value = state.usfm;
    populateChapterSelect();
    savePosition();

    $("readerBookMeta").textContent = `${book.test === "OT" ? "舊約聖經" : "新約聖經"} ・ ${book.cat} ・ 和合本（1919 公版）`;
    $("readerTitle").textContent = `${book.name} 第 ${state.chap} ${unit}`;
    document.title = `${book.name} 第 ${state.chap} ${unit}｜讀聖經`;

    renderBookGuide(book);

    const container = $("bibleVersesContainer");
    container.innerHTML = `<div class="bible-loading">⏳ 正在載入 ${esc(book.name)} 第 ${state.chap} ${unit}...</div>`;

    const bookData = await window.BibleVerseLinks.loadBook(book.usfm);
    const chapObj = bookData ? bookData[String(state.chap)] : null;

    if (!chapObj) {
      state.currentVerses = [];
      container.innerHTML = `<div class="bible-loading">無法載入經文資料，請確認 data/bible_cuv/${esc(book.usfm)}.js 是否存在。</div>`;
      return;
    }

    const verseNums = Object.keys(chapObj).map(Number).sort((a, b) => a - b);
    state.currentVerses = verseNums.map((vn) => ({ num: vn, text: chapObj[String(vn)] }));

    container.innerHTML = verseNums
      .map((vn) => {
        const isTarget = state.targetVerse === vn;
        return `
          <p class="reader-verse-row${isTarget ? " is-highlighted" : ""}" data-verse-num="${vn}">
            <button type="button" class="reader-vnum" data-speak-from="${vn}" title="從第 ${vn} 節開始朗讀">${vn}</button>
            <span class="reader-vtext">${esc(chapObj[String(vn)])}</span>
          </p>
        `;
      })
      .join("");

    // Clicking any verse number starts reading from that verse
    container.querySelectorAll("[data-speak-from]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const vnum = Number(btn.getAttribute("data-speak-from"));
        const idx = state.currentVerses.findIndex((v) => v.num === vnum);
        if (idx >= 0) startChapterSpeech(idx);
      });
    });

    if (state.glossaryOn && window.BibleInlineHelper?.enhanceElement) {
      const levelHint = book.test === "NT" ? "GOS" : "KNG";
      window.BibleInlineHelper.enhanceElement(container, levelHint);
    }

    // Update prev/next buttons (allow crossing book boundaries)
    const idx = BOOKS.findIndex((b) => b.usfm === state.usfm);
    const isFirstOverall = idx === 0 && state.chap === 1;
    const isLastOverall = idx === BOOKS.length - 1 && state.chap === book.chapters;
    ["prevChapTop", "prevChapBottom"].forEach((id) => {
      $(id).disabled = isFirstOverall;
    });
    ["nextChapTop", "nextChapBottom"].forEach((id) => {
      $(id).disabled = isLastOverall;
    });

    if (state.targetVerse) {
      const targetEl = container.querySelector(`.reader-verse-row[data-verse-num="${state.targetVerse}"]`);
      if (targetEl) {
        requestAnimationFrame(() => targetEl.scrollIntoView({ behavior: "smooth", block: "center" }));
      }
      state.targetVerse = 0;
    } else if (!shouldAutoPlay) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (shouldAutoPlay) {
      startChapterSpeech(0);
    }
  }

  // ---- Chapter Verse-by-Verse TTS Controls ----
  function updateTtsUi(ttsState, activeVerseNum) {
    const playBtn = $("ttsPlayBtn");
    const stopBtn = $("ttsStopBtn");
    const statusEl = $("ttsStatusText");
    if (!playBtn || !stopBtn || !statusEl) return;

    document.querySelectorAll(".reader-verse-row.is-speaking").forEach((el) => el.classList.remove("is-speaking"));

    if (ttsState === "playing") {
      playBtn.textContent = "⏸ 暫停朗讀";
      stopBtn.disabled = false;
      if (activeVerseNum > 0) {
        statusEl.textContent = `🔊 正在朗讀第 ${activeVerseNum} 節...`;
        const row = document.querySelector(`.reader-verse-row[data-verse-num="${activeVerseNum}"]`);
        if (row) {
          row.classList.add("is-speaking");
          row.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } else {
        statusEl.textContent = "🔊 正在朗讀章節標題...";
      }
    } else if (ttsState === "paused") {
      playBtn.textContent = "▶ 繼續朗讀";
      stopBtn.disabled = false;
      statusEl.textContent = "⏸ 已暫停朗讀";
      if (activeVerseNum > 0) {
        const row = document.querySelector(`.reader-verse-row[data-verse-num="${activeVerseNum}"]`);
        if (row) row.classList.add("is-speaking");
      }
    } else {
      playBtn.textContent = "🔊 朗讀本章";
      stopBtn.disabled = true;
      statusEl.textContent = "💡 點擊「朗讀本章」或直接點任一節號，即可從該節開始收聽";
    }
  }

  function startChapterSpeech(startVerseIdx) {
    if (!window.BibleTTS || !state.currentVerses.length) return;
    const book = bookMap[state.usfm];
    const unit = book.usfm === "PSA" ? "篇" : "章";

    const segments = [];
    let startOffset = 0;
    if (startVerseIdx === 0) {
      segments.push({ id: 0, text: `${book.name} 第 ${state.chap} ${unit}` });
    } else {
      startOffset = startVerseIdx;
    }

    const baseVerses = state.currentVerses.map((v) => ({
      id: v.num,
      text: v.text
    }));

    const fullQueue = startVerseIdx === 0 ? segments.concat(baseVerses) : baseVerses;
    const startIdx = startVerseIdx === 0 ? 0 : startOffset;

    window.BibleTTS.speakSegments(fullQueue, {
      tag: "bible-chapter",
      startIndex: startIdx,
      onSegmentStart: (_i, seg) => updateTtsUi("playing", seg.id),
      onStateChange: (st, idx) => {
        const seg = idx >= 0 ? fullQueue[idx] : null;
        updateTtsUi(st, seg ? seg.id : -1);
      },
      onComplete: () => {
        const autoNext = $("ttsAutoNext")?.checked;
        const bIdx = BOOKS.findIndex((b) => b.usfm === state.usfm);
        const isLast = bIdx === BOOKS.length - 1 && state.chap === book.chapters;
        if (autoNext && !isLast) {
          state.autoPlayNextPending = true;
          stepChapter(1);
        }
      }
    });
  }

  function stepChapter(delta) {
    const idx = BOOKS.findIndex((b) => b.usfm === state.usfm);
    const book = BOOKS[idx];
    const nextChap = state.chap + delta;
    if (nextChap >= 1 && nextChap <= book.chapters) {
      state.chap = nextChap;
    } else if (delta > 0 && idx < BOOKS.length - 1) {
      state.usfm = BOOKS[idx + 1].usfm;
      state.chap = 1;
    } else if (delta < 0 && idx > 0) {
      state.usfm = BOOKS[idx - 1].usfm;
      state.chap = BOOKS[idx - 1].chapters;
    }
    state.selectedCatalogBook = state.usfm;
    state.catalogTab = bookMap[state.usfm].test;
    renderChapter();
  }

  // ---- Interactive Book & Chapter Catalog Drawer ----
  function renderCatalog() {
    const booksArea = $("catalogBooksArea");
    const chapsArea = $("catalogChaptersArea");

    document.querySelectorAll(".testament-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.testament === state.catalogTab);
    });

    if (state.catalogTab === "BEGINNER") {
      booksArea.innerHTML = `
        <div class="beginner-picks-grid">
          ${BEGINNER_PICKS.map(
            (p) => `
            <button type="button" class="beginner-pick-card" data-pick-usfm="${p.usfm}" data-pick-chap="${p.chap}">
              <strong>${esc(p.title)}</strong>
              <span>${esc(p.desc)}</span>
            </button>
          `
          ).join("")}
        </div>
      `;
      chapsArea.innerHTML = "";
      booksArea.querySelectorAll(".beginner-pick-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.usfm = btn.dataset.pickUsfm;
          state.chap = Number(btn.dataset.pickChap);
          state.selectedCatalogBook = state.usfm;
          closeCatalog();
          renderChapter();
        });
      });
      return;
    }

    const filtered = BOOKS.filter((b) => b.test === state.catalogTab);
    const catMap = new Map();
    for (const b of filtered) {
      if (!catMap.has(b.cat)) catMap.set(b.cat, []);
      catMap.get(b.cat).push(b);
    }

    let html = "";
    for (const [cat, list] of catMap.entries()) {
      html += `
        <div class="catalog-cat-group">
          <div class="catalog-cat-label">${esc(cat)}</div>
          <div class="catalog-book-grid">
            ${list
              .map(
                (b) =>
                  `<button type="button" class="catalog-book-btn${b.usfm === state.selectedCatalogBook ? " active" : ""}" data-book-usfm="${b.usfm}">${esc(b.name)}</button>`
              )
              .join("")}
          </div>
        </div>
      `;
    }
    booksArea.innerHTML = html;

    booksArea.querySelectorAll(".catalog-book-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCatalogBook = btn.dataset.bookUsfm;
        renderCatalog();
        chapsArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    // Render chapter grid for selectedCatalogBook
    const activeBook = bookMap[state.selectedCatalogBook] || filtered[0];
    if (activeBook && activeBook.test === state.catalogTab) {
      const unit = activeBook.usfm === "PSA" ? "篇" : "章";
      let cHtml = `<div class="catalog-chap-head">選擇「<strong>${esc(activeBook.name)}</strong>」章節（共 ${activeBook.chapters} ${unit}）：</div><div class="catalog-chap-grid">`;
      for (let i = 1; i <= activeBook.chapters; i++) {
        const isCurrent = activeBook.usfm === state.usfm && i === state.chap;
        cHtml += `<button type="button" class="catalog-chap-btn${isCurrent ? " active" : ""}" data-chap="${i}">${i}</button>`;
      }
      cHtml += `</div>`;
      chapsArea.innerHTML = cHtml;

      chapsArea.querySelectorAll(".catalog-chap-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.usfm = activeBook.usfm;
          state.chap = Number(btn.dataset.chap);
          closeCatalog();
          renderChapter();
        });
      });
    } else {
      chapsArea.innerHTML = `<div class="catalog-chap-head">請先在上方點選一卷書，即可選擇章節。</div>`;
    }
  }

  function openCatalog() {
    const panel = $("bibleCatalogPanel");
    panel.hidden = false;
    $("toggleCatalogBtn").setAttribute("aria-expanded", "true");
    state.selectedCatalogBook = state.usfm;
    state.catalogTab = bookMap[state.usfm].test;
    renderCatalog();
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function closeCatalog() {
    $("bibleCatalogPanel").hidden = true;
    $("toggleCatalogBtn").setAttribute("aria-expanded", "false");
  }

  function updateGlossaryBtn() {
    $("toggleGlossaryBtn").textContent = state.glossaryOn ? "💡 名詞標註：開" : "💡 名詞標註：關";
  }

  // ---- Init & Events ----
  restorePosition();
  populateBookSelect();
  updateGlossaryBtn();
  renderChapter();

  $("bookSelect").addEventListener("change", (e) => {
    state.usfm = e.target.value;
    state.chap = 1;
    state.selectedCatalogBook = state.usfm;
    renderChapter();
  });

  $("chapterSelect").addEventListener("change", (e) => {
    state.chap = Number(e.target.value) || 1;
    renderChapter();
  });

  $("toggleCatalogBtn").addEventListener("click", () => {
    if ($("bibleCatalogPanel").hidden) openCatalog();
    else closeCatalog();
  });

  $("closeCatalogBtn").addEventListener("click", closeCatalog);
  $("openCatalogBottom").addEventListener("click", openCatalog);

  document.querySelectorAll(".testament-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.catalogTab = tab.dataset.testament;
      if (state.catalogTab === "OT" && bookMap[state.selectedCatalogBook]?.test !== "OT") {
        state.selectedCatalogBook = "GEN";
      } else if (state.catalogTab === "NT" && bookMap[state.selectedCatalogBook]?.test !== "NT") {
        state.selectedCatalogBook = "MAT";
      }
      renderCatalog();
    });
  });

  document.querySelectorAll(".starter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const [u, c] = chip.dataset.jump.split("/");
      if (bookMap[u]) {
        state.usfm = u;
        state.chap = Number(c) || 1;
        state.selectedCatalogBook = u;
        closeCatalog();
        renderChapter();
      }
    });
  });

  ["prevChapTop", "prevChapBottom"].forEach((id) => $(id).addEventListener("click", () => stepChapter(-1)));
  ["nextChapTop", "nextChapBottom"].forEach((id) => $(id).addEventListener("click", () => stepChapter(1)));

  // TTS button bindings
  const ttsRateSel = $("ttsRateSelect");
  if (ttsRateSel && window.BibleTTS) {
    ttsRateSel.value = String(window.BibleTTS.getRate());
    ttsRateSel.addEventListener("change", () => {
      window.BibleTTS.setRate(Number(ttsRateSel.value));
      const st = window.BibleTTS.getStatus();
      if (st.tag === "bible-chapter" && st.state === "playing") {
        // Restart from current verse so new rate applies immediately
        const curEl = document.querySelector(".reader-verse-row.is-speaking");
        const curV = curEl ? Number(curEl.dataset.verseNum) : 0;
        const idx = state.currentVerses.findIndex((v) => v.num === curV);
        startChapterSpeech(idx >= 0 ? idx : 0);
      }
    });
  }

  $("ttsPlayBtn")?.addEventListener("click", () => {
    if (!window.BibleTTS) return;
    const st = window.BibleTTS.getStatus();
    if (st.tag === "bible-chapter" && st.state === "playing") {
      window.BibleTTS.pause();
    } else if (st.tag === "bible-chapter" && st.state === "paused") {
      window.BibleTTS.resume();
    } else {
      startChapterSpeech(0);
    }
  });

  $("ttsStopBtn")?.addEventListener("click", () => {
    window.BibleTTS?.stop();
  });

  $("toggleGlossaryBtn").addEventListener("click", () => {
    state.glossaryOn = !state.glossaryOn;
    try {
      localStorage.setItem(GLOSSARY_KEY, state.glossaryOn ? "1" : "0");
    } catch {}
    updateGlossaryBtn();
    renderChapter();
  });

  window.addEventListener("hashchange", () => {
    restorePosition();
    renderChapter();
  });
})();
