import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarDays,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Scale,
} from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG } from '../data/pilkadesConfig';

type SyaratFilter = 'semua' | 'utama' | 'administrasi' | 'khusus';

interface SyaratCalonPageProps {
  onBackHome: (sectionId?: string) => void;
  onOpenJadwal: () => void;
  onOpenDasarHukum: () => void;
  onOpenBerkasPersyaratan: () => void;
}

export function SyaratCalonPage({
  onBackHome,
  onOpenJadwal,
  onOpenDasarHukum,
  onOpenBerkasPersyaratan,
}: SyaratCalonPageProps) {
  const { syaratCalon } = PILKADES_CONFIG;
  const [activeTab, setActiveTab] = useState<SyaratFilter>('semua');

  const showUtama = activeTab === 'semua' || activeTab === 'utama';
  const showAdministrasi = activeTab === 'semua' || activeTab === 'administrasi';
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
                {syaratCalon.syaratUtama.length} Syarat Calon ·{' '}
                {syaratCalon.kelengkapanAdministrasi.length} Administrasi ·{' '}
                {syaratCalon.syaratKhusus.length} Syarat Khusus
              </span>
            </span>
          </div>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
              {syaratCalon.suratEdaranNomor}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {syaratCalon.judulBagian}
            </h1>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onOpenJadwal}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto"
            >
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Lihat Jadwal Tahapan</span>
            </button>
            <button
              type="button"
              onClick={onOpenBerkasPersyaratan}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto"
            >
              <Download className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>Unduh Berkas Persyaratan</span>
            </button>
            <a
              href={syaratCalon.suratEdaranPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto"
            >
              <FileText className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>Salinan SE Bupati (.PDF)</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenDasarHukum}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto"
            >
              <Scale className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>Baca {PILKADES_CONFIG.dasarHukum.length} Dasar Hukum</span>
            </button>
          </div>
        </div>
      </section>

      {/* Isi Lengkap Syarat Calon, Kelengkapan Administrasi & Syarat Khusus */}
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
                  {
                    id: 'utama',
                    label: `A. Syarat Calon (${syaratCalon.syaratUtama.length})`,
                  },
                  {
                    id: 'administrasi',
                    label: `B. Administrasi (${syaratCalon.kelengkapanAdministrasi.length})`,
                  },
                  {
                    id: 'khusus',
                    label: `C. Khusus Profesi (${syaratCalon.syaratKhusus.length})`,
                  },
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

            <button
              type="button"
              onClick={onOpenBerkasPersyaratan}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#132E53] sm:text-sm"
            >
              <Download className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>Unduh 14 Format Surat (.DOCX)</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Bagian A: Persyaratan Calon Kepala Desa (13 Poin) */}
          {showUtama && (
            <div data-testid="syarat-utama-block" className="mt-10">
              <div className="flex items-start gap-3 sm:items-center">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-sm font-bold text-[#FDE68A]">
                  A
                </span>
                <h2 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
                  Persyaratan Calon Kepala Desa (Pasal 60 Perda Kab. Nganjuk No. 6 Tahun 2026)
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {syaratCalon.syaratUtama.map((item) => (
                  <article
                    key={item.id}
                    className={`rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 ${
                      item.id === 'utama-08' ? 'md:col-span-2' : ''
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
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Bagian B: Kelengkapan Persyaratan Administrasi (13 Poin) */}
          {showAdministrasi && (
            <div data-testid="syarat-administrasi-block" className="mt-12">
              <div className="flex items-start gap-3 sm:items-center">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37] text-sm font-bold text-[#0B1F3A]">
                  B
                </span>
                <h2 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
                  Kelengkapan Persyaratan Administrasi Bakal Calon Kepala Desa
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {syaratCalon.kelengkapanAdministrasi.map((item) => (
                  <article
                    key={item.id}
                    className={`rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 ${
                      item.id === 'adm-12' ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0B1F3A] text-xs font-bold tabular-nums text-[#FDE68A]">
                        {item.nomor}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="flex items-start gap-2 text-base font-bold text-[#0B1F3A]">
                          <FileCheck2
                            className="mt-1 h-4 w-4 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span>{item.judul}</span>
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {item.uraian}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Bagian C: Persyaratan Khusus Bagi Bakal Calon Tertentu (8 Kategori) */}
          {showKhusus && (
            <div data-testid="syarat-khusus-block" className="mt-12">
              <div className="flex items-start gap-3 sm:items-center">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#991B1B] text-sm font-bold text-white">
                  C
                </span>
                <h2 className="text-lg font-bold text-[#0B1F3A] sm:text-xl">
                  Persyaratan Khusus Bagi Bakal Calon Tertentu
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
                        <span>
                          {item.nomor}. {item.profesi}
                        </span>
                      </dt>
                      <dd className="text-sm leading-relaxed text-slate-700 md:col-span-8 md:text-base">
                        <p>{item.ketentuan}</p>
                        {item.subPoin && item.subPoin.length > 0 && (
                          <ul className="mt-2.5 space-y-2 border-l-2 border-slate-200 pl-3.5 text-sm text-slate-700">
                            {item.subPoin.map((sub, idx) => (
                              <li key={idx}>{sub}</li>
                            ))}
                          </ul>
                        )}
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
