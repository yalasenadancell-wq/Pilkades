import { ArrowLeft, CalendarDays, Scale, Search, Users } from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG, type AnggotaPanitia, type KategoriPanitia } from '../data/pilkadesConfig';
import { filterPanitia, getInitials } from '../utils/countdown';

interface PanitiaPageProps {
  onBackHome: (sectionId?: string) => void;
  onOpenDasarHukum: () => void;
}

function PanitiaAvatar({ member }: { member: AnggotaPanitia }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (member.fotoUrl && !imgFailed) {
    return (
      <img
        src={member.fotoUrl}
        alt={`Foto ${member.namaLengkap}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-14 w-14 shrink-0 rounded-full border border-slate-200 object-cover"
      />
    );
  }

  const isInti = member.kategori === 'inti';
  return (
    <div
      aria-hidden="true"
      className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border text-sm font-bold tracking-tight ${
        isInti
          ? 'border-[#C59B27] bg-[#0B1F3A] text-[#FDE68A]'
          : 'border-slate-300 bg-slate-100 text-[#0B1F3A]'
      }`}
    >
      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 h-full w-full opacity-15"
        fill="currentColor"
      >
        <circle cx="20" cy="14" r="6" />
        <path d="M9 35c0-6.1 4.9-10 11-10s11 3.9 11 10" />
      </svg>
      <span className="relative z-10">{getInitials(member.namaLengkap)}</span>
    </div>
  );
}

export function PanitiaPage({ onBackHome, onOpenDasarHukum }: PanitiaPageProps) {
  const [kategori, setKategori] = useState<'semua' | KategoriPanitia>('semua');
  const [query, setQuery] = useState('');

  const { daftarPanitia, identitas } = PILKADES_CONFIG;
  const intiCount = daftarPanitia.filter((m) => m.kategori === 'inti').length;
  const seksiCount = daftarPanitia.filter((m) => m.kategori === 'seksi').length;
  const filteredMembers = filterPanitia(daftarPanitia, kategori, query);

  return (
    <div data-testid="panitia-page">
      {/* Hero Khusus Halaman Susunan Panitia */}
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

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-amber-200 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{daftarPanitia.length} Personel Panitia Resmi</span>
              </span>
              <span aria-hidden="true" className="hidden text-slate-400 sm:inline">
                ·
              </span>
              <span className="text-slate-200">Ketua BPD: {identitas.ketuaBpd}</span>
            </div>
          </div>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FDE68A]">
              Struktur Kepanitiaan Resmi · {identitas.namaDesa} · {identitas.namaKecamatan} ·{' '}
              {identitas.namaKabupaten}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Susunan &amp; Daftar Panitia Pilkades
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Susunan pengurus inti dan seksi pelaksana Pemilihan Kepala {identitas.namaDesa}{' '}
              {identitas.namaKecamatan} {identitas.namaKabupaten} Tahun {identitas.tahunPemilihan}{' '}
              berdasarkan {identitas.dasarHukumSingkat}.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onBackHome('jadwal-tahapan')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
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
              <span>Baca Dasar Hukum</span>
            </button>
          </div>
        </div>
      </section>

      {/* Daftar Lengkap Pengurus Inti & Seksi Pelaksana */}
      <section className="bg-slate-50 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Kontrol Filter & Pencarian */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Filter kategori panitia"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setKategori('semua')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategori === 'semua'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Semua ({daftarPanitia.length})
              </button>
              <button
                type="button"
                onClick={() => setKategori('inti')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategori === 'inti'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Pengurus Inti ({intiCount})
              </button>
              <button
                type="button"
                onClick={() => setKategori('seksi')}
                className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  kategori === 'seksi'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Seksi Pelaksana ({seksiCount})
              </button>
            </div>

            <div className="relative w-full sm:w-80">
              <label htmlFor="cari-panitia" className="sr-only">
                Cari nama atau jabatan panitia
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="cari-panitia"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama atau seksi..."
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]/20"
              />
            </div>
          </div>

          {/* Grid Daftar Panitia */}
          {filteredMembers.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
              <p className="text-base font-bold text-[#0B1F3A]">
                Data panitia tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Tidak ada pengurus yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setKategori('semua');
                  setQuery('');
                }}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
              >
                Tampilkan Semua Panitia
              </button>
            </div>
          ) : (
            <div
              data-testid="panitia-grid"
              className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredMembers.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <PanitiaAvatar member={member} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#991B1B]">
                          No. {String(member.nomorUrut).padStart(2, '0')} · {member.jabatan}
                        </p>
                        <h2 className="mt-1 text-base font-bold leading-snug text-[#0B1F3A]">
                          {member.namaLengkap}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-4 border-t border-slate-200/80 pt-3.5 text-sm leading-relaxed text-slate-600">
                      {member.bidangTugas}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
