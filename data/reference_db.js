// Phase 3: Interactive Reference Database (reference.html)
// 1. Three-Track Historical Timeline (Bible × ANE/Greco-Roman × China)
// 2. Divided Kingdom Kings × Contemporary Prophets
// 3. Complete 66 Books of the Bible (39 OT + 27 NT)
// 4. Comparative Religion Worldview Matrix

window.BIBLE_REFERENCE_DB = {
  timelines: [
    { era: "PRE", year: "約 BC 2100–1800", bible: "亞伯拉罕、以撒、雅各、約瑟下埃及（創 12–50）", world: "美索不達米亞烏爾第三王朝、古巴比倫漢摩拉比（約 BC 1750）、埃及中王國", china: "夏朝時期（二里頭文化）", link: "index.html#PRE/PRE-04" },
    { era: "EXO", year: "約 BC 1446 / 1260", bible: "摩西領以色列人出埃及、十災、西乃山立約（出～申）", world: "埃及新王國（第十八／十九王朝）、赫人帝國宗主條約時期", china: "商朝時期（盤庚遷殷約 BC 1300、甲骨文）", link: "index.html#EXO/EXO-01" },
    { era: "EXO", year: "約 BC 1400–1050", bible: "約書亞進迦南、士師循環、路得記、撒母耳（書～撒上）", world: "麥倫普塔石碑首提以色列（BC 1208）、海上民族／非利士人入侵、特洛伊戰爭傳說期", china: "商朝晚期 → 武王伐紂建西周（BC 1046）", link: "index.html#EXO/EXO-05" },
    { era: "KNG", year: "約 BC 1050–930", bible: "聯合王國：掃羅、大衛（大衛之約）、所羅門建第一聖殿", world: "腓尼基推羅海權興盛；埃及與亞述恰處短暫權力真空", china: "西周初年（周公制禮作樂、成康之治）", link: "index.html#KNG/KNG-01" },
    { era: "KNG", year: "BC 930", bible: "王國分裂：北國以色列（耶羅波安）vs 南國猶大（羅波安）", world: "埃及第 22 王朝法老示撒入侵猶大（卡納克神廟浮雕）", china: "西周中期（周穆王時期）", link: "index.html#KNG/KNG-03" },
    { era: "KNG", year: "約 BC 874–800", bible: "北國亞哈與耶洗別、以利亞迦密山對決巴力、以利沙", world: "新亞述帝國開始西擴；摩押米沙石碑、但丘石碑（提大衛家）", china: "西周晚期（共和行政 BC 841，中國確切紀年起點）", link: "index.html#KNG/KNG-04" },
    { era: "KNG", year: "BC 722", bible: "北國以色列滅亡（撒瑪利亞陷落）；阿摩司、何西阿、以賽亞、彌迦", world: "新亞述帝國撒珥根二世強制混居政策；希臘荷馬史詩時期、羅馬傳說建城（BC 753）", china: "春秋時代初期（平王東遷 BC 770 之後）", link: "index.html#KNG/KNG-05" },
    { era: "KNG", year: "BC 701", bible: "南國希西家王與以賽亞禱告，耶路撒冷奇蹟解圍", world: "亞述王西拿基立稜柱記載『困希西家如籠中鳥』", china: "春秋前期（齊桓公霸業前夕）", link: "index.html#KNG/KNG-05" },
    { era: "KNG", year: "BC 622–586", bible: "約西亞宗教改革 → 巴比倫三次擄掠 → BC 586 第一聖殿被毀（耶利米）", world: "尼尼微陷落（BC 612）、迦基米施戰役（BC 605）、新巴比倫尼布甲尼撒稱霸", china: "春秋中期（晉楚爭霸、楚莊王稱霸）", link: "index.html#KNG/KNG-06" },
    { era: "EXL", year: "BC 586–539", bible: "巴比倫被擄時期：以西結戰車異象、但以理在巴比倫宮廷", world: "新巴比倫帝國鼎盛（伊絲塔城門）；印度釋迦牟尼（約 BC 563）", china: "春秋時期（老子；孔子生於 BC 551）", link: "index.html#EXL/EXL-01" },
    { era: "EXL", year: "BC 539–430", bible: "波斯居魯士詔書 → 所羅巴伯建第二聖殿（BC 516）→ 以斯帖 → 以斯拉 → 尼希米", world: "波斯阿契美尼德帝國（祆教盛行、居魯士圓柱）、波希戰爭、雅典黃金時代", china: "春秋末期 → 戰國時代開啟（三家分晉 BC 453）", link: "index.html#EXL/EXL-04" },
    { era: "INT", year: "BC 331–250", bible: "兩約之間前期：猶太人進入希臘化世界、《七十士譯本（LXX）》翻譯", world: "亞歷山大大帝東征滅波斯、希臘化時代、埃及托勒密與敘利亞塞琉古分治", china: "戰國中期（商鞅變法後、孟子／莊子時代）", link: "index.html#INT/INT-01" },
    { era: "INT", year: "BC 167–63", bible: "安提阿哥褻瀆聖殿 → 馬加比起義（光明節）→ 哈斯摩尼王朝 → 死海古卷社群", world: "羅馬共和國擴張稱霸地中海；BC 63 龐培接管耶路撒冷", china: "西漢時期（漢文帝、漢武帝開拓絲路）", link: "index.html#INT/INT-02" },
    { era: "GOS", year: "約 BC 4–AD 30", bible: "耶穌基督誕生（大希律末年）、加利利傳道、十字架受難與復活", world: "羅馬帝國奧古斯都（Pax Romana）→ 提庇留皇帝、總督本丟彼拉多", china: "西漢末年 → 王莽新朝 → 東漢光武帝劉秀（AD 25）", link: "index.html#GOS/GOS-01" },
    { era: "ACT", year: "AD 30–67", bible: "五旬節教會誕生、AD 49 耶路撒冷會議、保羅三次宣教與書信、尼祿逼迫殉道", world: "羅馬克勞狄、尼祿皇帝（AD 64 羅馬大火嫁禍基督徒）", china: "東漢初期（漢明帝時期，佛教白馬寺傳入中國約 AD 67）", link: "index.html#ACT/ACT-02" },
    { era: "ACT", year: "AD 70–96", bible: "第二聖殿被毀、四福音完成、約翰於拔摩海島寫成《啟示錄》", world: "第一次猶太戰爭、羅馬提多毀殿（凱旋門）、豆米仙皇帝崇拜施壓", china: "東漢前期（班超出使西域、蔡倫造紙前夕）", link: "index.html#ACT/ACT-04" },
    { era: "CHU", year: "AD 135–367", bible: "猶太與基督正式分道、反擊諾斯底與馬吉安、AD 325 尼西亞會議、AD 367 確認 27 卷新約", world: "巴柯巴起義（AD 135）、AD 313 君士坦丁《米蘭敕令》合法化基督教", china: "東漢後期 → 三國兩晉（東晉時期）", link: "index.html#CHU/CHU-02" },
    { era: "CHU", year: "AD 451 / 7世紀", bible: "AD 451 迦克墩會議（神人二性）；7 世紀亞伯拉罕三大宗教歷史交會", world: "西羅馬帝國衰亡（AD 476）、拜占庭帝國；AD 622 伊斯蘭教興起", china: "南北朝 → 隋唐盛世（唐太宗貞觀時期景教傳入長安 AD 635）", link: "index.html#CHU/CHU-03" }
  ],

  kingsAndProphets: [
    { period: "BC 930–909", north: "耶羅波安一世（惡｜立但與伯特利金牛犢）", south: "羅波安（惡｜法老示撒入侵）→ 亞比央", prophets: "亞希雅、示瑪雅", highlight: "王國分裂、宗教政治化起點" },
    { period: "BC 910–870", north: "拿答 → 巴沙 → 以拉 → 心利 → 暗利（建撒瑪利亞城）", south: "亞撒（善｜早期除偶像復興）", prophets: "耶戶（先知）", highlight: "北國政變頻仍換 4 朝；南國亞撒復興" },
    { period: "BC 874–850", north: "亞哈與耶洗別（極惡｜推羅巴力成國教）→ 亞哈謝", south: "約沙法（善｜卻與亞哈聯姻）", prophets: "以利亞、米該雅", highlight: "迦密山對決巴力、摩押米沙石碑時期" },
    { period: "BC 848–814", north: "約蘭 → 耶戶（發動政變剷除巴力卻留金牛犢）", south: "約蘭 → 亞哈謝 → 亞他利雅篡位 → 約阿施（善）", prophets: "以利沙、俄巴底亞（？）", highlight: "黑方尖碑刻耶戶向亞述進貢；祭司耶何耶大復辟大衛家" },
    { period: "BC 814–740", north: "約哈斯 → 約阿施 → 耶羅波安二世（惡｜國力達頂峰卻貧富剝削嚴重）", south: "亞瑪謝 → 烏西雅／亞撒利雅（善｜晚年僭越燒香長痲瘋）", prophets: "約拿、阿摩司、何西阿", highlight: "第八世紀寫作先知興起，斥責繁榮下的社會不義" },
    { period: "BC 753–722", north: "撒迦利亞 → 沙龍 → 米拿現 → 比加轄 → 比加 → 何細亞", south: "約坦（善）→ 亞哈斯（極惡｜引亞述拜偶像）", prophets: "以賽亞、彌迦、何西阿", highlight: "BC 722 新亞述攻陷撒瑪利亞，北國以色列滅亡！" },
    { period: "BC 715–686", north: "（北國已亡，亞述遷入外邦混居成撒瑪利亞背景）", south: "希西家（大善｜拆銅蛇、開西羅亞水道、蒙解圍）", prophets: "以賽亞、彌迦", highlight: "BC 701 西拿基立圍城失敗（西拿基立稜柱）" },
    { period: "BC 686–609", north: "（亞述帝國走向崩潰）", south: "瑪拿西（極惡 55 年）→ 亞們 → 約西亞（大善｜BC 622 改革）", prophets: "西番雅、那鴻、耶利米、哈巴谷", highlight: "約西亞尋見律法書大復興，後戰死米吉多" },
    { period: "BC 609–586", north: "（新巴比倫稱霸近東）", south: "約哈斯 → 約雅敬 → 約雅斤（BC 597 被擄）→ 西底家（末王）", prophets: "耶利米、但以理（BC 605）、以西結（BC 597）", highlight: "BC 586 尼布甲尼撒摧毀第一聖殿，南國猶大滅亡！" }
  ],

  books66: [
    // 舊約 39 卷 — 摩西五經 (5)
    { num: 1, test: "OT", cat: "摩西五經", name: "創世記", abbr: "創", era: "PRE", empire: "美索不達米亞／埃及", theme: "創造秩序、墮落與原始福音、亞伯拉罕之約與列祖", startRef: "創 1:1" },
    { num: 2, test: "OT", cat: "摩西五經", name: "出埃及記", abbr: "出", era: "EXO", empire: "古埃及新王國", theme: "十災審判埃及神系、逾越節救贖、西乃立約與會幕", startRef: "出 1:1" },
    { num: 3, test: "OT", cat: "摩西五經", name: "利未記", abbr: "利", era: "EXO", empire: "西乃曠野", theme: "五祭與贖罪日代贖、聖潔神與罪人同住之道、愛人如己", startRef: "利 1:1" },
    { num: 4, test: "OT", cat: "摩西五經", name: "民數記", abbr: "民", era: "EXO", empire: "曠野漂流", theme: "不信的代價與四十載煉淨、銅蛇預表、神的信實供應", startRef: "民 1:1" },
    { num: 5, test: "OT", cat: "摩西五經", name: "申命記", abbr: "申", era: "EXO", empire: "摩押平原", theme: "進迦南前重申宗主之約、示瑪（獨一神）、祝福與咒詛", startRef: "申 1:1" },
    // 舊約 — 歷史書 (12)
    { num: 6, test: "OT", cat: "舊約歷史書", name: "約書亞記", abbr: "書", era: "EXO", empire: "迦南城邦", theme: "憑信過約旦河進應許之地、喇合歸信、示劍立約", startRef: "書 1:1" },
    { num: 7, test: "OT", cat: "舊約歷史書", name: "士師記", abbr: "士", era: "EXO", empire: "迦南／非利士", theme: "沒有王的向下墮落螺旋、巴力混合誘惑與神的忍耐拯救", startRef: "士 1:1" },
    { num: 8, test: "OT", cat: "舊約歷史書", name: "路得記", abbr: "得", era: "EXO", empire: "士師時期", theme: "黑暗時代的忠誠之愛（Hesed）、贖業者與外邦女子入彌賽亞家譜", startRef: "得 1:1" },
    { num: 9, test: "OT", cat: "舊約歷史書", name: "撒母耳記上", abbr: "撒上", era: "KNG", empire: "非利士威脅", theme: "從士師過渡到君王、掃羅失位（聽命勝於獻祭）、大衛受膏", startRef: "撒上 1:1" },
    { num: 10, test: "OT", cat: "舊約歷史書", name: "撒母耳記下", abbr: "撒下", era: "KNG", empire: "聯合王國", theme: "定都耶路撒冷、大衛之約（永遠王位）、大衛失敗與悔改", startRef: "撒下 1:1" },
    { num: 11, test: "OT", cat: "舊約歷史書", name: "列王紀上", abbr: "王上", era: "KNG", empire: "埃及／腓尼基", theme: "所羅門建殿與晚年聯姻、BC 930 王國分裂、以利亞迦密山", startRef: "王上 1:1" },
    { num: 12, test: "OT", cat: "舊約歷史書", name: "列王紀下", abbr: "王下", era: "KNG", empire: "亞述／巴比倫", theme: "以利沙、BC 722 北國亡於亞述、希西家解圍、BC 586 南國被毀", startRef: "王下 1:1" },
    { num: 13, test: "OT", cat: "舊約歷史書", name: "歷代志上", abbr: "代上", era: "EXL", empire: "波斯歸回期", theme: "為歸回餘民重寫歷史：家譜延續、大衛籌建聖殿與敬拜秩序", startRef: "代上 1:1" },
    { num: 14, test: "OT", cat: "舊約歷史書", name: "歷代志下", abbr: "代下", era: "EXL", empire: "波斯歸回期", theme: "聚焦南國大衛王朝與聖殿復興，以居魯士歸回詔書作希望結局", startRef: "代下 1:1" },
    { num: 15, test: "OT", cat: "舊約歷史書", name: "以斯拉記", abbr: "拉", era: "EXL", empire: "波斯帝國", theme: "居魯士詔書、所羅巴伯建第二聖殿、以斯拉以妥拉重建認同", startRef: "拉 1:1" },
    { num: 16, test: "OT", cat: "舊約歷史書", name: "尼希米記", abbr: "尼", era: "EXL", empire: "波斯帝國", theme: "52 天重修耶路撒冷城牆、水門前宣讀律法與全民立約復興", startRef: "尼 1:1" },
    { num: 17, test: "OT", cat: "舊約歷史書", name: "以斯帖記", abbr: "斯", era: "EXL", empire: "波斯帝國", theme: "神在幕後隱藏的護理、化解滅族危機與普珥節由來", startRef: "斯 1:1" },
    // 舊約 — 詩歌智慧書 (5)
    { num: 18, test: "OT", cat: "詩歌智慧書", name: "約伯記", abbr: "伯", era: "PRE", empire: "古代近東智慧", theme: "打破機械因果報應論，在無辜受苦中仰望創造主主權與奧秘", startRef: "伯 1:1" },
    { num: 19, test: "OT", cat: "詩歌智慧書", name: "詩篇", abbr: "詩", era: "KNG", empire: "聯合至歸回期", theme: "以色列的敬拜禱告書：讚美、哀歌、懺悔與彌賽亞君王詩", startRef: "詩 1:1" },
    { num: 20, test: "OT", cat: "詩歌智慧書", name: "箴言", abbr: "箴", era: "KNG", empire: "所羅門至希西家", theme: "敬畏耶和華是智慧開端，實踐日常秩序、言語與公義生活", startRef: "箴 1:1" },
    { num: 21, test: "OT", cat: "詩歌智慧書", name: "傳道書", abbr: "傳", era: "KNG", empire: "智慧反思", theme: "直面日光之下人生的短暫虛空（Hevel），呼召敬畏神享受當下恩賜", startRef: "傳 1:1" },
    { num: 22, test: "OT", cat: "詩歌智慧書", name: "雅歌", abbr: "歌", era: "KNG", empire: "聯合王國", theme: "頌讚神所造忠誠婚姻與愛情之美，亦常預表神與立約子民的深情", startRef: "歌 1:1" },
    // 舊約 — 大先知書 (5)
    { num: 23, test: "OT", cat: "大先知書", name: "以賽亞書", abbr: "賽", era: "KNG", empire: "亞述／巴比倫／波斯", theme: "聖潔主審判列國、受苦僕人代贖（賽 53）、居魯士歸回與新天新地", startRef: "賽 1:1" },
    { num: 24, test: "OT", cat: "大先知書", name: "耶利米書", abbr: "耶", era: "KNG", empire: "新巴比倫", theme: "破除聖殿護身符迷思、預言被擄 70 年與『寫在心版上的新約』（耶 31）", startRef: "耶 1:1" },
    { num: 25, test: "OT", cat: "大先知書", name: "耶利米哀歌", abbr: "哀", era: "EXL", empire: "巴比倫毀城", theme: "為 BC 586 耶路撒冷廢墟哀悼，卻在絕望中宣告『主的誠實極其廣大』", startRef: "哀 1:1" },
    { num: 26, test: "OT", cat: "大先知書", name: "以西結書", abbr: "結", era: "EXL", empire: "新巴比倫", theme: "帶輪子的神聖戰車寶座、賜新心新靈、枯骨復甦與終極新聖殿異象", startRef: "結 1:1" },
    { num: 27, test: "OT", cat: "大先知書", name: "但以理書", abbr: "但", era: "EXL", empire: "巴比倫／波斯", theme: "異教宮廷忠誠見證、四大帝國興衰、『駕雲人子』與死人復活", startRef: "但 1:1" },
    // 舊約 — 小先知書 (12)
    { num: 28, test: "OT", cat: "小先知書", name: "何西阿書", abbr: "何", era: "KNG", empire: "北國／亞述", theme: "以忠貞丈夫迎回背叛妻子，刻畫神對北國不離不棄的立約慈愛", startRef: "何 1:1" },
    { num: 29, test: "OT", cat: "小先知書", name: "約珥書", abbr: "珥", era: "KNG", empire: "南國猶大", theme: "從蝗災指向耶和華的日子，預言末世聖靈澆灌『凡有血氣的』", startRef: "珥 1:1" },
    { num: 30, test: "OT", cat: "小先知書", name: "阿摩司書", abbr: "摩", era: "KNG", empire: "北國繁榮期", theme: "怒斥宗教虛偽與剝削窮人：『惟願公平如大水滾滾』", startRef: "摩 1:1" },
    { num: 31, test: "OT", cat: "小先知書", name: "俄巴底亞書", abbr: "俄", era: "EXL", empire: "以東趁火打劫", theme: "舊約最短書卷：審判幸災樂禍的以東，宣告國度必歸耶和華", startRef: "俄 1:1" },
    { num: 32, test: "OT", cat: "小先知書", name: "約拿書", abbr: "拿", era: "KNG", empire: "新亞述尼尼微", theme: "諷刺狹隘民族主義：神連殘暴的敵國亞述首都尼尼微也願憐憫拯救", startRef: "拿 1:1" },
    { num: 33, test: "OT", cat: "小先知書", name: "彌迦書", abbr: "彌", era: "KNG", empire: "南國／亞述", theme: "行公義好憐憫存謙卑的心（彌 6:8），預言彌賽亞降生於伯利恆", startRef: "彌 1:1" },
    { num: 34, test: "OT", cat: "小先知書", name: "那鴻書", abbr: "鴻", era: "KNG", empire: "亞述衰亡前夕", theme: "續寫約拿書百年後：殘暴不悔改的亞述帝國尼尼微終必傾覆", startRef: "鴻 1:1" },
    { num: 35, test: "OT", cat: "小先知書", name: "哈巴谷書", abbr: "哈", era: "KNG", empire: "巴比倫崛起", theme: "質問神為何用更惡的巴比倫懲罰猶大；宣告『惟義人因信得生』", startRef: "哈 1:1" },
    { num: 36, test: "OT", cat: "小先知書", name: "西番雅書", abbr: "番", era: "KNG", empire: "約西亞改革期", theme: "耶和華大日審判列國與猶大偶像，應許神必因忠心餘民歡欣歌唱", startRef: "番 1:1" },
    { num: 37, test: "OT", cat: "小先知書", name: "哈該書", abbr: "該", era: "EXL", empire: "波斯歸回期", theme: "激勵歸回百姓不可只顧自己天花板房屋而任由聖殿荒涼", startRef: "該 1:1" },
    { num: 38, test: "OT", cat: "小先知書", name: "撒迦利亞書", abbr: "亞", era: "EXL", empire: "波斯歸回期", theme: "夜間八異象鼓勵建殿，預言謙和騎驢進城的彌賽亞君王與被扎者", startRef: "亞 1:1" },
    { num: 39, test: "OT", cat: "小先知書", name: "瑪拉基書", abbr: "瑪", era: "EXL", empire: "波斯晚期", theme: "責備敷衍獻祭與休妻背約，在等候『以利亞與立約使者』中結束舊約", startRef: "瑪 1:1" },
    // 新約 27 卷 — 四福音與使徒行傳 (5)
    { num: 40, test: "NT", cat: "四福音書", name: "馬太福音", abbr: "太", era: "GOS", empire: "羅馬帝國", theme: "向猶太人見證耶穌是應驗舊約的君王彌賽亞、登山寶訓與萬民大使命", startRef: "太 1:1" },
    { num: 41, test: "NT", cat: "四福音書", name: "馬可福音", abbr: "可", era: "GOS", empire: "羅馬帝國", theme: "寫給受苦羅馬信徒的簡明行動福音：神子以受苦僕人身分捨命作贖價", startRef: "可 1:1" },
    { num: 42, test: "NT", cat: "四福音書", name: "路加福音", abbr: "路", era: "GOS", empire: "羅馬帝國", theme: "寫給外邦知識界：歷史查考、擁抱邊緣人與外邦人的普世救主", startRef: "路 1:1" },
    { num: 43, test: "NT", cat: "四福音書", name: "約翰福音", abbr: "約", era: "GOS", empire: "羅馬帝國", theme: "太初之道（Logos）成肉身、七大神蹟與七個『我是』，信耶穌得永生", startRef: "約 1:1" },
    { num: 44, test: "NT", cat: "新約歷史書", name: "使徒行傳", abbr: "徒", era: "ACT", empire: "羅馬帝國", theme: "五旬節聖靈降臨、AD 49 耶路撒冷會議、福音從耶路撒冷傳到羅馬", startRef: "徒 1:1" },
    // 新約 — 保羅書信 (13)
    { num: 45, test: "NT", cat: "保羅書信", name: "羅馬書", abbr: "羅", era: "ACT", empire: "羅馬帝國", theme: "保羅最完整福音神學：普世罪性、因信稱義、聖靈新生命與猶太外邦合一", startRef: "羅 1:1" },
    { num: 46, test: "NT", cat: "保羅書信", name: "哥林多前書", abbr: "林前", era: "ACT", empire: "羅馬哥林多", theme: "處理教會分裂、祭偶像之物、愛的頌歌（林前 13）與身體復活鐵證（林前 15）", startRef: "林前 1:1" },
    { num: 47, test: "NT", cat: "保羅書信", name: "哥林多後書", abbr: "林後", era: "ACT", empire: "羅馬帝國", theme: "軟弱中彰顯基督剛強能力、和好職分與慈惠捐助", startRef: "林後 1:1" },
    { num: 48, test: "NT", cat: "保羅書信", name: "加拉太書", abbr: "加", era: "ACT", empire: "羅馬加拉太", theme: "力拒強迫外邦人受割禮的律法主義，捍衛唯獨恩典與聖靈自由", startRef: "加 1:1" },
    { num: 49, test: "NT", cat: "保羅書信", name: "以弗所書", abbr: "弗", era: "ACT", empire: "羅馬以弗所", theme: "基督裡拆毀猶太外邦隔牆、教會為基督身體、彼此順服與全副軍裝", startRef: "弗 1:1" },
    { num: 50, test: "NT", cat: "保羅書信", name: "腓立比書", abbr: "腓", era: "ACT", empire: "羅馬殖民城", theme: "監獄中的喜樂書信、基督虛己謙卑頌歌（腓 2:5-11）與天上國民身分", startRef: "腓 1:1" },
    { num: 51, test: "NT", cat: "保羅書信", name: "歌羅西書", abbr: "西", era: "ACT", empire: "羅馬小亞細亞", theme: "駁斥早期融合哲學與天使崇拜的異端，高舉基督超越萬有的至高主權", startRef: "西 1:1" },
    { num: 52, test: "NT", cat: "保羅書信", name: "帖撒羅尼迦前書", abbr: "帖前", era: "ACT", empire: "羅馬馬其頓", theme: "最早新約書卷之一：安慰逼迫中的教會，闡明基督再來與警醒生活", startRef: "帖前 1:1" },
    { num: 53, test: "NT", cat: "保羅書信", name: "帖撒羅尼迦後書", abbr: "帖後", era: "ACT", empire: "羅馬馬其頓", theme: "糾正誤以為主已再來而怠惰不工作的偏差，呼召站立得穩勤奮度日", startRef: "帖後 1:1" },
    { num: 54, test: "NT", cat: "保羅書信", name: "提摩太前書", abbr: "提前", era: "ACT", empire: "羅馬以弗所", theme: "教牧書信：防備異端、確立監督執事品格與教會公共敬拜秩序", startRef: "提前 1:1" },
    { num: 55, test: "NT", cat: "保羅書信", name: "提摩太後書", abbr: "提後", era: "ACT", empire: "尼祿逼迫期", theme: "保羅殉道前最後遺書：交棒福音使命，宣告聖經都是神所默示的", startRef: "提後 1:1" },
    { num: 56, test: "NT", cat: "保羅書信", name: "提多書", abbr: "多", era: "ACT", empire: "羅馬克里特", theme: "在道德鬆散文化中建立健全教會治理，以純正教義帶出美好善行", startRef: "多 1:1" },
    { num: 57, test: "NT", cat: "保羅書信", name: "腓利門書", abbr: "門", era: "ACT", empire: "羅馬奴隸制", theme: "懇請主人以『親愛的兄弟』接回逃奴阿尼西母，從內部瓦解奴隸制", startRef: "門 1:1" },
    // 新約 — 普通書信與啟示錄 (9)
    { num: 58, test: "NT", cat: "普通書信", name: "希伯來書", abbr: "來", era: "ACT", empire: "AD 70 前夕", theme: "論證基督超越天使、摩西與利未祭司體制，一次獻上成全更美新約", startRef: "來 1:1" },
    { num: 59, test: "NT", cat: "普通書信", name: "雅各書", abbr: "雅", era: "ACT", empire: "散居猶太信徒", theme: "新約智慧書：真信心必化為照顧孤兒寡婦、勒住舌頭與不偏心窮人的行動", startRef: "雅 1:1" },
    { num: 60, test: "NT", cat: "普通書信", name: "彼得前書", abbr: "彼前", era: "ACT", empire: "羅馬小亞細亞", theme: "鼓勵受社會排擠的『客旅寄居者』作君尊祭司，在苦難中以善勝惡", startRef: "彼前 1:1" },
    { num: 61, test: "NT", cat: "普通書信", name: "彼得後書", abbr: "彼後", era: "ACT", empire: "羅馬帝國", theme: "防備放縱情慾與否認主再來的假師傅，以恩典與知識長進盼望新天新地", startRef: "彼後 1:1" },
    { num: 62, test: "NT", cat: "普通書信", name: "約翰壹書", abbr: "約壹", era: "ACT", empire: "早期諾斯底張力", theme: "駁斥否認道成肉身的幻影說，宣告『神就是愛』與彼此相愛的確據", startRef: "約壹 1:1" },
    { num: 63, test: "NT", cat: "普通書信", name: "約翰貳書", abbr: "約貳", era: "ACT", empire: "小亞細亞教會", theme: "平衡真理與愛心：行在愛中，卻不接待傳播否認道成肉身假教訓者", startRef: "約貳 1:1" },
    { num: 64, test: "NT", cat: "普通書信", name: "約翰參書", abbr: "約參", era: "ACT", empire: "小亞細亞教會", theme: "稱讚熱心接待巡迴宣教士的該猶，責備專權排他的丟特腓", startRef: "約參 1:1" },
    { num: 65, test: "NT", cat: "普通書信", name: "猶大書", abbr: "猶", era: "ACT", empire: "第一世紀後期", theme: "呼召信徒為『從前一次交付聖徒的真道』竭力爭辯，抵擋濫用恩典者", startRef: "猶 1:1" },
    { num: 66, test: "NT", cat: "啟示文學", name: "啟示錄", abbr: "啟", era: "ACT", empire: "羅馬皇帝崇拜", theme: "以天啟異象安慰受壓迫教會：被殺羔羊勝過大巴比倫，開啟新天新地", startRef: "啟 1:1" }
  ],

  religionMatrix: [
    {
      system: "聖經一神觀（舊約→新約）",
      god: "獨一超越又有位格的創造主（基督教啟示為三位一體）",
      creation: "以話語無中生有、和平有序，物質受造界『甚好』",
      evil: "受造界自由意志背叛所致，邪惡絕非與神對等的永恆神祇",
      afterlife: "身體復活、終極公義審判、天降臨於地的新天新地",
      salvation: "唯靠神立約恩典、基督十字架代贖與因信稱義",
      link: "themes.html#THE/THE-01"
    },
    {
      system: "美索不達米亞多神教（巴比倫）",
      god: "眾神多變、爭權廝殺（瑪爾杜克、伊絲塔、日月星神）",
      creation: "神魔暴力交戰（斬殺海怪提阿瑪特屍體劈開天地）",
      evil: "神明喜怒無常與惡靈作祟，無絕對道德標準",
      afterlife: "幽暗塵土冥界，連英雄吉爾伽美什也難逃死亡",
      salvation: "無救贖觀；人類如奴隸透過祭品與占星討好神明求平安",
      link: "themes.html#REL/REL-01"
    },
    {
      system: "古埃及多神教",
      god: "自然神祇繁多（拉、哈比、歐西里斯），法老為活神荷魯斯",
      creation: "從原始混沌水域浮現丘陵，維繫『瑪阿特（Ma'at）』宇宙秩序",
      evil: "混沌（Isfet）威脅秩序，需靠王權與神廟祭儀壓制",
      afterlife: "亡靈書、木乃伊防腐與『秤心儀式』通往蘆葦原永生",
      salvation: "靠遵守瑪阿特秩序、咒語與神廟葬禮儀式通過冥界審判",
      link: "themes.html#REL/REL-02"
    },
    {
      system: "迦南宗教（巴力・亞舍拉）",
      god: "年長父神伊勒與暴風豐饒神巴力、母神亞舍拉、摩洛",
      creation: "自然季節生死循環（巴力與死神摩特輪流勝敗）",
      evil: "乾旱、饑荒與失序，歸咎於巴力暫敗或祭祀不周",
      afterlife: "陰間死神摩特統治的微弱幽暗存在",
      salvation: "透過農耕豐饒祭儀（甚至極端人祭）換取降雨與五穀",
      link: "themes.html#REL/REL-03"
    },
    {
      system: "波斯瑣羅亞斯德教（祆教）",
      god: "光明智慧善神阿胡拉·馬茲達（反偶像，以聖火象徵）",
      creation: "善神造美善世界，遭黑暗惡靈安格拉·曼紐滲透破壞",
      evil: "宇宙善惡二元對立，人類自由選擇決定宇宙戰局",
      afterlife: "個人渡橋審判、救世主降臨、身體復活與世界火煉更新",
      salvation: "靠『善思、善言、善行』三善道德實踐站在光明一方",
      link: "themes.html#REL/REL-04"
    },
    {
      system: "希臘古典哲學（柏拉圖・斯多亞）",
      god: "至善理型或無位格的宇宙理性（Logos）；伊比鳩魯派視神不理人間",
      creation: "物質永恆存在或由工匠神塑形，普遍輕視短暫物質肉體",
      evil: "源於無知或物質肉體的缺陷與情慾失控",
      afterlife: "柏拉圖主張靈魂不朽脫離肉體監牢；伊比鳩魯派認死後消散",
      salvation: "靠理性啟蒙、哲學沉思與道德自律克己（無代贖恩典）",
      link: "themes.html#REL/REL-05"
    },
    {
      system: "諾斯底主義（2–4 世紀異端）",
      god: "至高不可知真神 vs 低等愚昧的舊約造物神（Demiurge）",
      creation: "物質世界是邪惡牢籠，困住了人類體內的神聖火花",
      evil: "物質本身即邪惡，因此否認基督真實道成肉身受死",
      afterlife: "精英靈魂憑密碼擺脫肉體與星宿管轄，回歸純靈界",
      salvation: "靠領受少數人擁有的隱藏秘密知識（Gnosis）自救",
      link: "themes.html#REL/REL-08"
    },
    {
      system: "拉比猶太教 / 伊斯蘭教（亞伯拉罕諸教）",
      god: "嚴格獨一神（YHWH / Allah），皆不採三位一體",
      creation: "同承獨一創造主從無造有、受造界良善",
      evil: "源於人類自由意志違背神命（均不採奧古斯丁原罪遺傳說）",
      afterlife: "死人復活、末日公義審判與永恆歸宿",
      salvation: "猶太教重悔改（Teshuvah）與遵行妥拉；伊斯蘭重順服真主（五功）與真主憐憫",
      link: "index.html#CHU/CHU-04"
    }
  ]
};
