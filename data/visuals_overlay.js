// Overlay Layer 1: Inline SVG Visual Components (slots, matrix, timeline, scale, venn, arrows)
window.BIBLE_VISUALS = {
  "EXO-01": {
    slots: {
      label: "救贖歷史節奏公式",
      items: [
        { text: "埃及為奴苦情", sub: "出 1–2", kind: "warn" },
        { text: "YHWH 主動啟示", sub: "出 3", kind: "primary" },
        { text: "十災審判眾神", sub: "出 7–11", kind: "danger" },
        { text: "逾越節羔羊代贖", sub: "出 12", kind: "ok" },
        { text: "過紅海 → 西乃立約", sub: "出 14–20", kind: "primary" }
      ]
    },
    tabs: [
      {
        id: "matrix",
        icon: "⚖️",
        label: "十災 vs 埃及神系矩陣",
        badge: "對照表",
        type: "matrix",
        data: {
          title: "十災與古埃及核心神祇對應表（精選代表）",
          subtitle: "出埃及記 12:12 明言「要敗壞埃及一切的神」，每災皆直擊埃及人最依賴的自然神權。",
          headers: ["災難", "對應埃及神祇", "象徵領域", "神學宣告"],
          rows: [
            ["第 1 災：水變血", "哈比（Hapi）/ 庫努姆", "尼羅河生命與氾濫", "生命之源不在尼羅河神，而在耶和華"],
            ["第 2 災：青蛙", "赫克特（Heqet）", "蛙頭女神、生育繁衍", "生育祝福反成無法控制的災禍"],
            ["第 5 災：畜疫", "阿匹斯（Apis）/ 哈索爾", "神牛崇拜、農業財富", "埃及神牛無法自保，歌珊地卻蒙保全"],
            ["第 9 災：黑暗三天", "太陽神拉（Ra）", "最高主神、宇宙秩序", "熄滅埃及最高神權，預告終極審判"],
            ["第 10 災：擊殺長子", "法老（荷魯斯化身）", "王權繼承與神性血統", "法老無法保護自己的神聖繼承人；唯有羔羊之血帶來豁免"]
          ]
        }
      }
    ]
  }
};
