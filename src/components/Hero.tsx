"use client";

import { useState } from "react";
import { Lines, Paint, type Shape } from "@/components/House";
import { KAKAO_CHAT } from "@/lib/site";

const COLORS = ["red", "blue", "green", "violet", "pink", "paper"].map((c) => `var(--color-${c})`);

const HOUSES: { shape: Shape; syllable: string; height: string }[] = [
  { shape: "book", syllable: "미", height: "h-[62%]" },
  { shape: "pencil", syllable: "술", height: "h-full" },
  { shape: "cup", syllable: "마", height: "h-[70%]" },
  { shape: "palette", syllable: "을", height: "h-[86%]" },
];

export default function Hero() {
  /* 집마다 지금까지 칠한 횟수. 색은 COLORS를 순서대로 돈다. */
  const [coats, setCoats] = useState(HOUSES.map(() => 0));

  return (
    <section className="flex min-h-[calc(100svh-var(--header))] flex-col justify-between bg-sun">
      <div className="wrap grid gap-x-12 gap-y-6 pb-10 pt-10 lg:grid-cols-[auto_1fr] lg:items-end lg:pt-16">
        <h1 className="whitespace-nowrap text-[clamp(3.25rem,8.4vw,7.5rem)] leading-[1.06] tracking-[-0.03em]">
          아이들의
          <br />
          창의력이
          <br className="sm:hidden" /> 자라는 곳
        </h1>
        <div>
          <p className="max-w-md text-lg font-medium leading-relaxed lg:text-xl lg:leading-relaxed">
            5세부터 중등까지, 미술마을에서 아이들은 자신만의 시선으로 세상을 바라보고 표현하는 법을
            배웁니다.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={KAKAO_CHAT}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center rounded-full bg-ink px-7 text-lg font-bold text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              상담 예약
            </a>
            <a
              href="#philosophy"
              className="flex h-14 items-center rounded-full border-3 border-ink px-6 text-lg font-bold transition-colors hover:bg-ink hover:text-paper"
            >
              교육철학 알아보기
            </a>
          </div>
        </div>
      </div>

      <div className="relative">
        <p className="wrap mb-3 font-bold lg:absolute lg:inset-x-0 lg:-top-2 lg:mb-0">
          집을 눌러 색칠해 보세요
        </p>
        <div
          role="group"
          aria-label="색칠할 수 있는 미술마을"
          className="grid h-[clamp(13rem,40svh,27rem)] grid-cols-4 items-end overflow-x-clip border-b-(length:--line) border-ink [--roof:clamp(4rem,11vw,10rem)]"
        >
          {HOUSES.map(({ shape, syllable, height }, i) => {
            const coat = coats[i];
            const color = (n: number) => COLORS[(i + n) % COLORS.length];
            return (
              <button
                key={shape}
                type="button"
                aria-label={`${syllable} 집 색칠하기`}
                onClick={() => setCoats(coats.map((n, j) => (j === i ? n + 1 : n)))}
                className={`relative cursor-pointer focus-visible:z-10 ${height}`}
              >
                <Paint shape={shape} color="var(--color-paper)" whole />
                {coat > 0 && <Paint shape={shape} color={color(coat - 1)} />}
                <Paint
                  key={coat}
                  shape={shape}
                  color={color(coat)}
                  className="pour"
                  delay={coat ? 0 : 300 + i * 160}
                />
                <Lines shape={shape} />
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-[0.18em] font-display text-[clamp(4rem,13vw,15svh)] leading-none"
                >
                  {syllable}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
