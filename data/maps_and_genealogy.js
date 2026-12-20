// Enhancement #1 & #2: 6 Inline SVG Biblical Maps + 3 Anti-Confusion Genealogy/Tribe Trees
// Automatically mounts onto corresponding Era Cards in window.BIBLE_VISUALS AND powers reference.html tabs!

(() => {
  const MAPS = [
    {
      id: "fertile-crescent",
      cardId: "KNG-01",
      tabLabel: "肥沃月彎地緣圖",
      tabBadge: "SVG 地圖",
      title: "「肥沃月彎夾心餅」：為何巴勒斯坦永遠是帝國必爭之地？",
      subtitle: "阿拉伯大沙漠無法行軍，所有帝國軍隊與商隊都必須沿著『埃及 ↔ 迦南沿海大道 ↔ 兩河流域』的狹窄陸橋移動。",
      waters: [
        { kind: "rect", x: 16, y: 55, w: 185, h: 135, rx: 14 },
        { kind: "path", d: "M 135 295 Q 145 245 140 190", strokeW: 3.5 },
        { kind: "path", d: "M 415 80 Q 485 125 565 220", strokeW: 2.5 },
        { kind: "path", d: "M 445 72 Q 515 110 578 215", strokeW: 2.5 },
        { kind: "rect", x: 545, y: 212, w: 78, h: 78, rx: 14 }
      ],
      waterLabels: [
        { x: 108, y: 125, text: "地中海" },
        { x: 120, y: 265, text: "尼羅河" },
        { x: 584, y: 256, text: "波斯灣" }
      ],
      regions: [
        { cx: 145, cy: 235, rx: 68, ry: 42, color: "#B45309", label: "古埃及帝國" },
        { cx: 430, cy: 85, rx: 75, ry: 34, color: "#1E3A8A", label: "亞述帝國（尼尼微）" },
        { cx: 505, cy: 175, rx: 74, ry: 36, color: "#6D28D9", label: "巴比倫 / 波斯" },
        { cx: 360, cy: 245, rx: 105, ry: 40, color: "#94A3B8", label: "阿拉伯大沙漠（無法行軍）" },
        { cx: 245, cy: 170, rx: 38, ry: 44, color: "#DC2626", label: "巴勒斯坦" }
      ],
      routes: [
        { d: "M 185 205 Q 225 185 240 145", color: "#B45309", label: "埃及北上", lx: 195, ly: 175 },
        { d: "M 375 95 Q 305 100 265 135", color: "#1E3A8A", label: "亞述/巴比倫南下", lx: 335, ly: 122 }
      ],
      points: [
        { x: 245, y: 168, num: "★", label: "耶路撒冷（陸橋咽喉）", color: "#DC2626", major: true, dy: 24 }
      ],
      stops: [
        { num: "1", color: "#DC2626", title: "巴勒斯坦＝歐亞非唯一陸橋", desc: "西臨地中海、東接阿拉伯沙漠，讓小小的以色列成為國際商道與超級帝國軍隊的必經走廊。" },
        { num: "2", color: "#B45309", title: "南方的埃及 vs 北方的亞述／巴比倫", desc: "先知書屢屢警告猶大『不要靠埃及、不要靠亞述』，正是因為夾在兩大強權間最容易陷入政治投機。" },
        { num: "3", color: "#1E3A8A", title: "為何大衛所羅門時期能稱霸？", desc: "BC 1000 前後恰好是埃及衰弱、亞述尚未崛起的『區域權力真空期』，以色列得以迅速擴張。" }
      ],
      note: "神刻意把以色列放在世界三大洲交會的十字路口，不是為了躲起來自保，而是要讓萬國看見獨一神的見證（結 5:5）。"
    },
    {
      id: "abraham-route",
      cardId: "PRE-04",
      tabLabel: "亞伯拉罕遷徙地圖",
      tabBadge: "SVG 地圖",
      title: "亞伯拉罕信心遷徙路線（吾珥 → 哈蘭 → 迦南）",
      subtitle: "全程超過 1,600 公里！沿著幼發拉底河肥沃月彎北上繞過沙漠，從月神崇拜中心走入未知的應許之地。",
      waters: [
        { kind: "rect", x: 18, y: 75, w: 170, h: 170, rx: 14 },
        { kind: "path", d: "M 390 78 Q 470 130 562 245", strokeW: 2.8 },
        { kind: "rect", x: 545, y: 235, w: 78, h: 60, rx: 12 }
      ],
      waterLabels: [
        { x: 102, y: 162, text: "地中海" },
        { x: 485, y: 140, text: "幼發拉底河" },
        { x: 584, y: 268, text: "波斯灣" }
      ],
      routes: [
        { d: "M 538 228 Q 475 140 385 84", color: "#9A3412", dashed: true, label: "沿河谷北上 ~1000km", lx: 490, ly: 175 },
        { d: "M 368 86 Q 285 102 246 172", color: "#B45309", label: "南下進迦南 ~650km", lx: 300, ly: 130 },
        { d: "M 244 190 Q 235 210 232 222", color: "#15803D" }
      ],
      points: [
        { x: 545, y: 235, num: 1, label: "吾珥（月神中心）", color: "#9A3412", dy: -14 },
        { x: 378, y: 80, num: 2, label: "哈蘭（父他拉逝世）", color: "#B45309", dy: -14 },
        { x: 245, y: 180, num: 3, label: "示劍 / 伯特利（首築壇）", color: "#15803D", anchor: "start", dx: 14, dy: 4 },
        { x: 232, y: 230, num: 4, label: "希伯崙 / 別是巴", color: "#1D4ED8", anchor: "start", dx: 14, dy: 4 }
      ],
      stops: [
        { num: 1, color: "#9A3412", title: "1. 迦勒底的吾珥（美索不達米亞南端）", desc: "當時高度繁華的城市文明與[[月神南納]]信仰中心；亞伯拉罕放棄既有安全網踏上未知。" },
        { num: 2, color: "#B45309", title: "2. 哈蘭（北敘利亞商道樞紐）", desc: "75 歲時在哈蘭再次領受創 12:1-3 三重應許（土地、後裔、萬族得福），啟程南下迦南。" },
        { num: 3, color: "#15803D", title: "3. 示劍與伯特利（迦南中部山地）", desc: "在應許之地築壇求告耶和華之名，宣告這地終將歸給他的後裔。" },
        { num: 4, color: "#1D4ED8", title: "4. 希伯崙（麥比拉洞）", desc: "亞伯拉罕唯一花錢買下的應許之地墳場，成為信心等候的見證（來 11:9-10）。" }
      ],
      note: "為何不從吾珥直接向西走直線？因為中間是致命的阿拉伯大沙漠，必須沿幼發拉底河往西北繞一大圈再南下！"
    },
    {
      id: "exodus-route",
      cardId: "EXO-04",
      tabLabel: "出埃及進迦南地圖",
      tabBadge: "SVG 地圖",
      title: "出埃及、曠野四十年與進迦南路線",
      subtitle: "原本走地中海沿岸『非利士大道』捷徑約一兩週即可抵迦南（出 13:17），神卻特意領百姓繞行西乃曠野，煉淨奴性並於西乃山立約（後自西乃山至加低斯原僅 11 天路程，卻因不信漂流 40 年）。",
      waters: [
        { kind: "rect", x: 18, y: 16, w: 295, h: 72, rx: 12 },
        { kind: "path", d: "M 135 288 Q 145 180 142 88", strokeW: 3.5 },
        { kind: "path", d: "M 215 155 L 285 268 L 315 268 L 368 155", fill: "#DBEAFE", strokeW: 2 },
        { kind: "path", d: "M 385 45 L 385 135", strokeW: 3 }
      ],
      waterLabels: [
        { x: 165, y: 54, text: "地中海" },
        { x: 118, y: 235, text: "尼羅河" },
        { x: 296, y: 254, text: "紅海（蘇伊士/亞喀巴灣）" },
        { x: 416, y: 92, text: "約旦河" }
      ],
      routes: [
        { d: "M 178 118 Q 202 135 226 165", color: "#B45309", label: "過紅海", lx: 185, ly: 158 },
        { d: "M 232 178 Q 268 215 298 218", color: "#B45309" },
        { d: "M 308 210 Q 332 165 346 142", color: "#9A3412", dashed: true, label: "40 年曠野漂流", lx: 365, ly: 195 },
        { d: "M 355 132 Q 418 130 432 95", color: "#15803D" },
        { d: "M 426 88 Q 402 82 372 82", color: "#DC2626", label: "過約旦河攻耶利哥", lx: 468, ly: 66 }
      ],
      points: [
        { x: 170, y: 112, num: 1, label: "歌珊 / 蘭塞", color: "#B45309", dy: -14 },
        { x: 230, y: 172, num: 2, label: "紅海（蘆葦海）", color: "#1D4ED8", anchor: "end", dx: -12, dy: 4 },
        { x: 302, y: 218, num: 3, label: "西乃山（立約十誡）", color: "#9A3412", dy: 20 },
        { x: 350, y: 135, num: 4, label: "加低斯巴尼亞（十二探子）", color: "#6D28D9", anchor: "end", dx: -12, dy: -8 },
        { x: 432, y: 88, num: 5, label: "摩押平原 / 尼波山", color: "#15803D", anchor: "start", dx: 12, dy: 4 },
        { x: 362, y: 82, num: 6, label: "耶利哥 / 迦南", color: "#DC2626", anchor: "end", dx: -12, dy: -10 }
      ],
      stops: [
        { num: 1, color: "#B45309", title: "1–2. 歌珊出發 → 過紅海", desc: "神刻意避開埃及重兵把守的沿海非利士大道，於紅海行神蹟徹底切斷法老追兵。" },
        { num: 3, color: "#9A3412", title: "3. 西乃山（停留約一年）", desc: "領受十誡、建立會幕與利未記獻祭系統，從一群烏合奴隸轉型為立約的『祭司國度』。" },
        { num: 4, color: "#6D28D9", title: "4. 加低斯巴尼亞（不信轉折點）", desc: "十探子報惡信導致全民在曠野漂流四十年，直到出埃及老一代過去。" },
        { num: 5, color: "#DC2626", title: "5–6. 摩押平原 → 過約旦河進耶利哥", desc: "摩西在摩押平原重申《申命記》後於尼波山遠眺應許之地；約書亞接棒抬約櫃過約旦河。" }
      ],
      note: "出埃及只花了一夜，但把埃及的奴性從百姓心裡除去，卻花了整整四十年曠野訓練。"
    },
    {
      id: "exile-return-route",
      cardId: "EXL-01",
      tabLabel: "被擄與歸回地圖",
      tabBadge: "SVG 地圖",
      title: "巴比倫三次被擄（BC 605–586）與波斯三次歸回（BC 538–445）",
      subtitle: "橫跨 1,400 公里的雙向歷史長征：從絕望的巴比倫河畔，到波斯居魯士詔書開啟的重建之路。",
      waters: [
        { kind: "rect", x: 18, y: 65, w: 165, h: 175, rx: 14 },
        { kind: "path", d: "M 365 72 Q 445 125 535 235", strokeW: 2.6 },
        { kind: "path", d: "M 410 65 Q 485 115 552 230", strokeW: 2.6 }
      ],
      waterLabels: [
        { x: 100, y: 155, text: "地中海" },
        { x: 455, y: 158, text: "兩河流域" }
      ],
      routes: [
        { d: "M 232 162 Q 335 72 478 168", color: "#DC2626", label: "被擄東遷（BC 605 / 597 / 586）", lx: 365, ly: 82 },
        { d: "M 476 184 Q 345 126 238 176", color: "#15803D", dashed: true, label: "波斯三次歸回（所羅巴伯→以斯拉→尼希米）", lx: 365, ly: 208 }
      ],
      points: [
        { x: 224, y: 172, num: 1, label: "耶路撒冷（聖殿被毀→重建）", color: "#1E3A8A", major: true, dy: 24 },
        { x: 486, y: 176, num: 2, label: "巴比倫 / 迦巴魯河", color: "#6D28D9", major: true, dy: -16 },
        { x: 582, y: 188, num: 3, label: "書珊城（波斯首都・以斯帖/尼希米）", color: "#15803D", anchor: "end", dx: 18, dy: 24 }
      ],
      stops: [
        { num: 1, color: "#DC2626", title: "三次被擄（往東）", desc: "BC 605（但以理）→ BC 597（以西結與約雅斤王）→ BC 586（聖殿被毀、全國主力被擄）。" },
        { num: 2, color: "#6D28D9", title: "巴比倫與迦巴魯河（信仰升級）", desc: "以西結看見帶輪子的寶座、但以理在宮廷見證；無聖殿下催生會堂與純粹一神信仰。" },
        { num: 3, color: "#15803D", title: "波斯書珊城 → 三次歸回（往西）", desc: "BC 538 所羅巴伯建殿 → BC 458 以斯拉重塑妥拉 → BC 445 尼希米從書珊城出發 52 天重修城牆。" }
      ],
      note: "這條北弧走廊與亞伯拉罕當年遷徙路線幾乎完全重疊——以色列歷史彷彿走了一個壯闊的『重返應許之地』大循環。"
    },
    {
      id: "jesus-ministry-map",
      cardId: "GOS-02",
      tabLabel: "耶穌事工足跡圖",
      tabBadge: "SVG 地圖",
      title: "耶穌生平與傳道核心地理（加利利 → 撒瑪利亞 → 耶路撒冷）",
      subtitle: "理解『北方加利利（農漁鄉鎮）』與『南方耶路撒冷（聖殿權力中心）』的張力，就能讀懂四福音的敘事節奏！",
      waters: [
        { kind: "rect", x: 20, y: 18, w: 185, h: 274, rx: 14 },
        { kind: "rect", x: 356, y: 58, w: 28, h: 36, rx: 12 },
        { kind: "path", d: "M 370 94 L 370 198", strokeW: 3 },
        { kind: "rect", x: 354, y: 198, w: 32, h: 78, rx: 12 }
      ],
      waterLabels: [
        { x: 112, y: 155, text: "地中海" },
        { x: 425, y: 78, text: "加利利海" },
        { x: 416, y: 242, text: "死海" }
      ],
      regions: [
        { cx: 300, cy: 76, rx: 64, ry: 34, color: "#15803D", label: "加利利（主要傳道區）" },
        { cx: 300, cy: 148, rx: 58, ry: 28, color: "#D97706", label: "撒瑪利亞（猶太人常繞道）" },
        { cx: 300, cy: 226, rx: 66, ry: 36, color: "#9F1239", label: "猶大（聖殿與受難中心）" }
      ],
      routes: [
        { d: "M 296 90 Q 332 75 352 68", color: "#15803D" },
        { d: "M 346 82 Q 305 142 308 206", color: "#9F1239", dashed: true, label: "刻意經過撒瑪利亞南下", lx: 222, ly: 152 }
      ],
      points: [
        { x: 354, y: 66, num: 2, label: "迦百農（傳道基地）", color: "#15803D", anchor: "start", dx: 14, dy: -8 },
        { x: 292, y: 92, num: 1, label: "拿撒勒（成長故鄉）", color: "#0369A1", anchor: "end", dx: -12, dy: 4 },
        { x: 312, y: 148, num: 3, label: "敘加（井旁婦人）", color: "#D97706", anchor: "start", dx: 12, dy: 4 },
        { x: 312, y: 214, num: 4, label: "耶路撒冷（受難復活）", color: "#9F1239", major: true, anchor: "end", dx: -14, dy: 4 },
        { x: 304, y: 244, num: "★", label: "伯利恆（誕生地）", color: "#6D28D9", anchor: "end", dx: -12, dy: 8 }
      ],
      stops: [
        { num: 1, color: "#0369A1", title: "1–2. 拿撒勒與迦百農（北方加利利）", desc: "耶穌在偏遠加利利長大並以漁村迦百農為基地，向農夫、漁夫與外邦交界處宣告神國福音。" },
        { num: 3, color: "#D97706", title: "3. 撒瑪利亞（打破族群高牆）", desc: "虔誠猶太人通常繞過約旦河東避開撒瑪利亞人；約 4 章耶穌刻意經過敘加，向撒瑪利亞婦人啟示自己就是彌賽亞。" },
        { num: 4, color: "#9F1239", title: "4. 耶路撒冷（決戰與十字架）", desc: "最後定意向耶路撒冷去（路 9:51），潔淨聖殿、設立新約晚餐，並在城外各各他完成代贖與復活。" }
      ],
      note: "加利利海其實是淡水湖，耶穌在湖畔呼召彼得、安得烈、雅各、約翰四位漁夫，開啟翻轉世界的門徒運動。"
    },
    {
      id: "paul-missions-map",
      cardId: "ACT-02",
      tabLabel: "保羅宣教路線圖",
      tabBadge: "SVG 地圖",
      title: "使徒保羅三次宣教旅程與羅馬之旅（AD 46–62）",
      subtitle: "沿著羅馬帝國石造大道與地中海航線，短短十餘年將福音從敘利亞安提阿一路推進到歐洲與帝國首都羅馬。",
      waters: [
        { kind: "rect", x: 18, y: 138, w: 540, h: 152, rx: 18 }
      ],
      waterLabels: [
        { x: 265, y: 255, text: "地中海（羅馬帝國和平航線）" }
      ],
      routes: [
        { d: "M 548 134 Q 478 102 412 116", color: "#15803D", label: "1st–3rd 橫跨小亞細亞", lx: 478, ly: 90 },
        { d: "M 398 118 Q 332 76 286 98", color: "#1D4ED8", label: "馬其頓呼聲→進入歐洲", lx: 342, ly: 66 },
        { d: "M 280 108 Q 262 142 254 156", color: "#1D4ED8" },
        { d: "M 538 205 Q 345 245 148 118", color: "#B91C1C", dashed: true, label: "第 4 次：上訴凱撒海難赴羅馬", lx: 345, ly: 222 }
      ],
      points: [
        { x: 556, y: 138, num: 1, label: "安提阿（宣教母會）", color: "#15803D", major: true, dy: -14 },
        { x: 404, y: 120, num: 2, label: "以弗所（駐點 3 年）", color: "#D97706", dy: 22 },
        { x: 282, y: 100, num: 3, label: "腓立比（歐洲首間教會）", color: "#1D4ED8", dy: -14 },
        { x: 252, y: 162, num: 4, label: "雅典 / 哥林多", color: "#6D28D9", anchor: "end", dx: -12, dy: 4 },
        { x: 544, y: 205, num: 5, label: "耶路撒冷 / 該撒利亞（被捕）", color: "#9A3412", anchor: "end", dx: -12, dy: 8 },
        { x: 140, y: 112, num: 6, label: "羅馬（帝國首都）", color: "#B91C1C", major: true, dy: -14 }
      ],
      stops: [
        { num: 1, color: "#15803D", title: "1. 安提阿與加拉太（第 1 次宣教）", desc: "安提阿教會差派保羅與巴拿巴前往塞浦路斯與加拉太地區，直接引爆 AD 49 耶路撒冷會議。" },
        { num: 3, color: "#1D4ED8", title: "3–4. 腓立比、雅典與哥林多（第 2 次宣教）", desc: "回應馬其頓呼聲跨越愛琴海進入歐洲，於腓立比建立歐洲首間教會、在雅典亞略巴古對話希臘哲學家。" },
        { num: 2, color: "#D97706", title: "2. 以弗所（第 3 次宣教樞紐）", desc: "在亞細亞首府以弗所講道三年，福音傳遍小亞細亞（啟示錄七教會）並寫下《哥林多前書》；同趟第三次宣教旅程隨後於馬其頓與哥林多完成《哥林多後書》與《羅馬書》。" },
        { num: 6, color: "#B91C1C", title: "5–6. 耶路撒冷被捕 → 馬爾他海難 → 羅馬", desc: "憑羅馬公民權上訴凱撒，在羅馬軟禁兩年間放膽傳道並寫下《以弗所、腓立比、歌羅西、腓利門》監獄書信。" }
      ],
      note: "保羅從不盲目漫遊，而是專挑羅馬帝國的『交通樞紐與行省大城』植堂，再讓福音自然輻射至周邊鄉鎮！"
    }
  ];

  const GENEALOGIES = [
    {
      id: "herod-dynasty",
      cardId: "INT-03",
      tabLabel: "希律四代家族樹",
      tabBadge: "防臉盲家譜",
      title: "新約四個「希律王」防臉盲家族樹（祖孫四代一次分清！）",
      subtitle: "新約聖經多次出現『希律王』，但其實橫跨祖孫四代不同統治者，看懂這張樹讀福音書與使徒行傳不再迷路。",
      tiers: [
        {
          badge: "第 1 代（祖父）",
          title: "大希律（Herod the Great｜BC 37–BC 4）",
          color: "#9F1239",
          nodes: [
            {
              name: "大希律王",
              tag: "擴建聖殿 × 殺伯利恆男嬰",
              era: "BC 37–BC 4｜統治全巴勒斯坦",
              desc: "以土買人血統，靠羅馬扶植稱王。一方面雄心擴建第二聖殿，一方面因極度多疑屠殺伯利恆兩歲以下男嬰。",
              verse: "太 2:1-16",
              highlight: true
            }
          ]
        },
        {
          badge: "第 2 代（大希律之子們）",
          title: "王國三分：猶大（後改羅馬總督）× 加利利 × 北境",
          color: "#B45309",
          nodes: [
            {
              name: "希律・安提帕（Antipas）",
              tag: "砍施洗約翰頭 × 審耶穌",
              era: "BC 4–AD 39｜加利利分封王",
              desc: "娶兄長之妻希羅底遭施洗約翰指責而將其斬首；受難日彼拉多曾把耶穌解送給他戲弄審問（耶穌稱他『那個狐狸』）。",
              verse: "可 6:14-29",
              highlight: true
            },
            {
              name: "希律・亞基老（Archelaus）",
              tag: "暴政遭羅馬撤換",
              era: "BC 4–AD 6｜猶大與撒瑪利亞",
              desc: "因殘暴被羅馬罷免，約瑟聞訊不敢回猶大而帶幼年耶穌定居拿撒勒（太 2:22）；羅馬從此派駐總督（如彼拉多）。",
              verse: "太 2:22"
            },
            {
              name: "分封王腓力（Philip）",
              tag: "興建該撒利亞腓立比",
              era: "BC 4–AD 34｜約旦河東北",
              desc: "施政相對溫和；彼得正是在他所建的『該撒利亞腓立比』宣告耶穌是基督（太 16:13）。",
              verse: "路 3:1"
            }
          ]
        },
        {
          badge: "第 3 代（孫子）",
          title: "希律・亞基帕一世（Agrippa I｜AD 41–44）",
          color: "#6D28D9",
          nodes: [
            {
              name: "亞基帕一世",
              tag: "殺使徒雅各 × 囚禁彼得",
              era: "AD 41–44｜短暫重掌全猶太王位",
              desc: "為討好猶太民心，用刀殺死十二使徒之一的雅各並抓捕彼得；後於該撒利亞受萬民高呼『這是神的聲音』不歸榮耀給神而暴斃。",
              verse: "徒 12:1-23",
              highlight: true
            }
          ]
        },
        {
          badge: "第 4 代（曾孫）",
          title: "希律・亞基帕二世（Agrippa II｜AD 50–93）",
          color: "#0369A1",
          nodes: [
            {
              name: "亞基帕二世（與百尼基）",
              tag: "聽保羅精彩申訴",
              era: "AD 50–93｜希律家族末代藩王",
              desc: "熟悉猶太律法與先知，在該撒利亞與總督非斯都一同聽保羅見證，驚呼『你想少微一勸，便叫我作基督徒嗎？』",
              verse: "徒 26:24-28",
              highlight: true
            }
          ]
        }
      ],
      tip: "四代秒記口訣：『1 代大希律殺男嬰 → 2 代安提帕砍約翰審耶穌 → 3 代亞基帕一世殺使徒雅各 → 4 代亞基帕二世聽保羅申訴』！"
    },
    {
      id: "nt-same-names",
      cardId: "GOS-04",
      tabLabel: "新約同名防呆表",
      tabBadge: "防臉盲指南",
      title: "新約最常臉盲的三大同名人物：馬利亞 × 雅各 × 約翰",
      subtitle: "第一世紀猶太社會菜市場名極度集中，一表分清福音書與書信裡同名的關鍵人物！",
      tiers: [
        {
          badge: "三個「馬利亞」",
          title: "Mary（源自舊約摩西姊姊米利暗 Miriam，當時最受歡迎女名）",
          color: "#9F1239",
          nodes: [
            {
              name: "耶穌的母親馬利亞",
              tag: "拿撒勒童女",
              desc: "憑信順服天使報喜『情願照你的話成就在我身上』，一路陪伴至十字架下與五旬節樓房禱告。",
              verse: "路 1:38",
              highlight: true
            },
            {
              name: "抹大拉的馬利亞",
              tag: "首位見證復活者",
              desc: "曾蒙耶穌趕出七個鬼而忠心資助跟隨；[[並非行淫婦人或妓女]]（歷史誤傳！），是首位遇見復活主的『使徒中的使徒』。",
              verse: "約 20:11-18",
              highlight: true
            },
            {
              name: "伯大尼的馬利亞",
              tag: "馬大與拉撒路的妹妹",
              desc: "坐在耶穌腳前聽道，並在受難前打破極貴真哪噠香膏膏抹耶穌預備安葬。",
              verse: "約 12:1-8"
            }
          ]
        },
        {
          badge: "三個「雅各」",
          title: "James / Jacob（源自以色列先祖雅各）",
          color: "#1E3A8A",
          nodes: [
            {
              name: "西庇太之子・使徒雅各",
              tag: "十二使徒・首位殉道使徒",
              desc: "使徒約翰的親哥哥，合稱『雷子』，屬耶穌最親密三人組；AD 44 遭希律亞基帕一世用刀殺害。",
              verse: "徒 12:2"
            },
            {
              name: "主的弟弟雅各（公義者）",
              tag: "耶路撒冷教會領袖・雅各書作者",
              desc: "耶穌在世時原本不信，見復活主後徹底歸信（林前 15:7），主持 AD 49 耶路撒冷會議並寫下《雅各書》。",
              verse: "徒 15:13",
              highlight: true
            },
            {
              name: "亞勒腓之子・小雅各",
              tag: "十二使徒之一",
              desc: "名列十二使徒名單中，經文記載較少，常與西庇太之子大雅各區分。",
              verse: "可 3:18"
            }
          ]
        },
        {
          badge: "三個「約翰」",
          title: "John（希伯來文 Yochanan＝耶和華有恩典）",
          color: "#0F766E",
          nodes: [
            {
              name: "施洗約翰",
              tag: "曠野先鋒（耶穌表兄）",
              desc: "身穿駱駝毛衣、在約旦河施悔改洗禮，指認耶穌是『神的羔羊』，後遭希律安提帕斬首。",
              verse: "約 1:29",
              highlight: true
            },
            {
              name: "西庇太之子・使徒約翰",
              tag: "主所愛的門徒・約翰福音/啟示錄",
              desc: "唯一壽終正寢（未早期殉道）的使徒，晚年牧養以弗所教會，於拔摩海島領受《啟示錄》。",
              verse: "啟 1:9",
              highlight: true
            },
            {
              name: "稱呼馬可的約翰",
              tag: "馬可福音作者・保羅與彼得同工",
              desc: "巴拿巴表弟，首次宣教曾中途退出引發保羅爭執，後來成熟成為彼得口譯與保羅晚年得力幫手。",
              verse: "提後 4:11"
            }
          ]
        }
      ],
      tip: "最常被冤枉的是『抹大拉的馬利亞』——聖經從未說她是妓女！寫《雅各書》的也不是使徒大雅各，而是『耶穌的弟弟雅各』。"
    },
    {
      id: "twelve-tribes",
      cardId: "PRE-05",
      tabLabel: "以色列十二支派圖",
      tabBadge: "十二支派速覽",
      title: "以色列十二支派分布、角色與關鍵人物速覽",
      subtitle: "雅各十二個兒子構成以色列民族；因利未專職祭司無分地、約瑟領長子雙份（以法蓮＋瑪拿西），分地時依然維持『十二支派』！",
      tiers: [
        {
          badge: "三大核心關鍵支派",
          title: "貫穿新舊約救贖史的最重要主角支派",
          color: "#7C4A2D",
          nodes: [
            {
              name: "猶大（Judah）",
              tag: "王室與彌賽亞支派",
              desc: "領受雅各臨終預言『圭必不離猶大』（創 49:10）；大衛王朝、南國猶大與耶穌基督皆出於此支派。",
              verse: "創 49:10",
              highlight: true
            },
            {
              name: "利未（Levi）",
              tag: "祭司與聖殿服事（無分地）",
              desc: "摩西與亞倫出身於此；因耶和華就是他們的產業，故不分整塊領土，而是散居 48 座利未城教導律法。",
              verse: "民 18:20",
              highlight: true
            },
            {
              name: "便雅憫（Benjamin）",
              tag: "勇士支派（掃羅與保羅）",
              desc: "拉結臨終所生幼子，領土緊鄰耶路撒冷並與猶大共組南國；以色列首王掃羅與使徒保羅皆為便雅憫人。",
              verse: "腓 3:5",
              highlight: true
            }
          ]
        },
        {
          badge: "約瑟雙份支派（北國霸主）",
          title: "拉結長子約瑟獲得長子雙份祝福，拆分為兩大支派",
          color: "#1E3A8A",
          nodes: [
            {
              name: "以法蓮（Ephraim）",
              tag: "北國以色列核心代名詞",
              desc: "約書亞與耶羅波安出身於此；國力強大，舊約先知書常直接用『以法蓮』代稱整個北國以色列。",
              verse: "創 48:19"
            },
            {
              name: "瑪拿西（Manasseh）",
              tag: "橫跨約旦河兩岸（東西半支派）",
              desc: "土地面積最廣闊的支派，士師基甸出身於此；因地處東北邊境，首當其衝承受亞蘭與亞述威脅。",
              verse: "書 17:1"
            }
          ]
        },
        {
          badge: "其餘八支派速記",
          title: "流便、西緬、以薩迦、西布倫、但、拿弗他利、迦得、亞設",
          color: "#0F766E",
          nodes: [
            {
              name: "流便 & 迦得",
              tag: "約旦河東牧場區",
              desc: "流便原為長子卻因亂倫失長子權；兩支派與瑪拿西半支派定居約旦河東肥沃草場。"
            },
            {
              name: "西緬 & 但",
              tag: "融入猶大 / 北遷立牛犢",
              desc: "西緬地處南端漸融入猶大；但支派北遷至以色列極北端，日後成為耶羅波安設立金牛犢之地（『從但到別是巴』即全國南北極）。"
            },
            {
              name: "西布倫、拿弗他利、以薩迦、亞設",
              tag: "北方加利利與沿海地帶",
              desc: "西布倫與拿弗他利正是耶穌日後主要傳道的加利利區，應驗賽 9:1-2『外邦人的加利利……看見了大光』！"
            }
          ]
        }
      ],
      tip: "為什麼雅各有 12 個兒子、約瑟又拆成 2 個，數起來還是 12 支派？因為：分地算 12 塊時『扣掉利未（無分地）＋ 加上以法蓮＆瑪拿西』＝ 剛好 12！"
    }
  ];

  // Export globally for reference.html hub
  window.BIBLE_MAPS = MAPS;
  window.BIBLE_GENEALOGIES = GENEALOGIES;

  // Auto-mount onto corresponding Era Cards in window.BIBLE_VISUALS
  window.BIBLE_VISUALS = window.BIBLE_VISUALS || {};

  MAPS.forEach((m) => {
    if (!m.cardId) return;
    if (!window.BIBLE_VISUALS[m.cardId]) window.BIBLE_VISUALS[m.cardId] = { tabs: [] };
    if (!window.BIBLE_VISUALS[m.cardId].tabs) window.BIBLE_VISUALS[m.cardId].tabs = [];
    window.BIBLE_VISUALS[m.cardId].tabs.push({
      id: `map-${m.id}`,
      icon: "🗺️",
      label: m.tabLabel,
      badge: m.tabBadge || "SVG 地圖",
      type: "biblemap",
      data: m
    });
  });

  GENEALOGIES.forEach((g) => {
    if (!g.cardId) return;
    if (!window.BIBLE_VISUALS[g.cardId]) window.BIBLE_VISUALS[g.cardId] = { tabs: [] };
    if (!window.BIBLE_VISUALS[g.cardId].tabs) window.BIBLE_VISUALS[g.cardId].tabs = [];
    window.BIBLE_VISUALS[g.cardId].tabs.push({
      id: `tree-${g.id}`,
      icon: "🌳",
      label: g.tabLabel,
      badge: g.tabBadge || "防臉盲家譜",
      type: "familytree",
      data: g
    });
  });
})();
