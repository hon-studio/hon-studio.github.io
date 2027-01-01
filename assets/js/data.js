/*
  H:ON 사이트 데이터 — 여기만 고치면 홈과 상세 페이지에 함께 반영돼요.

  새 프로젝트 추가
  1) PROJECTS 배열에 항목을 하나 넣어요. (아래 항목을 복사해서 고치면 쉬워요)
  2) 상세 페이지 파일을 만들려면 폴더에서 `빌드하기.bat`을 실행해요. (아이디.html 이 생겨요)
     빌드를 안 해도 홈과 project.html?id=아이디 는 바로 보여요.

  필드
  - id: 주소에 쓰여요 (아이디.html). 영어 소문자와 하이픈만.
  - type: "game" 또는 "software" — 홈의 Games / AI & Software 칸이 나뉘어요.
  - status: STATUS 목록의 키 하나 — 실제 상태로만.
  - visible: false면 사이트 어디에도 나오지 않아요. (데이터는 남겨 둠)
  - links: 주소가 생기면 null 대신 "https://..."를 넣으세요. null이면 "준비 중"으로 보여요.
  - 확정되지 않은 출시일·다운로드 수·사용자 수·진행률은 넣지 마세요.
  - 화면에 보이는 문구는 { ko: "...", en: "..." } 형태로 넣어요.
*/
var HON = window.HON = window.HON || {};

HON.SITE = "https://hon-studio.github.io/"; // 지금 실제 주소 (주소를 옮기면 여기만 바꾸고 빌드하세요)
HON.GITHUB = null; // null로 두면 사이트에서 깃허브 링크가 모두 사라져요

HON.STATUS = {
  live:     { ko: "출시",         en: "Released" },
  prep:     { ko: "출시 준비 중", en: "Preparing release" },
  dev:      { ko: "개발 중",      en: "In development" },
  early:    { ko: "개발 초기",    en: "Early development" },
  internal: { ko: "비공개 운영",  en: "Private use" }
};

HON.PROJECTS = [
  /* ───────────── 별의 조각 ───────────── */
  {
    id: "starshard",
    type: "game",
    visible: true,
    featured: true,
    title:    { ko: "별의 조각", en: "Star Shard" },
    subtitle: { ko: "1부 「일식의 전설」 · 2부 「여명의 왕관」", en: "Part 1 “Legend of the Eclipse” · Part 2 “Crown of Dawn”" },
    genre:    { ko: "2D 픽셀 RPG", en: "2D pixel RPG" },
    summary:  {
      ko: "천 년에 한 번 검은 태양이 뜨는 세계. 흩어진 별의 조각을 모아 빛을 되찾는 이야기예요.",
      en: "A world where a black sun rises once every thousand years. Gather the scattered star shards and bring back the light."
    },
    body: {
      ko: [
        "1부 「일식의 전설」과 2부 「여명의 왕관」을 하나로 이어 15챕터로 만들었어요.",
        "적의 약점을 맞혀 방패를 깨면 「균열」이 생겨 적이 멈추는 턴제 전투예요. 검사·기사·도적·마검사 가운데 직업을 고르고, 전직할 때마다 모습과 기술이 함께 바뀌어요. 안드로이드 폰으로 먼저 나올 예정이에요."
      ],
      en: [
        "Part 1 “Legend of the Eclipse” and Part 2 “Crown of Dawn” are joined into one story of 15 chapters.",
        "Turn-based battles where hitting weak points breaks an enemy’s shield and leaves it stunned. Pick one of four jobs (swordsman, knight, rogue, spellblade); your look and skills change with every promotion. It will come to Android phones first."
      ]
    },
    platforms: [
      { ko: "Android (Google Play)", en: "Android (Google Play)", store: "googlePlay" }
    ],
    status: "prep",
    released: false,
    facts: [
      { v: "15", l: { ko: "챕터", en: "Chapters" } },
      { v: { ko: "4개", en: "4" }, l: { ko: "직업", en: "Jobs" } },
      { v: { ko: "153종", en: "153" }, l: { ko: "몬스터", en: "Monsters" } }
    ],
    cover: "assets/img/ss2-key.webp", coverW: 1600, coverH: 900,
    coverAlt: { ko: "별똥별이 지는 밤, 절벽 위의 세라·리안·브론이 바다 위 검은 태양을 바라보는 픽셀 아트", en: "Pixel art: Sera, Lian and Bron on a cliff watch a black sun over the sea under falling stars" },
    world: {
      quote: { ko: "천 년에 한 번, 검은 태양이 하늘을 삼키는 「일식의 날」이 찾아온다.", en: "Once every thousand years, the Day of Eclipse comes and a black sun swallows the sky." },
      text: {
        ko: ["전설에 따르면 다섯 개의 「별의 조각」만이 일식의 군주 녹스를 다시 잠재울 수 있어요. 그러나 조각은 세상 곳곳으로 흩어졌고, 그 빛에 이끌린 마물들이 깨어나기 시작했어요.", "평화로운 에르바 마을의 소년 리안이 첫 조각을 손에 넣으면서 여정이 시작돼요."],
        en: ["Legend says only five Star Shards can put Nox, Lord of the Eclipse, back to sleep. But the shards are scattered across the world, and monsters drawn to their light have begun to wake.", "The journey begins when Lian, a boy from the quiet village of Erba, finds the first shard."]
      }
    },
    cast: [
      { name: { ko: "리안", en: "Lian" }, role: { ko: "주인공", en: "Hero" }, note: { ko: "에르바 마을에서 첫 조각을 찾은 소년. 직업은 직접 골라요", en: "The boy who finds the first shard in Erba. You choose his job" } },
      { name: { ko: "세라", en: "Sera" }, role: { ko: "마법사", en: "Mage" }, note: { ko: "별의 조각을 연구하는 마법 학원 연구원", en: "A magic academy researcher studying the shards" } },
      { name: { ko: "브론", en: "Bron" }, role: { ko: "성직자", en: "Cleric" }, note: { ko: "신탁을 받고 일행을 기다린 사제", en: "A priest who received an oracle and waited for the party" } },
      { name: { ko: "카엘", en: "Kael" }, role: { ko: "흑기사", en: "Dark knight" }, note: { ko: "가면 쓴 검객을 쫓는 기사", en: "A knight chasing a masked swordsman" } }
    ],
    systems: [
      { t: { ko: "약점과 「균열」", en: "Weak points and breaks" }, d: { ko: "약점을 맞히면 적의 방패 숫자가 줄고, 0이 되면 「균열」에 빠져 멈춰요. 행동 순서는 화면 위에 보여요.", en: "Hitting a weak point lowers the enemy’s shield; at zero it breaks and stops. Turn order is shown on screen." } },
      { t: { ko: "연계 게이지 · 자동 전투", en: "Chain gauge · auto battle" }, d: { ko: "동료와 이어 치는 연계 게이지가 있고, 자동 전투로 빠르게 넘길 수 있어요.", en: "A chain gauge for linked attacks, plus auto battle to move quickly." } },
      { t: { ko: "3단계 전직", en: "Three class changes" }, d: { ko: "Lv5 · Lv10 · Lv20에 전직해요. 한 번 전직하면 되돌릴 수 없어요.", en: "Change class at Lv5, Lv10 and Lv20. A class change cannot be undone." } },
      { t: { ko: "장비 강화 · 미니게임", en: "Gear upgrades · mini-games" }, d: { ko: "대장간에서 직접 두드려 무기를 올리고, 열 가지가 넘는 미니게임에서 골드와 강화석을 모아요.", en: "Hammer weapons up at the forge, and earn gold and stones in more than ten mini-games." } },
      { t: { ko: "빠른 이동 · 난이도 선택", en: "Fast travel · difficulty" }, d: { ko: "다녀온 마을과 지역은 빠르게 이동하고, 난이도는 설정에서 언제든 바꿔요.", en: "Jump to visited towns and areas, and change difficulty any time in settings." } }
    ],
    chapters: [
      { part: { ko: "1부 「일식의 전설」", en: "Part 1 “Legend of the Eclipse”" }, items: ["초원의 시작", "모래 속의 노래", "얼어붙은 맹세", "달 없는 늪", "일식의 성", "갈라진 하늘", "별바다의 끝"], from: 1 },
      { part: { ko: "2부 「여명의 왕관」", en: "Part 2 “Crown of Dawn”" }, items: ["그림자 없는 아침", "녹슨 기계 왕국", "불타는 화산섬", "거꾸로 선 숲", "별의 문, 다시", "공허의 해안", "잊힌 자들의 도시", "여명의 왕관"], from: 8 }
    ],
    shots: [
      { src: "assets/img/ss2-boss.webp",    w: 1280, h: 720, alt: { ko: "화산 해안에서 불의 거인 보스와 싸우는 파티", en: "The party fights a giant fire boss on the lava coast" } },
      { src: "assets/img/ss2-fairy.webp",   w: 1280, h: 720, alt: { ko: "버섯 집과 개울이 있는 ‘요정 숲 실바’ 마을", en: "The fairy forest village of Silva, with mushroom houses and a stream" } },
      { src: "assets/img/ss2-magic.webp",   w: 1280, h: 720, alt: { ko: "세라의 얼음 마법이 적 셋을 한꺼번에 맞히는 장면", en: "Sera’s ice magic hits three enemies at once" } },
      { src: "assets/img/ss2-class.webp",   w: 1280, h: 720, alt: { ko: "도적 리안이 ‘그림자 추적자’로 전직하는 장면", en: "Lian the rogue is promoted to Shadow Stalker" } },
      { src: "assets/img/ss2-forge.webp",   w: 1280, h: 720, alt: { ko: "대장간에서 누구의 무기를 강화할지 고르는 화면", en: "Choosing whose weapon to upgrade at the forge" } },
      { src: "assets/img/ss2-steam.webp",   w: 1280, h: 720, alt: { ko: "톱니와 굴뚝이 가득한 ‘증기 도시 아르겐’", en: "Argen, the steam city full of gears and chimneys" } },
      { src: "assets/img/ss2-volcano.webp", w: 1280, h: 720, alt: { ko: "떨어지는 화산탄을 막는 미니게임", en: "A mini-game: block the falling volcanic rocks" } },
      { src: "assets/img/ss2-story.webp",   w: 1280, h: 720, alt: { ko: "모닥불 앞에서 세라가 속마음을 이야기하는 장면", en: "Sera opens up by the campfire" } }
    ],
    trailer: {
      src: "assets/video/ss-trailer-2.mp4", poster: "assets/img/ss2-poster.webp", w: 1280, h: 720,
      caption: { ko: "예고편 (54초) — 소리가 나와요", en: "Trailer (54s) — with sound, in Korean" }
    },
    progress: {
      done: [
        { ko: "1부와 2부를 이어 15챕터 한 편으로 완성", en: "Parts 1 and 2 joined into one 15-chapter game" },
        { ko: "배경·캐릭터·몬스터 그림과 전투 연출을 새로 제작", en: "New backgrounds, characters, monsters and battle effects" },
        { ko: "예고편과 스토어용 이미지 제작", en: "Trailer and store images made" },
        { ko: "안드로이드 시험용 앱 제작", en: "Android test build made" }
      ],
      next: [
        { ko: "구글 플레이 앱 등록", en: "Google Play app listing" },
        { ko: "비공개 테스트 (테스터 모집 중)", en: "Closed test (recruiting testers)" },
        { ko: "구글 플레이 출시", en: "Google Play release" }
      ]
    },
    links: { googlePlay: null, steam: null, web: null, code: null },
    tester: true,
    updates: [
      { date: "2026-12-31", ko: "그림과 전투 연출을 새로 바꾼 버전으로 예고편을 만들었어요.", en: "Made a trailer with the new art and battle effects." },
      { date: "2026-12-28", ko: "구글 플레이에 집중하기로 하고, 스팀 출시는 계획에서 뺐어요.", en: "Focusing on Google Play; the Steam release is off the plan." },
      { date: "2026-12-21", ko: "구글 플레이 개발자 계정을 등록했어요. 다음은 앱 등록과 비공개 테스트예요.", en: "Registered a Google Play developer account. Next: app setup and a closed test." },
      { date: "2026-12",    ko: "1부와 2부를 이어 15챕터 한 편으로 묶었어요.", en: "Parts 1 and 2 were joined into one 15-chapter game." },
      { date: "2026-12-10", ko: "스팀 출시를 계획에 넣고, 비공개 테스트 테스터 모집을 시작했어요.", en: "Added a Steam release to the plan and opened tester sign-ups for the closed test." }
    ]
  },

  /* ───────────── 재의 서약 ───────────── */
  {
    id: "ashen-oath",
    type: "game",
    visible: true,
    featured: true,
    title:    { ko: "재의 서약", en: "재의 서약" },
    subtitle: { ko: "다크판타지 3D 액션 RPG", en: "Dark fantasy 3D action RPG" },
    genre:    { ko: "3D 액션 RPG", en: "3D action RPG" },
    summary:  {
      ko: "흑월이 뜬 밤, 무겁고 어두운 세계에서 직업마다 다른 이야기를 따라가는 액션 RPG예요.",
      en: "Under a black moon, an action RPG where each class follows its own story through a heavy, dark world."
    },
    body: {
      ko: [
        "브라우저에서 돌아가는 3D 액션 RPG예요. 보스 패턴을 읽고 피하고 받아치는 전투를 중심으로, 하드 난이도를 기본으로 만들고 있어요.",
        "지금 버전에서는 직업 6개를 할 수 있고, 2~4명이 본편 17개 구간을 함께 진행하는 협동도 만들었어요. 다만 누구나 들어올 수 있는 공개 서버는 아직 없어요."
      ],
      en: [
        "A 3D action RPG that runs in the browser. Combat is about reading boss patterns, dodging and countering, with hard difficulty as the default.",
        "The current build has six playable classes, and two to four players can go through the 17-stage main story together. There is no public server yet."
      ]
    },
    platforms: [
      { ko: "웹 브라우저 (PC)", en: "Web browser (PC)" },
      { ko: "스팀 · 구글 플레이 검토 중", en: "Steam · Google Play under consideration" }
    ],
    status: "dev",
    released: false,
    facts: [
      { v: "6", l: { ko: "공개 직업", en: "Playable classes" } },
      { v: { ko: "2~4명", en: "2–4" }, l: { ko: "협동", en: "Co-op players" } },
      { v: { ko: "하드", en: "Hard" }, l: { ko: "기본 난이도", en: "Default difficulty" } }
    ],
    cover: "assets/img/ash11-key.webp", coverW: 1280, coverH: 720,
    coverAlt: { ko: "흑월이 뜬 밤, 대검을 든 검사가 등불이 켜진 묘지 길을 달려가는 장면", en: "Under a black moon, a swordsman with a greatsword runs down a lantern-lit graveyard road" },
    world: {
      quote: { ko: "흑월이 뜬 밤, 어떤 목소리가 내 이름을 먼저 불렀다.", en: "On the night of the black moon, a voice called my name first." },
      text: {
        ko: ["붉은 잎이 지는 길에서 시작하는 어두운 세계예요. 보스마다 사연이 있고, 전투 중에도 짧은 문장으로 그 이야기를 들려줘요."],
        en: ["A dark world that opens on a road of falling red leaves. Every boss carries a story, told in short lines even during the fight."]
      }
    },
    classes: {
      items: [
        { ko: "검사", en: "Swordsman" }, { ko: "궁수", en: "Archer" }, { ko: "마법사", en: "Mage" },
        { ko: "암살자", en: "Assassin" }, { ko: "격투가", en: "Brawler" }, { ko: "광전사", en: "Berserker" }
      ],
      note: { ko: "지금 할 수 있는 직업은 6개예요. 추가 직업과 3차 전직은 업데이트로 예정돼 있고, 아직 나오지 않았어요.", en: "Six classes are playable now. More classes and third class changes are planned for updates and are not out yet." }
    },
    systems: [
      { t: { ko: "패턴을 읽는 전투", en: "Read the pattern" }, d: { ko: "보스의 예고 동작을 보고 피할지, 받아칠지 골라요.", en: "Watch the boss’s tell, then choose to dodge or counter." } },
      { t: { ko: "받아치기", en: "Counter" }, d: { ko: "공격이 닿기 직전에 받아치면 가까이서 반격할 틈이 생겨요.", en: "Counter just before a hit lands to open a close-range punish." } },
      { t: { ko: "하드 난이도 기본", en: "Hard by default" }, d: { ko: "처음 구간만 부드럽게 하고, 그 뒤로는 실수가 바로 대가로 돌아와요.", en: "Only the opening is gentle; after that, mistakes are punished." } }
    ],
    bosses: [
      { name: "잿빛 기사 오르웬", pattern: "성문의 빗장", src: "assets/img/ash11-orwen.webp",
        note: { ko: "검이 앞으로 나오는 순간이 받아칠 때예요. 성공하면 가까이서 반격할 틈이 생겨요.", en: "The moment the blade comes forward is the time to parry. Land it and you can punish up close." } },
      { name: "울음의 마녀 세렌", pattern: null, src: "assets/img/ash11-seren.webp",
        note: { ko: "푸른 등불 기둥 셋이 지키고 있어요. 등불마다 잃어버린 아이의 이름이 있어요.", en: "Three blue lantern pillars guard her. Each bears the name of a child she lost." } },
      { name: "썩은 왕관의 모르그", pattern: "검은 태양", src: "assets/img/ash11-morg.webp",
        note: { ko: "정면은 갑옷이 막아요. 등 뒤의 빛나는 핵을 노려요.", en: "Armor covers the front. Aim for the glowing core on his back." } }
    ],
    bossNote: { ko: "V11.0U에서 찍은 화면이에요. 만드는 중이라 바뀔 수 있어요.", en: "Captured in V11.0U. The game is still in development and may change." },
    shots: [
      { src: "assets/img/ash11-town.webp",     w: 1280, h: 720, alt: { ko: "흑월 아래 등불이 걸린 ‘등불마을’을 걷는 검사", en: "A swordsman walks through Lantern Village under the black moon" } },
      { src: "assets/img/ash11-morg.webp",     w: 1280, h: 720, alt: { ko: "거인왕 ‘썩은 왕관의 모르그’와 맞선 검사", en: "A swordsman faces the giant king Morg of the Rotten Crown" } },
      { src: "assets/img/ash11-sword.webp",    w: 1280, h: 720, alt: { ko: "검사가 오르웬과 검을 맞대는 장면", en: "The swordsman clashes with Orwen" } },
      { src: "assets/img/ash11-mage.webp",     w: 1280, h: 720, alt: { ko: "마법사가 오르웬에게 불 마법을 터뜨리는 장면", en: "The mage bursts a fire spell on Orwen" } },
      { src: "assets/img/ash11-archer.webp",   w: 1280, h: 720, alt: { ko: "궁수가 거리를 두고 활을 쏘는 장면", en: "The archer keeps distance and shoots" } },
      { src: "assets/img/ash11-assassin.webp", w: 1280, h: 720, alt: { ko: "암살자가 오르웬의 옆을 베고 지나가는 장면", en: "The assassin slashes past Orwen’s side" } },
      { src: "assets/img/ash11-monk.webp",     w: 1280, h: 720, alt: { ko: "격투가가 맨주먹으로 오르웬과 맞서는 장면", en: "The brawler takes on Orwen bare-handed" } },
      { src: "assets/img/ash11-berserk.webp",  w: 1280, h: 720, alt: { ko: "광전사가 쌍도끼를 휘두르는 장면", en: "The berserker swings twin axes" } },
      { src: "assets/img/ash11-hagel.webp",    w: 1280, h: 720, alt: { ko: "커다란 종을 메고 선 보스 ‘종지기 하겔’", en: "The boss Hagel the Bell Keeper, carrying a huge bell" } },
      { src: "assets/img/ash11-hud.webp",      w: 1280, h: 720, alt: { ko: "실제 게임 화면 — 체력·기술 칸과 보스 체력이 보이는 오르웬 전투", en: "In-game view of the Orwen fight with health, skills and the boss bar" } }
    ],
    trailer: {
      src: "assets/video/ash-trailer-11.mp4", poster: "assets/img/ash11-poster.webp", w: 1280, h: 720,
      caption: { ko: "V11.0U 게임 화면으로 만든 영상 (27초) — 게임 속 내레이션이 나와요. 카메라 위치는 영상용으로 옮겼어요", en: "Made from V11.0U game footage (27s) — with the in-game Korean narration. The camera was repositioned for the video" }
    },
    progress: {
      done: [
        { ko: "공개 직업 6개의 몸·얼굴과 적·보스 14종을 새 모델로 교체", en: "New models for all six classes and 14 enemies and bosses" },
        { ko: "2~4명 본편 협동(17개 구간)과 흑월 회랑 모드", en: "Two-to-four-player co-op for the 17-stage story, plus the Black Moon Corridor mode" },
        { ko: "머리 모양 4종과 협동 중 개인 카메라", en: "Four hairstyles and a personal camera in co-op" }
      ],
      next: [
        { ko: "서로 다른 PC에서 오래 하는 협동 점검", en: "Long co-op sessions across different PCs" },
        { ko: "추가 직업과 3차 전직", en: "More classes and third class changes" },
        { ko: "스팀 · 구글 플레이 출시 검토", en: "Weigh a Steam and Google Play release" }
      ]
    },
    links: { googlePlay: null, steam: null, web: null, code: null },
    tester: false,
    updates: [
      { date: "2026-12-31", ko: "협동에서 서로의 외형과 장비가 보이고, 머리 모양을 고를 수 있게 됐어요. (V11.0U)", en: "Co-op now shows each player’s look and gear, and you can pick a hairstyle. (V11.0U)" },
      { date: "2026-12-30", ko: "2~4명이 본편 17개 구간을 함께 진행하는 협동을 만들었어요.", en: "Built co-op for two to four players across the 17-stage main story." },
      { date: "2026-12-28", ko: "등불마을과 안개 숲을 손보고, 지도에서 가고 싶은 곳을 표시할 수 있게 했어요.", en: "Reworked Lantern Village and the misty forest, and added map markers." },
      { date: "2026-12",    ko: "직업 6개를 먼저 공개하는 버전으로 정리했어요. 나머지 직업은 저장 데이터와 호환되게 남겨 뒀어요.", en: "Focused the build on six playable classes. The rest stay in the code, save-compatible, for later updates." },
      { date: "2026-12-21", ko: "V8.0 플레이 영상을 만들었어요.", en: "Recorded the V8.0 gameplay video." }
    ]
  },

  /* ───────────── 외뿔 ───────────── */
  {
    id: "oeppul",
    type: "game",
    visible: true,
    featured: true,
    title:    { ko: "외뿔", en: "외뿔" },
    subtitle: { ko: "PC 3D 공포게임", en: "PC 3D horror game" },
    genre:    { ko: "3D 공포", en: "3D horror" },
    summary:  {
      ko: "그녀는 보지 못해서 듣고, 그는 듣지 못해서 봐요. 등불 하나를 들고 두 귀신을 피해 밤의 기와집을 빠져나오는 3D 공포게임이에요.",
      en: "She cannot see, so she listens. He cannot hear, so he watches. Carry one lantern past two ghosts and get out of an old Korean house at night."
    },
    body: {
      ko: [
        "뿔 하나 달린 소복 귀신 그림에서 출발한 3D 공포게임이에요. 울음소리가 나는 기와집에서 쪼개진 이름패 셋을 찾아 이름을 불러야 나갈 수 있어요.",
        "혼자 할 수도 있고, 2~4명이 함께 들어갈 수도 있어요. 키보드와 마우스를 쓰는 PC 전용이에요. 갑자기 튀어나오는 장면과 피, 깜빡임이 나와요."
      ],
      en: [
        "A 3D horror game that began from a drawing of a one-horned ghost in white mourning clothes. In a tiled house full of weeping, find three broken name tablets and call the name to get out.",
        "Play alone or with two to four people. PC only, with keyboard and mouse. It contains jump scares, blood and flickering light."
      ]
    },
    platforms: [{ ko: "PC", en: "PC" }],
    status: "dev",
    released: false,
    facts: [
      { v: "PC", l: { ko: "전용", en: "Only" } },
      { v: { ko: "1~4명", en: "1–4" }, l: { ko: "인원", en: "Players" } },
      { v: { ko: "3단계", en: "3" }, l: { ko: "난이도", en: "Difficulties" } }
    ],
    cover: "assets/img/oep-key.webp", coverW: 1600, coverH: 900,
    coverText: "외뿔",
    coverAlt: { ko: "보름달이 뜬 밤, 당산나무 옆에서 소리를 듣고 있는 외뿔 귀신", en: "Under a full moon, the one-horned ghost stands by an old tree, listening" },
    world: {
      quote: { ko: "그녀는 보지 못한다. 그래서 듣는다. 그는 듣지 못한다. 그래서 본다.", en: "She cannot see, so she listens. He cannot hear, so he watches." },
      text: {
        ko: ["허씨 댁이라는 문패가 걸린 집이에요. 우는 동안 그녀는 해치지 않아요. 울음이 그치면 듣고 있는 거예요."],
        en: ["The nameplate says the Heo family. While she weeps, she will not harm you. When the weeping stops, she is listening."]
      }
    },
    systems: [
      { t: { ko: "소리를 죽여요", en: "Keep quiet" }, d: { ko: "뛰면 크게, 앉으면 거의 들리지 않아요. 돌을 던져 그녀를 다른 곳으로 보낼 수 있어요.", en: "Running is loud, crouching almost silent. Throw a stone to send her elsewhere." } },
      { t: { ko: "불빛을 숨겨요", en: "Hide your light" }, d: { ko: "그는 불빛을 보고 와요. 등불을 끄면 숨을 수 있지만 앞이 잘 보이지 않아요.", en: "He comes to light. Put out the lantern to hide, at the cost of your own sight." } },
      { t: { ko: "숨는 곳 아홉 군데", en: "Nine hiding places" }, d: { ko: "병풍 뒤, 궤 속, 아궁이 속 같은 곳에서 숨을 참고 지나가길 기다려요.", en: "Hold your breath behind a folding screen, in a chest or inside the furnace until they pass." } },
      { t: { ko: "함께 탈출", en: "Escape together" }, d: { ko: "붙잡히면 우물에 갇히고, 동료가 밧줄을 당겨야 나와요. 사당 문은 둘이 함께 밀어야 열려요.", en: "Get caught and you end up in the well until a teammate pulls the rope. Two people must push the shrine door." } }
    ],
    shots: [
      { src: "assets/img/oep-hall.webp",   w: 1280, h: 720, alt: { ko: "등불로 비춘 대청마루, 창호지 너머에 사람 그림자가 비치는 장면", en: "A lantern-lit wooden hall, with a human shadow behind a paper door" } },
      { src: "assets/img/oep-listen.webp", w: 1280, h: 720, alt: { ko: "울음을 그치고 돌아본 그녀", en: "She has stopped weeping and turned around" } },
      { src: "assets/img/oep-watch.webp",  w: 1280, h: 720, alt: { ko: "불빛을 보고 담 사이로 걸어오는 그", en: "He walks between the walls toward your light" } },
      { src: "assets/img/oep-well.webp",   w: 1280, h: 720, alt: { ko: "머리카락이 흘러나온 우물", en: "The well, with hair spilling out" } },
      { src: "assets/img/oep-bamboo.webp", w: 1280, h: 720, alt: { ko: "등불에 드러난 대숲", en: "A bamboo grove in the lantern light" } },
      { src: "assets/img/oep-hide.webp",   w: 1280, h: 720, alt: { ko: "숨은 채 틈으로 내다본 그녀의 소복 자락", en: "Her white clothes seen through a gap from a hiding place" } },
      { src: "assets/img/oep-jar.webp",    w: 1280, h: 720, alt: { ko: "항아리가 늘어선 장독대", en: "Rows of clay jars in the yard" } },
      { src: "assets/img/oep-hud.webp",    w: 1280, h: 720, alt: { ko: "실제 게임 화면 — 이름패 칸과 조작 안내가 보이는 마당", en: "In-game view of the yard with name-tablet slots and controls" } }
    ],
    trailer: {
      src: "assets/video/oep-trailer.mp4", poster: "assets/img/oep-poster.webp", w: 1280, h: 720,
      caption: { ko: "플레이 영상 (24초) — 무서운 장면과 큰 소리가 나와요", en: "Gameplay video (24s) — contains scary scenes and loud sound" }
    },
    progress: {
      done: [
        { ko: "처음부터 탈출까지 혼자 플레이", en: "Playable alone from start to escape" },
        { ko: "두 귀신의 모습과 움직임을 새로 제작", en: "Both ghosts redesigned, with new movement" },
        { ko: "2~4명이 함께하는 협동 탈출", en: "Co-op escape for two to four players" }
      ],
      next: [
        { ko: "무서움과 난이도 다듬기", en: "Tune the scares and difficulty" },
        { ko: "여러 PC에서 협동 점검", en: "Test co-op across several PCs" }
      ]
    },
    links: { googlePlay: null, steam: null, web: null, code: null },
    tester: false,
    updates: [
      { date: "2026-12-25", ko: "두 귀신의 모습을 새로 만들고, 숨는 곳을 아홉 군데로 늘렸어요.", en: "Redesigned both ghosts and expanded to nine hiding places." },
      { date: "2026-12-23", ko: "PC 전용 게임으로 정했어요.", en: "Decided to make it PC-only." },
      { date: "2026-12-22", ko: "개발을 시작했어요.", en: "Development started." }
    ]
  },

  /* ───────────── Oni ───────────── */
  {
    id: "oni",
    type: "software",
    visible: true,
    featured: true,
    title:    { ko: "Oni", en: "Oni" },
    subtitle: { ko: "AI 숏폼 편집 웹앱", en: "AI short-form video editor" },
    genre:    { ko: "AI 영상 편집", en: "AI video editing" },
    summary:  {
      ko: "글이나 주제 한 줄을 넣으면 대본·장면 그림·음성·자막을 만들어 세로 쇼츠로 뽑아 주는 웹앱이에요.",
      en: "A web app that turns a pasted article or a one-line topic into a vertical short, with script, scene art, voice and captions."
    },
    body: {
      ko: [
        "글을 붙여넣거나 주제를 적으면 대본 → 장면 스타일 → 나레이션·장면 그림 → 자막·음악 → 9:16 영상까지 이어서 만들어요. 만든 영상은 타임라인에서 직접 고치거나, 채팅으로 “초반 잘라줘”처럼 말해서 고칠 수 있어요.",
        "AI 키가 없어도 모든 기능이 끝까지 돌아가도록 대체 경로를 두었어요. 사람이 편집한 수준의 결과가 나오면 유료 웹앱으로 열 계획이에요."
      ],
      en: [
        "Paste text or type a topic, and it runs script → scene style → narration and scene art → captions and music → a 9:16 video. You can then edit on the timeline, or just say things like “trim the opening” in chat.",
        "Every AI step has a fallback, so the whole app works end to end even without AI keys. It will open as a paid web app once the results reach hand-edited quality."
      ]
    },
    audience: { ko: "쇼츠·릴스를 자주 만들어야 하는 1인 크리에이터와 작은 가게", en: "Solo creators and small shops who need to post shorts often" },
    platforms: [{ ko: "웹 브라우저", en: "Web browser" }],
    status: "dev",
    released: false,
    facts: [
      { v: "9:16", l: { ko: "세로 영상", en: "Vertical video" } },
      { v: "30", l: { ko: "허용된 편집 명령", en: "Allowed edit commands" } },
      { v: { ko: "4개", en: "4" }, l: { ko: "화면 언어", en: "UI languages" } }
    ],
    systems: [
      { t: { ko: "글·주제 → 쇼츠", en: "Text or topic → short" }, d: { ko: "대본, 나레이션(TTS), 장면 그림, 자막, 음악을 만들어 세로 영상으로 합쳐요.", en: "Writes the script, narration, scene art, captions and music, then assembles a vertical video." } },
      { t: { ko: "장면 일관성", en: "Consistent scenes" }, d: { ko: "영상마다 색·인물 묘사를 담은 스타일 시트를 먼저 만들어, 장면이 바뀌어도 인물과 색감이 유지돼요.", en: "A style sheet of colors and character notes keeps people and tone consistent across scenes." } },
      { t: { ko: "채팅으로 편집", en: "Edit by chat" }, d: { ko: "말한 내용을 정해진 30가지 편집 명령으로 바꿔 실행해요. 실행 취소·다시 실행이 돼요.", en: "Turns requests into one of 30 allowed edit commands, with undo and redo." } },
      { t: { ko: "타임라인 · 내보내기", en: "Timeline · export" }, d: { ko: "클립·자막·음악을 브라우저에서 고치고, 미리보기와 같은 결과로 MP4를 뽑아요.", en: "Edit clips, captions and music in the browser and export an MP4 that matches the preview." } },
      { t: { ko: "긴 영상 → 쇼츠 여러 편", en: "Long video → many shorts" }, d: { ko: "음성 인식으로 하이라이트를 고르고, 무음을 자르고, 얼굴을 따라가며 자막을 입혀 여러 편으로 나눠요.", en: "Finds highlights with speech recognition, cuts silence, tracks faces and adds captions across several shorts." } },
      { t: { ko: "편집 프로그램 연동", en: "Works with editors" }, d: { ko: "프리미어·다빈치 리졸브용 FCPXML과 SRT·VTT 자막으로 내보낼 수 있어요.", en: "Exports FCPXML for Premiere and DaVinci Resolve, plus SRT and VTT captions." } }
    ],
    stack: ["React 19", "Vite", "FastAPI", "Node + FFmpeg", "SQLite", "Docker", "OpenAI", "edge-tts"],
    quality: {
      date: "2026-12-01",
      items: [
        { v: "2,567", l: { ko: "백엔드 시험 통과", en: "backend tests passing" } },
        { v: "684", l: { ko: "프론트 시험 통과", en: "frontend tests passing" } },
        { v: "68", l: { ko: "화면(E2E) 시험 통과", en: "E2E tests passing" } }
      ]
    },
    cover: "assets/img/oni-timeline.webp", coverW: 1600, coverH: 1000,
    coverAlt: { ko: "Oni 타임라인 편집 화면 — 자막 목록, 세로 미리보기, 영상·이미지·자막·음성 트랙", en: "Oni timeline editor with caption list, vertical preview and video, image, caption and voice tracks" },
    shots: [
      { src: "assets/img/oni-home.webp",     w: 1600, h: 1000, alt: { ko: "홈 화면 — 주제 한 줄로 숏폼 만들기, 긴 영상으로 쇼츠 여러 개 뽑기", en: "Home: make a short from one line, or cut many shorts from a long video" } },
      { src: "assets/img/oni-timeline.webp", w: 1600, h: 1000, alt: { ko: "타임라인 편집 화면", en: "Timeline editor" } },
      { src: "assets/img/oni-create.webp",   w: 1600, h: 1000, alt: { ko: "만들기 화면 — 상품 소개, 꿀팁, 레시피 같은 틀 고르기", en: "Create screen: pick a template such as product intro, tips or recipe" } },
      { src: "assets/img/oni-chat.webp",     w: 1600, h: 1000, alt: { ko: "AI 채팅 편집 — “이 클립 뒤 0.5초 잘라줘”", en: "AI chat editing: “trim 0.5s off the end of this clip”" } },
      { src: "assets/img/oni-guest.webp",    w: 1600, h: 1000, alt: { ko: "처음 들어온 사람에게 보이는 첫 화면", en: "Landing screen for first-time visitors" } },
      { src: "assets/img/oni-sample1.webp",  w: 720,  h: 1280, alt: { ko: "만든 결과 예시 — 5분 스트레칭 쇼츠", en: "Sample output: a five-minute stretching short" } },
      { src: "assets/img/oni-sample2.webp",  w: 720,  h: 1280, alt: { ko: "만든 결과 예시 — 계란볶음밥 쇼츠", en: "Sample output: an egg fried rice short" } }
    ],
    shotNote: { ko: "화면은 AI 키 없이(Mock 모드) 찍었어요. 결과 예시 두 장은 AI 그림을 켠 경우예요.", en: "Screens were captured without AI keys (mock mode). The two samples have AI art turned on." },
    trailer: {
      src: "assets/video/oni-demo-2.mp4", poster: "assets/img/oni-create.webp", w: 1280, h: 800,
      caption: { ko: "주제 한 줄로 숏폼이 완성되는 과정 (25초, 만드는 구간은 5배 빠르게). 앞부분은 AI 키 없는 무료 경로, 끝의 쇼츠 세 편은 AI 그림을 켠 결과예요", en: "From one line to a finished short (25s, generation sped up 5×). The walkthrough uses the free path without AI keys; the three shorts at the end have AI art turned on" }
    },
    progress: {
      done: [
        { ko: "글·주제 → 쇼츠 자동 생성", en: "Text or topic → short generation" },
        { ko: "타임라인 편집 · MP4 내보내기", en: "Timeline editing · MP4 export" },
        { ko: "AI 채팅 편집 · 긴 영상 → 쇼츠", en: "AI chat editing · long video → shorts" }
      ],
      next: [
        { ko: "결과물 품질을 사람이 편집한 수준으로", en: "Bring output to hand-edited quality" },
        { ko: "유료 웹앱으로 공개", en: "Open as a paid web app" }
      ]
    },
    links: { googlePlay: null, steam: null, web: null, code: HON.GITHUB && HON.GITHUB + "/flow-ai-shorts-portfolio" },
    tester: false,
    updates: [
      { date: "2026-12-01", ko: "포트폴리오용 저장소를 공개하고, 시험을 전부 다시 돌려 기록했어요.", en: "Published the portfolio repository and re-ran and recorded all tests." }
    ]
  },

  /* ───────────── 사이트에서 뺀 프로젝트 (데이터만 보관) ───────────── */
  {
    id: "news-trading-bot", type: "software", visible: false, // 2026-12-24 뺌 — 미완성
    title: { ko: "뉴스 + 자동매매 봇", en: "News + Auto-trading Bot" }, subtitle: { ko: "자동화", en: "Automation" }, genre: { ko: "자동화", en: "Automation" },
    summary: { ko: "국내외 뉴스 요약과 주식·코인 자동매매.", en: "News summaries and stock/crypto auto-trading." }, body: { ko: [], en: [] },
    platforms: [{ ko: "Python", en: "Python" }], status: "dev", released: false, facts: [], cover: null, coverText: "BOT", shots: [], trailer: null, links: {}, tester: false, updates: []
  },
  {
    id: "social-commerce", type: "software", visible: false, // 2026-12-24 뺌 — 미완성
    title: { ko: "소셜 커머스 자동화", en: "Social Commerce Automation" }, subtitle: { ko: "백엔드", en: "Backend" }, genre: { ko: "백엔드", en: "Backend" },
    summary: { ko: "도매처 상품 등록과 주문·발주 자동화.", en: "Wholesale listing and order automation." }, body: { ko: [], en: [] },
    platforms: [{ ko: "Python", en: "Python" }], status: "dev", released: false, facts: [], cover: null, coverText: "SHOP", shots: [], trailer: null, links: {}, tester: false, updates: []
  }
];

/* 스튜디오 소식 (프로젝트에 속하지 않는 것) */
HON.STUDIO_LOG = [
  { date: "2027-01-01", ko: "게임과 Oni의 이미지와 영상을 모두 최신 버전으로 바꿨어요. 외뿔은 첫 화면과 영상을 공개했어요.", en: "Replaced all images and videos with the latest versions of the games and Oni, and showed 외뿔 for the first time." },
  { date: "2026-12-26", ko: "홈페이지 주소를 hon-studio.github.io로 옮기고, 개인정보처리방침을 보완했어요.", en: "Moved the website to hon-studio.github.io and updated the privacy policy." },
  { date: "2026-12-24", ko: "홈페이지를 V2로 새로 만들었어요. 게임별·제품별 상세 페이지가 생겼어요.", en: "Rebuilt the website as V2, with a page for each game and product." },
  { date: "2026-12-10", ko: "홈페이지에 개인정보처리방침을 공개했어요.", en: "Published the privacy policy on the website." }
];

/* 채널 — 주소가 생기면 url에 넣으세요. null이면 "곧 열려요"로 보여요. */
HON.CHANNELS = [
  { name: "Instagram", url: null },
  { name: "YouTube", url: null },
  { name: "GitHub", url: HON.GITHUB, hide: !HON.GITHUB }
];

HON.EMAIL = "hwanseo0716@gmail.com";

/* 메일로 받는 문의 종류 — 서버가 없어서 메일 제목과 양식만 정해 둬요. */
HON.INQUIRIES = [
  { id: "tester",  title: { ko: "별의 조각 테스터 신청", en: "Star Shard tester sign-up" },
    subject: { ko: "[별의 조각] 비공개 테스트 신청", en: "[Star Shard] Closed test sign-up" },
    body: { ko: "안녕하세요. 별의 조각 비공개 테스트에 참여하고 싶어요.\n\n구글 계정 이메일: \n안드로이드 폰 기종: ", en: "Hello. I would like to join the Star Shard closed test.\n\nGoogle account email: \nAndroid phone model: " } },
  { id: "work",    title: { ko: "사업·협업·외주 문의", en: "Business, collaboration or freelance" },
    subject: { ko: "[H:ON] 협업 문의", en: "[H:ON] Collaboration inquiry" },
    body: { ko: "안녕하세요. 아래 내용으로 문의드려요.\n\n이름(회사): \n하고 싶은 일: \n원하는 일정: ", en: "Hello. I'd like to ask about the following.\n\nName (company): \nWhat you have in mind: \nTimeline: " } },
  { id: "bug",     title: { ko: "버그 제보", en: "Bug report" },
    subject: { ko: "[버그] 게임 또는 제품 이름", en: "[Bug] Game or product name" },
    body: { ko: "게임·제품 이름: \n기기와 브라우저: \n어떤 상황에서 생겼나요: \n(가능하면 화면 캡처를 붙여 주세요)", en: "Game or product: \nDevice and browser: \nWhat happened: \n(Please attach a screenshot if you can)" } },
  { id: "notify",  title: { ko: "출시 알림 받기", en: "Release notification" },
    subject: { ko: "[출시 알림] 게임 또는 제품 이름", en: "[Release alert] Game or product name" },
    body: { ko: "출시되면 이 메일에 답장으로 알려 주세요.\n\n알림 받을 게임·제품: ", en: "Please reply to this email when it's out.\n\nGame or product: " } }
];
