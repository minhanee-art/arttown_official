/* 로고(ㅁㅅㅁㅇ)의 네 모양을 집으로 키운 것. 지붕 높이는 부모의 --roof 로 정한다. */
export type Shape = "book" | "pencil" | "cup" | "palette";

const OUTLINE: Record<Shape, string> = {
  book: "M0 100V0H100V100",
  pencil: "M0 100L50 0L100 100",
  cup: "M0 100V0H100V100",
  palette: "M0 100A50 100 0 0 1 100 100",
};

/* 물감이 닿는 경계선. 연필은 나무와 심 아래, 물통은 수면 아래만 칠한다. */
const EDGE: Partial<Record<Shape, string>> = {
  pencil: "M0 100Q12.5 78 25 100Q37.5 78 50 100Q62.5 78 75 100Q87.5 78 100 100",
  cup: "M0 46L16.7 32L33.3 46L50 32L66.7 46L83.3 32L100 46",
};

const roofBox = "absolute inset-x-0 top-0 h-(--roof) w-full overflow-visible";

export function Paint({
  shape,
  color,
  whole = false,
  className = "",
  delay = 0,
}: {
  shape: Shape;
  color: string;
  whole?: boolean;
  className?: string;
  delay?: number;
}) {
  const edge = whole ? undefined : EDGE[shape];
  return (
    <span
      aria-hidden
      className={`absolute inset-0 ${className}`}
      style={{ color, animationDelay: delay ? `${delay}ms` : undefined }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={roofBox} fill="currentColor">
        <path d={edge ? `${edge}V100H0Z` : `${OUTLINE[shape]}Z`} />
      </svg>
      <span className="absolute inset-x-0 bottom-0 top-[calc(var(--roof)-1px)] bg-current" />
    </span>
  );
}

export function Lines({ shape }: { shape: Shape }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={`${roofBox} [&_path]:[vector-effect:non-scaling-stroke]`}
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeLinecap="round"
        style={{ strokeWidth: "var(--line)" }}
      >
        <path d={OUTLINE[shape]} />
        {EDGE[shape] && <path d={EDGE[shape]} />}
        {shape === "pencil" && <path d="M36 28L50 0L64 28Z" fill="currentColor" />}
      </svg>
      <span className="absolute -inset-x-[calc(var(--line)/2)] -bottom-(--line) top-(--roof) border-(length:--line) border-t-0" />
      {shape === "book" && (
        <span className="absolute inset-x-[10%] top-0 flex -translate-y-1/2 justify-between">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="h-[clamp(1.25rem,2.6vw,2.5rem)] w-[clamp(0.75rem,1.4vw,1.4rem)] rounded-full border-(length:--line)"
            />
          ))}
        </span>
      )}
      {shape === "palette" && (
        <span className="absolute right-[20%] top-[calc(var(--roof)*0.55)] aspect-square w-[max(1.5rem,15%)] rounded-full border-(length:--line) bg-paper" />
      )}
    </span>
  );
}
