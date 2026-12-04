import {
  ArrowLeft,
  CalendarDays,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  FolderOpen,
  Search,
} from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG, type KategoriBerkas } from '../data/pilkadesConfig';
import {
  buildGoogleDriveDownloadUrl,
  buildGoogleDrivePreviewUrl,
  filterBerkasPersyaratan,
} from '../utils/berkas';

interface BerkasPersyaratanPageProps {
  onBackHome: (sectionId?: string) => void;
  onOpenSyaratCalon: () => void;
  onOpenJadwal: () => void;
}

const KATEGORI_LABEL: Record<KategoriBerkas, string> = {
  umum: 'Wajib Umum',
  jabatan: 'Masa Jabatan',
  profesi: 'Khusus Profesi',
};

export function BerkasPersyaratanPage({
  onBackHome,
  onOpenSyaratCalon,
  onOpenJadwal,
}: BerkasPersyaratanPageProps) {
  const { berkasPersyaratan, folderBerkasDriveUrl, identitas } = PILKADES_CONFIG;
  const [kategoriFilter, setKategoriFilter] = useState<'semua' | KategoriBerkas>('semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDocs = filterBerkasPersyaratan(berkasPersyaratan, kategoriFilter, searchQuery);
  const umumCount = berkasPersyaratan.filter((d) => d.kategori === 'umum').length;
  const jabatanCount = berkasPersyaratan.filter((d) => d.kategori === 'jabatan').length;
  const profesiCount = berkasPersyaratan.filter((d) => d.kategori === 'profesi').length;

  return (
    <div data-testid="berkas-persyaratan-page">
      {/* Hero Khusus Halaman Berkas Persyaratan */}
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
              <FileText className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{berkasPersyaratan.length} Berkas Resmi (.DOCX)</span>
            </span>
          </div>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
              Berkas Pendaftaran Resmi · {identitas.namaDesa} · {identitas.namaKabupaten}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Berkas Persyaratan Bakal Calon Kepala Desa
            </h1>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onOpenSyaratCalon}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] shadow-sm transition-colors hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto"
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Lihat Syarat Calon</span>
            </button>

            <a
              href={folderBerkasDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto"
            >
              <FolderOpen className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>Buka Folder Google Drive</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenJadwal}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:w-auto"
            >
              <CalendarDays className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>Lihat Jadwal Tahapan</span>
            </button>
          </div>
        </div>
      </section>

      {/* Daftar 14 Template Berkas Microsoft Word (.docx) */}
      <section className="bg-slate-50 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Kategori & Pencarian */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
            <div
              role="group"
              aria-label="Filter kategori berkas persyaratan"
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
                Semua ({berkasPersyaratan.length})
              </button>
              <button
                type="button"
                onClick={() => setKategoriFilter('umum')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategoriFilter === 'umum'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Wajib Umum ({umumCount})
              </button>
              <button
                type="button"
                onClick={() => setKategoriFilter('jabatan')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategoriFilter === 'jabatan'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Masa Jabatan ({jabatanCount})
              </button>
              <button
                type="button"
                onClick={() => setKategoriFilter('profesi')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategoriFilter === 'profesi'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Khusus Profesi ({profesiCount})
              </button>
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="cari-berkas" className="sr-only">
                Cari nama berkas atau nomor surat
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="cari-berkas"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama surat atau profesi..."
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20"
              />
            </div>
          </div>

          {/* Daftar Berkas */}
          {filteredDocs.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
              <p className="text-base font-bold text-[#0B1F3A]">Berkas tidak ditemukan</p>
              <p className="mt-1 text-sm text-slate-600">
                Tidak ada dokumen persyaratan yang cocok dengan kata kunci &ldquo;{searchQuery}
                &rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setKategoriFilter('semua');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
              >
                Tampilkan Semua Berkas
              </button>
            </div>
          ) : (
            <div data-testid="berkas-list" className="mt-8 space-y-4">
              {filteredDocs.map((doc) => {
                const downloadUrl = buildGoogleDriveDownloadUrl(doc.driveFileId);
                const previewUrl = buildGoogleDrivePreviewUrl(doc.driveFileId);
                const isPrimaryForm = doc.id === 'berkas-01';

                return (
                  <article
                    key={doc.id}
                    data-testid={`berkas-item-${doc.kode}`}
                    className={`rounded-xl border bg-white p-5 transition-colors sm:p-6 ${
                      isPrimaryForm
                        ? 'border-[#C59B27] ring-1 ring-[#D4AF37]/30'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                      <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:gap-4">
                        <span
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums sm:h-11 sm:w-11 sm:text-sm ${
                            doc.kategori === 'profesi'
                              ? 'bg-[#991B1B] text-white'
                              : doc.kategori === 'jabatan'
                              ? 'border border-slate-300 bg-slate-100 text-[#0B1F3A]'
                              : 'bg-[#0B1F3A] text-[#FDE68A]'
                          }`}
                        >
                          {doc.kode}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold">
                            <span
                              className={
                                doc.kategori === 'profesi' ? 'text-[#991B1B]' : 'text-[#0B1F3A]'
                              }
                            >
                              {KATEGORI_LABEL[doc.kategori]}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span className="tabular-nums text-slate-500">
                              Word (.DOCX) · {doc.ukuranFile}
                            </span>
                          </div>

                          <h2 className="mt-1 text-base font-bold leading-snug text-[#0B1F3A] sm:text-lg">
                            {doc.judul}
                          </h2>

                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {doc.keterangan}
                          </p>

                          <p className="mt-2 truncate text-xs text-slate-500" title={doc.namaFile}>
                            File: {doc.namaFile}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
                        <a
                          href={downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Unduh ${doc.judul} (${doc.namaFile})`}
                          className={`inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] sm:text-sm ${
                            isPrimaryForm
                              ? 'bg-[#D4AF37] text-[#0B1F3A] hover:bg-[#FDE68A]'
                              : 'bg-[#0B1F3A] text-white hover:bg-[#132E53]'
                          }`}
                        >
                          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {isPrimaryForm ? 'Unduh Surat Permohonan' : 'Unduh Berkas'}
                          </span>
                        </a>

                        <a
                          href={previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Pratinjau ${doc.judul} di Google Drive`}
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] sm:text-sm"
                        >
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Pratinjau</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Kartu Bantuan Tambahan */}
          <div className="mt-10 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A]">
                Butuh mengunduh seluruh berkas sekaligus?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Buka folder resmi Panitia Pilkades di Google Drive untuk melihat atau mengunduh
                semua template sekaligus.
              </p>
            </div>
            <a
              href={folderBerkasDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] shadow-2xs transition-colors hover:bg-[#FDE68A]"
            >
              <FolderOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Buka Google Drive</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
