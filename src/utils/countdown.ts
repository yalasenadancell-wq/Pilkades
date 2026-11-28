import type {
  AnggotaPanitia,
  KategoriPanitia,
  StatusTahapan,
  TahapanPilkades,
} from '../data/pilkadesConfig';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

/**
 * Menghitung sisa waktu menuju hari pemungutan suara secara deterministik.
 */
export function calculateCountdown(targetIso: string, nowMs: number = Date.now()): CountdownTime {
  const targetMs = new Date(targetIso).getTime();

  if (Number.isNaN(targetMs) || nowMs >= targetMs) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
    };
  }

  const diffSeconds = Math.floor((targetMs - nowMs) / 1000);
  const days = Math.floor(diffSeconds / 86400);
  const hours = Math.floor((diffSeconds % 86400) / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isExpired: false,
  };
}

/**
 * Memformat angka hitung mundur selalu 2 digit (mis. 05, 12).
 */
export function padTwoDigits(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

/**
 * Menyusun tautan WhatsApp resmi dengan pesan pembuka ter-encode rapi.
 */
export function buildWhatsAppUrl(phoneNumber: string, defaultMessage: string): string {
  const cleanedPhone = phoneNumber.replace(/[^\d]/g, '');
  const normalizedPhone = cleanedPhone.startsWith('0')
    ? `62${cleanedPhone.slice(1)}`
    : cleanedPhone;
  const encodedMessage = encodeURIComponent(defaultMessage.trim());
  return `https://wa.me/${normalizedPhone}?text=${encodedMessage}`;
}

/**
 * Menyaring anggota panitia berdasarkan kategori dan kata kunci pencarian.
 */
export function filterPanitia(
  members: AnggotaPanitia[],
  kategori: 'semua' | KategoriPanitia,
  query: string
): AnggotaPanitia[] {
  const normalizedQuery = query.trim().toLowerCase();

  return members.filter((member) => {
    const matchesCategory = kategori === 'semua' || member.kategori === kategori;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      member.namaLengkap.toLowerCase().includes(normalizedQuery) ||
      member.jabatan.toLowerCase().includes(normalizedQuery) ||
      member.bidangTugas.toLowerCase().includes(normalizedQuery)
    );
  });
}

/**
 * Menghitung ringkasan jumlah status dari seluruh sub-tahapan rinci.
 */
export function getTahapanSummary(tahapan: TahapanPilkades[]): {
  total: number;
  selesai: number;
  berlangsung: number;
  akanDatang: number;
} {
  return tahapan.reduce(
    (acc, stage) => {
      for (const sub of stage.subTahapan) {
        acc.total += 1;
        if (sub.status === 'selesai') acc.selesai += 1;
        else if (sub.status === 'berlangsung') acc.berlangsung += 1;
        else acc.akanDatang += 1;
      }
      return acc;
    },
    { total: 0, selesai: 0, berlangsung: 0, akanDatang: 0 }
  );
}

/**
 * Menyaring tahapan utama yang memiliki status atau sub-tahapan sesuai filter.
 */
export function filterTahapanByStatus(
  tahapan: TahapanPilkades[],
  statusFilter: 'semua' | StatusTahapan
): TahapanPilkades[] {
  if (statusFilter === 'semua') return tahapan;

  return tahapan
    .map((stage) => ({
      ...stage,
      subTahapan: stage.subTahapan.filter((sub) => sub.status === statusFilter),
    }))
    .filter((stage) => stage.subTahapan.length > 0 || stage.status === statusFilter);
}

/**
 * Mengambil inisial maksimal 2 huruf dari nama lengkap untuk avatar placeholder.
 */
export function getInitials(fullName: string): string {
  const cleaned = fullName
    .split(',')[0]
    .replace(/(?:^|\s)(?:H\.|Hj\.|Drs\.|Dr\.|Ir\.|MOCH\.|AIPTU|\(Purn\.\))(?=\s|$)/gi, ' ')
    .trim();

  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
