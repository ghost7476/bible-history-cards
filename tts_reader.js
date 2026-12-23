// Unified Traditional Chinese (zh-TW) Text-to-Speech Reader Engine
// Uses browser-native Web Speech API (zero external dependencies, works offline).
// Speaks segment-by-segment (e.g. verse-by-verse) to avoid browser long-utterance cutoff
// and enable real-time active-verse highlighting & smooth scrolling.

(() => {
  const RATE_KEY = "bible_tts_rate_v1";
  const SUPPORTED = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  let rate = 1.0;
  try {
    const saved = parseFloat(localStorage.getItem(RATE_KEY));
    if (saved >= 0.6 && saved <= 1.8) rate = saved;
  } catch {}

  let preferredVoice = null;
  let activeSession = null;
  let sessionSeq = 0;

  function pickVoice() {
    if (!SUPPORTED) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    // Prefer natural zh-TW voices (Edge/Windows HsiaoChen/YunJhe, Chrome Google 國語, macOS Meijia)
    const scorers = [
      (v) => /zh[-_]?tw/i.test(v.lang) && /(hsiaochen|hsiaoyu|yunjhe|google|meijia|natural|online)/i.test(v.name),
      (v) => /zh[-_]?tw/i.test(v.lang),
      (v) => /zh[-_]?(hk|hant)/i.test(v.lang),
      (v) => /^zh/i.test(v.lang)
    ];

    for (const match of scorers) {
      const found = voices.find(match);
      if (found) {
        preferredVoice = found;
        return found;
      }
    }
    return null;
  }

  if (SUPPORTED) {
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }

  function cleanTextForSpeech(str) {
    return String(str || "")
      .replace(/\[\[|\]\]/g, "")
      .replace(/[「」『』（）()]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getRate() {
    return rate;
  }

  function setRate(newRate) {
    const r = Math.max(0.6, Math.min(1.8, Number(newRate) || 1.0));
    rate = Math.round(r * 100) / 100;
    try {
      localStorage.setItem(RATE_KEY, String(rate));
    } catch {}
    return rate;
  }

  function stop() {
    sessionSeq++;
    const prev = activeSession;
    activeSession = null;
    if (SUPPORTED) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    if (prev && typeof prev.onStateChange === "function") {
      prev.onStateChange("stopped", -1);
    }
  }

  function pause() {
    if (!SUPPORTED || !activeSession || activeSession.state !== "playing") return;
    try {
      window.speechSynthesis.pause();
      activeSession.state = "paused";
      activeSession.onStateChange?.("paused", activeSession.index);
    } catch {}
  }

  function resume() {
    if (!SUPPORTED || !activeSession || activeSession.state !== "paused") return;
    try {
      window.speechSynthesis.resume();
      activeSession.state = "playing";
      activeSession.onStateChange?.("playing", activeSession.index);
    } catch {}
  }

  // Play an array of segments: [{ id, text }, ...] starting at startIndex
  function speakSegments(segments, options = {}) {
    if (!SUPPORTED) {
      alert("您的瀏覽器目前不支援語音朗讀功能，建議使用 Chrome、Edge 或 Safari 開啟。");
      return false;
    }
    const list = (Array.isArray(segments) ? segments : [])
      .map((seg, i) => ({
        id: seg?.id ?? i,
        text: cleanTextForSpeech(typeof seg === "string" ? seg : seg?.text || "")
      }))
      .filter((s) => s.text.length > 0);

    if (!list.length) return false;

    stop();

    const myId = ++sessionSeq;
    const startIdx = Math.max(0, Math.min(list.length - 1, Number(options.startIndex) || 0));

    const session = {
      id: myId,
      tag: options.tag || "",
      segments: list,
      index: startIdx,
      state: "playing",
      onSegmentStart: options.onSegmentStart || null,
      onStateChange: options.onStateChange || null,
      onComplete: options.onComplete || null
    };
    activeSession = session;

    const voice = preferredVoice || pickVoice();

    function playNext(idx) {
      if (!activeSession || activeSession.id !== myId) return;
      if (idx >= list.length) {
        const doneCb = session.onComplete;
        const stateCb = session.onStateChange;
        activeSession = null;
        stateCb?.("ended", -1);
        doneCb?.();
        return;
      }

      session.index = idx;
      const seg = list[idx];
      session.onSegmentStart?.(idx, seg);
      session.onStateChange?.("playing", idx);

      const utter = new SpeechSynthesisUtterance(seg.text);
      utter.lang = voice?.lang || "zh-TW";
      if (voice) utter.voice = voice;
      utter.rate = rate;
      utter.pitch = 1.0;

      utter.onend = () => {
        if (!activeSession || activeSession.id !== myId) return;
        playNext(idx + 1);
      };

      utter.onerror = (ev) => {
        if (!activeSession || activeSession.id !== myId) return;
        if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
        // Skip problematic segment and continue
        playNext(idx + 1);
      };

      try {
        window.speechSynthesis.speak(utter);
      } catch {
        stop();
      }
    }

    playNext(startIdx);
    return true;
  }

  // Convenience helper: speak a single block of text (split by sentences so it never cuts off)
  function speakText(text, options = {}) {
    const clean = cleanTextForSpeech(text);
    if (!clean) return false;
    const parts = clean
      .split(/(?<=[。！？；\n])/)
      .map((s) => s.trim())
      .filter(Boolean);
    return speakSegments(parts.length ? parts : [clean], options);
  }

  function getStatus() {
    if (!activeSession) return { state: "idle", tag: "", index: -1 };
    return {
      state: activeSession.state,
      tag: activeSession.tag,
      index: activeSession.index
    };
  }

  // Always stop speech cleanly when leaving the page
  window.addEventListener("pagehide", stop);
  window.addEventListener("beforeunload", stop);

  window.BibleTTS = {
    isSupported: () => SUPPORTED,
    getRate,
    setRate,
    getStatus,
    speakSegments,
    speakText,
    pause,
    resume,
    stop
  };
})();
