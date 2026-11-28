import { Eye, Info, Lock } from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG, type CalonKepalaDesa } from '../data/pilkadesConfig';
import { CalonModal } from './CalonModal';

function CandidatePortrait({ calon }: { calon: CalonKepalaDesa }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (calon.fotoUrl && !imgFailed) {
    return (
      <img
        src={calon.fotoUrl}
        alt={`Foto ${calon.namaCalon}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-60 w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="relative flex h-56 w-full flex-col items-center justify-end overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-100 to-slate-200/80 px-6 pt-6">
      {/* Siluet Potret Formal Netral (Peci & Jas Resmi) */}
      <svg
        viewBox="0 0 180 180"
        className="h-44 w-44 text-[#0B1F3A]/20"
        fill="currentColor"
        aria-hidden="true"
      >
        {/* Peci Nasional */}
        <path d="M62 46c0-9 12-14 28-14s28 5 28 14v12H62V46z" />
        {/* Kepala */}
        <circle cx="90" cy="76" r="24" />
        {/* Kerah & Jas Resmi */}
        <path d="M32 180c2-34 26-54 58-54s56 20 58 54H32z" />
        <path d="M77 126l13 24 13-24" fill="none" stroke="white" strokeWidth="2.5" opacity="0.7" />
      </svg>
    </div>
  );
}

export function CalonSection() {
  const { pengaturanCalon, identitas } = PILKADES_CONFIG;
  const [selectedCalon, setSelectedCalon] = useState<CalonKepalaDesa | null>(null);

  return (
    <section id="calon-kepala-desa" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tajuk Seksi */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
            Profil Peserta Pemilihan
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Profil &amp; Visi Misi Calon Kepala Desa
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Mengenal rekam jejak, visi, misi, dan program kerja prioritas para Calon Kepala{' '}
            {identitas.namaDesa} Tahun {identitas.tahunPemilihan}.
          </p>
        </div>

        {/* Banner Informasi Resmi Mode Persiapan */}
        {!pengaturanCalon.sudahDitetapkan && (
          <div
            role="status"
            data-testid="calon-prep-banner"
            className="mt-8 flex flex-col gap-3 rounded-xl border border-amber-300 bg-amber-50/75 p-5 sm:flex-row sm:items-start sm:gap-4 sm:p-6"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#FDE68A]"
            >
              <Info className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#0B1F3A] sm:text-base">
                {pengaturanCalon.bannerPersiapan}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {pengaturanCalon.subBannerPersiapan}
              </p>
            </div>
          </div>
        )}

        {/* Grid 3 Kartu Calon Kepala Desa */}
        <div
          data-testid="calon-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {pengaturanCalon.daftarCalon.map((calon) => (
            <article
              key={calon.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              {/* Header Nomor Urut */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#0B1F3A] px-5 py-3.5 text-white">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#C59B27] text-sm font-bold tabular-nums text-[#071426]">
                    {calon.nomorUrut}
                  </span>
                  <span className="text-sm font-semibold tracking-wide">
                    Nomor Urut {calon.nomorUrut}
                  </span>
                </div>

                {!calon.isResmi && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-200">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Persiapan</span>
                  </span>
                )}
              </div>

              {/* Foto Placeholder / Foto Resmi */}
              <CandidatePortrait calon={calon} />

              {/* Detail Nama & Tombol Visi Misi */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-lg font-bold leading-snug text-[#0B1F3A]">
                    {calon.namaCalon}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    {calon.keteranganSingkat}
                  </p>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    &ldquo;{calon.visi}&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCalon(calon)}
                  aria-label={`Lihat Visi & Misi Nomor Urut ${calon.nomorUrut}`}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
                >
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Lihat Visi &amp; Misi</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Detail Visi & Misi */}
      <CalonModal calon={selectedCalon} onClose={() => setSelectedCalon(null)} />
    </section>
  );
}
