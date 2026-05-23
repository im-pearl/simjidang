export type ArchiveObject = {
  slug: string;
  name: string;
  illustration: string;
  origin: string;
  originalMeaning: string;
  reinterpretation: string;
  relatedProduct?: string;
  decorative?: boolean;
};

export const objects: ArchiveObject[] = [
  {
    slug: "jinmyosu",
    name: "진묘수",
    illustration: "/illust/objects/jinmyosu.svg",
    origin: "백제 무령왕릉 출토. 무덤을 지키는 수호 신수.",
    originalMeaning:
      "왕의 사후 세계를 지키는 경계의 짐승. 무덤이라는 가장 사적인 공간에 외부의 침범을 막는 역할이었다.",
    reinterpretation:
      "왕릉이 지켜야 했던 사후의 경계는 지금 우리에게 디지털 경계가 되었다. 알림·시선·요구가 끊임없이 사적인 공간을 침범하는 시대에 진묘수는 그 경계를 지킨다.",
    relatedProduct: "jinmyosu-keyring",
  },
  {
    slug: "bigyeokjincheonloe",
    name: "비격진천뢰",
    illustration: "/illust/objects/bigyeokjincheonloe.svg",
    origin: "조선 선조 때 만든 시한 폭발 무기. 내부에 화약과 철편을 넣고 도화선의 길이로 폭발 시점을 조절했다.",
    originalMeaning:
      "즉시 터지지 않고 일정 시간이 지난 뒤에 터지는 점이 특이했다. 적이 호기심에 다가왔을 때 폭발했다.",
    reinterpretation:
      "누적된 감정도 같은 구조다. 즉시 표현되지 않고 안에서 시간을 가지다 폭발한다. 비격진천뢰는 그 폭발을 욕조 안에서 천천히 녹는 방식으로 바꾼다.",
    relatedProduct: "bigyeok-bathbomb",
  },
  {
    slug: "hyang",
    name: "향",
    illustration: "/illust/objects/hyang.svg",
    origin: "삼국 시대부터 의식과 일상에 쓰인 향료. 백단·침향·정향 등이 주재료.",
    originalMeaning:
      "공간을 정화하고 마음을 모으는 도구. 짧은 시간 동안 한 가지에 집중하는 행위 자체가 의식이었다.",
    reinterpretation:
      "감각적 위안의 가장 단순한 형태. 한 가닥이 다 탈 때까지의 시간이 하루 중 유일한 정지가 될 수 있다.",
    relatedProduct: "hyang-stick",
  },
  {
    slug: "bujeok",
    name: "부적",
    illustration: "/illust/objects/bujeok.svg",
    origin: "민간 신앙. 노란 종이에 붉은 글씨로 글자나 도형을 그려 휴대했다.",
    originalMeaning:
      "악을 막고 복을 부르는 휴대용 의식. 효과를 믿는 마음이 먼저, 그 다음 종이가 따랐다.",
    reinterpretation:
      "마음을 다스리는 가장 가벼운 도구. 작은 종이 한 장이 지갑 안에 있다는 사실 자체가 안정의 근거가 된다.",
    relatedProduct: "bujeok-paper",
  },
  {
    slug: "jeompae",
    name: "점패",
    illustration: "/illust/objects/jeompae.svg",
    origin: "조선 시대 점복(占卜) 도구. 나무 또는 뼈로 만든 작은 패에 글자가 새겨져 있다.",
    originalMeaning:
      "결정을 외부의 우연에 맡기는 도구. 답을 듣기 위함이 아니라 묻는 행위 자체가 마음을 정리하는 의식이었다.",
    reinterpretation:
      "결정의 회피이자 동시에 마주함. 던지기 전까지 사람은 사실 이미 답을 알고 있다는 것을 점패는 알려준다.",
  },
  {
    slug: "book",
    name: "책더미",
    illustration: "/illust/objects/book.svg",
    origin: "조선 후기의 책가도(冊架圖)에서 가져온 모티프. 책장과 책더미를 그린 정물화.",
    originalMeaning:
      "지식과 격조의 상징. 한편으로는 가지지 못한 책을 그림으로라도 곁에 두려 한 마음의 표현.",
    reinterpretation:
      "심지(心志)라는 이름이 책의 심지에서 왔다. 등불의 심지는 어둠 속에서 작은 빛을 잡아두는 줄. 마음도 같은 것이다.",
    relatedProduct: "simji-notebook",
  },
  {
    slug: "vessel",
    name: "청동 기명",
    illustration: "/illust/objects/vessel.svg",
    origin: "삼국 시대 청동 그릇. 의례용 또는 일상용.",
    originalMeaning: "담는 행위. 비어 있어야 담을 수 있다는 단순한 사실.",
    reinterpretation:
      "비움이 먼저, 채움이 그 다음. 마음이 가득 차 있을 때는 어떤 것도 더 들어오지 못한다.",
    decorative: true,
  },
  {
    slug: "lantern",
    name: "등불",
    illustration: "/illust/objects/lantern.svg",
    origin: "고려·조선의 청사초롱. 한지를 씌운 작은 등.",
    originalMeaning: "어둠을 밝히는 것이 아니라 어둠 속에서 자신의 자리를 표시하는 도구.",
    reinterpretation:
      "심지의 안내자. 사이트의 모든 어두운 화면에서 작게 흔들리는 빛은 이 등불이다.",
    decorative: true,
  },
];

export function getObject(slug: string): ArchiveObject | undefined {
  return objects.find((o) => o.slug === slug);
}
