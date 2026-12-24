"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { KAKAO_CHAT, NAV_LINKS } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-(length:--line) border-ink bg-paper">
      <a
        href="#main"
        className="absolute left-4 top-3 z-10 -translate-y-24 bg-ink px-4 py-3 text-paper focus:translate-y-0"
      >
        본문으로 건너뛰기
      </a>
      <div className="wrap flex h-(--header) items-center justify-between gap-4">
        <a href="#" className="flex h-full items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/logo-mark.svg" alt="" width={728} height={146} className="hidden h-auto w-16 min-[350px]:block min-[380px]:w-20 lg:w-28" priority />
          <span className="whitespace-nowrap font-display text-2xl leading-none lg:text-3xl">미술마을</span>
        </a>

        <div className="flex items-center gap-2 lg:gap-8">
          <nav aria-label="주 메뉴" className="hidden gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-2 font-medium decoration-red decoration-4 underline-offset-8 hover:underline"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={KAKAO_CHAT}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center whitespace-nowrap rounded-full bg-ink px-4 text-sm font-bold text-paper transition-colors hover:bg-sun hover:text-ink sm:px-6 sm:text-base"
          >
            상담 문의
          </a>
          <button
            type="button"
            className="relative size-11 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className={`absolute left-2 right-2 h-1 rounded-full bg-ink transition-all ${open ? "top-5 rotate-45" : "top-3.5"}`} />
            <span className={`absolute left-2 right-2 h-1 rounded-full bg-ink transition-all ${open ? "top-5 -rotate-45" : "top-6.5"}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="모바일 메뉴"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-var(--header))] overflow-y-auto border-y-(length:--line) border-ink bg-paper lg:hidden"
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="wrap block border-b-2 border-ink/15 py-4 font-display text-2xl last:border-0 active:bg-sun"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
