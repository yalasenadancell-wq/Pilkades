import { ArrowRight, Briefcase, Check, ClipboardCheck } from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG } from '../data/pilkadesConfig';

type SyaratFilter = 'semua' | 'utama' | 'khusus';

interface SyaratCalonSectionProps {
  onOpenDasarHukum?: () => void;
}

export function SyaratCalonSection({ onOpenDasarHukum }: SyaratCalonSectionProps) {
  const { syaratCalon } = PILKADES_CONFIG;
  const [activeTab, setActiveTab] = useState<SyaratFilter>('semua');

  const showUtama = activeTab === 'semua' || activeTab === 'utama';
  const showKhusus = activeTab === 'semua' || activeTab === 'khusus';

  return (
    <section id="syarat-calon" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Tajuk Seksi */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
              Ketentuan Pencalonan Resmi
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-[#0B1F3A] sm:text-3xl">
              {syaratCalon.judulBagian}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {syaratCalon.subjudulBagian}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-xs font-medium text-slate-600 sm:whitespace-nowrap sm:text-sm">
            <ClipboardCheck className="h-4 w-4 text-[#0B1F3A]" aria-hidden="true" />
            <span className="tabular-nums font-semibold text-slate-900">
              {syaratCalon.syaratUtama.length} Syarat Utama · {syaratCalon.syaratKhusus.length}{' '}
              Syarat Khusus Profesi
            </span>
          </div>
        </div>

        {/* Filter Bagian Persyaratan + Tautan ke Halaman Dasar Hukum */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter kategori persyaratan calon"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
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
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {onOpenDasarHukum && (
            <button
              type="button"
              onClick={onOpenDasarHukum}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#991B1B] transition-colors hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
            >
              <span>Baca 12 Dasar Hukum Pilkades</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Bagian A: Syarat Utama */}
        {showUtama && (
          <div data-testid="syarat-utama-block" className="mt-10">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-sm font-bold text-[#FDE68A]">
                A
              </span>
              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
                  Syarat Utama (Wajib Dipenuhi Semua Bakal Calon)
                </h3>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {syaratCalon.syaratUtama.map((item) => (
                <article
                  key={item.id}
                  className={`rounded-xl border border-slate-200 bg-slate-50/70 p-5 ${
                    item.poin && item.poin.length > 0 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white text-xs font-bold tabular-nums text-[#0B1F3A]">
                      {item.nomor}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base font-bold text-[#0B1F3A]">{item.judul}</h4>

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
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
                  Syarat Khusus Berdasarkan Status/Profesi Bakal Calon
                </h3>
              </div>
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
  );
}
