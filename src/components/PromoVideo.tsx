"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, SoundOff, SoundOn } from "@/components/icons";

const control =
  "flex h-12 flex-1 items-center justify-center gap-2 rounded-full border-3 border-ink font-bold transition-colors hover:bg-ink hover:text-paper";

export default function PromoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  /* 화면에 들어올 때 처음 한 번만 자동 재생해 첫 로딩에서 3.4MB를 아낀다. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        v.play().catch(() => {}); // 절전 모드 등에서 막히면 포스터와 재생 버튼이 남는다
      },
      { threshold: 0.25 },
    );
    observer.observe(v);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (v) v.muted = !v.muted;
  };

  return (
    <section id="video" className="border-b-(length:--line) border-ink bg-pink">
      <div className="wrap grid items-center gap-x-16 gap-y-16 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <h2 className="title">
            미술마을은
            <br />
            이렇게 교육합니다
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            소리가 꺼진 상태로 자동 재생됩니다. 소리 켜기 버튼을 눌러 함께 들어 보세요.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[25rem] rounded-xl border-(length:--line) border-ink bg-paper p-4 pt-10">
          <div aria-hidden className="absolute inset-x-8 top-0 flex -translate-y-1/2 justify-between">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="h-10 w-5 rounded-full border-(length:--line) border-ink" />
            ))}
          </div>
          <video
            ref={videoRef}
            src="/videos/promo.mp4"
            poster="/images/promo-poster.jpg"
            className="aspect-[784/1168] w-full rounded-sm object-cover"
            muted
            loop
            playsInline
            preload="none"
            aria-label="미술마을 홍보 영상"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
          />
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={togglePlay} className={control}>
              {isPlaying ? <Pause /> : <Play />}
              {isPlaying ? "일시정지" : "재생"}
            </button>
            <button type="button" onClick={toggleMute} className={control}>
              {isMuted ? <SoundOff /> : <SoundOn />}
              {isMuted ? "소리 켜기" : "음소거"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
