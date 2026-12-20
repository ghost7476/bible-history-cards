// Unified Bible Verse External Link Engine
// Converts Traditional Chinese scripture references (e.g. "創 12:1-3", "出 19:5-6", "約 1:1-14")
// into clickable deep links supporting FHL (信望愛), YouVersion (Bible.com), and BibleGateway.

(() => {
  const PROVIDER_KEY = "bible_verse_provider_v1";
  const VALID_PROVIDERS = ["fhl", "youversion", "biblegateway"];

  // Map Traditional Chinese book abbreviations -> { fhl, usfm (YouVersion), en (BibleGateway) }
  const BOOK_MAP = {
    "創": { fhl: "創", usfm: "GEN", en: "Genesis" },
    "出": { fhl: "出", usfm: "EXO", en: "Exodus" },
    "利": { fhl: "利", usfm: "LEV", en: "Leviticus" },
    "民": { fhl: "民", usfm: "NUM", en: "Numbers" },
    "申": { fhl: "申", usfm: "DEU", en: "Deuteronomy" },
    "書": { fhl: "書", usfm: "JOS", en: "Joshua" },
    "士": { fhl: "士", usfm: "JDG", en: "Judges" },
    "得": { fhl: "得", usfm: "RUT", en: "Ruth" },
    "撒上": { fhl: "撒上", usfm: "1SA", en: "1 Samuel" },
    "撒下": { fhl: "撒下", usfm: "2SA", en: "2 Samuel" },
    "王上": { fhl: "王上", usfm: "1KI", en: "1 Kings" },
    "王下": { fhl: "王下", usfm: "2KI", en: "2 Kings" },
    "代上": { fhl: "代上", usfm: "1CH", en: "1 Chronicles" },
    "代下": { fhl: "代下", usfm: "2CH", en: "2 Chronicles" },
    "拉": { fhl: "拉", usfm: "EZR", en: "Ezra" },
    "尼": { fhl: "尼", usfm: "NEH", en: "Nehemiah" },
    "斯": { fhl: "斯", usfm: "EST", en: "Esther" },
    "伯": { fhl: "伯", usfm: "JOB", en: "Job" },
    "詩": { fhl: "詩", usfm: "PSA", en: "Psalms" },
    "箴": { fhl: "箴", usfm: "PRO", en: "Proverbs" },
    "傳": { fhl: "傳", usfm: "ECC", en: "Ecclesiastes" },
    "歌": { fhl: "歌", usfm: "SNG", en: "Song of Solomon" },
    "賽": { fhl: "賽", usfm: "ISA", en: "Isaiah" },
    "耶": { fhl: "耶", usfm: "JER", en: "Jeremiah" },
    "哀": { fhl: "哀", usfm: "LAM", en: "Lamentations" },
    "結": { fhl: "結", usfm: "EZK", en: "Ezekiel" },
    "但": { fhl: "但", usfm: "DAN", en: "Daniel" },
    "何": { fhl: "何", usfm: "HOS", en: "Hosea" },
    "珥": { fhl: "珥", usfm: "JOL", en: "Joel" },
    "摩": { fhl: "摩", usfm: "AMO", en: "Amos" },
    "俄": { fhl: "俄", usfm: "OBA", en: "Obadiah" },
    "拿": { fhl: "拿", usfm: "JON", en: "Jonah" },
    "彌": { fhl: "彌", usfm: "MIC", en: "Micah" },
    "鴻": { fhl: "鴻", usfm: "NAM", en: "Nahum" },
    "哈": { fhl: "哈", usfm: "HAB", en: "Habakkuk" },
    "番": { fhl: "番", usfm: "ZEP", en: "Zephaniah" },
    "該": { fhl: "該", usfm: "HAG", en: "Haggai" },
    "亞": { fhl: "亞", usfm: "ZEC", en: "Zechariah" },
    "瑪": { fhl: "瑪", usfm: "MAL", en: "Malachi" },
    "太": { fhl: "太", usfm: "MAT", en: "Matthew" },
    "可": { fhl: "可", usfm: "MRK", en: "Mark" },
    "路": { fhl: "路", usfm: "LUK", en: "Luke" },
    "約": { fhl: "約", usfm: "JHN", en: "John" },
    "徒": { fhl: "徒", usfm: "ACT", en: "Acts" },
    "羅": { fhl: "羅", usfm: "ROM", en: "Romans" },
    "林前": { fhl: "林前", usfm: "1CO", en: "1 Corinthians" },
    "林後": { fhl: "林後", usfm: "2CO", en: "2 Corinthians" },
    "加": { fhl: "加", usfm: "GAL", en: "Galatians" },
    "弗": { fhl: "弗", usfm: "EPH", en: "Ephesians" },
    "腓": { fhl: "腓", usfm: "PHP", en: "Philippians" },
    "西": { fhl: "西", usfm: "COL", en: "Colossians" },
    "帖前": { fhl: "帖前", usfm: "1TH", en: "1 Thessalonians" },
    "帖後": { fhl: "帖後", usfm: "2TH", en: "2 Thessalonians" },
    "提前": { fhl: "提前", usfm: "1TI", en: "1 Timothy" },
    "提後": { fhl: "提後", usfm: "2TI", en: "2 Timothy" },
    "多": { fhl: "多", usfm: "TIT", en: "Titus" },
    "門": { fhl: "門", usfm: "PHM", en: "Philemon" },
    "來": { fhl: "來", usfm: "HEB", en: "Hebrews" },
    "雅": { fhl: "雅", usfm: "JAS", en: "James" },
    "彼前": { fhl: "彼前", usfm: "1PE", en: "1 Peter" },
    "彼後": { fhl: "彼後", usfm: "2PE", en: "2 Peter" },
    "約壹": { fhl: "約一", usfm: "1JN", en: "1 John" },
    "約一": { fhl: "約一", usfm: "1JN", en: "1 John" },
    "約貳": { fhl: "約二", usfm: "2JN", en: "2 John" },
    "約二": { fhl: "約二", usfm: "2JN", en: "2 John" },
    "約參": { fhl: "約三", usfm: "3JN", en: "3 John" },
    "約三": { fhl: "約三", usfm: "3JN", en: "3 John" },
    "猶": { fhl: "猶", usfm: "JUD", en: "Jude" },
    "啟": { fhl: "啟", usfm: "REV", en: "Revelation" }
  };

  const PROVIDER_LABELS = {
    fhl: "信望愛 FHL",
    youversion: "YouVersion",
    biblegateway: "BibleGateway"
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getProvider() {
    try {
      const saved = localStorage.getItem(PROVIDER_KEY);
      if (VALID_PROVIDERS.includes(saved)) return saved;
    } catch {}
    return "fhl";
  }

  function setProvider(provider) {
    if (!VALID_PROVIDERS.includes(provider)) return;
    try {
      localStorage.setItem(PROVIDER_KEY, provider);
    } catch {}
    refreshAllLinks();
  }

  function parseRef(refStr) {
    const clean = String(refStr || "").trim();
    const match = clean.match(/^([^\d\s]+)\s*(\d+)(?::(\d+)(?:[-–](\d+))?)?(?:[-–](\d+))?/);
    if (!match) return null;
    const bookKey = match[1];
    const book = BOOK_MAP[bookKey];
    if (!book) return null;
    return {
      raw: clean,
      book,
      chap: match[2],
      verseStart: match[3] || "",
      verseEnd: match[4] || "",
      chapEnd: match[5] || ""
    };
  }

  function buildUrl(refStr, provider) {
    const p = provider || getProvider();
    const parsed = parseRef(refStr);
    if (!parsed) {
      return `https://bible.fhl.net/new/search.php?orig=0&keyword=${encodeURIComponent(refStr || "")}`;
    }

    const { book, chap, verseStart, verseEnd } = parsed;
    if (p === "youversion") {
      // CUV Traditional (id 46 on Bible.com)
      const verseSuffix = verseStart ? `.${verseStart}${verseEnd ? `-${verseEnd}` : ""}` : "";
      return `https://www.bible.com/zh-TW/bible/46/${book.usfm}.${chap}${verseSuffix}.CUNP`;
    }
    if (p === "biblegateway") {
      const passage = `${book.en} ${chap}${verseStart ? `:${verseStart}${verseEnd ? `-${verseEnd}` : ""}` : ""}`;
      return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(passage)}&version=CUVMPT`;
    }
    // Default: FHL 信望愛 (Traditional Chinese + Strong's + Commentaries)
    // Must include TABFLAG=1 & submit1=閱讀 so FHL executes the query and renders the full chapter,
    // plus #<verseStart> anchor to jump straight to the target verse!
    const anchor = verseStart ? `#${verseStart}` : "";
    return `https://bible.fhl.net/new/read.php?VERSION1=unv&TABFLAG=1&chineses=${encodeURIComponent(book.fhl)}&chap=${chap}&submit1=${encodeURIComponent("閱讀")}${anchor}`;
  }

  // Deep Study Mode: opens FHL with Strong's Hebrew/Greek numbers + KJV parallel text
  function buildStudyUrl(refStr) {
    const parsed = parseRef(refStr);
    if (!parsed) return buildUrl(refStr, "fhl");
    const { book, chap, verseStart } = parsed;
    const anchor = verseStart ? `#${verseStart}` : "";
    return `https://bible.fhl.net/new/read.php?VERSION1=unv&VERSION2=kjv&strongflag=1&TABFLAG=1&chineses=${encodeURIComponent(book.fhl)}&chap=${chap}&submit1=${encodeURIComponent("閱讀")}${anchor}`;
  }

  function renderStudyBadge(refStr) {
    const url = buildStudyUrl(refStr);
    return `<a class="verse-link-badge study-orig-badge" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" title="開啟信望愛原文編號（Strong's）＋雙語對照深度研讀：${escapeHtml(refStr)}">🔎 原文編號 ↗</a>`;
  }

  function renderBadge(refStr) {
    const provider = getProvider();
    const url = buildUrl(refStr, provider);
    const title = `開啟 ${PROVIDER_LABELS[provider]} 閱讀完整經文：${refStr}`;
    return `<a class="verse-link-badge" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" data-verse-ref="${escapeHtml(refStr)}" title="${escapeHtml(title)}">📖 ${escapeHtml(refStr)} ↗</a>`;
  }

  function renderBadgeList(refs) {
    if (!Array.isArray(refs) || !refs.length) return "";
    return `
      <div class="verse-badge-row" aria-label="相關經文外連">
        <span class="verse-row-label">📜 經文座標：</span>
        ${refs.map(renderBadge).join("")}
      </div>
    `;
  }

  function refreshAllLinks() {
    const provider = getProvider();
    document.querySelectorAll("a[data-verse-ref]").forEach((el) => {
      const ref = el.getAttribute("data-verse-ref");
      el.href = buildUrl(ref, provider);
      el.title = `開啟 ${PROVIDER_LABELS[provider]} 閱讀完整經文：${ref}`;
    });
  }

  window.BibleVerseLinks = {
    getProvider,
    setProvider,
    buildUrl,
    buildStudyUrl,
    renderBadge,
    renderStudyBadge,
    renderBadgeList,
    refreshAllLinks,
    PROVIDER_LABELS
  };
})();
