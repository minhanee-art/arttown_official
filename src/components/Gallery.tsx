/* 작품 이미지 추가 후 page.tsx에서 활성화 예정. 각 항목의 색 면을 next/image로 바꾸면 된다. */
const WORKS = [
  { color: "bg-pink", category: "수채화", label: "봄의 정원", age: "초등 3학년" },
  { color: "bg-blue", category: "아크릴", label: "바닷속 세계", age: "초등 5학년" },
  { color: "bg-sun", category: "콜라주", label: "나의 우주", age: "7세" },
  { color: "bg-green", category: "소묘", label: "정물화", age: "중등 1학년" },
  { color: "bg-violet", category: "판화", label: "동물 친구들", age: "초등 2학년" },
  { color: "bg-red", category: "입체조형", label: "상상의 집", age: "6세" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="wrap py-20 lg:py-32">
      <h2 className="title">학생 작품</h2>
      <p className="mt-6 max-w-xl text-lg leading-relaxed">
        아이들의 진지하고도 즐거운 시선이 담긴 작품들입니다. 각 작품에는 아이만의 이야기가 있습니다.
      </p>
      <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-8">
        {WORKS.map((w) => (
          <li key={w.label}>
            <div className={`aspect-[4/5] border-(length:--line) border-ink ${w.color}`} />
            <p className="mt-3 font-display text-xl">{w.label}</p>
            <p className="text-sm">
              {w.category}, {w.age}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
