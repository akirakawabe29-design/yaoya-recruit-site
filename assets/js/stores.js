/*
 * 店舗データ（LPの店舗セクションと店舗一覧ページの両方で使います）
 * ------------------------------------------------------------
 * 店長交代で店名が変わったとき：name / kana / page の写真などを差し替えるだけでOK。
 * URL（slug）は地名で固定しているので、店名が変わってもリンクは切れません。
 *
 * page   : 店舗ページがある場合はそのパス。まだ無い場合は null（一覧では「店舗ページ準備中」と表示）
 * photo  : 写真が無い店舗は null（「写真準備中」のプレースホルダーを表示）
 * jobs   : 募集中の職種。空配列なら「現在募集はありません」と表示
 * tbd    : true の項目は【要確認】を表示（公開前に情報を確定してください）
 */
window.YAOYA_STORES = [
  {
    slug: "kamihonmachi",
    name: "きたがき",
    area: "uehommachi",
    areaLabel: "上本町",
    address: "大阪市天王寺区上本町6-4-17 カネマサ上本町101",
    access: "大阪上本町駅から徒歩3分",
    hours: "11:00〜23:00",
    note: "2026年7月オープン",
    photo: "kitagaki.jpg",
    page: "kamihonmachi/",
    jobs: ["正社員", "アルバイト"],
    tbd: { jobs: true }
  },
  {
    slug: "fukushima",
    name: "ふかぼり",
    area: "umeda",
    areaLabel: "梅田・福島・北浜",
    address: "大阪市北区大淀南2-1-1",
    access: "JR福島駅から徒歩6分",
    hours: "11:00〜23:00",
    note: "継ぎ足しダレのサバの煮付けが名物",
    photo: "fukabori.jpg",
    page: null,
    jobs: ["正社員", "アルバイト"],
    tbd: { jobs: true }
  },
  {
    slug: "kitahama",
    name: "あさだ",
    area: "umeda",
    areaLabel: "梅田・福島・北浜",
    address: "大阪市北区",
    access: "なにわ橋駅から徒歩4分",
    hours: "",
    note: "",
    photo: null,
    page: null,
    jobs: ["正社員", "アルバイト"],
    tbd: { address: true, hours: true, jobs: true }
  },
  {
    slug: "nishihommachi",
    name: "かみや",
    area: "hommachi",
    areaLabel: "本町・肥後橋・堀江",
    address: "大阪市西区",
    access: "本町駅",
    hours: "11:00〜23:00",
    note: "",
    photo: null,
    page: null,
    jobs: ["正社員", "アルバイト"],
    tbd: { address: true, access: true, jobs: true }
  },
  {
    slug: "senba",
    name: "むかい",
    area: "hommachi",
    areaLabel: "本町・肥後橋・堀江",
    address: "大阪市中央区久太郎町2-3-8 ハイム船場1F",
    access: "本町駅・堺筋本町駅",
    hours: "8:00〜23:00",
    note: "栄養士の店長がつくる朝ごはん",
    photo: "mukai.jpg",
    page: null,
    jobs: ["正社員", "アルバイト"],
    tbd: { access: true, jobs: true }
  },
  {
    slug: "higobashi",
    name: "たかはし",
    area: "hommachi",
    areaLabel: "本町・肥後橋・堀江",
    address: "大阪市西区土佐堀1-2-1 アパホテル肥後橋駅前1F",
    access: "肥後橋駅すぐ",
    hours: "11:00〜23:00",
    note: "",
    photo: null,
    page: null,
    jobs: ["正社員", "アルバイト"],
    tbd: { jobs: true }
  },
  {
    slug: "kitahorie",
    name: "もりした",
    area: "hommachi",
    areaLabel: "本町・肥後橋・堀江",
    address: "大阪市西区北堀江1-4-14 1F",
    access: "四ツ橋駅から徒歩1分",
    hours: "11:00〜23:00",
    note: "16名まで入れる座敷あり",
    photo: null,
    page: null,
    jobs: ["正社員", "アルバイト"],
    tbd: { jobs: true }
  },
  {
    slug: "namba",
    name: "かわさき",
    area: "namba",
    areaLabel: "難波",
    address: "大阪市浪速区桜川1-1-28 三宝ビル1F",
    access: "JR難波駅から徒歩3分",
    hours: "11:00〜23:00",
    note: "",
    photo: null,
    page: null,
    jobs: ["正社員", "アルバイト"],
    tbd: { hours: true, jobs: true }
  },
  {
    slug: "sannomiya",
    name: "いさな",
    area: "kobe",
    areaLabel: "神戸三宮",
    address: "神戸市中央区御幸通5-2-14 アパホテル〈神戸三宮〉1F",
    access: "三宮駅から徒歩5分",
    hours: "7:00〜22:00",
    note: "朝7時から開く店",
    photo: "isana.jpg",
    page: null,
    jobs: ["正社員", "アルバイト"],
    tbd: { access: true, jobs: true }
  }
];

window.YAOYA_AREAS = [
  { id: "all", label: "すべて" },
  { id: "umeda", label: "梅田・福島・北浜" },
  { id: "hommachi", label: "本町・肥後橋・堀江" },
  { id: "namba", label: "難波" },
  { id: "uehommachi", label: "上本町" },
  { id: "kobe", label: "神戸三宮" }
];
