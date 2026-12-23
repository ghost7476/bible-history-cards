(() => {
  const mode = window.APP_MODE || "eras";
  const cards =
    mode === "themes"
      ? window.BIBLE_THEME_CARDS || []
      : window.BIBLE_ERA_CARDS || [];

  const STORAGE_KEY = `bible_cards_state_${mode}_v1`;
  const VALID_LEVELS =
    mode === "themes"
      ? ["ALL", "THE", "REL"]
      : ["ALL", "PRE", "EXO", "KNG", "EXL", "INT", "GOS", "ACT", "CHU"];

  const LEVEL_LABELS = {
    PRE: "🌅 太古與列祖",
    EXO: "🔥 出埃及與士師",
    KNG: "👑 聯合與分裂王國",
    EXL: "⛓️ 被擄與歸回",
    INT: "🏛️ 兩約之間",
    GOS: "✝️ 福音與耶穌時代",
    ACT: "⛵ 使徒與初期教會",
    CHU: "📜 早期教會史",
    THE: "✝️ 核心神學演進",
    REL: "🏛️ 古代宗教與帝國"
  };

  const state = {
    level: "ALL",
    query: "",
    currentIndex: 0,
    hideDetail: false,
    initialTab: ""
  };

  const BRANCH_COLORS = {
    1: "#9A3412",
    2: "#1D4ED8",
    3: "#15803D",
    4: "#6D28D9",
    5: "#B91C1C"
  };

  const ICONS = {
    formula: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    target: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
    briefcase: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    spark: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>`,
    compare: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>`,
    warning: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    pin: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    diagram: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="3"/><circle cx="19" cy="6" r="3"/><circle cx="19" cy="18" r="3"/><path d="M7.7 10.7l8.6-3.4M7.7 13.3l8.6 3.4"/></svg>`
  };

  const DEFAULT_BRANCH_ICONS = {
    1: "formula",
    2: "target",
    3: "briefcase",
    4: "spark",
    5: "compare"
  };

  const stageEl = document.getElementById("cardStage");
  const selectEl = document.getElementById("cardSelect");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const searchInput = document.getElementById("searchInput");
  const toggleZhBtn = document.getElementById("toggleZhBtn");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const exportMenu = document.getElementById("exportMenu");
  const exportQuizBadge = document.getElementById("exportQuizBadge");
  const printBtn = document.getElementById("printBtn");
  const levelTabs = document.querySelectorAll(".level-tab");

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarkers(str) {
    return String(str || "").replace(/\[\[|\]\]/g, "");
  }

  function formatHighlight(str) {
    return escapeHtml(str).replace(/\[\[(.+?)\]\]/g, `<mark class="grammar-hl">$1</mark>`);
  }

  function getTagClass(tag) {
    if (!tag) return "tag-info";
    if (/衝突|審判|危機|異端|逼迫|誤區/.test(tag)) return "tag-danger";
    if (/轉折|張力|注意|歷史|帝國/.test(tag)) return "tag-warn";
    if (/救贖|立約|恩典|應驗|福音/.test(tag)) return "tag-ok";
    if (/神學|預表|原文|信經/.test(tag)) return "tag-clinical";
    if (/他宗教|跨宗教|考古|神話/.test(tag)) return "tag-senior";
    return "tag-info";
  }

  function saveState(cardId) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ level: state.level, cardId: cardId || "" }));
    } catch {}
    if (cardId) {
      const targetHash = `#${state.level}/${cardId}`;
      if (window.location.hash.split("?")[0] !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }
  }

  function restoreState() {
    let savedLevel = "";
    let savedCardId = "";

    const rawHash = window.location.hash.replace(/^#/, "");
    const [hashPath, hashQuery] = rawHash.split("?");
    if (hashQuery) {
      const params = new URLSearchParams(hashQuery);
      state.initialTab = params.get("tab") || "";
    } else if (window.location.search) {
      const params = new URLSearchParams(window.location.search);
      state.initialTab = params.get("tab") || "";
    }

    if (hashPath) {
      const [hLevel, hCard] = hashPath.split("/");
      if (VALID_LEVELS.includes(hLevel)) {
        savedLevel = hLevel;
        savedCardId = hCard || "";
      }
    }

    if (!savedLevel) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (VALID_LEVELS.includes(parsed.level)) {
            savedLevel = parsed.level;
            savedCardId = parsed.cardId || "";
          }
        }
      } catch {}
    }

    if (savedLevel) {
      state.level = savedLevel;
      levelTabs.forEach((t) => {
        t.classList.toggle("active", t.dataset.level === state.level);
      });
    }

    const filtered = getFilteredCards();
    if (savedCardId) {
      const foundIdx = filtered.findIndex((c) => c.id === savedCardId);
      if (foundIdx >= 0) state.currentIndex = foundIdx;
    }
  }

  function getFilteredCards() {
    return cards.filter((c) => {
      if (state.level !== "ALL" && c.level !== state.level) return false;
      if (!state.query.trim()) return true;
      const q = state.query.trim().toLowerCase();
      const theo = window.THEOLOGY_OVERLAY ? window.THEOLOGY_OVERLAY[c.id] : null;
      const rel = window.RELIGION_OVERLAY ? window.RELIGION_OVERLAY[c.id] : null;
      const haystack = [
        c.id,
        c.level,
        LEVEL_LABELS[c.level] || "",
        c.eraRange || "",
        c.title,
        c.core,
        c.memory || "",
        ...(c.verses || []),
        c.mistake?.wrong || "",
        c.mistake?.right || "",
        ...(theo?.theologyPoints || []).map((p) => `${p.title} ${p.desc}`),
        ...(rel?.religions || []),
        rel?.context || "",
        ...c.branches.flatMap((b) => [
          b.title,
          b.note || "",
          ...b.items.flatMap((it) => [it.tag || "", stripMarkers(it.main), it.detail || ""])
        ])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderBranchCard(branch) {
    const iconKey = branch.icon || DEFAULT_BRANCH_ICONS[branch.num] || "spark";
    const iconSvg = ICONS[iconKey] || "";

    const itemsHtml = branch.items
      .map((item) => {
        const tagHtml = item.tag
          ? `<span class="pet-tag ${getTagClass(item.tag)}">${escapeHtml(item.tag)}</span>`
          : "";
        return `
          <div class="branch-item">
            <div class="jp-row">
              <div class="jp-text">${tagHtml}${formatHighlight(item.main)}</div>
            </div>
            ${item.detail ? `<div class="zh-text" title="點擊顯示/隱藏解析">${formatHighlight(item.detail)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const noteHtml = branch.note ? `<div class="branch-note">${escapeHtml(branch.note)}</div>` : "";

    return `
      <section class="branch-card branch-${branch.num}" data-branch="${branch.num}">
        <div class="branch-head">
          <div class="branch-head-left">
            <span class="branch-num">${branch.num}</span>
            <span>${escapeHtml(branch.title)}</span>
          </div>
          ${iconSvg}
        </div>
        <div class="branch-body">
          ${itemsHtml}
          ${noteHtml}
        </div>
      </section>
    `;
  }

  function drawConnectors() {
    const wrapper = document.querySelector(".mindmap-wrapper");
    const svg = document.querySelector(".mindmap-svg");
    const hub = document.querySelector(".hub-outer");
    if (!wrapper || !svg || !hub) return;

    if (window.getComputedStyle(svg).display === "none") {
      svg.innerHTML = "";
      return;
    }

    const wrapRect = wrapper.getBoundingClientRect();
    const hubRect = hub.getBoundingClientRect();
    const hubLeftX = hubRect.left - wrapRect.left;
    const hubRightX = hubRect.right - wrapRect.left;
    const hubMidY = hubRect.top - wrapRect.top + hubRect.height / 2;

    const paths = [];
    wrapper.querySelectorAll(".branch-card").forEach((el) => {
      const num = Number(el.dataset.branch);
      const color = BRANCH_COLORS[num] || "#64748B";
      const rect = el.getBoundingClientRect();
      const headEl = el.querySelector(".branch-head");
      const headH = headEl ? headEl.getBoundingClientRect().height : 32;

      const isLeft = num <= 2;
      const startX = isLeft ? rect.right - wrapRect.left : rect.left - wrapRect.left;
      const startY = rect.top - wrapRect.top + headH * 0.55;

      let endX, endY;
      if (isLeft) {
        endX = hubLeftX;
        endY = num === 1 ? hubMidY - 12 : hubMidY + 12;
      } else {
        endX = hubRightX;
        endY = num === 3 ? hubMidY - 18 : num === 4 ? hubMidY : hubMidY + 18;
      }

      const dx = Math.abs(endX - startX);
      const ctrl1X = isLeft ? startX + dx * 0.48 : startX - dx * 0.48;
      const ctrl2X = isLeft ? endX - dx * 0.42 : endX + dx * 0.42;

      paths.push(
        `<path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${ctrl1X.toFixed(1)} ${startY.toFixed(
          1
        )}, ${ctrl2X.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(
          1
        )}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />`
      );
    });

    svg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);
    svg.innerHTML = paths.join("");
  }

  function render() {
    const filtered = getFilteredCards();

    if (selectEl) {
      selectEl.innerHTML = filtered
        .map(
          (c, idx) =>
            `<option value="${idx}" ${idx === state.currentIndex ? "selected" : ""}>[${c.id}] ${escapeHtml(
              c.title
            )}</option>`
        )
        .join("");
    }

    if (filtered.length === 0) {
      stageEl.innerHTML = `<div class="empty-state">目前此分類或關鍵字尚無卡片（內容持續擴充中），請切換「全部」或試試其他關鍵字！</div>`;
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      return;
    }

    if (state.currentIndex >= filtered.length) state.currentIndex = 0;

    const card = filtered[state.currentIndex];
    if (prevBtn) prevBtn.disabled = state.currentIndex <= 0;
    if (nextBtn) nextBtn.disabled = state.currentIndex >= filtered.length - 1;
    saveState(card.id);

    const leftBranches = card.branches.filter((b) => b.num <= 2);
    const rightBranches = card.branches.filter((b) => b.num >= 3);

    const visual = window.BIBLE_VISUALS ? window.BIBLE_VISUALS[card.id] : null;
    const theology = window.THEOLOGY_OVERLAY ? window.THEOLOGY_OVERLAY[card.id] : null;
    const religion = window.RELIGION_OVERLAY ? window.RELIGION_OVERLAY[card.id] : null;
    const vc = window.VisualComponents;

    const combinedTabs = [];
    if (theology) {
      combinedTabs.push({
        id: "theology",
        icon: "✝️",
        label: "經文與神學解析",
        badge: "鑰節・神學",
        type: "theology",
        data: theology
      });
    }
    if (religion) {
      combinedTabs.push({
        id: "religion",
        icon: "🏛️",
        label: "跨宗教與歷史背景",
        badge: "宗教史・考古",
        type: "religion",
        data: religion
      });
    }
    if (visual && visual.tabs && visual.tabs.length) {
      combinedTabs.push(...visual.tabs);
    }

    const hasTabs = Boolean(vc && combinedTabs.length > 0);
    const slotBarHtml = visual && vc && visual.slots ? vc.renderSlotBar(visual.slots) : "";
    const verseBadgesHtml =
      window.BibleVerseLinks && card.verses ? window.BibleVerseLinks.renderBadgeList(card.verses) : "";
    const inlineScriptureHtml =
      window.BibleVerseLinks && window.BibleVerseLinks.renderInlineScripturePreview
        ? window.BibleVerseLinks.renderInlineScripturePreview(card.verses, card.id)
        : "";

    const story = window.BIBLE_BEGINNER_STORIES ? window.BIBLE_BEGINNER_STORIES[card.id] : null;
    const storyExtraText = story ? `${story.before} ${story.story} ${story.takeaway}` : "";
    const peopleBarHtml =
      window.BibleInlineHelper && window.BibleInlineHelper.renderCardPeopleBar
        ? window.BibleInlineHelper.renderCardPeopleBar(card, storyExtraText)
        : "";

    let storyCollapsed = false;
    try {
      storyCollapsed = localStorage.getItem("bible_beginner_story_collapsed_v1") === "1";
    } catch {}

    const beginnerStoryHtml = story
      ? `
        <section class="beginner-story-box${storyCollapsed ? " is-collapsed" : ""}" aria-label="30 秒白話故事導讀">
          <div class="beginner-story-head">
            <div class="beginner-story-title-group">
              <span class="beginner-story-pill">🌱 新手導讀</span>
              <span class="beginner-story-title">30 秒白話看懂這段故事</span>
            </div>
            <div class="beginner-story-actions">
              <button type="button" class="beginner-story-tts-btn" id="speakBeginnerStoryBtn" title="語音朗讀這段白話故事">🔊 聽故事</button>
              <button type="button" class="beginner-story-toggle" id="toggleBeginnerStoryBtn" aria-expanded="${!storyCollapsed}">
                ${storyCollapsed ? "展開白話導讀 ▾" : "收合 ▴"}
              </button>
            </div>
          </div>
          <div class="beginner-story-body">
            ${story.before ? `<p class="beginner-story-before"><strong>前情提要：</strong>${escapeHtml(story.before)}</p>` : ""}
            <p class="beginner-story-main">${escapeHtml(story.story)}</p>
            ${story.takeaway ? `<p class="beginner-story-takeaway"><strong>✨ 跟今天的關係：</strong>${escapeHtml(story.takeaway)}</p>` : ""}
          </div>
        </section>
      `
      : "";

    const mindmapContentHtml = `
      <div class="mindmap-wrapper">
        <svg class="mindmap-svg" aria-hidden="true"></svg>
        <div class="mindmap-col">
          ${leftBranches.map(renderBranchCard).join("")}
        </div>
        <div class="mindmap-center">
          <div class="hub-outer">
            <div class="hub-inner">
              ${(card.hubLines || [card.title]).map((line) => escapeHtml(line)).join("<br>")}
            </div>
          </div>
        </div>
        <div class="mindmap-col">
          ${rightBranches.map(renderBranchCard).join("")}
        </div>
      </div>
    `;

    let mainVisualAreaHtml = mindmapContentHtml;
    if (hasTabs) {
      const tabButtonsHtml = `
        <button class="card-view-tab active" data-view-tab="mindmap" type="button">
          <span>🧠 心智圖總覽</span>
        </button>
        ${combinedTabs
          .map(
            (t) => `
          <button class="card-view-tab" data-view-tab="${escapeHtml(t.id)}" type="button">
            <span>${escapeHtml(t.icon || "📐")} ${escapeHtml(t.label)}</span>
            ${t.badge ? `<span class="card-view-badge">${escapeHtml(t.badge)}</span>` : ""}
          </button>
        `
          )
          .join("")}
      `;

      const totalExportSections = 1 + combinedTabs.length;
      const extraPanelsHtml = combinedTabs
        .map(
          (t, idx) => `
        <div class="card-view-panel" data-panel="${escapeHtml(t.id)}">
          <div class="export-section-divider">
            <span class="export-divider-title">${escapeHtml(t.icon || "📐")} ${escapeHtml(t.label)}</span>
            <span class="export-divider-meta">${escapeHtml(card.id)} · ${idx + 2} / ${totalExportSections}</span>
          </div>
          ${vc.renderTabPanel(t)}
        </div>
      `
        )
        .join("");

      mainVisualAreaHtml = `
        <div class="card-view-tabs" role="tablist" aria-label="卡片視圖切換">
          <div class="card-view-tab-group">${tabButtonsHtml}</div>
        </div>
        <div class="card-view-panel active" data-panel="mindmap">
          <div class="export-section-divider">
            <span class="export-divider-title">🧠 心智圖總覽</span>
            <span class="export-divider-meta">${escapeHtml(card.id)} · 1 / ${totalExportSections}</span>
          </div>
          ${mindmapContentHtml}
        </div>
        ${extraPanelsHtml}
      `;
    }

    const mistakeHtml = card.mistake
      ? `
        <div class="callout-box mistake-box">
          <div class="callout-title">${ICONS.warning}<span>常見誤區／時代盲點</span></div>
          <div class="mistake-row">
            <span class="badge-x">✕</span>
            <span class="mistake-text">${escapeHtml(card.mistake.wrong)}</span>
          </div>
          <div class="mistake-row">
            <span class="badge-ok">✓</span>
            <span class="mistake-text">${formatHighlight(card.mistake.right)}</span>
          </div>
          ${card.mistake.reason ? `<div class="mistake-why">${escapeHtml(card.mistake.reason)}</div>` : ""}
        </div>
      `
      : "";

    const memoryHtml = card.memory
      ? `
        <div class="callout-box memory-box">
          <div class="callout-title">${ICONS.pin}<span>一句話記住</span></div>
          <div class="memory-text">${formatHighlight(card.memory)}</div>
        </div>
      `
      : "";

    const levelLabel = LEVEL_LABELS[card.level] || card.level;

    stageEl.innerHTML = `
      <article class="card-sheet theme-${escapeHtml(card.level)} ${state.hideDetail ? "hide-zh" : ""}" id="activeStudyCard" data-has-tabs="${hasTabs ? "1" : "0"}">
        <header class="card-header">
          <div class="level-badge">${escapeHtml(levelLabel)}</div>
          <div class="header-titles">
            <div class="header-sub">${escapeHtml(card.id)}${card.eraRange ? ` · ⏳ ${escapeHtml(card.eraRange)}` : ""}</div>
            <h1 class="header-main">${escapeHtml(card.title)}</h1>
          </div>
        </header>

        <section class="core-bar">
          <span class="core-pill">核心邏輯</span>
          <span class="core-text">${formatHighlight(card.core)}</span>
        </section>

        ${beginnerStoryHtml}
        ${peopleBarHtml}
        ${verseBadgesHtml}
        ${inlineScriptureHtml}
        ${slotBarHtml}

        <div class="card-body">
          ${mainVisualAreaHtml}
        </div>

        <footer class="bottom-grid">
          ${mistakeHtml}
          ${memoryHtml}
        </footer>
      </article>
    `;

    // Enhance inline person & glossary terms inside the active card
    if (window.BibleInlineHelper && window.BibleInlineHelper.enhanceElement) {
      window.BibleInlineHelper.enhanceElement(stageEl.querySelector("#activeStudyCard"), card.level);
    }

    // Stop any previous card story narration on re-render
    if (window.BibleTTS && window.BibleTTS.getStatus().tag === "card-story") {
      window.BibleTTS.stop();
    }

    // Beginner story TTS button
    const speakStoryBtn = document.getElementById("speakBeginnerStoryBtn");
    if (speakStoryBtn && story && window.BibleTTS) {
      speakStoryBtn.addEventListener("click", () => {
        const st = window.BibleTTS.getStatus();
        if (st.tag === "card-story" && (st.state === "playing" || st.state === "paused")) {
          window.BibleTTS.stop();
          return;
        }
        const segments = [
          { id: "title", text: card.title },
          ...(story.before ? [{ id: "before", text: `前情提要：${story.before}` }] : []),
          { id: "story", text: story.story },
          ...(story.takeaway ? [{ id: "takeaway", text: `跟今天的關係：${story.takeaway}` }] : [])
        ];
        window.BibleTTS.speakSegments(segments, {
          tag: "card-story",
          onStateChange: (s) => {
            if (!document.getElementById("speakBeginnerStoryBtn")) return;
            speakStoryBtn.textContent = s === "playing" ? "⏹ 停止朗讀" : "🔊 聽故事";
          }
        });
      });
    }

    // Beginner story collapse toggle
    const storyToggleBtn = document.getElementById("toggleBeginnerStoryBtn");
    if (storyToggleBtn) {
      storyToggleBtn.addEventListener("click", () => {
        const box = storyToggleBtn.closest(".beginner-story-box");
        if (!box) return;
        const collapsed = box.classList.toggle("is-collapsed");
        storyToggleBtn.setAttribute("aria-expanded", String(!collapsed));
        storyToggleBtn.textContent = collapsed ? "展開白話導讀 ▾" : "收合 ▴";
        try {
          localStorage.setItem("bible_beginner_story_collapsed_v1", collapsed ? "1" : "0");
        } catch {}
        requestAnimationFrame(drawConnectors);
      });
    }

    // Mobile branch accordion click support
    stageEl.querySelectorAll(".branch-head").forEach((head) => {
      head.addEventListener("click", () => {
        if (window.innerWidth <= 760 && document.documentElement.classList.contains("mobile-branch-compact")) {
          head.closest(".branch-card")?.classList.toggle("branch-open");
        }
      });
    });

    // Bind card-internal view tabs
    const viewTabs = stageEl.querySelectorAll(".card-view-tab");
    const viewPanels = stageEl.querySelectorAll(".card-view-panel");

    function activateTab(tabId) {
      viewTabs.forEach((b) => b.classList.toggle("active", b.dataset.viewTab === tabId));
      viewPanels.forEach((p) => p.classList.toggle("active", p.dataset.panel === tabId));
      if (tabId === "mindmap") {
        requestAnimationFrame(drawConnectors);
      }
    }

    viewTabs.forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.viewTab));
    });

    // Click to reveal individual masked detail in quiz mode
    stageEl.querySelectorAll(".zh-text").forEach((el) => {
      el.addEventListener("click", () => {
        if (state.hideDetail) el.classList.toggle("revealed");
      });
    });

    if (state.initialTab && combinedTabs.some((t) => t.id === state.initialTab)) {
      activateTab(state.initialTab);
      state.initialTab = "";
    }

    requestAnimationFrame(() => {
      drawConnectors();
      setTimeout(drawConnectors, 120);
    });
  }

  // Filter tabs
  levelTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.level = tab.dataset.level;
      state.currentIndex = 0;
      levelTabs.forEach((t) => t.classList.toggle("active", t === tab));
      render();
    });
  });

  if (selectEl) {
    selectEl.addEventListener("change", () => {
      state.currentIndex = Number(selectEl.value) || 0;
      render();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        render();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const filtered = getFilteredCards();
      if (state.currentIndex < filtered.length - 1) {
        state.currentIndex += 1;
        render();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      state.currentIndex = 0;
      render();
    });
  }

  if (toggleZhBtn) {
    toggleZhBtn.addEventListener("click", () => {
      state.hideDetail = !state.hideDetail;
      toggleZhBtn.classList.toggle("active", state.hideDetail);
      toggleZhBtn.textContent = state.hideDetail ? "👀 顯示解析" : "🙈 隱藏解析自測";
      if (exportQuizBadge) exportQuizBadge.hidden = !state.hideDetail;
      const cardEl = document.getElementById("activeStudyCard");
      if (cardEl) cardEl.classList.toggle("hide-zh", state.hideDetail);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // Export Menu (PNG & Anki)
  if (exportPngBtn && exportMenu) {
    exportPngBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      exportMenu.classList.toggle("open");
    });

    document.addEventListener("click", () => exportMenu.classList.remove("open"));

    exportMenu.querySelectorAll(".export-menu-item").forEach((item) => {
      item.addEventListener("click", async () => {
        exportMenu.classList.remove("open");
        const exportMode = item.dataset.exportMode;
        const filtered = getFilteredCards();
        const card = filtered[state.currentIndex];
        if (!card) return;

        if (exportMode === "anki-card" || exportMode === "anki-level") {
          const targetCards = exportMode === "anki-card" ? [card] : filtered;
          exportAnkiTsv(targetCards, exportMode === "anki-card" ? card.id : state.level);
          return;
        }

        if (typeof window.html2canvas !== "function") {
          alert("PNG 匯出元件尚未載入完成（離線模式請使用「🖨 列印 / PDF」）。");
          return;
        }

        const cardEl = document.getElementById("activeStudyCard");
        if (!cardEl) return;

        if (exportMode === "full") {
          cardEl.classList.add("export-all-panels");
          requestAnimationFrame(drawConnectors);
        }

        try {
          const canvas = await window.html2canvas(cardEl, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#FFFFFF"
          });
          const link = document.createElement("a");
          link.download = `bible-${card.id}-${exportMode}.png`;
          link.href = canvas.toDataURL("image/png");
          link.click();
        } finally {
          cardEl.classList.remove("export-all-panels");
          requestAnimationFrame(drawConnectors);
        }
      });
    });
  }

  function exportAnkiTsv(targetCards, suffix) {
    const rows = [];
    targetCards.forEach((c) => {
      const front = `[${c.id}] ${c.title}（${c.eraRange || c.level}）<br>核心問題：請回想核心邏輯、關鍵脈絡與常見誤區。`;
      const branchesSummary = c.branches
        .map((b) => `<b>${b.num}. ${b.title}</b>：${b.items.map((it) => stripMarkers(it.main)).join("；")}`)
        .join("<br>");
      const back = `<b>核心邏輯：</b>${stripMarkers(c.core)}<br>${branchesSummary}<br><b>一句話記住：</b>${stripMarkers(c.memory || "")}`;
      const tags = `bible-history ${c.level} ${c.id}`;
      rows.push(`${front.replace(/\t/g, " ")}\t${back.replace(/\t/g, " ")}\t${tags}`);
    });
    const blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/tab-separated-values;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bible-history-anki-${suffix}.tsv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  window.addEventListener("resize", () => requestAnimationFrame(drawConnectors));
  window.addEventListener("hashchange", () => {
    restoreState();
    render();
  });

  restoreState();
  render();
})();
