import {
  ArrowRight,
  Award,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileCheck2,
  FileText,
  ListChecks,
  Megaphone,
  Radio,
  ScrollText,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
  Vote,
} from 'lucide-react';
import { PILKADES_CONFIG, type StatusTahapan } from '../data/pilkadesConfig';
import {
  buildCompactTahapanMilestones,
  type CompactTahapanMilestone,
  type MilestoneIconKey,
} from '../utils/tahapan';

interface TahapanRingkasSectionProps {
  onOpenJadwal: (stageIndex?: number) => void;
  onOpenSyaratCalon: () => void;
}

function MilestoneIcon({ iconKey }: { iconKey: MilestoneIconKey }) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'megaphone':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'fileText':
      return <FileText className={cls} aria-hidden="true" />;
    case 'radio':
      return <Radio className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'userPlus':
      return <UserPlus className={cls} aria-hidden="true" />;
    case 'clipboardCheck':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'userCheck':
      return <UserCheck className={cls} aria-hidden="true" />;
    case 'listChecks':
      return <ListChecks className={cls} aria-hidden="true" />;
    case 'fileCheck':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case 'calendarDays':
      return <CalendarDays className={cls} aria-hidden="true" />;
    case 'vote':
      return <Vote className={cls} aria-hidden="true" />;
    case 'scrollText':
      return <ScrollText className={cls} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

function CornerStatusIndicator({ status }: { status: StatusTahapan }) {
  if (status === 'selesai') {
    return (
      <span
        aria-label="Selesai"
        className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-emerald-600 text-white shadow-xs"
      >
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }
  if (status === 'berlangsung') {
    return (
      <span
        aria-label="Sedang Berlangsung"
        className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#B91C1C] text-white shadow-xs"
      >
        <Radio className="animate-status-breathe h-3 w-3" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span
      aria-label="Akan Datang"
      className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-slate-400 text-white shadow-xs"
    >
      <Clock className="h-3 w-3" aria-hidden="true" />
    </span>
  );
}

/**
 * Penghubung baris melengkung halus (rounded elbow) pada desktop 5 kolom:
 * Turun dari tengah kolom ke-5, berbelok mulus ke kiri, lalu menukik ke atas kolom ke-1 baris berikutnya.
 */
function RowTurnConnector() {
  return (
    <div
      aria-hidden="true"
      className="my-2 hidden h-10 grid-cols-5 gap-x-4 lg:grid"
    >
      {/* Kolom 1: Belok turun melengkung + panah menunjuk ke atas langkah pertama baris berikutnya */}
      <div className="relative">
        <div className="absolute top-1/2 right-[-16px] bottom-1.5 left-1/2 rounded-tl-xl border-t-2 border-l-2 border-slate-300" />
        <ChevronDown
          className="absolute bottom-0 left-1/2 h-4 w-4 -translate-x-1/2 text-slate-400"
          strokeWidth={2.4}
        />
      </div>

      {/* Kolom 2–4: Garis datar halus menyambung antar kolom */}
      <div className="relative">
        <div className="absolute top-1/2 right-[-16px] left-0 border-t-2 border-slate-300" />
      </div>
      <div className="relative">
        <div className="absolute top-1/2 right-[-16px] left-0 border-t-2 border-slate-300" />
      </div>
      <div className="relative">
        <div className="absolute top-1/2 right-[-16px] left-0 border-t-2 border-slate-300" />
      </div>

      {/* Kolom 5: Turun dari tengah kolom ke-5 dan berbelok mulus ke kiri */}
      <div className="relative">
        <div className="absolute top-0 right-1/2 h-[calc(50%+2px)] left-0 rounded-br-xl border-r-2 border-b-2 border-slate-300" />
      </div>
    </div>
  );
}

export function TahapanRingkasSection({
  onOpenJadwal,
  onOpenSyaratCalon,
}: TahapanRingkasSectionProps) {
  const milestones = buildCompactTahapanMilestones(PILKADES_CONFIG.jadwalTahapan);
  const rows: CompactTahapanMilestone[][] = [
    milestones.slice(0, 5),
    milestones.slice(5, 10),
    milestones.slice(10, 15),
  ];

  return (
    <section
      id="tahapan-ringkas"
      className="border-t border-slate-200 bg-[#F1F5F9] py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tajuk Seksi Terpusat ala Timeline Pengadaan */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
            Linimasa Resmi Penyelenggaraan
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
            TAHAPAN PILKADES DESA NGRINGIN {PILKADES_CONFIG.identitas.tahunPemilihan}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Ringkasan alur pelaksanaan Pemilihan Kepala Desa Serentak Gelombang II Kabupaten Nganjuk.
          </p>

          {/* Legenda Status Ringkas */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>Selesai</span>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5 text-[#B91C1C]" aria-hidden="true" />
              <span>Sedang Berlangsung</span>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Akan Datang</span>
            </span>
          </div>
        </div>

        {/* Kartu Flowchart Tahapan Ringkas */}
        <div
          data-testid="tahapan-ringkas-card"
          className="mt-8 rounded-2xl border border-slate-300/80 bg-white p-5 shadow-xs sm:p-8 lg:p-10"
        >
          <div>
            {rows.map((row, rowIdx) => (
              <div key={rowIdx}>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-5 lg:gap-x-4 lg:gap-y-2">
                  {row.map((item, colIdx) => {
                    const isActive = item.status === 'berlangsung';
                    const isDone = item.status === 'selesai';
                    const isPendaftaran = item.id === 'ringkas-06';
                    const showRightArrow = colIdx < row.length - 1;
                    const isLastOverall = rowIdx === rows.length - 1 && colIdx === row.length - 1;

                    return (
                      <div key={item.id} className="relative flex flex-col">
                        <button
                          type="button"
                          onClick={() =>
                            isPendaftaran ? onOpenSyaratCalon() : onOpenJadwal(item.stageIndex)
                          }
                          className="group flex h-full w-full flex-row items-center gap-4 rounded-xl border border-transparent bg-transparent px-1.5 py-2 text-left transition-colors hover:bg-slate-50/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] lg:flex-col lg:items-center lg:p-2.5 lg:text-center"
                        >
                          {/* Ikon Kotak + Lencana Status */}
                          <div
                            className={`relative flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border transition-colors lg:h-12 lg:w-12 ${
                              isActive
                                ? 'border-[#C59B27] bg-[#0B1F3A] text-[#FDE68A] shadow-xs'
                                : isDone
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 group-hover:border-emerald-300'
                                : 'border-slate-200 bg-white text-[#0B1F3A] shadow-2xs group-hover:border-slate-300 group-hover:bg-slate-50'
                            }`}
                          >
                            <MilestoneIcon iconKey={item.icon} />
                            <CornerStatusIndicator status={item.status} />
                          </div>

                          {/* Judul & Rentang Tanggal (Tanpa Nomor Urut) */}
                          <div className="min-w-0 flex-1 lg:mt-2.5 lg:flex-initial">
                            <p className="text-sm font-bold leading-snug text-[#0B1F3A] lg:text-[13px]">
                              {item.judul}
                            </p>
                            <p className="mt-0.5 text-xs font-semibold tabular-nums text-[#B91C1C] lg:mt-1 lg:text-[11px]">
                              {item.tanggal}
                            </p>

                            {isPendaftaran && (
                              <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-[#0B1F3A] px-2.5 py-1 text-[11px] font-semibold text-white shadow-2xs transition-colors group-hover:bg-[#132E53]">
                                <span>Selengkapnya</span>
                                <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                              </span>
                            )}
                          </div>
                        </button>

                        {/* Panah '>' Bersih Antar Kolom pada Desktop */}
                        {showRightArrow && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-[34px] -right-4 z-10 hidden -translate-y-1/2 items-center justify-center text-slate-400 lg:flex"
                          >
                            <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
                          </div>
                        )}

                        {/* Panah Turun Terpusat Antar Langkah pada Tampilan Mobile */}
                        {!isLastOverall && (
                          <div
                            aria-hidden="true"
                            className="flex flex-col items-center py-1 sm:hidden"
                          >
                            <ChevronDown className="h-4 w-4 text-slate-400" strokeWidth={2.4} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Penghubung Turun dari Kolom 5 ke Kolom 1 Baris Berikutnya pada Desktop */}
                {rowIdx < rows.length - 1 && <RowTurnConnector />}

                {/* Jarak antar baris pada mode tablet 2 kolom */}
                {rowIdx < rows.length - 1 && <div className="h-3 hidden sm:block lg:hidden" />}
              </div>
            ))}
          </div>

          {/* Tautan ke Halaman Jadwal Lengkap */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row">
            <p className="text-center text-xs leading-relaxed text-slate-600 sm:text-left sm:text-sm">
              Klik salah satu tahapan untuk melihat rincian jadwal, atau klik{' '}
              <strong className="font-semibold text-[#0B1F3A]">Pendaftaran Bakal Calon</strong>{' '}
              untuk membaca syarat pencalonan.
            </p>
            <a
              href="/jadwal"
              onClick={(e) => {
                e.preventDefault();
                onOpenJadwal();
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#132E53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
            >
              <CalendarDays className="h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
              <span>Lihat Detail Jadwal Lengkap</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
