import {
  ArrowLeft,
  Briefcase,
  CalendarDays,
  Check,
  ClipboardCheck,
  Scale,
} from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG } from '../data/pilkadesConfig';

type SyaratFilter = 'semua' | 'utama' | 'khusus';

interface SyaratCalonPageProps {
  onBackHome: (sectionId?: string) => void;
  onOpenJadwal: () => void;
  onOpenDasarHukum: () => void;
}

export function SyaratCalonPage({
  onBackHome,
  onOpenJadwal,
  onOpenDasarHukum,
}: SyaratCalonPageProps) {
  const { syaratCalon, identitas } = PILKADES_CONFIG;
  const [activeTab, setActiveTab] = useState<SyaratFilter>('semua');

  const showUtama = activeTab === 'semua' || activeTab === 'utama';
  const showKhusus = activeTab === 'semua' || activeTab === 'khusus';

  return (
    <div data-testid="syarat-calon-page">
      {/* Hero Khusus Halaman Syarat & Ketentuan Calon */}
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
              <ClipboardCheck className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>
                {syaratCalon.syaratUtama.length} Syarat Utama ·{' '}
                {syaratCalon.syaratKhusus.length} Syarat Khusus Profesi
              </span>
            </span>
          </div>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
              Ketentuan Pencalonan Resmi · {identitas.namaDesa} · {identitas.namaKabupaten}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {syaratCalon.judulBagian}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              {syaratCalon.subjudulBagian}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenJadwal}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Lihat Jadwal Tahapan</span>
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

      {/* Isi Syarat Utama & Syarat Khusus Profesi */}
      <section className="bg-slate-50 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Kategori Persyaratan */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div
              role="group"
              aria-label="Filter kategori persyaratan calon"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
            >
              {(
                [
                  { id: 'semua', label: 'Semua Persyaratan' },
                  { id: 'utama', label: 'A. Syarat Utama' },
                  { id: 'khusus', label: 'B. Syarat Khusus Profesi' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    activeTab === tab.id
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bagian A: Syarat Utama */}
          {showUtama && (
            <div data-testid="syarat-utama-block" className="mt-10">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-sm font-bold text-[#FDE68A]">
                  A
                </span>
                <h2 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
                  Syarat Utama (Wajib Dipenuhi Semua Bakal Calon)
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {syaratCalon.syaratUtama.map((item) => (
                  <article
                    key={item.id}
                    className={`rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 ${
                      item.poin && item.poin.length > 0 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-slate-50 text-xs font-bold tabular-nums text-[#0B1F3A]">
                        {item.nomor}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-bold text-[#0B1F3A]">{item.judul}</h3>

                        {item.deskripsi && (
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                            {item.deskripsi}
                          </p>
                        )}

                        {item.poin && item.poin.length > 0 && (
                          <ul className="mt-2.5 space-y-2">
                            {item.poin.map((sub, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                              >
                                <Check
                                  className="mt-1 h-4 w-4 shrink-0 text-emerald-700"
                                  aria-hidden="true"
                                />
                                <span>{sub}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Bagian B: Syarat Khusus Berdasarkan Status/Profesi */}
          {showKhusus && (
            <div data-testid="syarat-khusus-block" className="mt-12">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#991B1B] text-sm font-bold text-white">
                  B
                </span>
                <h2 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
                  Syarat Khusus Berdasarkan Status/Profesi Bakal Calon
                </h2>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <dl className="divide-y divide-slate-200">
                  {syaratCalon.syaratKhusus.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 gap-2 p-5 transition-colors hover:bg-slate-50/70 md:grid-cols-12 md:gap-6"
                    >
                      <dt className="flex items-start gap-2.5 text-sm font-bold text-[#0B1F3A] md:col-span-4 md:text-base">
                        <Briefcase
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#991B1B]"
                          aria-hidden="true"
                        />
                        <span>{item.profesi}</span>
                      </dt>
                      <dd className="text-sm leading-relaxed text-slate-700 md:col-span-8 md:text-base">
                        {item.ketentuan}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
