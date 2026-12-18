// Dates and times are local to Tokyo. QR numbers follow the supplied sheet in reading order.
window.events = [
  {
    id: "e01", date: "2026-12-20", time: "14:00–16:00", venue: "art",
    title: "地方 × 艺术祭：从越后妻有大地艺术祭思考地方的可能性",
    host: "原蜜", fee: "未注明", capacity: "", qr: null,
    description: "空房子开场特别分享。以越后妻有大地艺术祭为起点，一起思考艺术祭和地方之间的关系。本场在 ART FRONT GALLERY 举行。"
  },
  {
    id: "e02", date: "2026-12-20", time: "19:00–21:00", venue: "west",
    title: "雅尔达之夜：伊朗菜与新年诗歌占卜",
    host: "海月", fee: "学生 1,500 日元／社会人 2,000 日元", capacity: "", qr: null,
    description: "在冬至时节体验伊朗的雅尔达之夜。一起品尝石榴和传统料理，听古老节日的故事，翻开哈菲兹诗集，为新年做一次诗歌占卜。"
  },
  {
    id: "e03", date: "2026-12-22", time: "19:00–21:00", venue: "east",
    title: "AI 工作坊：人生设计与 AI 时代生存策略",
    host: "Simba", fee: "10 美元（约 1,700 日元）", capacity: "", qr: 1,
    description: "从「自己为什么做、下一步想去哪里」出发，用人生实验梳理一个真正想探索的方向，制定可以付诸实践的 90 天行动计划。"
  },
  {
    id: "e04", date: "2026-12-23", time: "19:00–21:00", venue: "east",
    title: "卡牌会客厅：卡牌探索 × 分享交流",
    host: "Asa", fee: "2,000 日元", capacity: "6 人", qr: 2,
    description: "围坐抽取塔罗、神卡、神谕卡或彩虹卡，用图像和直觉开启对话，分享近期的心情、困惑与发现。无需卡牌经验。"
  },
  {
    id: "e05", date: "2026-12-24", time: "13:00–16:00", venue: "east",
    title: "咖啡交流会之手冲 Workshop",
    host: "饭酱", fee: "1,500 日元", capacity: "6 人", qr: null,
    description: "从咖啡产区、品种和处理方式聊起，品鉴咖啡豆，了解冲煮原理，并使用 V60 等器具亲手冲一杯。详情海报标注至 16:00，总览标注至 15:30，结束时间请向主办方确认。"
  },
  {
    id: "e06", date: "2026-12-24", time: "18:00–20:00", venue: "east",
    title: "手工点心小茶会",
    host: "小yang", fee: "800 日元", capacity: "8 人", qr: 3,
    description: "在圣诞前夜围坐品尝手工点心与茶。菜单包括葡萄奶酥、奶油夹心饼干和布朗尼等甜点，现场还会抽送圣诞小饼干。"
  },
  {
    id: "e07", date: "2026-12-25", time: "13:00–15:30", venue: "east",
    title: "咖啡交流会之圣诞特调制作体验",
    host: "饭酱", fee: "1,700 日元", capacity: "12 人", qr: 4,
    description: "女性专场。认识咖啡特调的搭配思路，用浓缩、奶类、果汁及香料等材料调出自己的节日饮品，并交流配方。详情海报标注至 15:30，总览标注至 16:00，结束时间请向主办方确认。"
  },
  {
    id: "e08", date: "2026-12-25", time: "19:00–21:00", venue: "east",
    title: "「仗着吉他闯天涯」东京场小型音乐会",
    host: "时峥峰", fee: "500 日元", capacity: "", qr: 5,
    description: "时峥峰带着吉他和原创歌曲来到东京。沿着民谣、City Pop、Funk、Neo Soul 与 Alternative R&B 的声音，听他记录生活与旅行中的情绪。"
  },
  {
    id: "e09", date: "2026-12-26", time: "13:00–17:00", venue: "east",
    title: "年末梳理：投射图卡 Deeptalk × 自由书写",
    host: "Yi_一期一会inTokyo", fee: "2,000 日元", capacity: "7 人", qr: null,
    description: "借助图卡联想与自由书写，回顾四季里珍惜、犹豫和改变过的事。在倾听与分享之间，为新的一年留下一份愿望清单。"
  },
  {
    id: "e10", date: "2026-12-26", time: "14:00–17:00", venue: "west",
    title: "戏剧沙龙第三期：言之有戏，从开口说话，到开口成戏",
    host: "逐麦剧社", fee: "500 日元", capacity: "10 人", qr: null,
    description: "同一句台词可以有多少种说法？跟随趣味讲解、互动游戏和表演体验，试着用声音、吐字、节奏和情绪塑造人物。无需表演基础。"
  },
  {
    id: "e11", date: "2026-12-27", time: "14:00–18:00", venue: "east",
    title: "2026 年末读书颁奖大会",
    host: "扣子", fee: "500 日元", capacity: "12 人", qr: null,
    description: "选一本今年读过的书，为它自定奖项，聊聊为什么把奖颁给它。再带来一本明年想读的书，一起交换 2027 年的阅读清单。"
  },
  {
    id: "e12", date: "2026-12-27", time: "18:30–21:30", venue: "east",
    title: "手针体验 Workshop ＋ 纹身基础理论",
    host: "牧野", fee: "9,900 日元", capacity: "", qr: null,
    description: "认识手针纹身（Hand Poke）的工作方式与基础理论。通过细致的手针体验，感受图案在节奏和控制之下一点一点成形。"
  },
  {
    id: "e13", date: "2026-12-28", time: "18:00–21:00", venue: "west",
    title: "烤鸭与驴打滚派对",
    host: "张朝瀚", fee: "1,500 日元", capacity: "7 人", qr: null,
    description: "围在一起制作并享用烤鸭、驴打滚和蛋糕，也欢迎带上自己想吃的食物与大家分享。"
  },
  {
    id: "e14", date: "2026-12-28", time: "19:00–21:00", venue: "east",
    title: "《生于广岛》纪录片放映 ＋ 导演线下交流",
    host: "夏", fee: "500 日元", capacity: "", qr: null,
    description: "出生于广岛、成长于中国的导演回到出生地，以「盆太郎」居酒屋为中心，记录中日之间延续三十余年的民间情谊。影片为 2020 年日本纪录片，片长 60 分钟，中文、日语，映后与导演见面。"
  },
  {
    id: "e15", date: "2026-12-29", time: "15:00–17:00", venue: "west",
    title: "喜剧体验：梆梆！即兴游戏练习场",
    host: "眠羊", fee: "免费", capacity: "10 人", qr: 6,
    description: "面向零基础和业余爱好者的即兴喜剧练习。通过 Yes And、藏头诗、飞鸽传书等游戏接住彼此的点子，一起体验共同创作的快乐。"
  },
  {
    id: "e16", date: "2026-12-29", time: "18:30–21:00", venue: "east",
    title: "新年占卜：2027 丁未年前瞻、时代与个人的可能",
    host: "郭彧榕", fee: "1,500 日元", capacity: "", qr: 7,
    description: "从八字流年与占星出发，围绕 2027 年的年度趋势、时代变化和个人处境展开讨论，聊聊新一年可能遇见的机会与挑战。"
  },
  {
    id: "e17", date: "2026-12-30", time: "15:00–17:00", venue: "east",
    title: "分享会：脱口秀的台前幕后",
    host: "马克", fee: "500 日元", capacity: "", qr: 8,
    description: "东京华人脱口秀俱乐部「一场脱口秀」的演员马克，将分享开放麦与个人专场背后的故事，聊聊段子走上舞台前后发生了什么。"
  },
  {
    id: "e18", date: "2026-12-30", time: "18:00–20:00", venue: "east",
    title: "人类筑巢观察会：年末闲谈 ＆ 立体小房子制作 Workshop",
    host: "花椒", fee: "800 日元", capacity: "", qr: 9,
    description: "从搬家、居住与日常习惯聊起，交换属于自己的「家」的故事。用立体纸作做一座小房子，把过去、现在或想象中的家带回去。"
  },
  {
    id: "e19", date: "2026-12-31", time: "13:00–15:00", venue: "east",
    title: "摄影展分享会：触动内心的一瞬间",
    host: "十六", fee: "500 日元", capacity: "", qr: 10,
    description: "分享按下快门时的触动与念头，聊聊摄影怎样记录人与世界的关系。作品将在空房子活动期间持续展出。"
  },
  {
    id: "e20", date: "2026-12-31", time: "19:00–21:00", venue: "east",
    title: "讨论会：新的一年关于找工作的 100 件小事",
    host: "丁丁", fee: "500 日元", capacity: "", qr: null,
    description: "年末最后一晚，一起聊求职中的追问、困惑、期待与失望。在东京的冬夜，交换关于工作与下一步生活的想法。"
  },
  {
    id: "e21", date: "2027-01-01", time: "20:00–深夜", venue: "west",
    title: "放松打碟小派对",
    host: "Boo", fee: "免费", capacity: "", qr: 11,
    description: "以轻松的小型派对开启新年。欢迎带上酒水和喜欢的零食，来聊天听歌，也可以亲手试试打碟。"
  },
  {
    id: "e22", date: "2027-01-02", time: "15:00–深夜", venue: "west",
    title: "饺子流水席",
    host: "min", fee: "1,000 日元", capacity: "", qr: null,
    description: "一场简单的饺子聚会。大家一起动手包饺子，围桌吃饺子，在新年第二天边忙边聊。"
  },
  {
    id: "e23", date: "2027-01-02", time: "16:30–19:00", venue: "east",
    title: "创作者占星方法论：三岛由纪夫与创造者的内在结构",
    host: "郭彧榕", fee: "2,500 日元", capacity: "", qr: 12,
    description: "从三岛由纪夫谈起，探讨创作者的认知、审美、欲望和动力如何影响作品。借创作与神话原型分析，思考自己的创作方向与实践。"
  },
  {
    id: "e24", date: "2027-01-03", time: "15:00–19:00", venue: "west",
    title: "手帐翻翻会",
    host: "红薯 ＆ 关心studio", fee: "500 日元", capacity: "", qr: 13,
    description: "带一本自己的手帐来现场翻阅分享。日常记录、旅行手帐、拼贴创作和个人风格的素材收藏都欢迎，一起看看不同的人怎样记录生活。"
  },
  {
    id: "e25", date: "2027-01-03", time: "19:00–21:00", venue: "east",
    title: "分享会：当 AI 开始写小说",
    host: "ZH", fee: "500 日元", capacity: "", qr: null,
    description: "当 AI 角色各自拥有性格、目标和记忆，会写出怎样的故事？从创作实践聊到角色生成、情节因果、叙事细节，以及 AI 参与写作时作者怎么看待作品。"
  },
  {
    id: "e26", date: "2027-01-04", time: "16:00–21:00", venue: "west",
    title: "《DB》纪录片放映聊天躺平会",
    host: "寒粥", fee: "免费", capacity: "", qr: null,
    description: "一部关注说唱青年与北漂生活的独立电影，2026 年中国作品，片长 261 分钟。欢迎随进随出，在放映期间放松聊天。"
  },
  {
    id: "e27", date: "2027-01-05", time: "19:00–21:00", venue: "east",
    title: "あなたの名前は？新年篆刻 Workshop",
    host: "Ling Wong", fee: "2,000 日元", capacity: "5 人", qr: 14,
    description: "女性专场。从浙江青田的冻石出发，在方寸之间刻下新年的名字、愿望或祝福。提供基础篆刻指导，印石和工具已备，无需经验，作品可带回家。"
  }
];
