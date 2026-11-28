import { ArrowRight, CalendarDays, FileCheck2, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PILKADES_CONFIG } from '../data/pilkadesConfig';
import { calculateCountdown, padTwoDigits } from '../utils/countdown';

interface HeroSectionProps {
  onOpenSyaratCalon?: () => void;
}

export function HeroSection({ onOpenSyaratCalon }: HeroSectionProps) {
  const { identitas } = PILKADES_CONFIG;
  const [imageError, setImageError] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    calculateCountdown(identitas.tanggalPemungutanSuaraISO)
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCountdown(calculateCountdown(identitas.tanggalPemungutanSuaraISO));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [identitas.tanggalPemungutanSuaraISO]);

  const judulDesa = identitas.namaDesa.toLowerCase().startsWith('desa ')
    ? identitas.namaDesa
    : `Desa ${identitas.namaDesa}`;

  return (
    <section
      id="beranda"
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

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Identitas Resmi, Judul Utama, Slogan & Tombol Aksi */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#FDE68A] sm:text-sm">
              <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {identitas.namaKecamatan} · {identitas.namaKabupaten}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Pemilihan Kepala {judulDesa} Tahun {identitas.tahunPemilihan}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {identitas.slogan}
            </p>

            {/* Tombol Aksi Cepat */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#jadwal-tahapan"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Lihat Jadwal Tahapan</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="/syarat-calon"
                onClick={(e) => {
                  if (onOpenSyaratCalon) {
                    e.preventDefault();
                    onOpenSyaratCalon();
                  }
                }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Syarat Calon</span>
              </a>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Dasar Pembentukan: {identitas.dasarHukumSingkat}
            </p>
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

              {/* Ringkasan Operasional & Data Pemilih Sementara */}
              <dl className="divide-y divide-slate-100 text-sm">
                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-slate-500">Waktu Pencoblosan</dt>
                  <dd className="text-right font-semibold tabular-nums text-slate-900">
                    {identitas.jamPemungutanSuara}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-slate-500">Jumlah TPS</dt>
                  <dd className="text-right font-semibold text-slate-900">
                    {identitas.jumlahTps}
                  </dd>
                </div>
                <div className="pt-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="shrink-0 text-slate-500">Data Pemilih Sementara</dt>
                    <dd className="text-right font-bold tabular-nums text-[#0B1F3A]">
                      Total {identitas.dataPemilihSementara.total} Pemilih
                    </dd>
                  </div>
                  <p className="mt-1 text-right text-xs font-medium tabular-nums text-slate-600">
                    Laki-laki: {identitas.dataPemilihSementara.lakiLaki} · Perempuan:{' '}
                    {identitas.dataPemilihSementara.perempuan}
                  </p>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
