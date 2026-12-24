const REVIEWS = [
  {
    text: "아이가 미술마을에 다니면서 표현력이 눈에 띄게 좋아졌어요. 자기 생각을 그림으로 자유롭게 표현하는 모습이 정말 뿌듯합니다.",
    name: "김OO 학부모님",
    child: "초등 2학년",
  },
  {
    text: "원장선생님의 철학이 느껴지는 수업이에요. 아이를 존중해주시고, 아이 스스로 생각할 수 있도록 이끌어주십니다.",
    name: "이OO 학부모님",
    child: "7세",
  },
  {
    text: "다른 학원에서는 따라 그리기만 했는데, 여기서는 아이가 직접 생각하고 만들어요. 매일 학원 가고 싶다고 합니다.",
    name: "박OO 학부모님",
    child: "초등 4학년",
  },
];

export default function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="wrap py-20 lg:py-32">
      <h2 id="reviews-title" className="title">
        학부모님 후기
      </h2>
      <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-[1.35fr_1fr]">
        {REVIEWS.map((r, i) => (
          <figure key={r.name} className={i ? "" : "lg:row-span-2"}>
            <blockquote
              className={
                i
                  ? "text-xl font-medium leading-relaxed"
                  : "font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.45] tracking-[-0.01em]"
              }
            >
              {r.text}
            </blockquote>
            <figcaption className="mt-5 inline-block border-2 border-ink px-4 py-2 leading-snug">
              <strong className="block">{r.name}</strong>
              <span className="text-sm">{r.child}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
