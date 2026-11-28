import { CheckCircle2, Clock, Radio } from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG, type StatusTahapan } from '../data/pilkadesConfig';
import { filterTahapanByStatus, getTahapanSummary } from '../utils/countdown';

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
  const [statusFilter, setStatusFilter] = useState<'semua' | StatusTahapan>('semua');
  const allStages = PILKADES_CONFIG.jadwalTahapan;
  const summary = getTahapanSummary(allStages);
  const visibleStages = filterTahapanByStatus(allStages, statusFilter);

  return (
    <section
      id="jadwal-tahapan"
      className="border-y border-slate-200 bg-slate-50 py-16 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Tajuk Seksi */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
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

          <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:whitespace-nowrap sm:text-sm">
            <span className="tabular-nums font-semibold text-emerald-800">
              {summary.selesai} Selesai
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums font-semibold text-[#0B1F3A]">
              {summary.berlangsung} Berlangsung
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-slate-600">
              {summary.akanDatang} Akan Datang
            </span>
          </div>
        </div>

        {/* Filter Status Tahapan */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter status tahapan"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            {(
              [
                { id: 'semua', label: 'Semua Tahapan' },
                { id: 'selesai', label: 'Selesai' },
                { id: 'berlangsung', label: 'Sedang Berlangsung' },
                { id: 'akan_datang', label: 'Akan Datang' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  statusFilter === tab.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Linimasa Vertikal 5 Tahap Utama + Sub-tahapan */}
        <ol
          data-testid="tahapan-timeline"
          className="relative mt-10 space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-slate-300 sm:before:left-6"
        >
          {visibleStages.map((tahap) => {
            const isActive = tahap.status === 'berlangsung';
            const isDone = tahap.status === 'selesai';

            return (
              <li key={tahap.id} className="relative pl-14 sm:pl-16">
                {/* Penanda Nomor Urut Linimasa */}
                <span
                  aria-hidden="true"
                  className={`absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold tabular-nums sm:h-12 sm:w-12 sm:text-sm ${
                    isActive
                      ? 'border-[#C59B27] bg-[#0B1F3A] text-[#FDE68A] shadow-sm'
                      : isDone
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  {tahap.urutan}
                </span>

                <div
                  className={`rounded-xl border p-5 transition-colors sm:p-6 ${
                    isActive
                      ? 'border-[#0B1F3A]/40 bg-white shadow-sm'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {/* Header Tahap Utama */}
                  <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-xs font-semibold tabular-nums text-[#991B1B] sm:text-sm">
                        {tahap.rentangTanggal}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-[#0B1F3A] sm:text-xl">
                        {tahap.namaTahapan}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {tahap.keterangan}
                      </p>
                    </div>

                    <StatusBadge status={tahap.status} />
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
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
