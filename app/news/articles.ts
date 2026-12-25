import type { Article } from "./catalog";

// When two posts share a date, keep the later one first. The source time order
// on 16 September was the series announcement, Part 1, then Part 2.
export const articles: Article[] = [
  {
    slug: "tgs-2026-recap", date: "2026-10-13", category: "film", cover: "film-tgs.jpg",
    sources: { bilibili: "https://www.bilibili.com/video/BV1dHp96TE3G/" },
    editions: {
      zh: {
        title: "TGS 参展回顾｜2027 年国内试玩筹备中",
        summary: "感谢每一位在东京电玩展上试玩《灰烬战线2：月之暗面》的代理人！",
        body: [
          "大家在现场提出的意见，帮我们找到了接下来要改进的地方，也让我们更有信心把这款游戏做好。",
          { video: "film-tgs.mp4", poster: "film-tgs.jpg", caption: "东京电玩展 2026 · 现场回顾" },
          "我们已经开始筹备 2027 年的国内试玩活动。具体安排会通过官方账号公布，期待和大家再见面！",
        ],
      },
    },
  },
  {
    slug: "world-lore-02", date: "2026-09-16", category: "lore", cover: "news/c108-04.webp",
    sources: { x: "https://x.com/Asharms2_Staff/status/2100168657100034337" },
    editions: {
      ja: {
        title: "世界観紹介 02｜「Neo」の名を冠する新たな故郷",
        summary: "ネオ・ロンドン、ネオ・モスクワ、ネオ・ベルリン。懐かしい街の名に、新たに「Neo」が加わった。",
        body: [
          "故郷に戻った生存者たちは、かつて街があった場所に再び都市を築いた。その名には、人々が歩んできた歴史が刻まれている。",
          "TARDISの複製品に守られ、いくつもの都市がよみがえった。だが、破局を経たこの世界で生き延びることは、今もなお容易ではない。",
          { image: "news/c108-04.webp", caption: "『アッシュアームズ2』コンセプトブックより「世界」" },
        ],
      },
      en: {
        title: "World Lore 02 — The Cities Called Neo",
        summary: "Neo-London. Neo-Moscow. Neo-Berlin. Familiar names, each with a new prefix.",
        body: [
          "When the survivors came home, they built their cities where the old ones had stood. They kept the names as a reminder of the world they had lost, adding just one word, “Neo.”",
          "Replicas of the TARDIS now shelter city after city. Even within their protection, life after the catastrophe is still a struggle.",
          { image: "news/c108-04.webp", caption: "World · From the Ash Arms 2 preview booklet" },
        ],
      },
      ko: {
        title: "세계관 소개 02｜‘네오’라는 이름의 새 고향",
        summary: "네오 런던, 네오 모스크바, 네오 베를린. 익숙한 도시 이름 앞에 ‘네오’가 붙었다.",
        body: [
          "고향으로 돌아온 생존자들은 옛 도시가 있던 자리에 새 도시를 세웠다. 인류의 지난날을 기억하기 위해 옛 이름은 그대로 남겨 두었다.",
          "복제된 TARDIS의 보호 아래 수많은 도시가 다시 일어섰다. 하지만 대재앙이 휩쓸고 간 이 세계에서 살아남는 일은 여전히 고단하다.",
          { image: "news/c108-04.webp", caption: "애쉬암즈 2 콘셉트 북 수록 자료 · 세계" },
        ],
      },
      ru: {
        title: "Мир игры 02. Города с приставкой «Нео»",
        summary: "Нео-Лондон, Нео-Москва, Нео-Берлин. К знакомым названиям прибавилось короткое «Нео».",
        body: [
          "Вернувшись на родину, выжившие построили новые города на месте прежних. В память о прошлом они сохранили старые названия.",
          "Под защитой копий TARDIS возродились бесчисленные города. Но выжить в мире, пережившем катастрофу, по-прежнему трудно.",
          { image: "news/c108-04.webp", caption: "Мир игры. Страница из буклета Ash Arms 2" },
        ],
      },
    },
  },
  {
    slug: "world-lore-01", date: "2026-09-16", category: "lore", cover: "news/c108-03.webp",
    sources: { x: "https://x.com/Asharms2_Staff/status/2100130919667704168" },
    editions: {
      ja: {
        title: "世界観紹介 01｜「City」の解体と帰郷運動",
        summary: "世紀の半ば、ついにTARDISの技術が解明された。複製品の量産によって人類の避難所は広がり、「City」はその役目を終えた。",
        body: [
          "人々は手狭になった方舟を離れ、線路を敷き、橋を架けた。故郷に帰り、自分たちの手で暮らしを立て直すために。",
          "解体されたTARDISの破片は星のように散らばり、人々の帰り道を照らした。",
          "だが、災厄はまだ終わっていなかった。",
          { image: "news/c108-03.webp", caption: "『アッシュアームズ2』コンセプトブックより「歴史」" },
        ],
      },
      en: {
        title: "World Lore 01 — The End of “City” and the Journey Home",
        summary: "By the middle of the century, humanity had learned how the TARDIS worked. With replicas rolling off production lines, people could expand their shelters. “City” had served its purpose.",
        body: [
          "People left the crowded ark. They laid tracks and built bridges, finding their way back to the places they once called home to begin rebuilding.",
          "Fragments of the dismantled TARDIS shone like scattered stars along the road home.",
          "But the calamity was far from over.",
          { image: "news/c108-03.webp", caption: "History · From the Ash Arms 2 preview booklet" },
        ],
      },
      ko: {
        title: "세계관 소개 01｜‘City’의 해체와 귀향 운동",
        summary: "세기 중반, 마침내 TARDIS의 기술이 밝혀졌다. 복제품을 양산해 피난처를 넓힐 수 있게 되면서 ‘City’는 그 역할을 다했다.",
        body: [
          "사람들은 비좁은 방주를 떠나 철길을 놓고 다리를 지었다. 고향으로 돌아가 삶의 터전을 다시 일구기 위해서였다.",
          "해체된 TARDIS의 파편은 별처럼 흩어져 사람들의 귀향길을 밝혔다.",
          "하지만 재앙은 아직 끝나지 않았다.",
          { image: "news/c108-03.webp", caption: "애쉬암즈 2 콘셉트 북 수록 자료 · 역사" },
        ],
      },
      ru: {
        title: "Мир игры 01. Конец «Сити» и возвращение домой",
        summary: "К середине века люди наконец разгадали секрет TARDIS. Серийное производство копий позволило расширить убежища. «Сити» выполнил своё предназначение.",
        body: [
          "Люди покидали тесный ковчег, прокладывали железные дороги и строили мосты. Они возвращались на родину, чтобы заново отстроить свои дома.",
          "Осколки разобранного TARDIS рассыпались, словно звёзды, освещая путь домой.",
          "Но на этом бедствия не закончились.",
          { image: "news/c108-03.webp", caption: "История. Страница из буклета Ash Arms 2" },
        ],
      },
    },
  },
  {
    slug: "world-lore", date: "2026-09-16", category: "lore", cover: "news/c108-01.webp",
    corporate: "PRODUCTS",
    sources: { x: "https://x.com/Asharms2_Staff/status/2100115942152036717" },
    editions: {
      ja: {
        title: "『アッシュアームズ2』世界観紹介を連載開始",
        summary: "コミックマーケット108で配布したコンセプトブックから、『アッシュアームズ2』の世界を少しずつご紹介します。",
        body: ["本日より順次公開します。次回もお楽しみに！", { image: "news/c108-01.webp", caption: "C108配布コンセプトブック 表紙" }],
      },
      en: {
        title: "Introducing the World of Ash Arms 2",
        summary: "Our new lore series draws on the preview booklet handed out at Comic Market 108.",
        body: ["The series starts today. Look out for the next installment!", { image: "news/c108-01.webp", caption: "Cover of the C108 preview booklet" }],
      },
      ko: {
        title: "애쉬암즈 2 세계관 소개 연재 시작",
        summary: "코믹마켓 108에서 배포한 콘셉트 북을 바탕으로 애쉬암즈 2의 세계를 소개합니다.",
        body: ["오늘부터 한 편씩 공개할 예정입니다. 다음 이야기도 기대해 주세요!", { image: "news/c108-01.webp", caption: "C108에서 배포한 콘셉트 북 표지" }],
      },
      ru: {
        title: "Знакомство с миром Ash Arms 2",
        summary: "Мы начинаем серию публикаций о мире Ash Arms 2 по материалам буклета, который раздавали на Comic Market 108.",
        body: ["Первый выпуск выходит сегодня. Следите за продолжением!", { image: "news/c108-01.webp", caption: "Обложка буклета с C108" }],
      },
    },
  },
  {
    slug: "tgs-2026", date: "2026-09-04", category: "event", cover: "news/tgs-guide.webp",
    corporate: "NEWS",
    sources: { x: "https://x.com/Asharms2_Staff/status/2095860340537839872" },
    editions: {
      ja: {
        title: "東京ゲームショウ2026｜先行試遊のご案内",
        summary: "『アッシュアームズ2』の先行試遊は9月19日から21日まで、ホール2のブース「02-C08」で実施。会期は終了しました。",
        body: [
          "試遊では2種類のランダムマップから1つを選び、2体のユニットの特性を活かしてミッションに挑戦できました。",
          { image: "news/tgs-guide.webp", caption: "東京ゲームショウ2026 試遊ガイド" },
          "公式Xをフォローして対象の投稿をリポストした方の中から、抽選で10名様に先行ビジュアルポスターをプレゼントするキャンペーンは、9月21日23時59分に応募を締め切りました。",
        ],
      },
      en: {
        title: "Tokyo Game Show 2026 — Hands-on Preview",
        summary: "The Ash Arms 2 demo ran from September 19 to 21 at booth 02-C08 in Hall 2. The event has ended.",
        body: [
          "Visitors could choose one of two randomized maps and take on a mission using the distinct abilities of two units.",
          { image: "news/tgs-guide.webp", caption: "Tokyo Game Show 2026 demo guide (Japanese)" },
          "The poster giveaway closed at 23:59 on September 21. Followers who reposted the official announcement on X were entered in a draw for ten Ash Arms 2 preview posters.",
        ],
      },
      ko: {
        title: "도쿄 게임쇼 2026｜사전 시연 안내",
        summary: "애쉬암즈 2 사전 시연은 9월 19일부터 21일까지 2홀 02-C08 부스에서 진행되었습니다. 현재는 종료되었습니다.",
        body: [
          "현장에서는 무작위로 생성된 맵 두 개 중 하나를 골라 두 유닛의 특성을 살려 임무에 도전할 수 있었습니다.",
          { image: "news/tgs-guide.webp", caption: "도쿄 게임쇼 2026 시연 안내서(일본어)" },
          "공식 X 계정을 팔로우하고 해당 게시물을 재게시한 분 중 10명을 추첨해 애쉬암즈 2 선행 공개 포스터를 증정하는 이벤트는 9월 21일 23시 59분에 마감되었습니다.",
        ],
      },
      ru: {
        title: "Tokyo Game Show 2026. Показ демоверсии",
        summary: "С 19 по 21 сентября на стенде 02-C08 в зале 2 можно было сыграть в Ash Arms 2. Выставка завершилась.",
        body: [
          "Посетители выбирали одну из двух случайно сгенерированных карт и проходили миссию, используя особенности двух боевых единиц.",
          { image: "news/tgs-guide.webp", caption: "Памятка для участников Tokyo Game Show 2026 на японском языке" },
          "Приём заявок на розыгрыш десяти постеров Ash Arms 2 закончился 21 сентября в 23:59. Для участия нужно было подписаться на официальный аккаунт в X и сделать репост объявления.",
        ],
      },
    },
  },
  {
    slug: "cm108", date: "2026-08-18", category: "event", cover: "news/c108-01.webp",
    sources: { bilibili: "https://t.bilibili.com/1237792077066010640" },
    editions: {
      zh: {
        title: "CM108 参展回顾｜概念册电子版公开",
        summary: "感谢来展位找我们的代理人。这次我们公开了完整的概念册电子版，大家可以下载留念。",
        body: [
          "第一次出海参展，我们差点因为台风耽误布展。好在全体工作人员一起赶上了进度，终于如约和大家见面。展位前人来人往，带到现场的周边也全部售罄。",
          { gallery: ["news/c108-report.webp"], caption: "查看 CM108 现场照片" },
          "概念册里收录了「City」解体后的历史、DOLLS 的设定和实机战斗画面。展开后可逐页阅读，点击图片可放大查看。",
          { gallery: Array.from({ length: 14 }, (_, i) => "news/c108-" + String(i + 1).padStart(2, "0") + ".webp"), caption: "阅读 CM108 概念册 · 全 14 页" },
          "参展期间，开发组也一直在推进试玩版的制作。期待下次见面，能让大家亲手试试！",
        ],
      },
    },
  },
  {
    slug: "c108-thanks", date: "2026-08-16", category: "event", cover: "news/c108-jp.webp",
    sources: { x: "https://x.com/Asharms2_Staff/status/2088863286469300659" },
    editions: {
      ja: {
        title: "C108｜ご来場ありがとうございました",
        summary: "コミックマーケット108でお会いできた皆さま、ありがとうございました！",
        body: ["また来月、お会いしましょう。", { image: "news/c108-jp.webp", caption: "C108会場の『アッシュアームズ2』ブース" }],
      },
      en: {
        title: "Thank You for Joining Us at C108",
        summary: "Thanks to everyone who came to see us at Comic Market 108!",
        body: ["See you again next month.", { image: "news/c108-jp.webp", caption: "The Ash Arms 2 booth at C108" }],
      },
      ko: {
        title: "C108｜부스를 찾아 주셔서 감사합니다",
        summary: "코믹마켓 108에서 만나 뵌 모든 분께 감사드립니다!",
        body: ["다음 달에 또 만나요.", { image: "news/c108-jp.webp", caption: "C108 애쉬암즈 2 부스" }],
      },
      ru: {
        title: "Спасибо всем, кто пришёл на C108!",
        summary: "Благодарим всех, кто заглянул к нам на Comic Market 108!",
        body: ["До встречи в следующем месяце!", { image: "news/c108-jp.webp", caption: "Стенд Ash Arms 2 на C108" }],
      },
    },
  },
  {
    slug: "comiday-30", date: "2026-08-07", category: "event", cover: "news/cd30-1.webp",
    sources: { bilibili: "https://t.bilibili.com/1233834346266230809" },
    editions: {
      zh: {
        title: "成都 ComiDay 30｜展位布置完成",
        summary: "准备就绪，接受代理人检阅！",
        body: [
          { image: "news/cd30-1.webp", caption: "成都 ComiDay 30 · 展位全景" },
          { image: "news/cd30-2.webp", caption: "展台前的坦克模型" },
          { image: "news/cd30-3.webp", caption: "坦克模型与角色立牌" },
          { image: "news/cd30-4.webp", caption: "布展现场" },
        ],
      },
    },
  },
  {
    slug: "qq-group", date: "2026-05-11", category: "important", cover: "news/gameplay-cn.webp",
    sources: { bilibili: "https://t.bilibili.com/1201123987055181825" },
    editions: {
      zh: {
        title: "《灰烬战线2》官方 QQ 群重新开放",
        summary: "亲爱的代理人，小艾和维修会的大家在官方群等你！",
        body: ["灰烬战线2 官方①群　1103058860"],
      },
    },
  },
  {
    slug: "gameplay-faq", date: "2026-04-18", category: "dev", cover: "news/c108-02.webp",
    sources: { bilibili: "https://t.bilibili.com/1192528580663312391" },
    editions: {
      zh: {
        title: "实机演示 FAQ 与开发组招聘信息",
        summary: "公开实机演示后，代理人们问得最多的是怎么玩、和一代有什么关联。这次由开发组来回答。",
        body: [
          { heading: "小队如何作战？" },
          "我们希望玩家能同时操控多种武器，打出机娘的火力优势。按这期问答公开的设计，四名玩家可以组成小队，一边应对成群的敌人，一边配合完成任务。",
          { heading: "故事发生在什么时候？" },
          "故事延续一代的世界观，时间来到数十年后，大致对应现实中的冷战时期。至于哪些老面孔会再登场，暂时保密。",
          { gallery: ["news/faq.webp"], caption: "阅读开发组完整问答 · 2026 年 4 月版" },
          { heading: "开发组招聘" },
          "本期公布的岗位包括 3D 动画设计师、地图 TA／地编（PCG）和多人联机服务器战斗核心程序员。工作地点为成都锦江区，招聘邮箱为 hr@asharms.com。以下为发帖时的岗位说明。",
          { gallery: ["news/recruitment.webp"], caption: "查看 4 月 18 日公布的岗位详情" },
        ],
      },
    },
  },
  {
    slug: "gameplay-reveal", date: "2026-04-01", category: "film", cover: "film-gameplay.jpg",
    corporate: "PRODUCTS",
    sources: {
      bilibili: "https://www.bilibili.com/video/BV1fT9LB3EAW/",
      x: "https://x.com/Asharms2_Staff/status/2039299900547162321",
    },
    editions: {
      zh: {
        title: "《灰烬战线2：月之暗面》游戏实机演示",
        summary: "漆黑的月壤中，疯狂的真理凝视着哀鸣的星空。代理人，请指引铁幕之下的我们。",
        cover: "news/gameplay-cn.webp",
        body: [
          { video: "film-gameplay.mp4", poster: "news/gameplay-cn.webp", caption: "实机演示 · 中文版" },
          "哔哩哔哩原帖收录中文、日文两版演示。EMBERS STUDIO 与 GOBLIN CAVE 的开发组招聘信息也会在官方账号公布。",
        ],
      },
      ja: {
        title: "『アッシュアームズ2』ゲームプレイ映像公開",
        summary: "4月1日の発表ですが、エイプリルフールの冗談ではありません。",
        body: [{ href: "https://youtu.be/hmkxSP4zjvY", label: "YouTubeでHD版を見る" }],
      },
      en: {
        title: "Ash Arms 2 Gameplay Reveal",
        summary: "We know it’s April 1, but this is no April Fools’ joke.",
        body: [{ href: "https://youtu.be/hmkxSP4zjvY", label: "Watch the HD version on YouTube" }],
      },
      ko: {
        title: "애쉬암즈 2 게임플레이 영상 공개",
        summary: "4월 1일에 공개하지만 만우절 농담이 아닙니다.",
        body: [{ href: "https://youtu.be/hmkxSP4zjvY", label: "YouTube에서 HD 영상 보기" }],
      },
      ru: {
        title: "Первый показ игрового процесса Ash Arms 2",
        summary: "Сегодня 1 апреля, но это не розыгрыш.",
        body: [{ href: "https://youtu.be/hmkxSP4zjvY", label: "Смотреть в HD на YouTube" }],
      },
    },
  },
];
