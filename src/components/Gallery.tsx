import Image from "next/image";

/* 사진과 설명은 미술마을 네이버 블로그 글에서 가져왔다. 아이 얼굴이나 이름이 보이는 사진은 쓰지 않는다. */
const WORKS = [
  { file: "landscape", w: 700, h: 965, title: "풍경", note: "아크릴, 방학특강", alt: "해가 뜨는 산과 돛단배가 뜬 강을 선명한 색면으로 칠한 캔버스" },
  { file: "stones", w: 966, h: 668, title: "반려 돌멩이", note: "그림책 감상과 만들기", alt: "표정을 그려 넣은 색색의 돌멩이들이 꾸민 상자에 담긴 모습" },
  { file: "lamps", w: 735, h: 675, title: "안아주는 무드등", note: "클림트 감상 수업, 유치부", alt: "서로 껴안은 사람 그림이 불 켜진 컵 조명 위에 서 있는 모습" },
  { file: "stars", w: 966, h: 655, title: "하늘과 별", note: "LED 페이퍼아트, 유치부", alt: "검은 캔버스에 그린 별자리와 행성 사이로 작은 전구가 빛나는 모습" },
  { file: "deer", w: 966, h: 836, title: "지우개 그림", note: "연필, 스페셜 드로잉", alt: "연필로 까맣게 칠한 바탕을 지우개로 지워 그린 사슴" },
  { file: "clocks", w: 966, h: 1288, title: "꿈속의 시계", note: "달리 감상 수업, 유치부", alt: "녹아내리는 모양의 파란 시계들에 숫자와 콧수염 난 얼굴을 그린 작품" },
  { file: "horse", w: 966, h: 988, title: "올해의 말", note: "커피, 스페셜 드로잉", alt: "커피의 농담으로 그린 달리는 말과 그림을 그리는 손" },
  { file: "cups", w: 965, h: 750, title: "찻잔과 미니팟", note: "도자기 공예, 방학특강", alt: "손으로 빚어 구운 하얀 도자기 다섯 점" },
  { file: "brush", w: 900, h: 1080, title: "소묘 릴레이", note: "연필, 초등 5학년부터 중등부", alt: "연필로 정밀하게 그린 납작붓 소묘와 연필을 쥔 손" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="wrap pt-20 lg:pt-32">
      <h2 className="title">학생 작품</h2>
      <p className="mt-6 max-w-xl text-lg leading-relaxed">
        아이들의 진지하고도 즐거운 시선이 담긴 작품들입니다. 각 작품에는 아이만의 이야기가 있습니다.
      </p>
      <ul className="mt-14 columns-2 gap-x-4 lg:columns-3 lg:gap-x-8">
        {WORKS.map((w) => (
          <li key={w.file} className="break-inside-avoid pb-8 lg:pb-12">
            <Image
              src={`/images/works/${w.file}.jpg`}
              alt={w.alt}
              width={w.w}
              height={w.h}
              sizes="(min-width: 1024px) 30vw, 50vw"
              className="h-auto w-full border-(length:--line) border-ink"
            />
            <p className="mt-3 font-display text-xl lg:text-2xl">{w.title}</p>
            <p className="text-sm lg:text-base">{w.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
