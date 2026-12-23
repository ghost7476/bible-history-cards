// Inline People & Glossary Helper Engine
// 1. Automatically detects Bible characters appearing in each card and renders a clickable "本卡關鍵人物" strip
// 2. Enhances card prose with subtle dotted-underline triggers for characters & beginner glossary terms
// 3. Clicking any person or term opens a clean in-app explanation modal (reusing BibleVerseLinks.openCustomModal)

(() => {
  const PERSON_SHORT_ALIASES = {
    "P-01": ["亞當", "夏娃"],
    "P-02": ["以諾"],
    "P-03": ["挪亞"],
    "P-04": ["亞伯拉罕", "亞伯蘭"],
    "P-05": ["撒拉", "夏甲"],
    "P-06": ["羅得"],
    "P-07": ["以撒", "利百加"],
    "P-08": ["以掃"],
    "P-09": ["雅各"],
    "P-10": ["約瑟"],
    "P-11": ["約伯"],
    "P-12": ["摩西"],
    "P-13": ["亞倫", "米利暗"],
    "P-14": ["約書亞", "迦勒"],
    "P-15": ["喇合"],
    "P-16": ["底波拉"],
    "P-17": ["基甸"],
    "P-18": ["參孫"],
    "P-19": ["路得", "波阿斯"],
    "P-20": ["撒母耳"],
    "P-21": ["掃羅王", "掃羅"],
    "P-22": ["約拿單"],
    "P-23": ["大衛王", "大衛"],
    "P-24": ["所羅門王", "所羅門"],
    "P-25": ["耶羅波安", "羅波安"],
    "P-26": ["亞哈王", "亞哈", "耶洗別"],
    "P-27": ["以利亞"],
    "P-28": ["以利沙"],
    "P-29": ["阿摩司", "何西阿"],
    "P-30": ["以賽亞"],
    "P-31": ["希西家王", "希西家"],
    "P-32": ["約西亞王", "約西亞"],
    "P-33": ["耶利米"],
    "P-34": ["尼布甲尼撒二世", "尼布甲尼撒"],
    "P-35": ["但以理"],
    "P-36": ["以西結"],
    "P-37": ["居魯士", "古列", "波斯王居魯士"],
    "P-38": ["所羅巴伯", "哈該", "撒迦利亞"],
    "P-39": ["以斯帖", "末底改"],
    "P-40": ["以斯拉"],
    "P-41": ["尼希米"],
    "P-42": ["大希律", "希律安提帕", "希律王"],
    "P-43": ["施洗約翰"],
    "P-44": ["馬利亞"],
    "P-45": ["耶穌基督", "耶穌"],
    "P-46": ["使徒彼得", "彼得"],
    "P-47": ["使徒約翰", "大雅各"],
    "P-48": ["稅吏馬太", "多馬"],
    "P-49": ["加略人猶大"],
    "P-50": ["抹大拉的馬利亞"],
    "P-51": ["拉撒路", "馬大"],
    "P-52": ["尼哥底母", "彼拉多"],
    "P-53": ["司提反", "腓利"],
    "P-54": ["主的弟弟雅各"],
    "P-55": ["巴拿巴"],
    "P-56": ["使徒保羅", "保羅"],
    "P-57": ["路加", "馬可"],
    "P-58": ["提摩太", "提多"],
    "P-59": ["亞居拉", "百基拉"],
    "P-60": ["呂底亞", "腓利門", "阿尼西母"]
  };

  let indexCache = null;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(str) {
    return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function buildIndex() {
    if (indexCache) return indexCache;

    const peopleList = window.BIBLE_PEOPLE_ATLAS?.people || [];
    const glossaryList = window.BIBLE_GLOSSARY || [];

    const peopleById = new Map();
    const glossaryById = new Map();
    const termLookup = new Map(); // surface text -> { kind: 'person'|'glossary', id }

    for (const p of peopleList) {
      peopleById.set(p.id, p);
      const aliases = PERSON_SHORT_ALIASES[p.id] || [p.name];
      for (const a of aliases) {
        if (a && a.length >= 2 && !termLookup.has(a)) {
          termLookup.set(a, { kind: "person", id: p.id });
        }
      }
      if (p.name && !termLookup.has(p.name)) {
        termLookup.set(p.name, { kind: "person", id: p.id });
      }
    }

    for (const g of glossaryList) {
      glossaryById.set(g.id, g);
      const keys = [g.term, ...(g.aliases || [])];
      for (const k of keys) {
        if (k && k.length >= 2 && !termLookup.has(k)) {
          termLookup.set(k, { kind: "glossary", id: g.id });
        }
      }
    }

    // Sort longest terms first so e.g. "施洗約翰" matches before "約翰", "約西亞王" before "約西亞"
    const allTerms = [...termLookup.keys()].sort((a, b) => b.length - a.length);
    const regex = allTerms.length
      ? new RegExp(`(${allTerms.map(escapeRegExp).join("|")})`, "g")
      : null;

    indexCache = { peopleList, peopleById, glossaryList, glossaryById, termLookup, regex };
    return indexCache;
  }

  function openPersonModal(personId) {
    const { peopleById } = buildIndex();
    const p = peopleById.get(personId);
    if (!p || !window.BibleVerseLinks?.openCustomModal) return;

    const verseBtn = p.verse
      ? `<button type="button" class="inapp-inline-verse-btn" data-verse-ref="${escapeHtml(p.verse)}">📖 閱讀代表經文：${escapeHtml(p.verse)}（站內直接看）</button>`
      : "";

    window.BibleVerseLinks.openCustomModal({
      badge: `👤 聖經人物小卡・${p.cat || "人物"}`,
      title: `${p.name}${p.en ? ` (${p.en})` : ""}`,
      bodyHtml: `
        <div class="person-modal-meta">
          <span class="person-meta-chip">🏷️ ${escapeHtml(p.role)}</span>
          <span class="person-meta-chip">⏳ ${escapeHtml(p.year)}</span>
          <span class="person-meta-chip">${p.test === "NT" ? "新約人物" : "舊約人物"}</span>
        </div>
        <div class="person-modal-bio">
          <div class="inapp-plain-label">他是誰？做過什麼事？</div>
          <p>${escapeHtml(p.bio)}</p>
        </div>
        ${p.rel ? `
          <div class="person-modal-rel">
            <strong>🔗 人際與家族關係：</strong>${escapeHtml(p.rel)}
          </div>
        ` : ""}
        ${verseBtn}
      `,
      footHtml: `<span class="inapp-foot-note">想看完整舊約／新約家族樹與 60 位人物全覽？可前往 <a class="inapp-ext-link" href="reference.html#people">年表與人物圖譜 →</a></span>`
    });
  }

  function openGlossaryModal(glossaryId) {
    const { glossaryById } = buildIndex();
    const g = glossaryById.get(glossaryId);
    if (!g || !window.BibleVerseLinks?.openCustomModal) return;

    const verseBtn = g.verse
      ? `<button type="button" class="inapp-inline-verse-btn" data-verse-ref="${escapeHtml(g.verse)}">📖 閱讀相關經文：${escapeHtml(g.verse)}（站內直接看）</button>`
      : "";

    window.BibleVerseLinks.openCustomModal({
      badge: `💡 名詞白話小字典・${g.cat}`,
      title: g.term,
      bodyHtml: `
        <div class="inapp-verse-plain">
          <div class="inapp-plain-label">一句話秒懂</div>
          <p>${escapeHtml(g.simple)}</p>
        </div>
        ${g.detail ? `<p class="glossary-modal-detail">${escapeHtml(g.detail)}</p>` : ""}
        ${g.aliases?.length ? `<div class="glossary-modal-aliases">常見別稱：${g.aliases.map((a) => `<span>${escapeHtml(a)}</span>`).join("")}</div>` : ""}
        ${verseBtn}
      `,
      footHtml: `<span class="inapp-foot-note">站內即時名詞解釋 — 不必跳離本頁查資料</span>`
    });
  }

  // Extract all Bible characters mentioned in a card object
  function findPeopleInCard(card, extraText) {
    const { peopleList } = buildIndex();
    if (!card || !peopleList.length) return [];

    const textParts = [
      card.title || "",
      card.eraRange || "",
      card.core || "",
      card.memory || "",
      extraText || "",
      ...(card.branches || []).flatMap((b) => [
        b.title || "",
        ...(b.items || []).flatMap((it) => [it.main || "", it.detail || ""])
      ])
    ];
    const fullText = textParts.join(" ");

    const found = [];
    const seen = new Set();

    // Avoid false positives for very generic names in wrong testaments
    const isNTCard = ["GOS", "ACT", "CHU"].includes(card.level);

    for (const p of peopleList) {
      if (seen.has(p.id)) continue;
      // Avoid matching OT Joseph (P-10) in NT cards unless "約瑟" is explicitly OT context
      if (p.id === "P-10" && isNTCard) continue;
      // Avoid matching NT Saul/Paul (P-56) with OT King Saul (P-21)
      if (p.id === "P-21" && isNTCard) continue;

      const aliases = PERSON_SHORT_ALIASES[p.id] || [p.name];
      const matched = aliases.some((a) => a.length >= 2 && fullText.includes(a));
      if (matched) {
        seen.add(p.id);
        found.push(p);
      }
    }
    return found.slice(0, 8);
  }

  function renderCardPeopleBar(card, extraText) {
    const people = findPeopleInCard(card, extraText);
    if (!people.length) return "";
    return `
      <div class="people-chip-row" aria-label="本卡登場關鍵人物">
        <span class="people-row-label">👤 登場人物（點看他是誰）：</span>
        ${people
          .map(
            (p) =>
              `<button type="button" class="person-chip-btn" data-person-id="${escapeHtml(p.id)}" title="${escapeHtml(p.role)}｜點擊查看人物小卡">👤 ${escapeHtml(p.name)}</button>`
          )
          .join("")}
      </div>
    `;
  }

  // Enhance DOM container: wrap first few occurrences of known people/glossary terms with clickable triggers
  function enhanceElement(containerEl, cardLevel) {
    if (!containerEl) return;
    const { regex, termLookup } = buildIndex();
    if (!regex) return;

    const isNTCard = ["GOS", "ACT", "CHU"].includes(cardLevel);
    const seenPerContainer = new Map(); // limit repeats per term inside one card so it stays clean

    const walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest("button, a, script, style, svg, .inline-term-trigger, .inapp-reader-backdrop, .verse-badge-row, .people-chip-row")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) textNodes.push(n);

    for (const node of textNodes) {
      const text = node.nodeValue;
      regex.lastIndex = 0;
      if (!regex.test(text)) continue;

      regex.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIndex = 0;
      let replacedAny = false;
      let m;

      while ((m = regex.exec(text)) !== null) {
        const surface = m[1];
        const hit = termLookup.get(surface);
        if (!hit) continue;

        // Disambiguate OT vs NT short names
        if (hit.kind === "person" && hit.id === "P-10" && isNTCard) continue;
        if (hit.kind === "person" && hit.id === "P-21" && isNTCard) continue;

        const key = `${hit.kind}:${hit.id}`;
        const count = seenPerContainer.get(key) || 0;
        if (count >= 2) continue; // highlight up to 2 times per card to keep visual noise low
        seenPerContainer.set(key, count + 1);

        if (m.index > lastIndex) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex, m.index)));
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `inline-term-trigger is-${hit.kind}`;
        btn.textContent = surface;
        if (hit.kind === "person") {
          btn.setAttribute("data-person-id", hit.id);
          btn.title = `點擊查看人物介紹：${surface}`;
        } else {
          btn.setAttribute("data-glossary-id", hit.id);
          btn.title = `點擊查看白話解釋：${surface}`;
        }
        frag.appendChild(btn);

        lastIndex = m.index + surface.length;
        replacedAny = true;
      }

      if (replacedAny) {
        if (lastIndex < text.length) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        node.parentNode.replaceChild(frag, node);
      }
    }
  }

  // Global delegated click handler for person chips & inline glossary triggers
  document.addEventListener("click", (e) => {
    const personBtn = e.target.closest("[data-person-id]");
    if (personBtn) {
      e.preventDefault();
      openPersonModal(personBtn.getAttribute("data-person-id"));
      return;
    }
    const glossBtn = e.target.closest("[data-glossary-id]");
    if (glossBtn) {
      e.preventDefault();
      openGlossaryModal(glossBtn.getAttribute("data-glossary-id"));
    }
  });

  window.BibleInlineHelper = {
    openPersonModal,
    openGlossaryModal,
    findPeopleInCard,
    renderCardPeopleBar,
    enhanceElement
  };
})();
