import { ArrowLeft, BookOpen, CalendarDays, Scale, Search } from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG, type KategoriDasarHukum } from '../data/pilkadesConfig';

interface DasarHukumPageProps {
  onBackHome: (sectionId?: string) => void;
  onOpenJadwal: () => void;
  onOpenSyaratCalon: () => void;
}

export function DasarHukumPage({
  onBackHome,
  onOpenJadwal,
  onOpenSyaratCalon,
}: DasarHukumPageProps) {
  const { dasarHukum, identitas, judulDasarHukum, subjudulDasarHukum } = PILKADES_CONFIG;
  const [kategoriFilter, setKategoriFilter] = useState<'semua' | KategoriDasarHukum>('semua');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredItems = dasarHukum.filter((item) => {
    const matchesCategory = kategoriFilter === 'semua' || item.kategori === kategoriFilter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.judulPeraturan.toLowerCase().includes(normalizedQuery) ||
      item.tingkat.toLowerCase().includes(normalizedQuery) ||
      item.huruf.toLowerCase().includes(normalizedQuery)
    );
  });

  const peraturanCount = dasarHukum.filter((d) => d.kategori === 'peraturan').length;
  const suratCount = dasarHukum.filter((d) => d.kategori === 'keputusan_surat').length;

  return (
    <div data-testid="dasar-hukum-page">
      {/* Hero Khusus Landing Page Dasar Hukum */}
      <section className="relative overflow-hidden bg-[#071426] text-white">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#D4AF37] to-[#B91C1C]"
        />
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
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
              <Scale className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{dasarHukum.length} Regulasi &amp; Surat Resmi (a – l)</span>
            </span>
          </div>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
              Landasan Yuridis Resmi · {identitas.namaDesa} · {identitas.namaKabupaten}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {judulDasarHukum}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              {subjudulDasarHukum}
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
              onClick={onOpenSyaratCalon}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <span>Lihat Syarat Calon</span>
            </button>
          </div>
        </div>
      </section>

      {/* Daftar Lengkap 12 Regulasi (a - l) */}
      <section className="bg-slate-50 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Filter & Pencarian */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Filter kategori dasar hukum"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setKategoriFilter('semua')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategoriFilter === 'semua'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Semua ({dasarHukum.length})
              </button>
              <button
                type="button"
                onClick={() => setKategoriFilter('peraturan')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategoriFilter === 'peraturan'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                UU, PP, Perda &amp; Perbup ({peraturanCount})
              </button>
              <button
                type="button"
                onClick={() => setKategoriFilter('keputusan_surat')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategoriFilter === 'keputusan_surat'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                SK, SE &amp; Surat Dinas ({suratCount})
              </button>
            </div>

            <div className="relative w-full sm:w-80">
              <label htmlFor="cari-dasar-hukum" className="sr-only">
                Cari nomor surat atau peraturan
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="cari-dasar-hukum"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nomor SK, surat, atau tahun..."
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20"
              />
            </div>
          </div>

          {/* Grid 2 Kolom Daftar Regulasi (a-l) */}
          {filteredItems.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
              <p className="text-base font-bold text-[#0B1F3A]">
                Regulasi tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Tidak ada dasar hukum yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setKategoriFilter('semua');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
              >
                Tampilkan Semua Dasar Hukum
              </button>
            </div>
          ) : (
            <ol
              data-testid="dasar-hukum-list"
              className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2"
            >
              {filteredItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 sm:p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-sm font-bold text-[#FDE68A]">
                    {item.huruf}.
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#991B1B]">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.tingkat}</span>
                    </p>
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#0B1F3A] sm:text-[15px]">
                      {item.judulPeraturan}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </div>
  );
}
