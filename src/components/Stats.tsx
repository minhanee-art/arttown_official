function Num({ color, children }: { color: string; children: React.ReactNode }) {
  return <strong className={`rounded-[0.25em] px-[0.2em] font-normal ${color}`}>{children}</strong>;
}

export default function Stats() {
  return (
    <section aria-label="미술마을 기록" className="wrap py-20 lg:py-32">
      <p className="max-w-6xl font-display text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.5] tracking-[-0.02em]">
        <Num color="bg-red">10년</Num> 넘게 아이들을 가르쳤습니다. <Num color="bg-blue">500명</Num>이 넘는
        아이가 졸업했고, <Num color="bg-green">50회</Num> 넘게 전시에 참여했습니다. 학부모 만족도는{" "}
        <Num color="bg-violet">98%</Num>입니다.
      </p>
    </section>
  );
}
