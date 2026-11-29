import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileCheck2,
  Radio,
  Scale,
} from 'lucide-react';
import { useEffect } from 'react';
import { PILKADES_CONFIG, type StatusTahapan, type TahapanPilkades } from '../data/pilkadesConfig';
import { getTahapanSummary } from '../utils/countdown';

interface JadwalPageProps {
  focusStageIndex?: number | null;
  onBackHome: (sectionId?: string) => void;
  onOpenSyaratCalon: () => void;
  onOpenDasarHukum: () => void;
}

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

export function JadwalPage({
  focusStageIndex = null,
  onBackHome,
  onOpenSyaratCalon,
  onOpenDasarHukum,
}: JadwalPageProps) {
  const { identitas, jadwalTahapan, judulJadwalUtama } = PILKADES_CONFIG;
  const allStages: TahapanPilkades[] = jadwalTahapan;
  const summary = getTahapanSummary(allStages);

  useEffect(() => {
    if (focusStageIndex === null || focusStageIndex < 0 || focusStageIndex >= allStages.length) {
      return;
    }
    const targetStage = allStages[focusStageIndex];
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetStage.id);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [focusStageIndex, allStages]);

  return (
    <div data-testid="jadwal-page">
      {/* Hero Khusus Halaman Jadwal & Tahapan Lengkap */}
      <section className="relative overflow-hidden bg-[#071426] text-white">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#D4AF37] to-[#B91C1C]"
        />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onBackHome('beranda')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Kembali ke Halaman Utama</span>
            </button>

            <span className="inline-flex items-center gap-2 text-xs font-medium text-amber-200 sm:text-sm">
              <CalendarDays className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>
                {allStages.length} Tahap Utama · {summary.total} Sub-Tahapan
              </span>
            </span>
          </div>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
              Linimasa Resmi Penyelenggaraan · {identitas.namaDesa} · {identitas.namaKabupaten}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {judulJadwalUtama}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Seluruh rangkaian tahapan dilaksanakan secara berurutan, transparan, dan terbuka bagi
              pengawasan masyarakat Desa Ngringin.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSyaratCalon}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Lihat Syarat Calon</span>
            </button>
            <button
              type="button"
              onClick={onOpenDasarHukum}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <Scale className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>Baca 12 Dasar Hukum</span>
            </button>
          </div>
        </div>
      </section>

      {/* Daftar Vertikal Lengkap 5 Tahap & 19 Sub-Tahapan */}
      <section className="bg-[#F1F5F9] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-testid="tahapan-timeline" className="space-y-8">
            {allStages.map((tahap) => {
              const isActive = tahap.status === 'berlangsung';
              const isDone = tahap.status === 'selesai';

              return (
                <article
                  key={tahap.id}
                  id={tahap.id}
                  data-testid={`tahapan-card-${tahap.urutan}`}
                  className={`scroll-mt-24 rounded-xl border bg-white p-5 transition-colors sm:p-7 ${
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
                          <h2 className="mt-1 text-lg font-bold text-[#0B1F3A] sm:text-xl">
                            {tahap.namaTahapan}
                          </h2>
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
                              <h3 className="text-sm font-semibold text-[#0B1F3A] sm:text-base">
                                {sub.namaSubTahapan}
                              </h3>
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
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
