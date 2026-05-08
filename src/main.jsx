const { useRef, useState } = React;
const { createRoot } = ReactDOM;

const sampleText = {
  title: '풍기 프리미엄 6년근 인삼',
  subtitle: '맑은 산바람과 깊은 토양이 키운 귀한 선물',
  body: '풍기인삼의 깊은 향과 단단한 조직감이 살아있는 프리미엄 홍삼·수삼 세트를 소중한 분께 전해보세요.',
  footer: '정성으로 고른 건강한 한 뿌리 · 풍기인삼농협 감성 디자인',
};

function App() {
  const [cardText, setCardText] = useState(sampleText);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef(null);

  const updateText = (field, value) => {
    setCardText((current) => ({ ...current, [field]: value }));
  };

  const downloadPng = async () => {
    if (!cardRef.current) return;

    setIsDownloading(true);
    try {
      const dataUrl = await htmlToImage.toPng(cardRef.current, {
        width: 1080,
        height: 1350,
        pixelRatio: 1,
        cacheBust: true,
        style: {
          width: '1080px',
          height: '1350px',
          transform: 'scale(1)',
          transformOrigin: 'top left',
        },
      });

      const link = document.createElement('a');
      link.download = 'premium-insam-card-news.png';
      link.href = dataUrl;
      link.click();
    } catch (error) {
      alert('이미지를 만드는 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.');
      console.error(error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5efe3] px-5 py-8 text-[#3b2314] md:px-10">
      <section className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-start">
        <aside className="w-full rounded-[2rem] border border-[#d7bd79]/60 bg-white/75 p-6 shadow-xl shadow-[#6e4a20]/10 backdrop-blur lg:sticky lg:top-8 lg:max-w-md">
          <p className="text-sm font-bold tracking-[0.3em] text-[#b58a2b]">INSTAGRAM CARD NEWS</p>
          <h1 className="mt-3 text-3xl font-black leading-tight md:text-4xl">
            인삼 카드뉴스를<br />쉽게 만들어 보세요
          </h1>
          <p className="mt-4 text-sm leading-6 text-[#6d523d]">
            왼쪽 입력칸에 글을 쓰면 오른쪽 프리미엄 인삼 홍보 카드에 바로 반영됩니다.
            완성 후 PNG 다운로드 버튼을 누르면 1080x1350 크기 이미지가 저장됩니다.
          </p>

          <div className="mt-7 space-y-5">
            <TextInput label="제목" value={cardText.title} onChange={(value) => updateText('title', value)} />
            <TextInput label="부제목" value={cardText.subtitle} onChange={(value) => updateText('subtitle', value)} />
            <TextArea label="본문" value={cardText.body} onChange={(value) => updateText('body', value)} />
            <TextInput label="하단 문구" value={cardText.footer} onChange={(value) => updateText('footer', value)} />
          </div>

          <button
            type="button"
            onClick={downloadPng}
            disabled={isDownloading}
            className="mt-8 w-full rounded-2xl bg-gradient-to-r from-[#7b481d] via-[#a56e24] to-[#d2a640] px-5 py-4 text-lg font-black text-white shadow-lg shadow-[#8b5b23]/30 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-wait disabled:opacity-70"
          >
            {isDownloading ? 'PNG 만드는 중...' : 'PNG 이미지 다운로드'}
          </button>
        </aside>

        <section className="flex w-full justify-center overflow-hidden rounded-[2rem] border border-[#d7bd79]/50 bg-[#e9dcc6]/70 p-4 shadow-inner md:p-8">
          <div className="preview-frame">
            <div className="preview-card-scale">
              <CardPreview ref={cardRef} cardText={cardText} />
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

function TextInput({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="text-sm font-extrabold text-[#5b3820]">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-[#d8c28c] bg-[#fffaf0] px-4 py-3 text-base outline-none transition focus:border-[#b8862d] focus:ring-4 focus:ring-[#d6aa45]/20"
      />
    </label>
  );
}

function TextArea({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="text-sm font-extrabold text-[#5b3820]">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows="5"
        className="mt-2 w-full resize-none rounded-2xl border border-[#d8c28c] bg-[#fffaf0] px-4 py-3 text-base leading-7 outline-none transition focus:border-[#b8862d] focus:ring-4 focus:ring-[#d6aa45]/20"
      />
    </label>
  );
}

const CardPreview = React.forwardRef(function CardPreview({ cardText }, ref) {
  return (
    <article
      ref={ref}
      className="relative h-[1350px] w-[1080px] overflow-hidden bg-[#efe3cc] text-[#3a2112] shadow-2xl"
    >
      <div className="ginseng-pattern absolute inset-0 opacity-50" />
      <div className="absolute inset-10 rounded-[70px] border-[3px] border-[#d9b65d]/70" />
      <div className="absolute inset-16 rounded-[58px] border border-[#7c4a1f]/20" />
      <div className="absolute -right-36 -top-32 h-[480px] w-[480px] rounded-full bg-[#d6aa45]/30 blur-2xl" />
      <div className="absolute -bottom-44 -left-40 h-[560px] w-[560px] rounded-full bg-[#7b481d]/15 blur-3xl" />

      <div className="relative z-10 flex h-full flex-col px-24 py-24">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-black tracking-[0.35em] text-[#a87924]">PREMIUM GINSENG</p>
            <p className="mt-3 text-xl font-bold tracking-[0.2em] text-[#6d4a27]">PUNGGI INSAM STYLE</p>
          </div>
          <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#d4ad4b] bg-[#fff7e8]/80 text-center text-2xl font-black leading-tight text-[#7a471c] shadow-lg">
            6년근<br />명품
          </div>
        </header>

        <section className="mt-28 max-w-[820px]">
          <div className="mb-10 h-2 w-44 rounded-full bg-gradient-to-r from-[#7b481d] to-[#d7aa3f]" />
          <h2 className="whitespace-pre-line break-keep text-[88px] font-black leading-[1.05] tracking-[-0.06em] text-[#321a0e]">
            {cardText.title || '제목을 입력하세요'}
          </h2>
          <p className="mt-10 whitespace-pre-line break-keep text-[38px] font-extrabold leading-[1.35] text-[#9a6a24]">
            {cardText.subtitle || '부제목을 입력하세요'}
          </p>
        </section>

        <section className="relative mt-16 rounded-[46px] border border-[#d6b564]/70 bg-[#fff8e9]/75 p-12 shadow-2xl shadow-[#6c431d]/10 backdrop-blur-sm">
          <p className="whitespace-pre-line break-keep text-[34px] font-semibold leading-[1.65] text-[#4b2c19]">
            {cardText.body || '본문을 입력하세요'}
          </p>
        </section>

        <div className="relative mt-auto flex items-end justify-between gap-10">
          <GinsengIllustration />
          <div className="mb-4 flex-1 rounded-full border border-[#d8b867] bg-[#3f2414] px-12 py-7 text-center shadow-xl">
            <p className="whitespace-pre-line break-keep text-[28px] font-black leading-snug tracking-[-0.03em] text-[#ffe7a9]">
              {cardText.footer || '하단 문구를 입력하세요'}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
});

function GinsengIllustration() {
  return (
    <div className="relative h-[360px] w-[310px] shrink-0">
      <div className="absolute left-[125px] top-4 h-52 w-16 rotate-6 rounded-[45%] bg-gradient-to-b from-[#f6ead4] to-[#c79955] shadow-lg" />
      <div className="absolute left-[94px] top-[160px] h-40 w-12 -rotate-[28deg] rounded-full bg-gradient-to-b from-[#eed3a2] to-[#b97e3f]" />
      <div className="absolute left-[180px] top-[168px] h-44 w-11 rotate-[31deg] rounded-full bg-gradient-to-b from-[#eed3a2] to-[#b97e3f]" />
      <div className="absolute left-[78px] top-[280px] h-28 w-6 -rotate-[50deg] rounded-full bg-[#b97e3f]" />
      <div className="absolute left-[215px] top-[288px] h-24 w-6 rotate-[48deg] rounded-full bg-[#b97e3f]" />
      <div className="absolute left-[78px] top-0 h-24 w-32 -rotate-12 rounded-[100%_0] bg-gradient-to-br from-[#55743a] to-[#9b9f42]" />
      <div className="absolute left-[170px] top-0 h-24 w-32 rotate-12 rounded-[0_100%] bg-gradient-to-bl from-[#55743a] to-[#9b9f42]" />
      <div className="absolute left-[142px] top-[96px] h-24 w-7 bg-[#6f4d22]" />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
