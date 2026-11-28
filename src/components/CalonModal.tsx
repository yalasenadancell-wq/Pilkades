import { Check, FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import type { CalonKepalaDesa } from '../data/pilkadesConfig';

interface CalonModalProps {
  calon: CalonKepalaDesa | null;
  onClose: () => void;
}

export function CalonModal({ calon, onClose }: CalonModalProps) {
  useEffect(() => {
    if (!calon) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [calon, onClose]);

  if (!calon) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-calon-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#071426]/70 backdrop-blur-xs"
      />

      {/* Konten Modal */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0B1F3A] px-6 py-5 text-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
              Nomor Urut {calon.nomorUrut} ·{' '}
              {calon.isResmi ? 'Calon Kepala Desa Tetap' : 'Pratinjau Format Visi & Misi'}
            </p>
            <h3
              id="modal-calon-title"
              className="mt-1 text-xl font-bold text-white sm:text-2xl"
            >
              {calon.namaCalon}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela Visi dan Misi"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Isi Scrollable */}
        <div className="overflow-y-auto px-6 py-5">
          {!calon.isResmi && (
            <div className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
              <strong>Catatan Persiapan:</strong> Visi, misi, dan program unggulan di bawah ini
              merupakan contoh format tampilan. Dokumen resmi dari bakal calon akan diunggah
              setelah penetapan calon tetap.
            </div>
          )}

          {/* Visi */}
          <div>
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B91C1C]">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Visi Utama</span>
            </h4>
            <blockquote className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-base font-medium leading-relaxed text-[#0B1F3A] sm:text-lg">
              &ldquo;{calon.visi}&rdquo;
            </blockquote>
          </div>

          {/* Misi */}
          <div className="mt-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#B91C1C]">
              Misi Pembangunan Desa
            </h4>
            <ol className="mt-2.5 space-y-2">
              {calon.misi.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] font-mono text-xs font-bold tabular-nums text-white">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Program Unggulan */}
          <div className="mt-5 border-t border-slate-200 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#B91C1C]">
              Program Unggulan Prioritas
            </h4>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {calon.programUnggulan.map((program, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
                >
                  <p className="flex items-start gap-2 text-sm font-bold text-[#0B1F3A]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{program.judul}</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {program.deskripsi}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Modal */}
        <div className="flex items-center justify-end border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg bg-[#0B1F3A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132E53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
