import { Arrow, Kakao, Pin } from "@/components/icons";
import { ADDRESS, KAKAO_CHANNEL, KAKAO_CHAT, NAVER_MAP, PHONE } from "@/lib/site";

const link = "py-2 underline decoration-2 underline-offset-6 hover:decoration-4";

export default function Contact() {
  return (
    <section id="contact" className="border-t-(length:--line) border-ink bg-blue">
      <div className="wrap grid gap-x-20 gap-y-20 py-20 lg:grid-cols-2 lg:py-32">
        <div className="flex flex-col">
          <h2 className="title">상담 문의</h2>
          <p className="mt-6 text-lg">카카오톡으로 편하게 상담하세요</p>
          <a
            href={KAKAO_CHAT}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 flex grow flex-col justify-between gap-12 rounded-xl border-(length:--line) border-ink bg-kakao p-6 transition-colors hover:bg-paper sm:p-9 lg:min-h-80"
          >
            <span className="flex items-start justify-between">
              <Kakao className="size-20 sm:size-28" />
              <Arrow className="size-12 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
            <span className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">카카오톡 상담하기</span>
          </a>
        </div>

        <div>
          <h2 className="title">오시는 길</h2>
          <dl className="mt-6 text-lg [&_dt]:font-display [&_dt]:text-xl [&>div]:border-b-3 [&>div]:border-ink [&>div]:py-6">
            <div>
              <dt>주소</dt>
              <dd className="mt-1">{ADDRESS}</dd>
            </div>
            <div>
              <dt>연락처</dt>
              <dd className="flex flex-wrap gap-x-6">
                <a href={`tel:${PHONE}`} className={link}>
                  {PHONE}
                </a>
                <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className={link}>
                  카카오채널
                </a>
              </dd>
            </div>
            <div>
              <dt>운영시간</dt>
              <dd className="mt-1">평일 12:30 - 18:30, 토, 일 휴무</dd>
              <dd aria-hidden className="mt-4 grid max-w-sm grid-cols-7 gap-1.5 text-center font-bold">
                {[..."월화수목금토일"].map((d, i) => (
                  <span
                    key={d}
                    className={`rounded-md border-2 border-ink py-2 ${i < 5 ? "bg-sun" : "border-dashed"}`}
                  >
                    {d}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <a
            href={NAVER_MAP}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-ink px-7 text-lg font-bold text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            <Pin />
            네이버 지도에서 찾기
          </a>
        </div>
      </div>
    </section>
  );
}
