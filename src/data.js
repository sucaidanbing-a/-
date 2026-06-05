import {
  Anchor,
  BedDouble,
  Clock3,
  Coffee,
  MapPinned,
  Refrigerator,
  ShowerHead,
  Sparkles,
  Store,
  SunMedium,
  Users,
  Utensils,
  Waves,
  Wifi,
} from "lucide-react";

export const rooms = [
  {
    id: "morning",
    name: "壹福",
    number: "ROOM 01",
    tone: "sun",
    basePrice: 4000,
    description: "「壹」代表相聚的起點，「福」是旅途中最簡單也最珍貴的祝願。",
    features: [
      { icon: BedDouble, label: "兩張標準雙人床" },
      { icon: ShowerHead, label: "乾濕分離衛浴" },
      { icon: Wifi, label: "免費高速 Wi-Fi" },
    ],
  },
  {
    id: "mist",
    name: "貳寶",
    number: "ROOM 02",
    tone: "mist",
    basePrice: 4000,
    description: "「貳」是同行與陪伴，「寶」是把每位來到瑞柒的旅人好好珍惜。",
    features: [
      { icon: BedDouble, label: "兩張標準雙人床" },
      { icon: Refrigerator, label: "獨立小冰箱" },
      { icon: Coffee, label: "飲水與茶飲備品" },
    ],
  },
  {
    id: "wood",
    name: "參圓",
    number: "ROOM 03",
    tone: "wood",
    basePrice: 4000,
    description: "「參」是三五好友的熱鬧，「圓」是讓每趟相聚都留下圓滿記憶。",
    features: [
      { icon: BedDouble, label: "兩張標準雙人床" },
      { icon: Sparkles, label: "每日細緻清潔" },
      { icon: SunMedium, label: "明亮自然採光" },
    ],
  },
];

export const places = [
  { name: "東港華僑市場", tag: "海味日常", icon: Store, time: "約 8 分鐘車程", description: "現流海鮮、生魚片與東港伴手禮，一次感受最鮮明的港邊日常。" },
  { name: "大鵬灣", tag: "海灣散策", icon: Waves, time: "約 12 分鐘車程", description: "沿著環灣道路看夕陽、騎單車，讓海風把旅行的步調吹慢。" },
  { name: "小琉球搭船", tag: "離島出發", icon: Anchor, time: "約 8 分鐘車程", description: "前往東港渡船碼頭方便，適合搭船前後安排一晚舒適停留。" },
  { name: "東隆宮", tag: "在地信仰", icon: MapPinned, time: "約 6 分鐘車程", description: "走訪東港重要信仰中心，認識迎王祭典與深厚的地方文化。" },
  { name: "東港在地美食", tag: "尋味東港", icon: Utensils, time: "散落小鎮各處", description: "肉粿、飯湯、雙糕潤與海鮮料理，從早到晚都有值得走訪的味道。" },
];

export const bookingFacts = [
  { icon: Clock3, title: "入住時間", value: "15:00 後" },
  { icon: Clock3, title: "退房時間", value: "11:00 前" },
  { icon: Users, title: "房型配置", value: "三間四人房" },
  { icon: MapPinned, title: "民宿位置", value: "屏東縣東港鎮" },
];
