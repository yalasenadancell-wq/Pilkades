import type { StatusTahapan, TahapanPilkades } from '../data/pilkadesConfig';

export type MilestoneIconKey =
  | 'megaphone'
  | 'users'
  | 'fileText'
  | 'radio'
  | 'building'
  | 'userPlus'
  | 'clipboardCheck'
  | 'award'
  | 'userCheck'
  | 'listChecks'
  | 'fileCheck'
  | 'calendarDays'
  | 'vote'
  | 'scrollText'
  | 'shieldCheck';

export interface CompactTahapanMilestone {
  id: string;
  nomor: string;
  judul: string;
  tanggal: string;
  status: StatusTahapan;
  stageIndex: number;
  icon: MilestoneIconKey;
}

function getSubStatus(
  tahapan: TahapanPilkades[],
  subIds: string[],
  fallback: StatusTahapan
): StatusTahapan {
  const statuses: StatusTahapan[] = [];
  for (const stage of tahapan) {
    for (const sub of stage.subTahapan) {
      if (subIds.includes(sub.id)) {
        statuses.push(sub.status);
      }
    }
  }

  if (statuses.length === 0) return fallback;
  if (statuses.includes('berlangsung')) return 'berlangsung';
  if (statuses.every((s) => s === 'selesai')) return 'selesai';
  return 'akan_datang';
}

/**
 * Menyusun 15 tonggak tahapan ringkas (3 baris × 5 kolom) untuk tampilan flowchart beranda,
 * dengan status yang disinkronkan otomatis dari jadwalTahapan di pilkadesConfig.ts.
 */
export function buildCompactTahapanMilestones(
  tahapan: TahapanPilkades[]
): CompactTahapanMilestone[] {
  const definitions: Array<
    Omit<CompactTahapanMilestone, 'status'> & { subIds: string[]; fallbackStatus: StatusTahapan }
  > = [
    {
      id: 'ringkas-01',
      nomor: '01',
      judul: 'Pemberitahuan AMJ',
      tanggal: '15 Agt – 25 Okt 2026',
      stageIndex: 0,
      icon: 'megaphone',
      subIds: ['sub-01-1'],
      fallbackStatus: 'selesai',
    },
    {
      id: 'ringkas-02',
      nomor: '02',
      judul: 'Pembentukan Panitia Desa',
      tanggal: '24 Agustus 2026',
      stageIndex: 0,
      icon: 'users',
      subIds: ['sub-01-2'],
      fallbackStatus: 'selesai',
    },
    {
      id: 'ringkas-03',
      nomor: '03',
      judul: 'Laporan Akhir Masa Jabatan',
      tanggal: 'Sept – Okt 2026',
      stageIndex: 0,
      icon: 'fileText',
      subIds: ['sub-01-3'],
      fallbackStatus: 'selesai',
    },
    {
      id: 'ringkas-04',
      nomor: '04',
      judul: 'Panitia Kab. & Sosialisasi',
      tanggal: 'November 2026',
      stageIndex: 0,
      icon: 'radio',
      subIds: ['sub-01-4'],
      fallbackStatus: 'berlangsung',
    },
    {
      id: 'ringkas-05',
      nomor: '05',
      judul: 'Pembentukan KPPS & Biaya',
      tanggal: 'Desember 2026',
      stageIndex: 0,
      icon: 'building',
      subIds: ['sub-01-5'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-06',
      nomor: '06',
      judul: 'Pendaftaran Bakal Calon',
      tanggal: '7 – 17 Des 2026',
      stageIndex: 1,
      icon: 'userPlus',
      subIds: ['sub-02-1'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-07',
      nomor: '07',
      judul: 'Verifikasi & Seleksi Berkas',
      tanggal: '18 Des 26 – 21 Jan 27',
      stageIndex: 1,
      icon: 'clipboardCheck',
      subIds: ['sub-02-2', 'sub-02-3'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-08',
      nomor: '08',
      judul: 'Penetapan & Undian Nomor',
      tanggal: '22 Januari 2027',
      stageIndex: 1,
      icon: 'award',
      subIds: ['sub-02-4'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-09',
      nomor: '09',
      judul: 'Pengumuman Calon Tetap',
      tanggal: '25 Jan – 2 Feb 2027',
      stageIndex: 1,
      icon: 'userCheck',
      subIds: ['sub-02-5'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-10',
      nomor: '10',
      judul: 'Penyusunan Data DPS',
      tanggal: 's.d. 17 Januari 2027',
      stageIndex: 2,
      icon: 'listChecks',
      subIds: ['sub-03-1'],
      fallbackStatus: 'berlangsung',
    },
    {
      id: 'ringkas-11',
      nomor: '11',
      judul: 'Tanggapan & Penetapan DPT',
      tanggal: '18 – 28 Januari 2027',
      stageIndex: 2,
      icon: 'fileCheck',
      subIds: ['sub-03-2', 'sub-03-3'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-12',
      nomor: '12',
      judul: 'Kampanye & Masa Tenang',
      tanggal: '3 – 10 Februari 2027',
      stageIndex: 3,
      icon: 'calendarDays',
      subIds: ['sub-04-1', 'sub-04-2'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-13',
      nomor: '13',
      judul: 'Pemungutan Suara (3 TPS)',
      tanggal: '11 Februari 2027',
      stageIndex: 3,
      icon: 'vote',
      subIds: ['sub-04-3'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-14',
      nomor: '14',
      judul: 'Laporan & Penerbitan SK',
      tanggal: '12 Feb – 27 Mar 2027',
      stageIndex: 4,
      icon: 'scrollText',
      subIds: ['sub-05-1', 'sub-05-2'],
      fallbackStatus: 'akan_datang',
    },
    {
      id: 'ringkas-15',
      nomor: '15',
      judul: 'Pelantikan Kades Terpilih',
      tanggal: '28 Mar – 26 Apr 2027',
      stageIndex: 4,
      icon: 'shieldCheck',
      subIds: ['sub-05-3'],
      fallbackStatus: 'akan_datang',
    },
  ];

  return definitions.map(({ subIds, fallbackStatus, ...rest }) => ({
    ...rest,
    status: getSubStatus(tahapan, subIds, fallbackStatus),
  }));
}

/**
 * Menghitung indeks slide berikutnya/sebelumnya secara deterministik dengan wrap-around.
 */
export function stepSlideIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  totalSlides: number
): number {
  if (totalSlides <= 1) return 0;
  const safeCurrent = ((currentIndex % totalSlides) + totalSlides) % totalSlides;
  return direction === 'next'
    ? (safeCurrent + 1) % totalSlides
    : (safeCurrent - 1 + totalSlides) % totalSlides;
}
