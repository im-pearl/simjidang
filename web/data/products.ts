export type Product = {
  slug: string;
  name: string;
  price: number;
  category: "protect" | "release" | "record" | "gift";
  tags: string[];
  illustration: string;
  origin: string;
  usage: string;
  caution?: string;
  description: string;
  relatedObject: string;
};

export const products: Product[] = [
  {
    slug: "jinmyosu-keyring",
    name: "진묘수 키링",
    price: 24000,
    category: "protect",
    tags: ["보호", "경계", "수호"],
    illustration: "/illust/products/jinmyosu-keyring.svg",
    origin: "백제 무령왕릉 출토 신수.",
    usage: "휴대폰에 매단다.",
    description: "풍화된 청동 마감의 작은 키링. 무게 18g.",
    relatedObject: "jinmyosu",
  },
  {
    slug: "bigyeok-bathbomb",
    name: "비격진천뢰 배스밤",
    price: 12000,
    category: "release",
    tags: ["해소", "감정 누적", "분노"],
    illustration: "/illust/products/bigyeok-bathbomb.svg",
    origin: "조선 시대 시한 폭발 무기.",
    usage: "물 1.5L, 38℃. 주 1회 이하.",
    caution: "피부 자극이 있으면 즉시 중단한다.",
    description: "한지에 싸인 검은 구체. 약 80g.",
    relatedObject: "bigyeokjincheonloe",
  },
  {
    slug: "hyang-stick",
    name: "향",
    price: 8000,
    category: "release",
    tags: ["위로", "리추얼", "진정"],
    illustration: "/illust/products/hyang-stick.svg",
    origin: "고려 시대 사찰의 의식용.",
    usage: "한 가닥, 한 번. 환기되는 곳에서 태운다.",
    description: "백단·정향. 한 갑 20가닥.",
    relatedObject: "hyang",
  },
  {
    slug: "bujeok-paper",
    name: "부적",
    price: 6000,
    category: "protect",
    tags: ["안정", "휴대"],
    illustration: "/illust/products/bujeok-paper.svg",
    origin: "민간 신앙의 휴대용 의식.",
    usage: "지갑·수첩에 넣어둔다.",
    description: "노란 한지에 먹글씨. 6×9cm.",
    relatedObject: "bujeok",
  },
  {
    slug: "simji-notebook",
    name: "심지 처방록",
    price: 18000,
    category: "record",
    tags: ["기록"],
    illustration: "/illust/products/simji-notebook.svg",
    origin: "한약방의 처방전 양식에서 가져옴.",
    usage: "그날 마음의 상태를 적는다.",
    description: "양장. 가로 12cm. 한지 속지 80매.",
    relatedObject: "book",
  },
  {
    slug: "gift-set-small",
    name: "작은 처방함",
    price: 38000,
    category: "gift",
    tags: ["선물"],
    illustration: "/illust/products/gift-set-small.svg",
    origin: "심지의 묶음 구성.",
    usage: "부적 1, 향 1갑, 처방록 1. 함에 담겨 있다.",
    description: "오동나무 함. 15×10×4cm.",
    relatedObject: "book",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const categoryLabels: Record<Product["category"] | "all", string> = {
  all: "전체",
  protect: "보호",
  release: "해소",
  record: "기록",
  gift: "선물",
};
