// Unified In-App Full CUV Bible Reader (66 Books Lazy-Loaded) & Optional External Link Engine
// Clicking any scripture badge opens an in-app CUV (和合本 1919) reader modal with plain-language context,
// highlighted target verses, and full-chapter + prev/next chapter reading — zero forced redirects!

(() => {
  const PROVIDER_KEY = "bible_verse_provider_v1";
  const VALID_PROVIDERS = ["fhl", "youversion", "biblegateway"];

  const BOOK_MAP = {
    "創": { fhl: "創", usfm: "GEN", en: "Genesis", full: "創世記" },
    "出": { fhl: "出", usfm: "EXO", en: "Exodus", full: "出埃及記" },
    "利": { fhl: "利", usfm: "LEV", en: "Leviticus", full: "利未記" },
    "民": { fhl: "民", usfm: "NUM", en: "Numbers", full: "民數記" },
    "申": { fhl: "申", usfm: "DEU", en: "Deuteronomy", full: "申命記" },
    "書": { fhl: "書", usfm: "JOS", en: "Joshua", full: "約書亞記" },
    "士": { fhl: "士", usfm: "JDG", en: "Judges", full: "士師記" },
    "得": { fhl: "得", usfm: "RUT", en: "Ruth", full: "路得記" },
    "撒上": { fhl: "撒上", usfm: "1SA", en: "1 Samuel", full: "撒母耳記上" },
    "撒下": { fhl: "撒下", usfm: "2SA", en: "2 Samuel", full: "撒母耳記下" },
    "王上": { fhl: "王上", usfm: "1KI", en: "1 Kings", full: "列王紀上" },
    "王下": { fhl: "王下", usfm: "2KI", en: "2 Kings", full: "列王紀下" },
    "代上": { fhl: "代上", usfm: "1CH", en: "1 Chronicles", full: "歷代志上" },
    "代下": { fhl: "代下", usfm: "2CH", en: "2 Chronicles", full: "歷代志下" },
    "拉": { fhl: "拉", usfm: "EZR", en: "Ezra", full: "以斯拉記" },
    "尼": { fhl: "尼", usfm: "NEH", en: "Nehemiah", full: "尼希米記" },
    "斯": { fhl: "斯", usfm: "EST", en: "Esther", full: "以斯帖記" },
    "伯": { fhl: "伯", usfm: "JOB", en: "Job", full: "約伯記" },
    "詩": { fhl: "詩", usfm: "PSA", en: "Psalms", full: "詩篇" },
    "箴": { fhl: "箴", usfm: "PRO", en: "Proverbs", full: "箴言" },
    "傳": { fhl: "傳", usfm: "ECC", en: "Ecclesiastes", full: "傳道書" },
    "歌": { fhl: "歌", usfm: "SNG", en: "Song of Solomon", full: "雅歌" },
    "賽": { fhl: "賽", usfm: "ISA", en: "Isaiah", full: "以賽亞書" },
    "耶": { fhl: "耶", usfm: "JER", en: "Jeremiah", full: "耶利米書" },
    "哀": { fhl: "哀", usfm: "LAM", en: "Lamentations", full: "耶利米哀歌" },
    "結": { fhl: "結", usfm: "EZK", en: "Ezekiel", full: "以西結書" },
    "但": { fhl: "但", usfm: "DAN", en: "Daniel", full: "但以理書" },
    "何": { fhl: "何", usfm: "HOS", en: "Hosea", full: "何西阿書" },
    "珥": { fhl: "珥", usfm: "JOL", en: "Joel", full: "約珥書" },
    "摩": { fhl: "摩", usfm: "AMO", en: "Amos", full: "阿摩司書" },
    "俄": { fhl: "俄", usfm: "OBA", en: "Obadiah", full: "俄巴底亞書" },
    "拿": { fhl: "拿", usfm: "JON", en: "Jonah", full: "約拿書" },
    "彌": { fhl: "彌", usfm: "MIC", en: "Micah", full: "彌迦書" },
    "鴻": { fhl: "鴻", usfm: "NAM", en: "Nahum", full: "那鴻書" },
    "哈": { fhl: "哈", usfm: "HAB", en: "Habakkuk", full: "哈巴谷書" },
    "番": { fhl: "番", usfm: "ZEP", en: "Zephaniah", full: "西番雅書" },
    "該": { fhl: "該", usfm: "HAG", en: "Haggai", full: "哈該書" },
    "亞": { fhl: "亞", usfm: "ZEC", en: "Zechariah", full: "撒迦利亞書" },
    "瑪": { fhl: "瑪", usfm: "MAL", en: "Malachi", full: "瑪拉基書" },
    "太": { fhl: "太", usfm: "MAT", en: "Matthew", full: "馬太福音" },
    "可": { fhl: "可", usfm: "MRK", en: "Mark", full: "馬可福音" },
    "路": { fhl: "路", usfm: "LUK", en: "Luke", full: "路加福音" },
    "約": { fhl: "約", usfm: "JHN", en: "John", full: "約翰福音" },
    "徒": { fhl: "徒", usfm: "ACT", en: "Acts", full: "使徒行傳" },
    "羅": { fhl: "羅", usfm: "ROM", en: "Romans", full: "羅馬書" },
    "林前": { fhl: "林前", usfm: "1CO", en: "1 Corinthians", full: "哥林多前書" },
    "林後": { fhl: "林後", usfm: "2CO", en: "2 Corinthians", full: "哥林多後書" },
    "加": { fhl: "加", usfm: "GAL", en: "Galatians", full: "加拉太書" },
    "弗": { fhl: "弗", usfm: "EPH", en: "Ephesians", full: "以弗所書" },
    "腓": { fhl: "腓", usfm: "PHP", en: "Philippians", full: "腓立比書" },
    "西": { fhl: "西", usfm: "COL", en: "Colossians", full: "歌羅西書" },
    "帖前": { fhl: "帖前", usfm: "1TH", en: "1 Thessalonians", full: "帖撒羅尼迦前書" },
    "帖後": { fhl: "帖後", usfm: "2TH", en: "2 Thessalonians", full: "帖撒羅尼迦後書" },
    "提前": { fhl: "提前", usfm: "1TI", en: "1 Timothy", full: "提摩太前書" },
    "提後": { fhl: "提後", usfm: "2TI", en: "2 Timothy", full: "提摩太後書" },
    "多": { fhl: "多", usfm: "TIT", en: "Titus", full: "提多書" },
    "門": { fhl: "門", usfm: "PHM", en: "Philemon", full: "腓利門書" },
    "來": { fhl: "來", usfm: "HEB", en: "Hebrews", full: "希伯來書" },
    "雅": { fhl: "雅", usfm: "JAS", en: "James", full: "雅各書" },
    "彼前": { fhl: "彼前", usfm: "1PE", en: "1 Peter", full: "彼得前書" },
    "彼後": { fhl: "彼後", usfm: "2PE", en: "2 Peter", full: "彼得後書" },
    "約壹": { fhl: "約一", usfm: "1JN", en: "1 John", full: "約翰一書" },
    "約一": { fhl: "約一", usfm: "1JN", en: "1 John", full: "約翰一書" },
    "約貳": { fhl: "約二", usfm: "2JN", en: "2 John", full: "約翰二書" },
    "約二": { fhl: "約二", usfm: "2JN", en: "2 John", full: "約翰二書" },
    "約參": { fhl: "約三", usfm: "3JN", en: "3 John", full: "約翰三書" },
    "約三": { fhl: "約三", usfm: "3JN", en: "3 John", full: "約翰三書" },
    "猶": { fhl: "猶", usfm: "JUD", en: "Jude", full: "猶大書" },
    "啟": { fhl: "啟", usfm: "REV", en: "Revelation", full: "啟示錄" }
  };

  const PROVIDER_LABELS = {
    fhl: "信望愛 FHL",
    youversion: "YouVersion",
    biblegateway: "BibleGateway"
  };

  // Lazy-loaded CUV book cache (works over both HTTP(S) and local file://!)
  const CUV_CACHE = {};
  const CUV_PENDING = {};

  window.__CUV_BOOK__ = function (usfm, chaptersObj) {
    CUV_CACHE[usfm] = chaptersObj;
    if (CUV_PENDING[usfm]) {
      CUV_PENDING[usfm].forEach((resolve) => resolve(chaptersObj));
      delete CUV_PENDING[usfm];
    }
  };

  function loadBook(usfm) {
    if (!usfm) return Promise.resolve(null);
    if (CUV_CACHE[usfm]) return Promise.resolve(CUV_CACHE[usfm]);
    return new Promise((resolve) => {
      if (CUV_PENDING[usfm]) {
        CUV_PENDING[usfm].push(resolve);
        return;
      }
      CUV_PENDING[usfm] = [resolve];
      const s = document.createElement("script");
      s.src = `data/bible_cuv/${usfm}.js`;
      s.onerror = () => {
        const list = CUV_PENDING[usfm] || [];
        delete CUV_PENDING[usfm];
        list.forEach((fn) => fn(null));
      };
      document.head.appendChild(s);
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatVerseText(str) {
    return escapeHtml(str)
      .replace(/\[\[(.+?)\]\]/g, `<mark class="verse-hl">$1</mark>`)
      .replace(/\n/g, "<br>");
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

  // Parse references including ranges and comma lists like "利 19:2, 18" or "創 1:1-3"
  function parseRef(refStr) {
    const clean = String(refStr || "").trim();
    const match = clean.match(/^([^\d\s]+)\s*(\d+)(?::([\d,\s\-–]+))?(?:[-–](\d+))?/);
    if (!match) return null;
    const bookKey = match[1];
    const book = BOOK_MAP[bookKey];
    if (!book) return null;

    const verseSpec = (match[3] || "").trim();
    const verseSet = new Set();
    let verseStart = "";
    let verseEnd = "";

    if (verseSpec) {
      verseSpec.split(",").forEach((part) => {
        const p = part.trim();
        const range = p.match(/^(\d+)(?:[-–](\d+))?$/);
        if (range) {
          const a = Number(range[1]);
          const b = range[2] ? Number(range[2]) : a;
          if (!verseStart) verseStart = String(a);
          verseEnd = String(b);
          for (let v = a; v <= Math.min(b, a + 200); v++) verseSet.add(v);
        }
      });
    }

    return {
      raw: clean,
      book,
      chap: Number(match[2]),
      verseStart,
      verseEnd: verseEnd && verseEnd !== verseStart ? verseEnd : "",
      verseSet,
      chapEnd: match[4] ? Number(match[4]) : 0
    };
  }

  function formatFullRef(refStr) {
    const parsed = parseRef(refStr);
    if (!parsed) return String(refStr || "");
    const cleanTail = String(refStr || "").trim().replace(/^[^\d\s]+\s*/, "");
    return `${parsed.book.full} ${cleanTail}`;
  }

  function buildUrl(refStr, provider) {
    const p = provider || getProvider();
    const parsed = parseRef(refStr);
    if (!parsed) {
      return `https://bible.fhl.net/new/search.php?orig=0&keyword=${encodeURIComponent(refStr || "")}`;
    }

    const { book, chap, verseStart, verseEnd } = parsed;
    if (p === "youversion") {
      const verseSuffix = verseStart ? `.${verseStart}${verseEnd ? `-${verseEnd}` : ""}` : "";
      return `https://www.bible.com/zh-TW/bible/46/${book.usfm}.${chap}${verseSuffix}.CUNP`;
    }
    if (p === "biblegateway") {
      const passage = `${book.en} ${chap}${verseStart ? `:${verseStart}${verseEnd ? `-${verseEnd}` : ""}` : ""}`;
      return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(passage)}&version=CUVMPT`;
    }
    const anchor = verseStart ? `#${verseStart}` : "";
    return `https://bible.fhl.net/new/read.php?VERSION1=unv&TABFLAG=1&chineses=${encodeURIComponent(book.fhl)}&chap=${chap}&submit1=${encodeURIComponent("閱讀")}${anchor}`;
  }

  function buildStudyUrl(refStr) {
    const parsed = parseRef(refStr);
    if (!parsed) return buildUrl(refStr, "fhl");
    const { book, chap, verseStart } = parsed;
    const anchor = verseStart ? `#${verseStart}` : "";
    return `https://bible.fhl.net/new/read.php?VERSION1=unv&VERSION2=kjv&strongflag=1&TABFLAG=1&chineses=${encodeURIComponent(book.fhl)}&chap=${chap}&submit1=${encodeURIComponent("閱讀")}${anchor}`;
  }

  function getVerseEntry(refStr) {
    const clean = String(refStr || "").trim();
    if (!clean) return null;
    const db = window.BIBLE_VERSE_TEXTS || {};
    if (db[clean]) return { ref: clean, ...db[clean] };
    const norm = clean.replace(/[–—]/g, "-").replace(/\s+/g, " ");
    if (db[norm]) return { ref: norm, ...db[norm] };

    const overlay = window.THEOLOGY_OVERLAY || {};
    for (const key of Object.keys(overlay)) {
      const kvs = overlay[key]?.keyVerses || [];
      for (const kv of kvs) {
        if (kv.ref && kv.ref.replace(/[–—]/g, "-").trim() === norm) {
          return { ref: clean, fullTitle: formatFullRef(clean), text: kv.text, plain: "" };
        }
      }
    }
    return null;
  }

  // ---- In-App Verse & Full Chapter Reader Modal ----
  let modalEl = null;
  let activeReaderState = null;

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "inapp-reader-backdrop";
    modalEl.id = "inappReaderModal";
    modalEl.hidden = true;
    modalEl.innerHTML = `
      <div class="inapp-reader-dialog" role="dialog" aria-modal="true" aria-labelledby="inappReaderTitle">
        <div class="inapp-reader-head">
          <div class="inapp-reader-head-meta">
            <span class="inapp-reader-badge" id="inappReaderBadge">📖 站內經文閱讀</span>
            <h3 class="inapp-reader-title" id="inappReaderTitle"></h3>
          </div>
          <button class="inapp-reader-close" type="button" aria-label="關閉視窗">✕</button>
        </div>
        <div class="inapp-reader-body" id="inappReaderBody"></div>
        <div class="inapp-reader-foot" id="inappReaderFoot"></div>
      </div>
    `;
    document.body.appendChild(modalEl);

    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl || e.target.closest(".inapp-reader-close")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEl && !modalEl.hidden) {
        closeModal();
      }
    });

    return modalEl;
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.hidden = true;
    activeReaderState = null;
    document.body.classList.remove("inapp-modal-open");
    if (window.BibleTTS && window.BibleTTS.getStatus().tag === "modal-verse") {
      window.BibleTTS.stop();
    }
  }

  function openCustomModal({ badge, title, bodyHtml, footHtml }) {
    const el = ensureModal();
    activeReaderState = null;
    el.querySelector("#inappReaderBadge").textContent = badge || "📖 站內閱讀";
    el.querySelector("#inappReaderTitle").textContent = title || "";
    el.querySelector("#inappReaderBody").innerHTML = bodyHtml || "";
    const footEl = el.querySelector("#inappReaderFoot");
    footEl.innerHTML = footHtml || "";
    footEl.hidden = !footHtml;
    el.hidden = false;
    document.body.classList.add("inapp-modal-open");
  }

  async function renderFullChapterInModal(usfm, bookInfo, chapNum, highlightSet, plainNote) {
    const el = ensureModal();
    const bodyEl = el.querySelector("#inappReaderBody");
    const titleEl = el.querySelector("#inappReaderTitle");
    const badgeEl = el.querySelector("#inappReaderBadge");

    badgeEl.textContent = `📖 整章和合本・${bookInfo.full}`;
    titleEl.textContent = `${bookInfo.full} 第 ${chapNum} 章`;
    bodyEl.innerHTML = `<div class="inapp-loading">⏳ 正在載入 ${escapeHtml(bookInfo.full)} 第 ${chapNum} 章（和合本）...</div>`;

    const bookData = await loadBook(usfm);
    if (!bookData || !bookData[String(chapNum)]) {
      bodyEl.innerHTML = `<div class="inapp-verse-plain"><p>找不到 ${escapeHtml(bookInfo.full)} 第 ${chapNum} 章的經文資料。</p></div>`;
      return;
    }

    const totalChapters = Object.keys(bookData).length;
    const chapterObj = bookData[String(chapNum)];
    const verseNums = Object.keys(chapterObj)
      .map(Number)
      .sort((a, b) => a - b);

    const versesHtml = verseNums
      .map((vn) => {
        const isHl = highlightSet && highlightSet.has(vn);
        return `
          <p class="cuv-verse-line${isHl ? " is-target" : ""}" data-vnum="${vn}">
            <span class="cuv-vnum">${vn}</span>
            <span class="cuv-vtext">${escapeHtml(chapterObj[String(vn)])}</span>
          </p>
        `;
      })
      .join("");

    const navHtml = `
      <div class="cuv-chap-nav">
        <button type="button" class="cuv-chap-btn" id="cuvPrevChap" ${chapNum <= 1 ? "disabled" : ""}>← 上一章</button>
        <span class="cuv-chap-indicator">${escapeHtml(bookInfo.full)} 第 ${chapNum} / ${totalChapters} 章</span>
        <button type="button" class="cuv-chap-btn" id="cuvNextChap" ${chapNum >= totalChapters ? "disabled" : ""}>下一章 →</button>
      </div>
    `;

    bodyEl.innerHTML = `
      ${plainNote ? `
        <div class="inapp-verse-plain is-compact">
          <div class="inapp-plain-label">💡 本段經文白話導讀</div>
          <p>${escapeHtml(plainNote)}</p>
        </div>
      ` : ""}
      ${navHtml}
      <div class="cuv-chapter-scroll">${versesHtml}</div>
      ${navHtml}
    `;

    // Bind prev/next chapter buttons
    bodyEl.querySelectorAll("#cuvPrevChap").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (chapNum > 1) renderFullChapterInModal(usfm, bookInfo, chapNum - 1, null, "");
      });
    });
    bodyEl.querySelectorAll("#cuvNextChap").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (chapNum < totalChapters) renderFullChapterInModal(usfm, bookInfo, chapNum + 1, null, "");
      });
    });

    // Smoothly scroll to the first highlighted verse
    const firstTarget = bodyEl.querySelector(".cuv-verse-line.is-target");
    if (firstTarget) {
      requestAnimationFrame(() => {
        firstTarget.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    } else {
      bodyEl.scrollTop = 0;
    }
  }

  async function openVerseModal(refStr) {
    const clean = String(refStr || "").trim();
    const parsed = parseRef(clean);
    const entry = getVerseEntry(clean);
    const fullTitle = entry?.fullTitle || formatFullRef(clean);
    const provider = getProvider();
    const extUrl = buildUrl(clean, provider);
    const studyUrl = buildStudyUrl(clean);

    const biblePageUrl = parsed
      ? `bible.html#${parsed.book.usfm}/${parsed.chap}${parsed.verseStart ? `/${parsed.verseStart}` : ""}`
      : "bible.html";

    const footHtml = `
      <span class="inapp-foot-note"><a class="inapp-ext-link" href="${escapeHtml(biblePageUrl)}">📖 在完整聖經閱讀器開啟本章 →</a></span>
      <div class="inapp-foot-links">
        <a class="inapp-ext-link" href="${escapeHtml(studyUrl)}" target="_blank" rel="noopener noreferrer">原文編號對照 ↗</a>
        <a class="inapp-ext-link" href="${escapeHtml(extUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(PROVIDER_LABELS[provider])} ↗</a>
      </div>
    `;

    // If we have curated plain-language excerpt, show it immediately + 1-click "閱讀完整整章"
    if (entry && entry.text) {
      const fullChapBtnHtml = parsed
        ? `<button type="button" class="inapp-fullchap-btn" id="openFullChapterBtn">📖 在這裡閱讀「${escapeHtml(parsed.book.full)} 第 ${parsed.chap} 章」完整整章（含前後章節）</button>`
        : "";

      openCustomModal({
        badge: `📖 聖經經文・${clean}`,
        title: fullTitle,
        bodyHtml: `
          <div class="inapp-verse-toprow">
            <span class="inapp-verse-version">和合本（1919 公版）</span>
            <button type="button" class="inapp-tts-mini-btn" id="modalSpeakVerseBtn">🔊 朗讀經文與導讀</button>
          </div>
          <blockquote class="inapp-verse-quote">${formatVerseText(entry.text)}</blockquote>
          ${entry.plain ? `
            <div class="inapp-verse-plain">
              <div class="inapp-plain-label">💡 白話導讀：這段經文在說什麼？</div>
              <p>${escapeHtml(entry.plain)}</p>
            </div>
          ` : ""}
          ${fullChapBtnHtml}
        `,
        footHtml
      });

      const speakBtn = document.getElementById("modalSpeakVerseBtn");
      if (speakBtn && window.BibleTTS) {
        speakBtn.addEventListener("click", () => {
          const st = window.BibleTTS.getStatus();
          if (st.tag === "modal-verse" && (st.state === "playing" || st.state === "paused")) {
            window.BibleTTS.stop();
            return;
          }
          const cleanVerse = String(entry.text || "").replace(/^\d+\s*/gm, "");
          const speechParts = [
            { id: "t", text: fullTitle },
            { id: "v", text: cleanVerse }
          ];
          if (entry.plain) speechParts.push({ id: "p", text: `白話導讀：${entry.plain}` });
          window.BibleTTS.speakSegments(speechParts, {
            tag: "modal-verse",
            onStateChange: (s) => {
              if (!document.getElementById("modalSpeakVerseBtn")) return;
              speakBtn.textContent = s === "playing" ? "⏹ 停止朗讀" : "🔊 朗讀經文與導讀";
            }
          });
        });
      }

      const btn = document.getElementById("openFullChapterBtn");
      if (btn && parsed) {
        btn.addEventListener("click", () => {
          renderFullChapterInModal(
            parsed.book.usfm,
            parsed.book,
            parsed.chap,
            parsed.verseSet,
            entry.plain || ""
          );
        });
      }
      return;
    }

    // Otherwise load directly from the full 66-book CUV Bible right inside the modal!
    if (parsed) {
      openCustomModal({
        badge: `📖 整章和合本・${parsed.book.full}`,
        title: fullTitle,
        bodyHtml: `<div class="inapp-loading">⏳ 正在載入 ${escapeHtml(fullTitle)}...</div>`,
        footHtml
      });
      await renderFullChapterInModal(
        parsed.book.usfm,
        parsed.book,
        parsed.chap,
        parsed.verseSet,
        ""
      );
      return;
    }

    openCustomModal({
      badge: `📖 聖經經文`,
      title: clean,
      bodyHtml: `<div class="inapp-verse-plain"><p>無法自動解析經文座標「${escapeHtml(clean)}」，可使用下方外部查經搜尋。</p></div>`,
      footHtml
    });
  }

  // Global delegated click handler: intercept any [data-verse-ref] button or link
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-verse-ref]");
    if (!trigger) return;
    if (trigger.classList.contains("inapp-ext-link")) return;
    e.preventDefault();
    const ref = trigger.getAttribute("data-verse-ref");
    if (ref) openVerseModal(ref);
  });

  function renderStudyBadge(refStr) {
    const url = buildStudyUrl(refStr);
    return `<a class="verse-link-badge study-orig-badge inapp-ext-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" title="開啟信望愛原文編號（Strong's）＋雙語對照深度研讀：${escapeHtml(refStr)}">🔎 原文編號 ↗</a>`;
  }

  function renderBadge(refStr) {
    return `<button type="button" class="verse-link-badge is-inapp" data-verse-ref="${escapeHtml(refStr)}" title="點擊在站內直接閱讀和合本經文與整章上下文：${escapeHtml(refStr)}">📖 ${escapeHtml(refStr)}</button>`;
  }

  function renderBadgeList(refs) {
    if (!Array.isArray(refs) || !refs.length) return "";
    return `
      <div class="verse-badge-row" aria-label="站內經文閱讀">
        <span class="verse-row-label">📜 相關經文（點選站內直接讀整章）：</span>
        ${refs.map(renderBadge).join("")}
      </div>
    `;
  }

  function renderInlineScripturePreview(refs, cardId) {
    const list = Array.isArray(refs) ? refs : [];
    const entries = [];
    const seen = new Set();

    for (const r of list) {
      const e = getVerseEntry(r);
      if (e && e.text && !seen.has(e.fullTitle)) {
        seen.add(e.fullTitle);
        entries.push(e);
      }
      if (entries.length >= 2) break;
    }

    if (entries.length === 0 && cardId && window.THEOLOGY_OVERLAY?.[cardId]?.keyVerses?.length) {
      for (const kv of window.THEOLOGY_OVERLAY[cardId].keyVerses.slice(0, 2)) {
        entries.push({
          ref: kv.ref,
          fullTitle: formatFullRef(kv.ref),
          text: kv.text,
          plain: ""
        });
      }
    }

    if (!entries.length) return "";

    return `
      <section class="inline-scripture-box" aria-label="本卡精選聖經經文">
        <div class="inline-scripture-head">
          <span class="inline-scripture-title">📖 相關聖經經文（和合本）</span>
          <span class="inline-scripture-sub">直接留在這裡讀・點擊經文標題可展開完整整章</span>
        </div>
        <div class="inline-scripture-grid">
          ${entries.map((item) => `
            <article class="inline-scripture-item">
              <div class="inline-scripture-ref-row">
                <button type="button" class="inline-scripture-ref" data-verse-ref="${escapeHtml(item.ref)}">${escapeHtml(item.fullTitle)} → 讀整章</button>
              </div>
              <p class="inline-scripture-text">${formatVerseText(item.text)}</p>
              ${item.plain ? `<p class="inline-scripture-plain">💡 ${escapeHtml(item.plain)}</p>` : ""}
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function refreshAllLinks() {
    const provider = getProvider();
    document.querySelectorAll("a.inapp-ext-link[data-verse-ref]").forEach((el) => {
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
    getVerseEntry,
    loadBook,
    openVerseModal,
    openCustomModal,
    closeModal,
    renderBadge,
    renderStudyBadge,
    renderBadgeList,
    renderInlineScripturePreview,
    refreshAllLinks,
    PROVIDER_LABELS
  };
})();
