import { Arrow, Instagram } from "@/components/icons";
import { INSTAGRAM, NAVER_BLOG } from "@/lib/site";

const CHANNELS = [
  {
    href: INSTAGRAM,
    color: "bg-violet",
    icon: <Instagram className="size-10" />,
    name: "Instagram",
    handle: "@arttown_academy",
    desc: "수업 현장의 생생한 순간들과 아이들의 작품을 매일 업데이트합니다. 미술마을의 일상을 만나보세요.",
    cta: "인스타그램 바로가기",
  },
  {
    href: NAVER_BLOG,
    color: "bg-green",
    icon: <span aria-hidden className="font-sans text-4xl font-black leading-10">N</span>,
    name: "Blog",
    handle: "미술마을 공식 블로그",
    desc: "교육 칼럼, 미술 교육 팁, 전시 후기 등 깊이 있는 콘텐츠를 블로그에서 만나보실 수 있습니다.",
    cta: "블로그 바로가기",
  },
];

export default function Sns() {
  return (
    <section id="sns">
      <div className="wrap grid gap-x-16 gap-y-6 pb-14 pt-20 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pb-20 lg:pt-32">
        <h2 className="title">
          미술마을의
          <br />
          이야기를 만나보세요
        </h2>
        <p className="max-w-xl text-lg leading-relaxed">
          인스타그램과 블로그에서 수업 현장, 학생 작품, 교육 이야기를 생생하게 전합니다.
        </p>
      </div>

      <div className="grid border-y-(length:--line) border-ink md:grid-cols-2">
        {CHANNELS.map((c) => (
          <a
            key={c.name}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col gap-10 border-ink px-[clamp(1.25rem,4vw,4.5rem)] py-12 transition-colors duration-300 last:border-t-(length:--line) hover:bg-ink hover:text-paper focus-visible:-outline-offset-8 md:py-16 md:last:border-l-(length:--line) md:last:border-t-0 ${c.color}`}
          >
            <div className="flex items-center justify-between">
              {c.icon}
              <Arrow className="size-12 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <div>
              <h3 className="text-[clamp(2.75rem,6vw,5rem)] leading-none tracking-[-0.02em]">{c.name}</h3>
              <p className="mt-2 font-bold">{c.handle}</p>
            </div>
            <p className="max-w-md text-lg leading-relaxed">{c.desc}</p>
            <span className="mt-auto text-lg font-bold underline decoration-3 underline-offset-8">{c.cta}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
