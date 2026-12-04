import type { BerkasPersyaratanItem, KategoriBerkas } from '../data/pilkadesConfig';

/**
 * Menghasilkan URL unduh langsung (.docx) dari Google Drive berdasarkan ID berkas.
 */
export function buildGoogleDriveDownloadUrl(driveFileId: string): string {
  const safeId = encodeURIComponent(driveFileId.trim());
  return `https://drive.google.com/uc?export=download&id=${safeId}`;
}

/**
 * Menghasilkan URL pratinjau Google Drive di tab baru.
 */
export function buildGoogleDrivePreviewUrl(driveFileId: string): string {
  const safeId = encodeURIComponent(driveFileId.trim());
  return `https://drive.google.com/file/d/${safeId}/view`;
}

/**
 * Menyaring daftar berkas persyaratan berdasarkan kategori dan kata kunci pencarian.
 */
export function filterBerkasPersyaratan(
  items: BerkasPersyaratanItem[],
  kategori: 'semua' | KategoriBerkas,
  query: string
): BerkasPersyaratanItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = kategori === 'semua' || item.kategori === kategori;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      item.kode.toLowerCase().includes(normalizedQuery) ||
      item.judul.toLowerCase().includes(normalizedQuery) ||
      item.namaFile.toLowerCase().includes(normalizedQuery) ||
      item.keterangan.toLowerCase().includes(normalizedQuery)
    );
  });
}
