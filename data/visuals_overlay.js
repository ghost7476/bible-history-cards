// Overlay Layer 1: Inline SVG Visual Components (slots, matrix, timeline, scale, venn, arrows)
window.BIBLE_VISUALS = {
  "PRE-01": {
    slots: {
      label: "創世記第一章六日對稱結構",
      hint: "前 3 日開闢空間 → 後 3 日充滿居民 → 第 7 日安息登基",
      blocks: [
        { text: "Day 1 光暗 ↔ Day 4 日月星", role: "時間與光照", kind: "core" },
        { text: "Day 2 天海 ↔ Day 5 飛鳥魚", role: "天空與海洋", kind: "sub" },
        { text: "Day 3 旱地 ↔ Day 6 走獸與人", role: "大地與管家", kind: "ok" },
        { text: "Day 7 安息日", role: "宇宙聖殿落成", kind: "accent" }
      ]
    },
    tabs: [
      {
        id: "matrix",
        icon: "⚖️",
        label: "創世記 vs 巴比倫神話矩陣",
        badge: "跨宗教對照",
        type: "matrix",
        data: {
          title: "創世記 1 章 vs 巴比倫《埃努瑪·埃利什（Enuma Elish）》對照矩陣",
          subtitle: "古代以色列人與巴比倫人使用相似的宇宙意象（深淵、穹蒼），卻給出截然相反的神觀與人觀。",
          headers: ["對照維度", "巴比倫創世史詩", "創世記第一章", "神學翻轉核心", "對人類價值的意義"],
          rows: [
            {
              group: "神觀",
              groupType: "g1",
              ending: "多神暴力廝殺",
              rule: "瑪爾杜克斬殺原始海怪提阿瑪特，用屍體劈開天地",
              after: "獨一神[[以話語和平造世]]，無任何對手",
              zh: "宇宙根基是良善與秩序，不是暴力與衝突"
            },
            {
              group: "天體",
              groupType: "g2",
              ending: "日月星皆為神祇",
              rule: "太陽神沙瑪什、月神南納主宰命運與占星",
              after: "降格為[[「大光、小光」]]（創 1:16）",
              zh: "徹底破除星象宿命論與自然神崇拜"
            },
            {
              group: "人類定位",
              groupType: "ex",
              isException: true,
              ending: "眾神的苦力奴隸",
              rule: "用反叛神明的血造人，只為替懶惰眾神耕種供奉",
              after: "按[[神形像（Imago Dei）]]受造的尊貴管家",
              zh: "全體男女皆具王室尊嚴，工作是受託治理而非奴役"
            },
            {
              group: "安息日",
              groupType: "g3",
              ending: "眾神享樂休息",
              rule: "巴比倫建立瑪爾杜克神廟，由奴隸人類供養神明",
              after: "第七日[[神賜福安息]]並邀人共享",
              zh: "整個宇宙是神與人同住的聖殿"
            }
          ],
          exceptionNote: "創世記刻意在被擄巴比倫或古代近東語境下，用『反神話（Anti-myth）』手法重新定義宇宙與人的價值。"
        }
      }
    ]
  },

  "EXO-01": {
    slots: {
      label: "救贖歷史節奏公式（出埃及母題）",
      hint: "先有恩典拯救，才有律法回應",
      blocks: [
        { text: "埃及為奴苦情", role: "出 1–2", kind: "warn" },
        { text: "YHWH 主動啟示", role: "出 3", kind: "core" },
        { text: "十災審判眾神", role: "出 7–11", kind: "danger" },
        { text: "逾越節羔羊代贖", role: "出 12", kind: "ok" },
        { text: "過紅海 → 西乃立約", role: "出 14–20", kind: "accent" }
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
          headers: ["災難", "對應埃及神祇", "掌管領域", "聖經神學宣告", "歷史與屬靈意義"],
          rows: [
            {
              group: "第 1 災",
              groupType: "g1",
              ending: "水變血",
              rule: "尼羅河神哈比（Hapi）/ 庫努姆",
              after: "[[尼羅河生命動脈]]反成死亡血水",
              zh: "生命之源不在尼羅河神，而在耶和華手中"
            },
            {
              group: "第 2 災",
              groupType: "g2",
              ending: "青蛙之災",
              rule: "蛙頭女神赫克特（Heqet）",
              after: "生育繁衍之神反成[[失控災禍]]",
              zh: "人所倚靠的豐饒偶像無法帶來真正祝福"
            },
            {
              group: "第 5 災",
              groupType: "g3",
              ending: "牲畜瘟疫",
              rule: "神牛阿匹斯（Apis）/ 哈索爾",
              after: "埃及神牛倒斃，[[歌珊地]]卻蒙保全",
              zh: "顯明分別與揀選，非單純自然流行病"
            },
            {
              group: "第 9 災",
              groupType: "ex",
              isException: true,
              ending: "黑暗三天",
              rule: "最高神太陽神拉（Ra）",
              after: "直接[[熄滅最高神權]]的光明與秩序",
              zh: "預告埃及神系秩序（Ma'at）全面瓦解"
            },
            {
              group: "第 10 災",
              groupType: "ex",
              isException: true,
              ending: "擊殺長子",
              rule: "法老（活神荷魯斯化身）",
              after: "法老無力保護神聖繼承人；唯[[羔羊之血]]豁免",
              zh: "確立逾越節代贖原型，開啟出埃及救贖"
            }
          ],
          exceptionNote: "第 9 與第 10 災直接指向古埃及神權金字塔頂端：最高神太陽神拉（Ra）與身為活神的法老王朝。"
        }
      }
    ]
  },

  "EXL-04": {
    slots: {
      label: "被擄後信仰轉型與神學界線",
      hint: "歷史接觸波斯文化，但堅守獨一神主權",
      blocks: [
        { text: "巴比倫亡國被擄", role: "BC 586", kind: "warn" },
        { text: "波斯居魯士詔書", role: "BC 539 宗教寬容", kind: "ok" },
        { text: "接觸波斯祆教", role: "道德・末世共鳴", kind: "sub" },
        { text: "賽 45:7 劃清界線", role: "造光又造暗・拒二元論", kind: "core" }
      ]
    },
    tabs: [
      {
        id: "scale",
        icon: "🎚️",
        label: "帝國宗教寬容度光譜",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "五大古代帝國對猶太信仰的寬容度光譜",
          subtitle: "從高度自治寬容到強迫同化滅教，一次看懂為何不同帝國下猶太人的反應截然不同。",
          leftLabel: "高度宗教寬容與自治",
          midLabel: "有條件容忍（重秩序）",
          rightLabel: "強迫同化／宗教滅絕",
          scenePrefix: "歷史實例",
          steps: [
            {
              shortLabel: "波斯帝國",
              levelTag: "最高寬容",
              color: "#15803D",
              jp: "[[波斯阿契美尼德帝國]]（居魯士、大流士）",
              zh: "奉行尊重地方信仰政策，不僅准許猶太人歸回，更由國庫資助重建耶路撒冷第二聖殿。",
              scene: "BC 539 居魯士圓柱與以斯拉記 1 章歸回詔書"
            },
            {
              shortLabel: "羅馬早期",
              levelTag: "合法豁免",
              color: "#0369A1",
              jp: "[[羅馬帝國前期]]（猶太教享 Religio Licita 合法地位）",
              zh: "只要按時納稅並為皇帝禱告，猶太人獲豁免免拜皇帝像；但起義叛亂或基督徒拒絕焚香則遭嚴厲鎮壓。",
              scene: "大希律擴建聖殿；但 AD 70 鎮壓起義毀聖殿"
            },
            {
              shortLabel: "巴比倫",
              levelTag: "擄掠遷徙",
              color: "#D97706",
              jp: "[[新巴比倫帝國]]（尼布甲尼撒二世）",
              zh: "摧毀耶路撒冷聖殿並擄走王室菁英，但允許被擄猶太人在巴比倫聚居保留身分與會堂雛形。",
              scene: "BC 586 聖殿被毀；以西結與但以理在巴比倫聚居"
            },
            {
              shortLabel: "亞述帝國",
              levelTag: "強制混居",
              color: "#EA580C",
              jp: "[[新亞述帝國]]（撒縵以色五世、撒珥根二世）",
              zh: "刻意打散被征服民族、強制跨區混居通婚以消滅民族與宗教認同（導致北國十支派同化）。",
              scene: "BC 722 北國以色列滅亡與撒瑪利亞混居"
            },
            {
              shortLabel: "塞琉古王朝",
              levelTag: "強迫滅教",
              color: "#DC2626",
              jp: "[[希臘化塞琉古王朝]]（安提阿哥四世）",
              zh: "明令禁止割禮與安息日、焚毀妥拉，並在耶路撒冷聖殿立宙斯像獻豬，直接引爆馬加比起義。",
              scene: "BC 167 褻瀆聖殿與馬加比起義（光明節由來）"
            }
          ]
        }
      }
    ]
  },

  "INT-04": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "法利賽 vs 撒都該韋恩圖",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "第一世紀猶太教兩大核心派別：法利賽人 vs 撒都該人",
          subtitle: "讀福音書與使徒行傳時，分清兩派的『共同點』與『死對頭分歧』，瞬間看懂耶穌與保羅的辯論現場！",
          left: {
            symbol: "法利賽",
            label: "民間會堂派",
            sub: "重口傳律法・信復活",
            zoneTitle: "法利賽派獨有特徵",
            items: [
              {
                jp: "接受[[全部舊約（律法＋先知＋著作）]]與[[口傳妥拉]]",
                zh: "重視把聖殿潔淨標準延伸到平民日常生活中。",
                bad: "誤以為法利賽人全都是虛偽反派（其實多數是敬虔的民間教師，如尼哥底母、迦瑪列）"
              },
              {
                jp: "堅信[[死人復活、末世審判、天使與靈界]]",
                zh: "保羅在公會受審時高喊『我是法利賽人，是為死人復活受審』，立刻讓兩派內鬨（徒 23:6）。"
              },
              {
                jp: "AD 70 聖殿被毀後[[存續並演變為拉比猶太教]]",
                zh: "因信仰重心在會堂與經典而非單靠聖殿獻祭，得以度過亡國危機。"
              }
            ]
          },
          overlap: {
            label: "共同交集",
            sub: "同屬猶太公會",
            zoneTitle: "兩派共同點",
            items: [
              {
                jp: "同為[[耶路撒冷猶太公會（Sanhedrin）]]核心成員",
                zh: "在面對威脅既定宗教秩序的耶穌時，曾短暫聯手質詢與控告。",
                tip: "馬太福音 22 章出現兩派輪番設陷阱提問（納稅問題 → 復活問題），就是因為兩派神學立場完全不同！"
              },
              {
                jp: "同奉[[獨一真神耶和華]]與[[摩西五經]]為根基",
                zh: "皆嚴守割禮、安息日與潔淨飲食規範，反對外邦偶像崇拜。"
              }
            ]
          },
          right: {
            symbol: "撒都該",
            label: "聖殿貴族派",
            sub: "唯五經・否認復活",
            zoneTitle: "撒都該派獨有特徵",
            items: [
              {
                jp: "只承認[[摩西五經]]最高權威，[[拒絕口傳傳統]]",
                zh: "認為五經沒有明文記載復活與天使，故一概否認（太 22:23）。",
                bad: "把撒都該人跟法利賽人混為一談——兩派在公會裡其實常針鋒相對"
              },
              {
                jp: "掌控[[大祭司職位與聖殿經濟]]，政治上親羅馬",
                zh: "害怕彌賽亞起義招來羅馬軍隊摧毀聖殿，因此極力主張處死耶穌（約 11:48）。"
              },
              {
                jp: "AD 70 聖殿被毀後[[迅速消失於歷史]]",
                zh: "失去聖殿與大祭司體系後，再無存在的制度基礎。"
              }
            ]
          }
        }
      }
    ]
  },

  "ACT-04": {
    tabs: [
      {
        id: "timeline",
        icon: "⏱️",
        label: "第一世紀羅馬 × 教會時間軸",
        badge: "時間軸",
        type: "timeline",
        data: {
          title: "第一世紀羅馬政權壓力 × 初期教會關鍵轉折軸（AD 30–100）",
          subtitle: "對照羅馬皇帝統治與猶太戰爭，看懂保羅殉道、聖殿被毀與約翰寫啟示錄的歷史坐標。",
          tracks: [
            {
              tag: "羅馬政權軌",
              nuance: "從寬容宣教環境 → 尼祿地方逼迫 → AD 70 毀殿 → 豆米仙皇帝崇拜施壓",
              color: "#B91C1C",
              startLabel: "AD 30",
              endLabel: "AD 100",
              nowX: 350,
              nowLabel: "AD 70 聖殿被毀",
              band: { x1: 270, x2: 520, label: "逼迫與皇帝崇拜升溫期" },
              points: [
                { x: 280, label: "AD 64 尼祿逼迫" },
                { x: 505, label: "AD 95 豆米仙時期", below: true }
              ],
              jp: "羅馬和平（Pax Romana）初期助長福音傳播，但隨著[[皇帝崇拜]]成為政治忠誠指標，衝突全面爆發。",
              zh: "提多於 AD 70 攻陷耶路撒冷並毀壞第二聖殿，羅馬凱旋門至今仍刻有搬運聖殿金燈台的浮雕。"
            },
            {
              tag: "初期教會軌",
              nuance: "五旬節擴張 → 保羅書信與殉道 → 教會脫離聖殿框架 → 啟示錄堅固信心",
              color: "#0369A1",
              startLabel: "AD 30",
              endLabel: "AD 100",
              nowX: 350,
              nowLabel: "AD 70 分水嶺",
              band: { x1: 80, x2: 280, label: "保羅宣教與書信黃金期" },
              arrow: { x1: 360, x2: 500, label: "小亞細亞教會受壓" },
              points: [
                { x: 90, label: "AD 30 五旬節" },
                { x: 295, label: "AD 67 彼得保羅殉道", below: true },
                { x: 510, label: "AD 95 拔摩海島啟示錄" }
              ],
              jp: "約翰被放逐拔摩海島，寫信給[[小亞細亞七間教會]]，宣告[[羔羊的國度必勝過巴比倫（羅馬）]]。",
              zh: "AD 70 後猶太教轉入拉比會堂傳統，基督教則全面發展成跨族群的普世教會。"
            }
          ]
        }
      }
    ]
  },

  "EXO-05": {
    slots: {
      label: "士師記「向下螺旋」歷史循環公式",
      hint: "每一輪都比前一輪更深墮落，凸顯沒有神作王的悲劇",
      blocks: [
        { text: "行惡拜巴力", role: "背約混合", kind: "danger" },
        { text: "被交外邦欺壓", role: "立約管教", kind: "warn" },
        { text: "痛苦哀求神", role: "呼求拯救", kind: "sub" },
        { text: "興起士師拯救", role: "恩典介入", kind: "ok" },
        { text: "太平後再度更深墮落", role: "螺旋下墜", kind: "danger" }
      ]
    }
  },

  "KNG-03": {
    tabs: [
      {
        id: "matrix",
        icon: "⚖️",
        label: "北國以色列 vs 南國猶大矩陣",
        badge: "南北國對照",
        type: "matrix",
        data: {
          title: "分裂王國（BC 930 起）：北國以色列 vs 南國猶大一表看懂",
          subtitle: "讀列王紀與先知書最常迷路的痛點，先看懂南北國差異就打通一半舊約！",
          headers: ["比較項目", "北國以色列", "南國猶大", "關鍵差異", "歷史結局"],
          rows: [
            { group: "支派與首都", groupType: "g1", ending: "10 支派／撒瑪利亞", rule: "2 支派（猶大＋便雅憫）／耶路撒冷", after: "南國保有[[耶路撒冷聖殿]]", zh: "北國面積與人口較大，但失去合法敬拜中心" },
            { group: "王朝穩定度", groupType: "ex", isException: true, ending: "19 王／9 個王朝（政變頻仍）", rule: "20 王／始終守[[大衛單一王朝]]", after: "北國無一好王；南國有 8 位好王", zh: "大衛之約保守南國王統不中斷" },
            { group: "代表先知", groupType: "g2", ending: "以利亞、以利沙、阿摩司、何西阿", rule: "以賽亞、彌迦、耶利米、西番雅", after: "先知為[[立約檢察官]]", zh: "讀先知書務必先確認對象是北國還是南國" },
            { group: "亡國帝國", groupType: "g3", ending: "BC 722 亡於[[新亞述]]", rule: "BC 586 亡於[[新巴比倫]]", after: "南國比北國多存續 136 年", zh: "亞述採強制混居；巴比倫毀殿擄人後 70 年歸回" }
          ],
          exceptionNote: "口訣記憶：『北國十支派、金牛犢、BC 722 亡亞述』；『南國大衛家、守聖殿、BC 586 亡巴比倫』。"
        }
      }
    ]
  },

  "KNG-05": {
    tabs: [
      {
        id: "timeline",
        icon: "⏱️",
        label: "亞述與巴比倫雙亡國時間軸",
        badge: "時間軸",
        type: "timeline",
        data: {
          title: "從北國滅亡（BC 722）到南國滅亡（BC 586）關鍵霸權更迭軸",
          subtitle: "對照亞述與巴比倫霸權交替，秒懂希西家解圍、約西亞改革與被擄歸回的時間差。",
          tracks: [
            {
              tag: "兩國命運軌",
              nuance: "BC 722 北國陷落 → BC 701 耶路撒冷解圍 → BC 586 南國聖殿被毀",
              color: "#1E3A8A",
              startLabel: "BC 750",
              endLabel: "BC 530",
              nowX: 250,
              nowLabel: "BC 701 希西家解圍",
              band: { x1: 140, x2: 430, label: "亞述轉巴比倫霸權期（136 年緩衝）" },
              points: [
                { x: 140, label: "BC 722 亞述滅北國" },
                { x: 350, label: "BC 622 約西亞改革", below: true },
                { x: 430, label: "BC 586 巴比倫滅南國" },
                { x: 520, label: "BC 539 波斯歸回" }
              ],
              jp: "北國覆滅後，南國獲得 [[136 年]] 的悔改緩衝期，最終仍因背道遭巴比倫三次被擄。",
              zh: "BC 539 波斯居魯士滅巴比倫，開啟猶大歸回重建第二聖殿。"
            }
          ]
        }
      }
    ]
  },

  "GOS-01": {
    tabs: [
      {
        id: "matrix",
        icon: "⚖️",
        label: "四福音書四重視角矩陣",
        badge: "四福音對照",
        type: "matrix",
        data: {
          title: "四福音書受眾、主題與基督畫像對照表",
          subtitle: "四卷福音書不是重複抄寫，而是從四個鏡頭立體呈現耶穌基督的身分與使命。",
          headers: ["書卷", "主要受眾", "耶穌核心畫像", "代表開場／特色", "核心神學焦點"],
          rows: [
            { group: "馬太福音", groupType: "g1", ending: "猶太讀者", rule: "[[應許的君王彌賽亞]]", after: "從亞伯拉罕與大衛家譜開場，大量引用舊約應驗", zh: "耶穌成全摩西律法與先知預言（五大講論）" },
            { group: "馬可福音", groupType: "g2", ending: "羅馬受苦信徒", rule: "[[受苦的忠心僕人]]", after: "篇幅最精煉、節奏明快（反覆用『立刻』）", zh: "強調門徒背起十字架跟隨受苦彌賽亞" },
            { group: "路加福音", groupType: "g3", ending: "希臘外邦知識分子", rule: "[[普世救主與完全人子]]", after: "古典史學序言，與《使徒行傳》成上下冊", zh: "極度關懷婦女、窮人、稅吏、撒瑪利亞人與外邦人" },
            { group: "約翰福音", groupType: "ex", isException: true, ending: "普世眾教會", rule: "[[太初永恆的神子（Logos）]]", after: "逾 90% 獨特內容；七大神蹟＋七個『我是』", zh: "道成肉身顯明父神榮耀，信祂即得永生" }
          ],
          exceptionNote: "馬太、馬可、路加稱『符類福音（Synoptic Gospels）』；約翰福音成書較晚，著重補完深層基督論與長篇對話。"
        }
      }
    ]
  },

  "CHU-03": {
    slots: {
      label: "早期教會四大公會議正統護欄",
      hint: "回應異端挑戰，確立歷代天主教・東正教・更正教共同信經",
      blocks: [
        { text: "AD 325 尼西亞", role: "子與父同質（反亞流）", kind: "core" },
        { text: "AD 381 君士坦丁堡", role: "聖靈完全神性（三位一體）", kind: "ok" },
        { text: "AD 431 以弗所", role: "基督一位格（反分裂二位）", kind: "sub" },
        { text: "AD 451 迦克墩", role: "神人二性四不界線", kind: "accent" }
      ]
    }
  },

  "CHU-04": {
    tabs: [
      {
        id: "matrix",
        icon: "⚖️",
        label: "亞伯拉罕三大宗教比較矩陣",
        badge: "跨宗教對照",
        type: "matrix",
        data: {
          title: "猶太教 × 基督教 × 伊斯蘭教：歷史交集與核心神學分歧",
          subtitle: "客觀呈現三大亞伯拉罕一神信仰的共同源流與不可化約的核心差異。",
          headers: ["對照維度", "猶太教", "基督教", "伊斯蘭教", "歷史與神學觀察"],
          rows: [
            { group: "神觀", groupType: "g1", ending: "絕對獨一神（YHWH）", rule: "獨一神・[[三位一體]]（父子聖靈）", after: "絕對獨一真主（Allah / Tawhid）", zh: "三教皆為倫理一神論、反對偶像崇拜" },
            { group: "核心經典", groupType: "g2", ending: "希伯來聖經（塔納赫）＋塔木德", rule: "新舊約聖經（66／73 卷）", after: "《古蘭經》＋聖訓（Hadith）", zh: "同尊亞伯拉罕、摩西、大衛等歷史先知" },
            { group: "耶穌定位", groupType: "ex", isException: true, ending: "第一世紀猶太教師（非彌賽亞）", rule: "[[道成肉身的神子、彌賽亞與救主]]", after: "童女所生之偉大先知爾撒（[[否認神性與十架受死]]）", zh: "『耶穌是誰』是三教最核心的神學分水嶺" },
            { group: "救贖途徑", groupType: "g3", ending: "悔改、禱告、慈善與遵行妥拉", rule: "[[基督十字架代贖與因信稱義]]", after: "順服真主旨意（五功）與真主憐憫", zh: "三者對罪觀與人神和好機制截然不同" }
          ],
          exceptionNote: "成熟的跨宗教素養在於『既肯定同源歷史與倫理善意，也清楚尊重彼此不可模糊的核心教義差異』。"
        }
      }
    ]
  }
};
