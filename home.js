// 首頁：今日精選時代卡（新手友善＋站內經文／人物點擊）、從零認識聖經 5 張必讀、八大時代分期
(() => {
  const ERAS = [
    { id: "PRE", label: "太古列祖", range: "創世～約瑟", count: 5, first: "PRE-01", hint: "創世秩序、洪水、巴別塔與族長立約" },
    { id: "EXO", label: "出埃及士師", range: "西乃～士師", count: 5, first: "EXO-01", hint: "十災、逾越節、西乃之約與士師循環" },
    { id: "KNG", label: "王國時期", range: "掃羅～南北國", count: 6, first: "KNG-01", hint: "大衛所羅門、聖殿、分裂王國與先知" },
    { id: "EXL", label: "被擄歸回", range: "巴比倫～波斯", count: 4, first: "EXL-01", hint: "亡國反思、波斯詔書與重建聖殿城牆" },
    { id: "INT", label: "兩約之間", range: "希臘～羅馬", count: 4, first: "INT-01", hint: "七十士譯本、馬加比起義與法利賽派" },
    { id: "GOS", label: "福音時代", range: "耶穌生平", count: 4, first: "GOS-01", hint: "四福音視角、天國比喻、受難與復活" },
    { id: "ACT", label: "使徒教會", range: "五旬節～保羅", count: 4, first: "ACT-01", hint: "耶路撒冷會議、保羅宣教與啟示錄" },
    { id: "CHU", label: "早期教會史", range: "1～5 世紀", count: 4, first: "CHU-01", hint: "大公會議、正典形成、信經與護教士" }
  ];

  // 新手友善的「今日精選」優先卡片池（避免初次接觸信仰的人一進站就被丟進高門檻晚期事件）
  const BEGINNER_FEATURE_POOL = [
    { era: "PRE", id: "PRE-01" },
    { era: "PRE", id: "PRE-04" },
    { era: "PRE", id: "PRE-05" },
    { era: "EXO", id: "EXO-01" },
    { era: "EXO", id: "EXO-02" },
    { era: "KNG", id: "KNG-01" },
    { era: "KNG", id: "KNG-02" },
    { era: "EXL", id: "EXL-02" },
    { era: "GOS", id: "GOS-01" },
    { era: "GOS", id: "GOS-02" },
    { era: "GOS", id: "GOS-04" },
    { era: "ACT", id: "ACT-01" }
  ];

  const ERA_MAP = Object.fromEntries(ERAS.map((e) => [e.id, e]));
  const $ = (id) => document.getElementById(id);

  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}") || {};
    } catch {
      return {};
    }
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarks(str) {
    return String(str || "").replace(/\[\[|\]\]/g, "");
  }

  function todayKey() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  const scripts = {};
  function loadScript(src) {
    scripts[src] = scripts[src] || new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => {
        delete scripts[src];
        resolve();
      };
      document.body.appendChild(s);
    });
    return scripts[src];
  }

  async function loadEra(eraId) {
    await loadScript(`data/era_${eraId.toLowerCase()}.js?v=20261220-2`);
    return window["BIBLE_ERA_" + eraId] || [];
  }

  /* ---- 今日精選（附白話故事、站內可點人物與和合本經文） ---- */
  function renderFeature(card, isToday) {
    const box = $("homeFeature");
    const era = ERA_MAP[card.level];
    const story = window.BIBLE_BEGINNER_STORIES ? window.BIBLE_BEGINNER_STORIES[card.id] : null;
    const summaryText = story ? story.story : stripMarks(card.core);

    const people =
      window.BibleInlineHelper && window.BibleInlineHelper.findPeopleInCard
        ? window.BibleInlineHelper.findPeopleInCard(card, story ? story.story : "").slice(0, 4)
        : [];
    const peopleHtml = people.length
      ? `<div class="home-feature-chips">${people
          .map(
            (p) =>
              `<button type="button" class="person-chip-btn" data-person-id="${esc(p.id)}" title="${esc(p.role)}">👤 ${esc(p.name)}</button>`
          )
          .join("")}</div>`
      : "";

    const versesHtml =
      window.BibleVerseLinks && card.verses?.length
        ? `<div class="home-feature-verses"><span>📖 點看經文：</span>${card.verses
            .slice(0, 3)
            .map((v) => window.BibleVerseLinks.renderBadge(v))
            .join("")}</div>`
        : "";

    box.className = `home-feature theme-${card.level}`;
    box.innerHTML = `
      <p class="home-meta"><b>${esc(era ? era.label : card.level)}</b>${isToday ? "今日新手精選" : "隨機一張"}・${esc(card.id)}</p>
      <h2>${esc(card.title)}</h2>
      ${card.eraRange ? `<p class="home-feature-sub">${esc(card.eraRange)}</p>` : ""}
      <p class="home-feature-core">${esc(summaryText)}</p>
      ${peopleHtml}
      ${versesHtml}
      <div class="home-actions">
        <a class="home-btn is-main" href="eras.html#${card.level}/${card.id}">打開這張圖卡（看經文與故事）</a>
        <button class="home-btn" id="homeReroll" type="button">換一張看看</button>
      </div>`;

    if (window.BibleInlineHelper && window.BibleInlineHelper.enhanceElement) {
      const coreEl = box.querySelector(".home-feature-core");
      if (coreEl) window.BibleInlineHelper.enhanceElement(coreEl, card.level);
    }

    $("homeReroll").addEventListener("click", async () => {
      const next = await pickAnyCard(Math.floor(Math.random() * 1e6));
      if (next) {
        renderFeature(next, false);
        $("homeReroll").focus({ preventScroll: true });
      }
    });
  }

  async function pickAnyCard(seed) {
    const total = ERAS.reduce((sum, e) => sum + e.count, 0);
    let n = seed % total;
    const era = ERAS.find((e) => (n < e.count ? true : ((n -= e.count), false)));
    const list = await loadEra(era.id);
    return list[n] || list[0] || null;
  }

  async function pickBeginnerFeatureCard(seed) {
    const pick = BEGINNER_FEATURE_POOL[seed % BEGINNER_FEATURE_POOL.length];
    const list = await loadEra(pick.era);
    return list.find((c) => c.id === pick.id) || list[0] || null;
  }

  async function initFeature() {
    const card = await pickBeginnerFeatureCard(hashStr("bible-daily-beginner-" + todayKey()));
    if (card) renderFeature(card, true);
    else $("homeFeature").hidden = true;
  }

  /* ---- 接著看 ／ 從零認識聖經 5 張入門必讀 ---- */
  async function initNext() {
    const box = $("homeNext");
    const lastEra = readJson("bible_cards_state_eras_v1");
    const lastTheme = readJson("bible_cards_state_themes_v1");
    const rows = [];

    if (lastEra.cardId && /^[A-Z]{3}-\d+$/.test(lastEra.cardId)) {
      const eraId = lastEra.cardId.slice(0, 3);
      if (ERA_MAP[eraId]) {
        const card = (await loadEra(eraId)).find((c) => c.id === lastEra.cardId);
        if (card) {
          rows.push([`eras.html#${card.level}/${card.id}`, card.title, `上次看到的時代圖卡・${ERA_MAP[eraId].label}`]);
        }
      }
    }

    if (lastTheme.cardId) {
      rows.push([`themes.html#${lastTheme.level || "ALL"}/${lastTheme.cardId}`, `回到神學與宗教圖卡（${lastTheme.cardId}）`, "接續上次閱讀的主題脈絡"]);
    }

    const isNew = rows.length === 0;
    if (isNew) {
      rows.push(
        ["eras.html#PRE/PRE-01", "1. 創世與人的價值", "聖經第一頁：世界從哪來？人為何尊貴？"],
        ["eras.html#EXO/EXO-01", "2. 出埃及與逾越節", "摩西帶領奴隸重獲自由的震撼起點"],
        ["eras.html#KNG/KNG-01", "3. 大衛王與永遠應許", "認識以色列最著名的君王與彌賽亞盼望"],
        ["eras.html#GOS/GOS-01", "4. 認識耶穌是誰", "從四福音書看道成肉身的耶穌生平"],
        ["eras.html#GOS/GOS-04", "5. 十字架、復活與盼望", "基督信仰最核心的愛與新生命故事"]
      );
    }

    box.innerHTML = `
      <h2 id="homeNextTitle">${isNew ? "🌱 初次認識聖經？從這 5 張開始" : "接著看"}</h2>
      <${isNew ? "ol" : "ul"} class="home-steps${isNew ? " is-new" : ""}">
        ${rows.map(([href, title, sub]) => `<li><a href="${href}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a></li>`).join("")}
      </${isNew ? "ol" : "ul"}>`;
  }

  /* ---- 八大時代分期 ---- */
  function initGrid() {
    $("homeGrid").innerHTML = ERAS.map((e) => `
      <li class="theme-${e.id}">
        <a href="eras.html#${e.id}/${e.first}">
          <div class="home-grid-top">
            <h3>${esc(e.label)}</h3>
            <span class="home-grid-count">${e.count} 張</span>
          </div>
          <p class="home-grid-hint">${esc(e.hint)}</p>
          <span class="home-grid-era">${esc(e.range)}</span>
        </a>
      </li>`).join("");
  }

  initGrid();
  initNext();
  initFeature();
})();
