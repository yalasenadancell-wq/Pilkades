import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileCheck2,
  MapPin,
  Megaphone,
  Shield,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PILKADES_CONFIG } from '../data/pilkadesConfig';
import { calculateCountdown, padTwoDigits } from '../utils/countdown';
import { stepSlideIndex } from '../utils/tahapan';

interface HeroSectionProps {
  onOpenJadwal?: () => void;
  onOpenSyaratCalon?: () => void;
  onOpenBerkasPersyaratan?: () => void;
}

const HERO_AUTO_SLIDE_MS = 5000;

export function HeroSection({
  onOpenJadwal,
  onOpenSyaratCalon,
  onOpenBerkasPersyaratan,
}: HeroSectionProps) {
  const { identitas, pengumumanUtama } = PILKADES_CONFIG;
  const [imageError, setImageError] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    calculateCountdown(identitas.tanggalPemungutanSuaraISO)
  );

  const announcementSlides = pengumumanUtama;
  const totalSlides = 1 + announcementSlides.length;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCountdown(calculateCountdown(identitas.tanggalPemungutanSuaraISO));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [identitas.tanggalPemungutanSuaraISO]);

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) {
      return;
    }

    const slideTimer = window.setInterval(() => {
      setActiveSlide((prev) => stepSlideIndex(prev, 'next', totalSlides));
    }, HERO_AUTO_SLIDE_MS);

    return () => window.clearInterval(slideTimer);
  }, [totalSlides, isPaused]);

  const judulDesa = identitas.namaDesa.toLowerCase().startsWith('desa ')
    ? identitas.namaDesa
    : `Desa ${identitas.namaDesa}`;

  return (
    <section
      id="beranda"
      data-testid="hero-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-[#071426] text-white"
    >
      {/* Gambar Latar Balai Desa dengan Lapisan Scrim Kontras Tinggi */}
      {!imageError && (
        <img
          src={identitas.heroImageUrl}
          alt={`Kantor ${identitas.namaDesa}`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#071426]/95 via-[#0B1F3A]/90 to-[#132E53]/85"
      />
      {/* Garis Aksen Merah-Emas Resmi di Sisi Atas */}
      <div
        aria-hidden="true"
        className="relative h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#D4AF37] to-[#B91C1C]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-18 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Slider Pengumuman Pendaftaran (Slide 1) & Identitas Pilkades (Slide 2) */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="grid grid-cols-1">
              {/* Slide 1+: Pengumuman Resmi Panitia Pilkades */}
              {announcementSlides.map((slide, idx) => {
                const slideIdx = idx;
                const isActive = activeSlide === slideIdx;

                return (
                  <div
                    key={slide.id}
                    data-testid={`hero-slide-${slideIdx}`}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 flex flex-col justify-between transition-opacity duration-500 ${
                      isActive
                        ? 'visible z-10 opacity-100'
                        : 'pointer-events-none invisible z-0 opacity-0'
                    }`}
                  >
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FDE68A] sm:text-sm">
                        <Megaphone className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                        <span>{slide.label}</span>
                      </div>

                      {idx === 0 ? (
                        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                          {slide.judul}
                        </h1>
                      ) : (
                        <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                          {slide.judul}
                        </h2>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/80 bg-gradient-to-r from-[#991B1B] to-[#B91C1C] px-4 py-2 text-sm font-bold tracking-wide text-white shadow-xs sm:text-base">
                          <CalendarDays
                            className="h-4 w-4 shrink-0 text-[#FDE68A]"
                            aria-hidden="true"
                          />
                          <span className="tabular-nums">{slide.tanggalPelaksanaan}</span>
                        </span>
                      </div>

                      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                        <MapPin
                          className="mt-1 h-4 w-4 shrink-0 text-[#D4AF37]"
                          aria-hidden="true"
                        />
                        <span>{slide.tempatDanJam}</span>
                      </p>

                      {slide.jamPendaftaran && slide.jamPendaftaran.length > 0 && (
                        <div className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-amber-100 sm:text-base">
                          <Clock
                            className="mt-1 h-4 w-4 shrink-0 text-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <ul className="space-y-1 font-medium">
                            {slide.jamPendaftaran.map((jadwalBaris, jIdx) => (
                              <li key={jIdx}>{jadwalBaris}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-3 sm:inline-grid sm:grid-cols-2 sm:gap-4">
                      <a
                        href="/syarat-calon"
                        tabIndex={isActive ? 0 : -1}
                        onClick={(e) => {
                          if (onOpenSyaratCalon) {
                            e.preventDefault();
                            onOpenSyaratCalon();
                          }
                        }}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                      >
                        <span>{slide.ctaUtamaLabel}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href="/berkas-persyaratan"
                        tabIndex={isActive ? 0 : -1}
                        onClick={(e) => {
                          if (onOpenBerkasPersyaratan) {
                            e.preventDefault();
                            onOpenBerkasPersyaratan();
                          }
                        }}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                      >
                        <Download
                          className="h-4 w-4 shrink-0 text-[#FDE68A]"
                          aria-hidden="true"
                        />
                        <span>{slide.ctaSekunderLabel}</span>
                      </a>
                    </div>
                  </div>
                );
              })}

              {/* Slide Terakhir (Slide 2): Identitas Resmi Pemilihan Kepala Desa */}
              {(() => {
                const identitySlideIdx = announcementSlides.length;
                const isIdentityActive = activeSlide === identitySlideIdx;

                return (
                  <div
                    data-testid={`hero-slide-${identitySlideIdx}`}
                    aria-hidden={!isIdentityActive}
                    className={`col-start-1 row-start-1 flex flex-col justify-between transition-opacity duration-500 ${
                      isIdentityActive
                        ? 'visible z-10 opacity-100'
                        : 'pointer-events-none invisible z-0 opacity-0'
                    }`}
                  >
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#FDE68A] sm:text-sm">
                        <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {identitas.namaKecamatan} · {identitas.namaKabupaten}
                        </span>
                      </div>

                      <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Pemilihan Kepala {judulDesa} Tahun {identitas.tahunPemilihan}
                      </h2>

                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                        {identitas.slogan}
                      </p>
                    </div>

                    {/* Tombol Aksi Cepat (Lebar Sejajar Sama Panjang & Tombol Utama Emas) */}
                    <div className="mt-7 grid grid-cols-1 gap-3 sm:inline-grid sm:grid-cols-2 sm:gap-4">
                      <a
                        href="/jadwal"
                        tabIndex={isIdentityActive ? 0 : -1}
                        onClick={(e) => {
                          if (onOpenJadwal) {
                            e.preventDefault();
                            onOpenJadwal();
                          }
                        }}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                      >
                        <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Lihat Jadwal Tahapan</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href="/syarat-calon"
                        tabIndex={isIdentityActive ? 0 : -1}
                        onClick={(e) => {
                          if (onOpenSyaratCalon) {
                            e.preventDefault();
                            onOpenSyaratCalon();
                          }
                        }}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                      >
                        <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Syarat Calon</span>
                      </a>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Kontrol Navigasi Slider (Panah Kiri/Kanan & Indikator Slide) */}
            {totalSlides > 1 && (
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => stepSlideIndex(prev, 'prev', totalSlides))
                  }
                  aria-label="Slide sebelumnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors hover:border-[#D4AF37] hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalSlides }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Tampilkan slide ${idx + 1}`}
                      aria-current={activeSlide === idx ? 'true' : undefined}
                      className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                        activeSlide === idx
                          ? 'w-7 bg-[#D4AF37]'
                          : 'w-2.5 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => stepSlideIndex(prev, 'next', totalSlides))
                  }
                  aria-label="Slide berikutnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors hover:border-[#D4AF37] hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <span className="ml-1 text-xs font-medium tabular-nums text-slate-300">
                  {activeSlide + 1} / {totalSlides}
                </span>
              </div>
            )}
          </div>

          {/* Kolom Kanan: Panel Hitung Mundur Resmi Menuju Pemungutan Suara */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div
              data-testid="countdown-card"
              className="rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-7"
            >
              <div className="border-b border-slate-200 pb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                  Hitung Mundur Hari Pemungutan Suara
                </p>
                <p className="mt-1 text-xl font-bold tracking-tight text-[#0B1F3A]">
                  {identitas.tanggalPemungutanSuaraTeks}
                </p>
              </div>

              {countdown.isExpired ? (
                <div className="my-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-base font-bold text-emerald-900">
                    Hari Pemungutan Suara Telah Tiba
                  </p>
                  <p className="mt-1 text-sm text-emerald-800">
                    Silakan menggunakan hak pilih Anda di TPS mulai pukul{' '}
                    {identitas.jamPemungutanSuara}.
                  </p>
                </div>
              ) : (
                <div
                  aria-label="Penghitung waktu mundur pemungutan suara"
                  className="my-5 grid grid-cols-4 divide-x divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 py-4 text-center"
                >
                  <div className="px-2">
                    <span
                      data-testid="countdown-days"
                      className="block text-2xl font-bold tabular-nums text-[#0B1F3A] sm:text-3xl"
                    >
                      {padTwoDigits(countdown.days)}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-slate-600">
                      Hari
                    </span>
                  </div>
                  <div className="px-2">
                    <span
                      data-testid="countdown-hours"
                      className="block text-2xl font-bold tabular-nums text-[#0B1F3A] sm:text-3xl"
                    >
                      {padTwoDigits(countdown.hours)}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-slate-600">
                      Jam
                    </span>
                  </div>
                  <div className="px-2">
                    <span
                      data-testid="countdown-minutes"
                      className="block text-2xl font-bold tabular-nums text-[#0B1F3A] sm:text-3xl"
                    >
                      {padTwoDigits(countdown.minutes)}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-slate-600">
                      Menit
                    </span>
                  </div>
                  <div className="px-2">
                    <span
                      data-testid="countdown-seconds"
                      className="block text-2xl font-bold tabular-nums text-[#B91C1C] sm:text-3xl"
                    >
                      {padTwoDigits(countdown.seconds)}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-slate-600">
                      Detik
                    </span>
                  </div>
                </div>
              )}

              {/* Ringkasan Operasional */}
              <dl className="divide-y divide-slate-100 text-[13px] sm:text-sm">
                <div className="flex items-center justify-between gap-2 py-2.5 sm:gap-4">
                  <dt className="shrink-0 text-slate-500">Waktu Pencoblosan</dt>
                  <dd className="whitespace-nowrap text-right font-semibold tabular-nums text-slate-900">
                    {identitas.jamPemungutanSuara}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2.5 sm:gap-4">
                  <dt className="shrink-0 text-slate-500">Jumlah TPS</dt>
                  <dd className="whitespace-nowrap text-right font-semibold text-slate-900">
                    {identitas.jumlahTps}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
