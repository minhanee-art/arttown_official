import Image from "next/image";
import { ADDRESS, INSTAGRAM, NAV_LINKS, NAVER_BLOG, PHONE } from "@/lib/site";

const link = "py-1.5 underline-offset-6 hover:text-sun hover:underline";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-paper">
      <div className="wrap flex flex-col gap-10 pt-16 lg:flex-row lg:justify-between lg:pt-24">
        <p className="font-display text-3xl leading-snug lg:text-4xl lg:leading-snug">
          아이들의 창의력이 자라는 곳,
          <br />
          미술마을 미술학원
        </p>
        <nav aria-label="바닥 메뉴" className="grid grid-cols-2 gap-x-12 self-start sm:grid-cols-[auto_auto]">
          <div className="flex flex-col">
            {NAV_LINKS.filter((l) => l.href !== "#sns").map((l) => (
              <a key={l.href} href={l.href} className={link}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={link}>
              인스타그램
            </a>
            <a href={NAVER_BLOG} target="_blank" rel="noopener noreferrer" className={link}>
              블로그
            </a>
          </div>
        </nav>
      </div>
      <Image src="/logo-mark.svg" alt="" width={728} height={146} className="mt-16 h-auto w-full invert lg:mt-20" />
      <div className="wrap flex flex-col gap-1 py-8 text-sm leading-relaxed text-paper/75 lg:flex-row lg:flex-wrap lg:gap-x-8">
        <p>
          미술마을 미술학원, {ADDRESS}, 대표 연락처 {PHONE}
        </p>
        <p>영업시간 평일 12:30 - 18:30, 토, 일 휴무</p>
        <p className="lg:ml-auto">&copy; 2026 미술마을 미술학원. All rights reserved.</p>
      </div>
    </footer>
  );
}
