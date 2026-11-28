import { CheckCircle2, ChevronLeft, ChevronRight, Clock, Radio } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PILKADES_CONFIG, type StatusTahapan, type TahapanPilkades } from '../data/pilkadesConfig';

const AUTO_SLIDE_INTERVAL_MS = 3000;

function StatusBadge({ status }: { status: StatusTahapan }) {
  if (status === 'selesai') {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
        <span>Selesai</span>
      </span>
    );
  }

  if (status === 'berlangsung') {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-[#0B1F3A]">
        <Radio
          className="animate-status-breathe h-3.5 w-3.5 shrink-0 text-[#B91C1C]"
          aria-hidden="true"
        />
        <span>Sedang Berlangsung</span>
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
      <Clock className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
      <span>Akan Datang</span>
    </span>
  );
}

export function JadwalSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const programmaticTargetRef = useRef<number | null>(null);
  const scrollResetTimerRef = useRef<number | null>(null);

  const allStages: TahapanPilkades[] = PILKADES_CONFIG.jadwalTahapan;
  const totalSlides = allStages.length;

  useEffect(() => {
    return () => {
      if (scrollResetTimerRef.current !== null) {
        window.clearTimeout(scrollResetTimerRef.current);
      }
    };
  }, []);

  const goToSlide = (index: number) => {
    if (totalSlides === 0) return;
    const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
    setActiveSlide(normalized);
    const track = trackRef.current;
    if (!track) return;

    programmaticTargetRef.current = normalized;
    if (scrollResetTimerRef.current !== null) {
      window.clearTimeout(scrollResetTimerRef.current);
    }
    scrollResetTimerRef.current = window.setTimeout(() => {
      programmaticTargetRef.current = null;
      scrollResetTimerRef.current = null;
    }, 950);

    track.scrollTo({ left: normalized * track.clientWidth, behavior: 'smooth' });
  };

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    const timer = window.setTimeout(() => {
      const next = (activeSlide + 1) % totalSlides;
      setActiveSlide(next);
      const track = trackRef.current;
      if (!track) return;

      programmaticTargetRef.current = next;
      if (scrollResetTimerRef.current !== null) {
        window.clearTimeout(scrollResetTimerRef.current);
      }
      scrollResetTimerRef.current = window.setTimeout(() => {
        programmaticTargetRef.current = null;
        scrollResetTimerRef.current = null;
      }, 950);

      track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeSlide, isPaused, totalSlides]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;

    const target = programmaticTargetRef.current;
    if (target !== null) {
      if (Math.abs(track.scrollLeft - target * track.clientWidth) <= 2) {
        programmaticTargetRef.current = null;
        if (scrollResetTimerRef.current !== null) {
          window.clearTimeout(scrollResetTimerRef.current);
          scrollResetTimerRef.current = null;
        }
      }
      return;
    }

    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== activeSlide && index >= 0 && index < totalSlides) {
      setActiveSlide(index);
    }
  };

  return (
    <section
      id="jadwal-tahapan"
      className="border-t border-slate-200 bg-[#F1F5F9] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tajuk Seksi */}
        <div className="border-b border-slate-300/80 pb-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
              Linimasa Resmi Penyelenggaraan
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-[#0B1F3A] sm:text-3xl">
              {PILKADES_CONFIG.judulJadwalUtama}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Seluruh rangkaian tahapan dilaksanakan secara berurutan, transparan, dan
              terbuka bagi pengawasan masyarakat Desa Ngringin.
            </p>
          </div>
        </div>

        {/* Kontrol Carousel & Stepper Tabs */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-slate-600 sm:text-sm">
              Geser atau pilih tahap · Slide otomatis tiap 3 detik
            </p>

            {totalSlides > 0 && (
              <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                <strong
                  data-testid="tahapan-slide-counter"
                  className="text-xs font-semibold tabular-nums text-[#0B1F3A] sm:text-sm"
                >
                  Tahap {activeSlide + 1} dari {totalSlides}
                </strong>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlide - 1)}
                    aria-label="Tahap sebelumnya"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/80 bg-white text-[#0B1F3A] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlide + 1)}
                    aria-label="Tahap berikutnya"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/80 bg-white text-[#0B1F3A] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Navigasi Cepat Antar Tahap (Stepper Tabs) */}
          {totalSlides > 1 && (
            <div
              role="tablist"
              aria-label="Pilih slide tahapan"
              className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2"
            >
              {allStages.map((tahap, index) => {
                const isSelected = index === activeSlide;
                const stageNumber = Number(tahap.urutan);
                return (
                  <button
                    key={tahap.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={tahap.namaTahapan}
                    onClick={() => goToSlide(index)}
                    className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg border px-1.5 py-2 text-center text-xs font-semibold leading-snug transition-colors sm:px-3 sm:text-sm lg:flex-row lg:justify-start lg:gap-2 lg:px-3.5 lg:text-left ${
                      isSelected
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white shadow-xs'
                        : 'border-slate-300/80 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tabular-nums ${
                        isSelected
                          ? 'bg-[#D4AF37] text-[#0B1F3A]'
                          : 'bg-slate-100 text-[#0B1F3A]'
                      }`}
                    >
                      {tahap.urutan}
                    </span>
                    <span className="text-[11px] font-semibold lg:hidden">
                      Tahap {stageNumber}
                    </span>
                    <span className="hidden lg:inline">
                      {tahap.namaTahapan.replace(/^Tahap\s+\d+:\s*/i, '')}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Slider Horizontal Tahapan (Swipeable & Snap per Tahap) */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Slider Tahapan Pilkades"
            aria-live="off"
            className="mt-4"
          >
            <div
              ref={trackRef}
              data-testid="tahapan-timeline"
              onScroll={handleTrackScroll}
              className="flex snap-x snap-mandatory items-start overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {allStages.map((tahap) => {
              const isActive = tahap.status === 'berlangsung';
              const isDone = tahap.status === 'selesai';

              return (
                <article
                  key={tahap.id}
                  data-testid={`tahapan-slide-${tahap.urutan}`}
                  className="w-full shrink-0 snap-start"
                >
                  <div
                    className={`rounded-xl border bg-white p-5 transition-colors sm:p-7 ${
                      isActive ? 'border-[#0B1F3A]/40 shadow-sm' : 'border-slate-300/80'
                    }`}
                  >
                    {/* Header Tahap Utama */}
                    <div className="border-b border-slate-100 pb-5">
                      <div className="mb-3 flex items-center justify-between gap-3 sm:hidden">
                        <span
                          aria-hidden="true"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold tabular-nums ${
                            isActive
                              ? 'border-[#C59B27] bg-[#0B1F3A] text-[#FDE68A] shadow-xs'
                              : isDone
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                              : 'border-slate-300 bg-slate-50 text-slate-600'
                          }`}
                        >
                          {tahap.urutan}
                        </span>
                        <StatusBadge status={tahap.status} />
                      </div>

                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-4">
                          <span
                            aria-hidden="true"
                            className={`hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold tabular-nums sm:flex ${
                              isActive
                                ? 'border-[#C59B27] bg-[#0B1F3A] text-[#FDE68A] shadow-xs'
                                : isDone
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                                : 'border-slate-300 bg-slate-50 text-slate-600'
                            }`}
                          >
                            {tahap.urutan}
                          </span>

                          <div>
                            <p className="text-xs font-semibold tabular-nums text-[#991B1B] sm:text-sm">
                              {tahap.rentangTanggal}
                            </p>
                            <h3 className="mt-1 text-lg font-bold text-[#0B1F3A] sm:text-xl">
                              {tahap.namaTahapan}
                            </h3>
                            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
                              {tahap.keterangan}
                            </p>
                          </div>
                        </div>

                        <div className="hidden shrink-0 sm:block">
                          <StatusBadge status={tahap.status} />
                        </div>
                      </div>
                    </div>

                    {/* Daftar Rincian Sub-Tahapan */}
                    {tahap.subTahapan.length > 0 && (
                      <ul className="mt-4 divide-y divide-slate-100">
                        {tahap.subTahapan.map((sub) => (
                          <li
                            key={sub.id}
                            className="flex flex-col justify-between gap-3 py-3.5 first:pt-1 last:pb-0 sm:flex-row sm:items-start"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                <h4 className="text-sm font-semibold text-[#0B1F3A] sm:text-base">
                                  {sub.namaSubTahapan}
                                </h4>
                                <span className="text-xs font-medium tabular-nums text-[#991B1B]">
                                  {sub.rentangTanggal}
                                </span>
                              </div>
                              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                                {sub.keterangan}
                              </p>
                            </div>

                            <div className="shrink-0 sm:pt-0.5">
                              <StatusBadge status={sub.status} />
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
