import Image from "next/image";

const VALUES = [
  {
    title: "과정 중심 교육",
    desc: "결과보다 과정을 중시합니다. 아이가 그림을 그리며 느끼고 생각하는 모든 순간이 교육입니다.",
  },
  {
    title: "개성 존중",
    desc: "모든 아이에게는 고유한 시선이 있습니다. 획일적 정답이 아닌, 각자의 표현을 존중하고 격려합니다.",
  },
  {
    title: "창의적 사고력",
    desc: "미술을 통해 관찰력, 상상력, 문제해결력을 키웁니다. 미술은 생각하는 힘을 기르는 도구입니다.",
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy">
      <div className="wrap grid gap-x-16 gap-y-6 pb-14 pt-20 lg:grid-cols-2 lg:items-end lg:pb-20 lg:pt-32">
        <h2 className="title">
          원장선생님의
          <br />
          교육 철학
        </h2>
        <p className="max-w-xl text-lg leading-relaxed">
          미술마을은 &ldquo;모든 아이는 예술가이다&rdquo;라는 믿음에서 출발합니다. 아이들이 자유롭게
          상상하고, 실험하며, 자신만의 세계를 만들어갈 수 있도록 안내합니다.
        </p>
      </div>

      <div className="grid border-y-(length:--line) border-ink lg:grid-cols-2">
        <div className="relative aspect-square border-ink max-lg:border-b-(length:--line) lg:aspect-auto lg:min-h-[42rem] lg:border-r-(length:--line)">
          <Image
            src="/images/brush.jpg"
            alt="붓을 쥔 아이의 손이 크레파스 그림 위에 색을 더하는 모습"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <figure className="flex flex-col justify-center gap-10 bg-blue px-[clamp(1.25rem,4vw,4.5rem)] py-16 lg:py-20">
          <blockquote className="font-display text-[clamp(1.75rem,3.1vw,2.9rem)] leading-[1.45] tracking-[-0.01em]">
            아이들에게 그림을 &lsquo;잘&rsquo; 그리게 하는 것이 아니라, 그림을 통해 세상을
            &lsquo;깊이&rsquo; 바라보게 하는 것. 그것이 미술마을의 교육입니다.
          </blockquote>
          <figcaption className="leading-relaxed">
            <strong className="block text-lg">원장 선생님</strong>
            미술마을 미술학원 대표, 10년 교육 경력
          </figcaption>
        </figure>
      </div>

      <dl className="wrap py-10 lg:py-16">
        {VALUES.map((v) => (
          <div
            key={v.title}
            className="grid gap-x-16 gap-y-3 border-b-3 border-ink py-8 last:border-0 lg:grid-cols-2 lg:items-center lg:py-11"
          >
            <dt className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-tight">{v.title}</dt>
            <dd className="max-w-xl text-lg leading-relaxed">{v.desc}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
