/**
 * 책가도 오브제 → 브랜드 스토리 챕터 매핑.
 * 오브제 자체에 대한 설명이 아니라, 그 오브제를 단서로 심지 브랜드를 푸는 짧은 단락.
 */

export type StoryChapter = {
  objectSlug: string;
  heading: string;
  paragraphs: string[];
};

export const story: StoryChapter[] = [
  {
    objectSlug: "lantern",
    heading: "이름",
    paragraphs: [
      "심지는 마음의 뜻이라는 한자가 아니다. 등불의 심지에서 가져왔다. 어둠 속에서 작은 빛을 잡아두는 줄.",
      "책의 심지도 같은 단어다. 종이 사이에 들어가 모양을 잡는 가는 막대. 보이지 않지만 그것이 없으면 형태가 무너진다.",
    ],
  },
  {
    objectSlug: "book",
    heading: "방식",
    paragraphs: [
      "옛 유물 하나를 고른다. 그 의미를 지금의 마음으로 다시 읽는다. 의미가 정해지면 그 의미를 담은 작은 물건이 만들어진다.",
      "박물관처럼 유물을 보관하지 않는다. 한약방처럼 처방한다. 그 사이 어디쯤이다.",
    ],
  },
  {
    objectSlug: "jinmyosu",
    heading: "수호",
    paragraphs: [
      "백제 무령왕릉의 진묘수는 사후의 경계를 지켰다. 무덤이라는 가장 사적인 공간에 외부가 들어오지 못하게 했다.",
      "지금의 사적 공간은 화면 안에 있다. 알림과 시선과 요구가 끊임없이 그 안으로 들어온다. 진묘수가 지켜야 하는 것이 옮겨졌을 뿐이다.",
    ],
  },
  {
    objectSlug: "bigyeokjincheonloe",
    heading: "해소",
    paragraphs: [
      "비격진천뢰는 즉시 터지지 않는다. 도화선이 다 타기까지 가만히 있다가 호기심에 다가온 적 앞에서 폭발했다.",
      "누적된 감정도 같은 구조다. 즉시 표현되지 않고 안에서 시간을 가지다 엉뚱한 곳에서 터진다. 폭발을 욕조 안에서 천천히 녹는 방식으로 바꿔 본다.",
    ],
  },
  {
    objectSlug: "hyang",
    heading: "정지",
    paragraphs: [
      "향 한 가닥이 다 타는 데 약 30분이 걸린다. 그 시간 동안 한 가지에만 집중하는 것이 본래의 의식이었다.",
      "지금은 그 30분이 하루 중 유일한 정지가 될 수 있다. 도구는 작고 단순할수록 좋다.",
    ],
  },
  {
    objectSlug: "bujeok",
    heading: "휴대",
    paragraphs: [
      "부적은 효력이 먼저 있고 종이가 그 다음에 따라왔다. 믿는 마음이 종이를 만들었지 종이가 마음을 만든 것이 아니다.",
      "그렇다고 종이가 필요 없는 것은 아니다. 지갑 안에 한 장이 있다는 사실 자체가 안정의 근거가 된다.",
    ],
  },
  {
    objectSlug: "vessel",
    heading: "비움",
    paragraphs: [
      "청동 기명은 담는 도구다. 비어 있어야 담을 수 있다는 단순한 사실로 만들어졌다.",
      "마음이 가득 차 있을 때는 어떤 것도 더 들어오지 못한다. 처방의 첫 단계는 무엇을 더하는 것이 아니라 먼저 비울 자리를 찾는 일이다.",
    ],
  },
  {
    objectSlug: "jeompae",
    heading: "묻는 행위",
    paragraphs: [
      "점패는 답을 듣기 위한 도구가 아니다. 던지기 전까지 사람은 사실 이미 답을 알고 있다.",
      "물음 자체가 마음을 정리하는 의식이다. 심지의 처방소도 같은 방식이다.",
    ],
  },
];

export function getChapter(slug: string): StoryChapter | undefined {
  return story.find((c) => c.objectSlug === slug);
}
