import { Lines, Paint, type Shape } from "@/components/House";

/* 나이가 오를수록 집이 높아진다 */
const PROGRAMS: {
  shape: Shape;
  color: string;
  height: string;
  age: string;
  title: string;
  subtitle: string;
  desc: string;
  topics: string[];
}[] = [
  {
    shape: "book",
    color: "var(--color-red)",
    height: "max-md:[--roof:2.5rem] lg:min-h-[38rem]",
    age: "5 - 7세",
    title: "꼬마 예술가",
    subtitle: "감각 탐색 미술",
    desc: "다양한 재료와 감각 놀이를 통해 미술에 대한 흥미와 표현력의 기초를 형성합니다.",
    topics: ["감각 탐색 놀이", "색채 실험", "자유 드로잉", "입체 조형"],
  },
  {
    shape: "pencil",
    color: "var(--color-blue)",
    height: "lg:min-h-[43rem]",
    age: "초등 1 - 3학년",
    title: "상상 화가",
    subtitle: "창의 표현 미술",
    desc: "관찰력과 상상력을 바탕으로 자신만의 작품 세계를 구축하기 시작합니다.",
    topics: ["관찰 드로잉", "수채화 기초", "판화 / 콜라주", "스토리텔링 미술"],
  },
  {
    shape: "cup",
    color: "var(--color-green)",
    height: "lg:min-h-[48rem]",
    age: "초등 4 - 6학년",
    title: "주니어 아티스트",
    subtitle: "기법 심화 미술",
    desc: "미술의 기본 원리를 이해하고, 다양한 기법을 실험하며 작품의 완성도를 높여갑니다.",
    topics: ["소묘 / 정밀묘사", "아크릴 / 유화", "디자인 기초", "미술사 탐구"],
  },
  {
    shape: "palette",
    color: "var(--color-violet)",
    height: "lg:min-h-[53rem]",
    age: "중등",
    title: "영 크리에이터",
    subtitle: "심화 & 포트폴리오",
    desc: "미술 입시를 포함한 심화 교육과 개인 포트폴리오 제작을 진행합니다.",
    topics: ["인체 드로잉", "포트폴리오 구성", "입시 실기", "현대미술 분석"],
  },
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="border-t-(length:--line) border-ink bg-sun">
      <div className="wrap pt-20 lg:pt-28">
        <h2 className="title">
          연령별
          <br />
          맞춤 커리큘럼
        </h2>
        <p className="mt-6 max-w-[min(36rem,100%)] text-lg lg:max-w-[min(36rem,43vw)] leading-relaxed">
          아이의 발달 단계에 맞춘 체계적인 커리큘럼으로, 자연스러운 성장을 이끌어냅니다. 각 단계는
          유기적으로 연결되어 있습니다.
        </p>
      </div>

      <ol className="mx-auto grid max-w-[96rem] gap-y-14 px-5 pt-16 [--roof:7rem] sm:px-10 md:grid-cols-2 md:items-end lg:-mt-32 lg:grid-cols-4 lg:pt-0 lg:[--roof:clamp(8rem,12vw,11rem)]">
        {PROGRAMS.map((p) => (
          <li key={p.title} className={`relative flex flex-col ${p.height}`}>
            <Paint shape={p.shape} color="var(--color-paper)" whole />
            <Paint shape={p.shape} color={p.color} className="pour-scroll" />
            <Lines shape={p.shape} />
            <div className="relative flex grow flex-col px-6 pb-8 pt-[calc(var(--roof)+1.5rem)] lg:px-7">
              <p className="text-lg font-bold">{p.age}</p>
              <h3 className="mt-1 text-[2.1rem] leading-tight lg:text-[1.8rem] xl:text-[2.1rem] tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-1 font-bold">{p.subtitle}</p>
              <p className="mt-4 leading-relaxed">{p.desc}</p>
              <ul className="mt-auto pt-8 font-medium">
                {p.topics.map((t) => (
                  <li key={t} className="border-t-2 border-ink py-2.5">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <div className="border-b-(length:--line) border-ink" />
    </section>
  );
}
