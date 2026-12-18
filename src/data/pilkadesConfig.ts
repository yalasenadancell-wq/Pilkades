/**
 * ============================================================================
 * PUSAT KONFIGURASI & DATA RESMI PORTAL PILKADES DESA NGRINGIN 2027
 * ============================================================================
 * Panduan Pengelolaan untuk Ketua & Sekretaris Panitia Pilkades:
 * Seluruh teks utama, daftar pengurus panitia, jadwal tahapan, status tahapan,
 * data calon kepala desa, hingga alamat sekretariat tersimpan di file ini.
 *
 * Anda cukup mengubah teks di dalam tanda kutip ("...") atau status tahapan
 * di bawah ini, lalu simpan perubahan tanpa perlu menyentuh kode tampilan UI.
 * ============================================================================
 */

export type StatusTahapan = 'selesai' | 'berlangsung' | 'akan_datang';

export type KategoriPanitia = 'inti' | 'seksi';

export interface PengumumanSlide {
  id: string;
  label: string;
  judul: string;
  tanggalPelaksanaan: string;
  tempatDanJam: string;
  jamPendaftaran?: string[];
  ctaUtamaLabel: string;
  ctaSekunderLabel: string;
}

export interface AnggotaPanitia {
  /** Nomor urut sesuai Lampiran SK BPD */
  nomorUrut: number;
  id: string;
  /** Nama lengkap sesuai SK Panitia */
  namaLengkap: string;
  /** Jabatan resmi di dalam kepanitiaan */
  jabatan: string;
  /** Pengelompokan untuk filter: 'inti' (Ketua/Wakil/Sekretaris/Bendahara) atau 'seksi' */
  kategori: KategoriPanitia;
  /**
   * Opsional: isi dengan path atau URL foto resmi jika sudah tersedia
   * Contoh: "/foto-panitia/ketua.jpg" — biarkan null untuk memakai avatar netral.
   */
  fotoUrl: string | null;
}

export interface SubTahapanPilkades {
  id: string;
  namaSubTahapan: string;
  rentangTanggal: string;
  keterangan: string;
  status: StatusTahapan;
}

export interface TahapanPilkades {
  id: string;
  /** Nomor urut tahapan utama (01 - 05) */
  urutan: string;
  /** Nama tahapan utama sesuai jadwal Kabupaten Nganjuk */
  namaTahapan: string;
  /** Rentang tanggal pelaksanaan tahapan utama */
  rentangTanggal: string;
  /** Ringkasan singkat tahapan utama */
  keterangan: string;
  /**
   * Status tahapan — ubah nilainya menjadi salah satu dari 3 pilihan berikut:
   * - 'selesai'      -> Badge Hijau (Selesai)
   * - 'berlangsung'  -> Badge Biru/Emas berkedip halus (Sedang Berlangsung)
   * - 'akan_datang'  -> Badge Abu-abu (Akan Datang)
   */
  status: StatusTahapan;
  /** Daftar kegiatan rinci di dalam tahapan utama ini */
  subTahapan: SubTahapanPilkades[];
}

export interface CalonKepalaDesa {
  id: string;
  /** Nomor urut resmi setelah pengundian (contoh: "01", "02", "03") */
  nomorUrut: string;
  /** Nama calon atau teks pratinjau sebelum penetapan resmi */
  namaCalon: string;
  /** Jabatan/status pratinjau atau latar belakang singkat */
  keteranganSingkat: string;
  /** Biarkan null untuk menampilkan siluet foto placeholder resmi */
  fotoUrl: string | null;
  /** Apakah data calon sudah final/resmi atau masih dalam mode persiapan */
  isResmi: boolean;
  /** Visi utama calon kepala desa */
  visi: string;
  /** Poin-poin misi calon kepala desa */
  misi: string[];
  /** Daftar program unggulan prioritas */
  programUnggulan: {
    judul: string;
    deskripsi: string;
  }[];
}

export interface SyaratUtamaItem {
  id: string;
  nomor: string;
  judul: string;
  deskripsi?: string;
  poin?: string[];
}

export interface SyaratAdministrasiItem {
  id: string;
  nomor: string;
  judul: string;
  uraian: string;
}

export interface SyaratKhususItem {
  id: string;
  nomor: string;
  profesi: string;
  ketentuan: string;
  subPoin?: string[];
}

export type KategoriDasarHukum = 'peraturan' | 'keputusan_surat';

export interface DasarHukumItem {
  id: string;
  /** Huruf urut sesuai infografis resmi (a, b, c, ... l) */
  huruf: string;
  kategori: KategoriDasarHukum;
  tingkat: string;
  judulPeraturan: string;
}

export type KategoriBerkas = 'umum' | 'jabatan' | 'profesi';

export interface BerkasPersyaratanItem {
  id: string;
  kode: string;
  judul: string;
  namaFile: string;
  ukuranFile: string;
  kategori: KategoriBerkas;
  keterangan: string;
  driveFileId: string;
}

export const PILKADES_CONFIG = {
  /** ------------------------------------------------------------------------
   * 1. IDENTITAS DESA & PEMILIHAN
   * Ubah nama desa, kecamatan, kabupaten, tahun, dan tanggal pencoblosan di sini.
   * ------------------------------------------------------------------------- */
  identitas: {
    namaDesa: 'Desa Ngringin',
    namaKecamatan: 'Kecamatan Lengkong',
    namaKabupaten: 'Kabupaten Nganjuk',
    tahunPemilihan: '2027',
    judulNavbar: 'PANITIA PILKADES DESA NGRINGIN',
    judulLengkap: 'PANITIA PEMILIHAN KEPALA DESA NGRINGIN',
    slogan:
      'Mewujudkan Demokrasi Desa yang Jujur, Adil, Transparan, dan Bermartabat.',
    /**
     * Format tanggal ISO 8601 dengan zona waktu WIB (+07:00) untuk hitung mundur otomatis.
     * 11 Februari 2027 pukul 07.00 WIB.
     */
    tanggalPemungutanSuaraISO: '2027-02-11T07:00:00+07:00',
    tanggalPemungutanSuaraTeks: 'Kamis, 11 Februari 2027',
    jamPemungutanSuara: '07.00 – 13.00 WIB',
    lokasiPemungutanSuara: '3 TPS Wilayah Desa Ngringin (1 Dusun 1 TPS)',
    jumlahTps: '3 TPS',
    dasarHukumSingkat:
      'Keputusan BPD Desa Ngringin Nomor 400.10.2/1/K/BPD/411.507.09/2026 (24 Agustus 2026)',
    logoUrl: '/assets/aistudio/Panitia-Pilkades-1536x1152_28149ee3.png',
    heroImageUrl: '/src/assets/images/hero_balai_desa_1795837684419.jpg',
  },

  /** ------------------------------------------------------------------------
   * 1B. BANNER PENGUMUMAN UTAMA (SLIDER MANUAL BERANDA)
   * Tambahkan objek baru ke dalam array ini untuk menambah slide pengumuman.
   * ------------------------------------------------------------------------- */
  pengumumanUtama: [
    {
      id: 'pengumuman-pendaftaran-2027',
      label: 'PENGUMUMAN RESMI PANITIA PILKADES',
      judul: 'Pendaftaran Bakal Calon Kepala Desa Ngringin Tahun 2027',
      tanggalPelaksanaan: '7 – 17 Desember 2026',
      tempatDanJam:
        'Sekretariat Panitia Pilkades (Kantor Desa Ngringin, Jl. Merdeka Timur No. 54)',
      jamPendaftaran: [
        'Senin – Jumat: Pukul 08.00 – 14.00 WIB',
        'Hari Terakhir (17 Desember 2026): Pukul 08.00 – 23.59 WIB',
      ],
      ctaUtamaLabel: 'Lihat Syarat Pendaftaran',
      ctaSekunderLabel: 'Unduh Berkas Pendaftaran',
    },
  ] satisfies PengumumanSlide[],

  /** ------------------------------------------------------------------------
   * 2. SUSUNAN & DAFTAR PANITIA PILKADES DESA NGRINGIN TAHUN 2027
   * Sumber: Lampiran Keputusan BPD Desa Ngringin No. 400.10.2/1/K/BPD/411.507.09/2026
   * Tanggal: 24 Agustus 2026 (13 Personel)
   * ------------------------------------------------------------------------- */
  daftarPanitia: [
    {
      nomorUrut: 1,
      id: 'panitia-01',
      namaLengkap: 'ADITYA YALASENA',
      jabatan: 'Ketua',
      kategori: 'inti',
      fotoUrl: null,
    },
    {
      nomorUrut: 2,
      id: 'panitia-02',
      namaLengkap: 'AGUS DWI WANTORO',
      jabatan: 'Wakil Ketua',
      kategori: 'inti',
      fotoUrl: null,
    },
    {
      nomorUrut: 3,
      id: 'panitia-03',
      namaLengkap: 'YUNITA SYAKIDATUS R',
      jabatan: 'Sekretaris',
      kategori: 'inti',
      fotoUrl: null,
    },
    {
      nomorUrut: 4,
      id: 'panitia-04',
      namaLengkap: 'SIDIN',
      jabatan: 'Bendahara',
      kategori: 'inti',
      fotoUrl: null,
    },
    {
      nomorUrut: 5,
      id: 'panitia-05',
      namaLengkap: 'SUYONO',
      jabatan: 'Seksi Pendaftaran Pemilih',
      kategori: 'seksi',
      fotoUrl: null,
    },
    {
      nomorUrut: 6,
      id: 'panitia-06',
      namaLengkap: 'SARTINI',
      jabatan: 'Seksi Pendaftaran Pemilih',
      kategori: 'seksi',
      fotoUrl: null,
    },
    {
      nomorUrut: 7,
      id: 'panitia-07',
      namaLengkap: 'ANDIKA ARMADANI',
      jabatan: 'Seksi Pendaftaran Pemilih',
      kategori: 'seksi',
      fotoUrl: null,
    },
    {
      nomorUrut: 8,
      id: 'panitia-08',
      namaLengkap: 'LADIONO',
      jabatan: 'Seksi Umum dan Perlengkapan',
      kategori: 'seksi',
      fotoUrl: null,
    },
    {
      nomorUrut: 9,
      id: 'panitia-09',
      namaLengkap: 'KHOLIT FATHONI',
      jabatan: 'Seksi Umum dan Perlengkapan',
      kategori: 'seksi',
      fotoUrl: null,
    },
    {
      nomorUrut: 10,
      id: 'panitia-10',
      namaLengkap: 'SARMADI',
      jabatan: 'Seksi Konsumsi',
      kategori: 'seksi',
      fotoUrl: null,
    },
    {
      nomorUrut: 11,
      id: 'panitia-11',
      namaLengkap: 'HERI KORNIADI',
      jabatan: 'Seksi Publikasi dan Dokumentasi',
      kategori: 'seksi',
      fotoUrl: null,
    },
    {
      nomorUrut: 12,
      id: 'panitia-12',
      namaLengkap: 'MOCH. HADI PUNOMO',
      jabatan: 'Seksi Keamanan',
      kategori: 'seksi',
      fotoUrl: null,
    },
    {
      nomorUrut: 13,
      id: 'panitia-13',
      namaLengkap: 'KUSNAN',
      jabatan: 'Seksi Keamanan',
      kategori: 'seksi',
      fotoUrl: null,
    },
  ] satisfies AnggotaPanitia[],

  /** ------------------------------------------------------------------------
   * 3. JADWAL & TAHAPAN PILKADES SERENTAK GELOMBANG II TAHUN 2027
   * Kabupaten Nganjuk (5 Tahap Utama & Sub-tahapan Rinci)
   * Ubah `status` ('selesai' | 'berlangsung' | 'akan_datang') sesuai perkembangan.
   * ------------------------------------------------------------------------- */
  judulJadwalUtama:
    'Tahapan & Jadwal Pemilihan Kepala Desa Serentak Gelombang II Tahun 2027 – Kabupaten Nganjuk',
  jadwalTahapan: [
    {
      id: 'tahap-01',
      urutan: '01',
      namaTahapan: 'Tahap 1: Persiapan',
      rentangTanggal: 'Agustus – Desember 2026',
      keterangan:
        'Rangkaian pembentukan panitia desa, laporan akhir masa jabatan kepala desa, koordinasi tingkat kabupaten, hingga pembentukan KPPS.',
      status: 'berlangsung',
      subTahapan: [
        {
          id: 'sub-01-1',
          namaSubTahapan: 'Pemberitahuan Akhir Masa Jabatan (AMJ)',
          rentangTanggal: '15 Agt / 20 Sept / 25 Okt 2026',
          keterangan:
            'BPD memberitahukan secara tertulis kepada Kepala Desa paling lambat 6 bulan sebelum masa jabatan berakhir.',
          status: 'selesai',
        },
        {
          id: 'sub-01-2',
          namaSubTahapan: 'Pembentukan Panitia Pemilihan Desa',
          rentangTanggal: '24 Agustus 2026 (Maks. 10 hari kerja setelah AMJ)',
          keterangan:
            'Dibentuk oleh BPD Desa Ngringin melalui Keputusan BPD Nomor 400.10.2/1/K/BPD/411.507.09/2026.',
          status: 'selesai',
        },
        {
          id: 'sub-01-3',
          namaSubTahapan: 'Laporan Akhir Masa Jabatan (LPPPD)',
          rentangTanggal: 'Maks. 30 hari kerja setelah pemberitahuan AMJ',
          keterangan:
            'Disampaikan Kepala Desa kepada Bupati paling lambat 30 hari kerja setelah pemberitahuan AMJ.',
          status: 'selesai',
        },
        {
          id: 'sub-01-4',
          namaSubTahapan: 'Pembentukan Panitia Kabupaten & Sosialisasi',
          rentangTanggal: 'November 2026',
          keterangan:
            'Dilaksanakan oleh Pemerintah Kabupaten Nganjuk bersama jajaran kecamatan dan panitia desa.',
          status: 'berlangsung',
        },
        {
          id: 'sub-01-5',
          namaSubTahapan: 'Pembentukan KPPS & Persetujuan Biaya',
          rentangTanggal: 'Desember 2026',
          keterangan:
            'Panitia Desa membentuk KPPS (7 orang per TPS pada 3 TPS) dan menerima persetujuan anggaran.',
          status: 'akan_datang',
        },
      ],
    },
    {
      id: 'tahap-02',
      urutan: '02',
      namaTahapan: 'Tahap 2: Pencalonan',
      rentangTanggal: '7 Desember 2026 – 2 Februari 2027',
      keterangan:
        'Pendaftaran bakal calon, penelitian berkas administrasi, seleksi tambahan bila melebihi 5 calon, hingga penetapan dan pengumuman calon tetap.',
      status: 'akan_datang',
      subTahapan: [
        {
          id: 'sub-02-1',
          namaSubTahapan: 'Pendaftaran Bakal Calon',
          rentangTanggal: '7 – 17 Desember 2026 (9 hari kerja)',
          keterangan:
            'Dibuka selama 9 hari kerja di Sekretariat Panitia pada hari Senin – Jumat pukul 08.00 – 14.00 WIB, dan khusus hari terakhir 17 Desember 2026 pukul 08.00 – 23.59 WIB (dapat diperpanjang jika pendaftar kurang dari 2 orang).',
          status: 'akan_datang',
        },
        {
          id: 'sub-02-2',
          namaSubTahapan: 'Penelitian & Verifikasi Berkas',
          rentangTanggal: '18 Desember 2026 – 15 Januari 2027',
          keterangan:
            'Pemeriksaan kelengkapan administrasi, pemberitahuan hasil penelitian, hingga masa perbaikan berkas bakal calon.',
          status: 'akan_datang',
        },
        {
          id: 'sub-02-3',
          namaSubTahapan: 'Seleksi Tambahan (Jika Calon > 5 Orang)',
          rentangTanggal: '15 – 21 Januari 2027',
          keterangan:
            'Pelaksanaan ujian tertulis serta penilaian pengalaman bekerja di lembaga pemerintahan, tingkat pendidikan, dan usia.',
          status: 'akan_datang',
        },
        {
          id: 'sub-02-4',
          namaSubTahapan: 'Penetapan & Undian Nomor Urut',
          rentangTanggal: '22 Januari 2027',
          keterangan:
            'Rapat pleno penetapan Bakal Calon menjadi Calon Kepala Desa serta pengundian nomor urut secara terbuka.',
          status: 'akan_datang',
        },
        {
          id: 'sub-02-5',
          namaSubTahapan: 'Pengumuman Calon Tetap',
          rentangTanggal: '25 Januari – 2 Februari 2027',
          keterangan:
            'Pengumuman resmi daftar Calon Kepala Desa Tetap beserta nomor urut kepada seluruh masyarakat Desa Ngringin.',
          status: 'akan_datang',
        },
      ],
    },
    {
      id: 'tahap-03',
      urutan: '03',
      namaTahapan: 'Tahap 3: Pemutakhiran Data Pemilih',
      rentangTanggal: 's.d. 28 Januari 2027',
      keterangan:
        'Pemutakhiran Daftar Pemilih Sementara (DPS), uji publik serta tanggapan masyarakat, hingga penetapan Daftar Pemilih Tetap (DPT).',
      status: 'berlangsung',
      subTahapan: [
        {
          id: 'sub-03-1',
          namaSubTahapan: 'Penyusunan DPS',
          rentangTanggal: 's.d. 17 Januari 2027',
          keterangan:
            'Pemutakhiran Daftar Pemilih Sementara oleh Panitia Pemilihan Kepala Desa Ngringin.',
          status: 'berlangsung',
        },
        {
          id: 'sub-03-2',
          namaSubTahapan: 'Tanggapan Masyarakat & Pemilih Tambahan',
          rentangTanggal: '18 – 25 Januari 2027',
          keterangan:
            'Pengumuman DPS kepada warga dan pencatatan Daftar Pemilih Tambahan bagi warga yang memenuhi syarat.',
          status: 'akan_datang',
        },
        {
          id: 'sub-03-3',
          namaSubTahapan: 'Pengumuman DPT',
          rentangTanggal: '26 – 28 Januari 2027',
          keterangan:
            'Penetapan dan pengumuman Daftar Pemilih Tetap (DPT) untuk 3 TPS Desa Ngringin.',
          status: 'akan_datang',
        },
      ],
    },
    {
      id: 'tahap-04',
      urutan: '04',
      namaTahapan: 'Tahap 4: Kampanye, Masa Tenang & Pemungutan Suara',
      rentangTanggal: '3 – 11 Februari 2027',
      keterangan:
        'Penyampaian visi-misi calon, deklarasi damai, masa tenang, distribusi undangan memilih, dan pemungutan suara serentak di 3 TPS.',
      status: 'akan_datang',
      subTahapan: [
        {
          id: 'sub-04-1',
          namaSubTahapan: 'Masa Kampanye & Deklarasi Damai',
          rentangTanggal: '3 – 7 Februari 2027',
          keterangan:
            'Penyampaian visi-misi calon selama 3 hari (3 – 5 Februari 2027), pembersihan alat peraga pada 5 Februari pukul 23.59 WIB, serta Deklarasi Damai (6 – 7 Februari 2027).',
          status: 'akan_datang',
        },
        {
          id: 'sub-04-2',
          namaSubTahapan: 'Masa Tenang & Pembagian Undangan',
          rentangTanggal: '8 – 10 Februari 2027 (3 hari)',
          keterangan:
            'Berlangsung 3 hari bersamaan dengan distribusi surat undangan memilih kepada warga pemilih terdaftar.',
          status: 'akan_datang',
        },
        {
          id: 'sub-04-3',
          namaSubTahapan: 'Hari Pemungutan & Penghitungan Suara',
          rentangTanggal: '11 Februari 2027',
          keterangan:
            'Dilaksanakan serentak di 3 TPS Desa Ngringin (1 Dusun 1 TPS), dilanjutkan penghitungan suara secara terbuka.',
          status: 'akan_datang',
        },
      ],
    },
    {
      id: 'tahap-05',
      urutan: '05',
      namaTahapan: 'Tahap 5: Penetapan & Pelantikan',
      rentangTanggal: '12 Februari – 26 April 2027',
      keterangan:
        'Pelaporan hasil pemungutan suara ke BPD, usulan pengesahan ke Bupati melalui Camat, penerbitan SK Bupati, hingga pelantikan resmi.',
      status: 'akan_datang',
      subTahapan: [
        {
          id: 'sub-05-1',
          namaSubTahapan: 'Laporan & Usulan Pengesahan',
          rentangTanggal: '12 – 25 Februari 2027',
          keterangan:
            'Panitia melapor ke BPD (12 – 18 Februari 2027), dilanjutkan pengajuan permohonan pengesahan oleh BPD ke Bupati melalui Camat Lengkong (19 – 25 Februari 2027).',
          status: 'akan_datang',
        },
        {
          id: 'sub-05-2',
          namaSubTahapan: 'Penerbitan SK Bupati',
          rentangTanggal: '26 Februari – 27 Maret 2027 (Maks. 30 hari kerja)',
          keterangan:
            'Pengesahan pengangkatan Kepala Desa terpilih oleh Bupati Nganjuk maksimal 30 hari kerja sejak diterimanya usulan.',
          status: 'akan_datang',
        },
        {
          id: 'sub-05-3',
          namaSubTahapan: 'Pelantikan Kepala Desa Terpilih',
          rentangTanggal: '28 Maret – 26 April 2027',
          keterangan:
            'Pelantikan resmi dan serah terima jabatan Kepala Desa Ngringin terpilih oleh Bupati Nganjuk.',
          status: 'akan_datang',
        },
      ],
    },
  ] satisfies TahapanPilkades[],

  /** ------------------------------------------------------------------------
   * 4. PROFIL & VISI MISI CALON KEPALA DESA NGRINGIN
   * Saat tahap penetapan (22 Januari 2027) belum berlangsung, biarkan
   * `sudahDitetapkan: false`. Setelah pengundian nomor urut selesai, ubah
   * `sudahDitetapkan: true` dan isi nama calon, foto, serta visi misi resmi.
   * ------------------------------------------------------------------------- */
  pengaturanCalon: {
    sudahDitetapkan: false,
    bannerPersiapan:
      'Daftar Calon Tetap serta Visi & Misi akan dipublikasikan secara resmi setelah tahap Penetapan Calon dan Pengundian Nomor Urut.',
    subBannerPersiapan:
      'Sesuai jadwal Pilkades Kabupaten Nganjuk, penetapan dan pengundian nomor urut calon dilaksanakan pada 22 Januari 2027 dan diumumkan pada 25 Januari – 2 Februari 2027.',
    daftarCalon: [
      {
        id: 'calon-01',
        nomorUrut: '01',
        namaCalon: 'Bakal Calon Nomor Urut 01 (Menunggu Penetapan)',
        keteranganSingkat: 'Pratinjau Slot Calon Tetap · Ditetapkan 22 Januari 2027',
        fotoUrl: null,
        isResmi: false,
        visi: 'Mewujudkan tata kelola pemerintahan Desa Ngringin yang bersih, melayani, transparan, dan berorientasi pada kemandirian ekonomi warga.',
        misi: [
          'Meningkatkan kualitas pelayanan administrasi kependudukan desa yang cepat, tertib, dan bebas pungutan liar.',
          'Mengoptimalkan peran Badan Usaha Milik Desa (BUMDes) untuk mendukung UMKM dan sektor pertanian warga Ngringin.',
          'Memperkuat pembangunan infrastruktur jalan lingkungan, drainase, dan irigasi pertanian secara merata di seluruh dusun.',
          'Menjaga kerukunan sosial melalui dukungan kegiatan kepemudaan, keagamaan, dan posyandu terpadu.',
        ],
        programUnggulan: [
          {
            judul: 'Pelayanan Balai Desa Cepat & Terpadu',
            deskripsi:
              'Penyederhanaan alur pengurusan surat pengantar warga dengan pelayanan ramah dan tepat waktu.',
          },
          {
            judul: 'Penguatan Usaha Produktif & Pertanian Desa',
            deskripsi:
              'Pendampingan pemasaran hasil panen dan penguatan modal kelompok usaha warga melalui BUMDes.',
          },
        ],
      },
      {
        id: 'calon-02',
        nomorUrut: '02',
        namaCalon: 'Bakal Calon Nomor Urut 02 (Menunggu Penetapan)',
        keteranganSingkat: 'Pratinjau Slot Calon Tetap · Ditetapkan 22 Januari 2027',
        fotoUrl: null,
        isResmi: false,
        visi: 'Membangun Desa Ngringin yang maju, aman, sehat, dan berdaya saing berlandaskan gotong royong serta musyawarah mufakat.',
        misi: [
          'Menyelenggarakan musyawarah perencanaan pembangunan desa secara terbuka bersama tokoh masyarakat, perempuan, dan pemuda.',
          'Meningkatkan derajat kesehatan masyarakat melalui penguatan kader posyandu dan pelayanan kesehatan desa.',
          'Mendorong keterbukaan informasi anggaran pendapatan dan belanja desa (APBDes) kepada masyarakat.',
          'Mengembangkan pelatihan keterampilan kerja dan kewirausahaan bagi generasi muda Desa Ngringin.',
        ],
        programUnggulan: [
          {
            judul: 'Desa Siaga Sehat & Pelayanan Warga',
            deskripsi:
              'Penguatan layanan kesehatan dasar dusun serta pemantauan rutin gizi balita dan lansia.',
          },
          {
            judul: 'Transparansi Realisasi APBDes',
            deskripsi:
              'Publikasi rencana serta realisasi pembangunan fisik dan program desa secara berkala.',
          },
        ],
      },
      {
        id: 'calon-03',
        nomorUrut: '03',
        namaCalon: 'Bakal Calon Nomor Urut 03 (Menunggu Penetapan)',
        keteranganSingkat: 'Pratinjau Slot Calon Tetap · Ditetapkan 22 Januari 2027',
        fotoUrl: null,
        isResmi: false,
        visi: 'Menjadikan Desa Ngringin yang religius, sejahtera, tertib administrasi, dan ramah lingkungan bagi seluruh lapisan masyarakat.',
        misi: [
          'Membina kehidupan sosial keagamaan dan kegiatan kemasyarakatan secara seimbang di seluruh dusun.',
          'Menata kebersihan lingkungan desa serta pengelolaan sampah rumah tangga berbasis partisipasi warga.',
          'Memperkuat ketahanan pangan desa melalui pemeliharaan saluran irigasi dan dukungan bagi kelompok tani.',
          'Meningkatkan keamanan dan ketertiban lingkungan bersama Linmas dan warga desa.',
        ],
        programUnggulan: [
          {
            judul: 'Gerakan Desa Ngringin Bersih & Asri',
            deskripsi:
              'Penataan lingkungan dusun dan pengelolaan sampah terpilah yang bermanfaat bagi warga.',
          },
          {
            judul: 'Ketahanan Pangan & Irigasi Tani',
            deskripsi:
              'Pemeliharaan rutin saluran air pertanian dan koordinasi sarana produksi petani desa.',
          },
        ],
      },
    ] satisfies CalonKepalaDesa[],
  },

  /** ------------------------------------------------------------------------
   * 5. KONTAK & ALAMAT SEKRETARIAT PANITIA DESA NGRINGIN
   * ------------------------------------------------------------------------- */
  sekretariat: {
    namaSekretariat: 'Sekretariat Panitia Pilkades Desa Ngringin',
    alamatLengkap:
      'Kantor Desa Ngringin, Jl. Merdeka Timur No. 54, Desa Ngringin, Kec. Lengkong, Kabupaten Nganjuk, Jawa Timur 64393',
    hariPelayanan: 'Senin – Jumat',
    jamOperasional: '08.00 – 14.00 WIB',
    /** Format internasional tanpa tanda '+' atau spasi */
    nomorWhatsApp: '6287846060522',
    nomorTeleponTampil: '0878 4606 0522',
    pesanWhatsAppDefault:
      'Assalamualaikum / Selamat pagi Panitia Pilkades Desa Ngringin 2027, saya ingin menanyakan informasi terkait tahapan Pilkades.',
    emailResmi: 'sekretariat@pilkades-ngringin.web.id',
    catatanLayanan:
      'Layanan informasi daftar pemilih sementara (DPS), persyaratan pendaftaran bakal calon, dan teknis 3 TPS dilayani langsung oleh Sekretariat Panitia.',
  },

  /** ------------------------------------------------------------------------
   * 6. SYARAT & KETENTUAN CALON KEPALA DESA (KABUPATEN NGANJUK TAHUN 2027)
   * Sumber resmi: SE Bupati Nganjuk Nomor 400.10.2/4027/411.000/2026
   * Tanggal: 13 November 2026 (Bab IV, V, dan VI)
   * ------------------------------------------------------------------------- */
  syaratCalon: {
    judulBagian:
      'Syarat & Ketentuan Calon Kepala Desa (Pilkades Serentak Kabupaten Nganjuk Tahun 2027)',
    subjudulBagian:
      'Ketentuan lengkap berdasarkan Surat Edaran Bupati Nganjuk Nomor 400.10.2/4027/411.000/2026 tanggal 13 November 2026 dan Pasal 60 Perda Kabupaten Nganjuk Nomor 6 Tahun 2026 tentang Desa.',
    suratEdaranNomor: 'SE Bupati Nganjuk Nomor 400.10.2/4027/411.000/2026 (13 November 2026)',
    suratEdaranPdfUrl:
      '/assets/aistudio/update_3-11-2026_SE_PERSYARATAN_CALON_KEPALA_DESA_51a0dbc4.pdf',
    syaratUtama: [
      {
        id: 'utama-01',
        nomor: '01',
        judul: 'Warga Negara Indonesia',
        deskripsi: 'Warga Negara Indonesia;',
      },
      {
        id: 'utama-02',
        nomor: '02',
        judul: 'Ketakwaan kepada Tuhan YME',
        deskripsi: 'Bertakwa kepada Tuhan Yang Maha Esa;',
      },
      {
        id: 'utama-03',
        nomor: '03',
        judul: 'Kesetiaan Ideologi & Keutuhan NKRI',
        deskripsi:
          'Memegang teguh dan mengamalkan Pancasila, melaksanakan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945, serta mempertahankan dan memelihara keutuhan Negara Kesatuan Republik Indonesia dan Bhinneka Tunggal Ika;',
      },
      {
        id: 'utama-04',
        nomor: '04',
        judul: 'Pendidikan Minimal',
        deskripsi:
          'Berpendidikan paling rendah tamat sekolah menengah pertama (SMP) atau sederajat;',
      },
      {
        id: 'utama-05',
        nomor: '05',
        judul: 'Usia Minimal',
        deskripsi: 'Berusia paling rendah 25 (dua puluh lima) tahun pada saat mendaftar;',
      },
      {
        id: 'utama-06',
        nomor: '06',
        judul: 'Kesediaan Dicalonkan',
        deskripsi: 'Bersedia dicalonkan menjadi Kepala Desa;',
      },
      {
        id: 'utama-07',
        nomor: '07',
        judul: 'Tidak Menjalani Pidana Penjara',
        deskripsi: 'Tidak sedang menjalani hukuman pidana penjara;',
      },
      {
        id: 'utama-08',
        nomor: '08',
        judul: 'Catatan Putusan Pidana (Ancaman ≥ 5 Tahun)',
        deskripsi:
          'Tidak pernah dijatuhi pidana penjara berdasarkan putusan pengadilan yang telah mempunyai kekuatan hukum tetap karena melakukan tindak pidana yang diancam dengan pidana penjara paling singkat 5 (lima) tahun atau lebih, kecuali 5 (lima) tahun setelah selesai menjalani pidana penjara dan mengumumkan secara jujur dan terbuka kepada publik bahwa yang bersangkutan pernah dipidana serta bukan sebagai pelaku kejahatan berulang-ulang;',
      },
      {
        id: 'utama-09',
        nomor: '09',
        judul: 'Hak Pilih Tidak Dicabut',
        deskripsi:
          'Tidak sedang dicabut hak pilihnya sesuai dengan putusan pengadilan yang telah mempunyai kekuatan hukum tetap;',
      },
      {
        id: 'utama-10',
        nomor: '10',
        judul: 'Kesehatan Jasmani',
        deskripsi: 'Berbadan sehat;',
      },
      {
        id: 'utama-11',
        nomor: '11',
        judul: 'Batas Masa Jabatan Kepala Desa',
        deskripsi:
          'Tidak pernah menjabat sebagai Kepala Desa selama 2 (dua) kali masa jabatan, baik berturut-turut maupun tidak berturut-turut (atau memenuhi ketentuan pengecualian Pasal 118 huruf a dan b UU Nomor 3 Tahun 2024);',
      },
      {
        id: 'utama-12',
        nomor: '12',
        judul: 'Larangan Pencalonan Ganda Antar Desa',
        deskripsi:
          'Tidak sedang mencalonkan diri pada lebih dari 1 (satu) Desa pada saat bersamaan pelaksanaan Pemilihan Kepala Desa serentak pada 1 (satu) kabupaten; dan',
      },
      {
        id: 'utama-13',
        nomor: '13',
        judul: 'Laporan Akhir Masa Jabatan (Bagi Petahana)',
        deskripsi:
          'Sudah menyampaikan laporan pertanggungjawaban penyelenggaraan Pemerintahan Desa akhir masa jabatan bagi Kepala Desa yang mencalonkan diri kembali.',
      },
    ] satisfies SyaratUtamaItem[],
    kelengkapanAdministrasi: [
      {
        id: 'adm-01',
        nomor: '01',
        judul: 'KTP & Bukti Kewarganegaraan WNI',
        uraian:
          'Salinan Kartu Tanda Penduduk dan surat keterangan bukti sebagai warga Negara Indonesia dari Dinas Kependudukan dan Catatan Sipil Kabupaten Nganjuk;',
      },
      {
        id: 'adm-02',
        nomor: '02',
        judul: 'Surat Pernyataan Bertakwa kepada Tuhan YME',
        uraian:
          'Surat pernyataan bertakwa kepada Tuhan Yang Maha Esa yang dibuat oleh yang bersangkutan di atas kertas bermeterai cukup;',
      },
      {
        id: 'adm-03',
        nomor: '03',
        judul: 'Surat Pernyataan Setia Pancasila, UUD 1945 & NKRI',
        uraian:
          'Surat pernyataan memegang teguh dan mengamalkan Pancasila, Undang-Undang Dasar Negara Republik Indonesia Tahun 1945, mempertahankan dan memelihara keutuhan Negara Kesatuan Republik Indonesia dan Bhinneka Tunggal Ika, yang dibuat oleh yang bersangkutan di atas kertas bermeterai cukup;',
      },
      {
        id: 'adm-04',
        nomor: '04',
        judul: 'Legalisasi Ijazah Pendidikan Formal (SD s.d. Terakhir)',
        uraian:
          'Ijazah pendidikan formal dari tingkat dasar sampai dengan ijazah terakhir yang dilegalisasi oleh pejabat berwenang atau surat pernyataan dari pejabat yang berwenang dari satuan Pendidikan asal;',
      },
      {
        id: 'adm-05',
        nomor: '05',
        judul: 'Akta Kelahiran / Surat Keterangan Kenal Lahir',
        uraian:
          'Akta kelahiran atau surat keterangan kenal lahir yang dilegalisir oleh Pejabat yang berwenang dari instansi yang menerbitkan;',
      },
      {
        id: 'adm-06',
        nomor: '06',
        judul: 'Surat Pernyataan Bersedia Dicalonkan & Bertempat Tinggal',
        uraian:
          'Surat pernyataan bersedia dicalonkan menjadi Kepala Desa dan surat pernyataan bersedia bertempat tinggal dan berpenduduk di Desa wilayah kerjanya setelah dilantik yang dibuat oleh yang bersangkutan di atas kertas bermeterai cukup;',
      },
      {
        id: 'adm-07',
        nomor: '07',
        judul: 'Surat Pernyataan Tidak Sedang Menjalani Pidana Penjara',
        uraian:
          'Surat pernyataan tidak sedang menjalani hukuman pidana penjara yang dibuat oleh yang bersangkutan di atas kertas bermeterai cukup;',
      },
      {
        id: 'adm-08',
        nomor: '08',
        judul: 'Surat Keterangan Pengadilan Negeri (Bebas Pidana ≥ 5 Tahun)',
        uraian:
          'Surat keterangan dari Ketua Pengadilan Negeri bahwa tidak pernah dijatuhi pidana penjara berdasarkan putusan pengadilan yang telah mempunyai kekuatan hukum tetap karena melakukan tindak pidana yang diancam dengan pidana penjara paling singkat 5 (lima) tahun atau lebih;',
      },
      {
        id: 'adm-09',
        nomor: '09',
        judul: 'Bukti Pengumuman ke Publik (Bagi Mantan Terpidana)',
        uraian:
          'Bagi Bakal Calon Kepala Desa yang telah menjalani hukuman pidana, wajib mengumumkan ke publik dengan cara yang sah sesuai ketentuan peraturan perundang-undangan;',
      },
      {
        id: 'adm-10',
        nomor: '10',
        judul: 'Surat Keterangan Pengadilan Negeri (Hak Pilih Aktif)',
        uraian:
          'Surat keterangan dari Ketua Pengadilan Negeri bahwa tidak sedang dicabut hak pilihnya sesuai dengan putusan pengadilan yang telah mempunyai kekuatan hukum tetap;',
      },
      {
        id: 'adm-11',
        nomor: '11',
        judul: 'Surat Keterangan Berbadan Sehat dari RSUD Nganjuk',
        uraian:
          'Surat keterangan berbadan sehat dari Rumah Sakit Umum Daerah Kabupaten Nganjuk;',
      },
      {
        id: 'adm-12',
        nomor: '12',
        judul: 'Surat Keterangan PMD & Pernyataan Masa Jabatan Kades',
        uraian:
          'Surat keterangan dari Perangkat Daerah yang menyelenggarakan urusan pemerintahan yang menjadi kewenangan Daerah bidang pemberdayaan masyarakat dan Desa dan surat pernyataan dari yang bersangkutan bahwa tidak pernah menjabat sebagai Kepala Desa selama 2 (dua) kali masa jabatan baik berturut-turut/tidak berturut atau yang dikecualikan sesuai Pasal 118 huruf a dan b Undang-Undang Nomor 3 Tahun 2024 tentang Perubahan Kedua Undang-Undang Nomor 6 Tahun 2014 tentang Desa;',
      },
      {
        id: 'adm-13',
        nomor: '13',
        judul: 'Surat Pernyataan Tidak Mencalonkan Diri Lebih dari 1 Desa',
        uraian:
          'Surat pernyataan tidak sedang mencalonkan diri lebih dari 1 (satu) Desa pada saat bersamaan pelaksanaan Pemilihan Kepala Desa.',
      },
    ] satisfies SyaratAdministrasiItem[],
    syaratKhusus: [
      {
        id: 'khusus-01',
        nomor: '01',
        profesi: 'Kepala Desa (Petahana)',
        ketentuan:
          'Kepala Desa yang mencalonkan diri kembali melampirkan Dokumen laporan pertanggungjawaban penyelenggaraan Pemerintahan Desa akhir masa jabatan yang dilampiri Laporan Realisasi Anggaran mulai tahun pertama menjabat hingga akhir masa jabatan serta wajib mengajukan cuti kepada Bupati melalui Camat. Cuti diberikan sejak calon Kepala Desa ditetapkan sampai dengan selesainya penetapan calon Kepala Desa terpilih.',
      },
      {
        id: 'khusus-02',
        nomor: '02',
        profesi: 'Pegawai Negeri Sipil (PNS)',
        ketentuan:
          'Pegawai Negeri Sipil yang mencalonkan diri wajib mendapatkan izin tertulis dan mengajukan cuti karena alasan penting dari Pejabat Pembina Kepegawaian.',
      },
      {
        id: 'khusus-03',
        nomor: '03',
        profesi: 'Perangkat Desa',
        ketentuan:
          'Perangkat Desa yang mencalonkan diri wajib mengajukan cuti dan mengajukan surat pernyataan mengundurkan diri atas permintaan sendiri sebagai Perangkat Desa sejak ditetapkan sebagai calon Kepala Desa.',
      },
      {
        id: 'khusus-04',
        nomor: '04',
        profesi: 'Anggota TNI & POLRI',
        ketentuan:
          'Anggota Tentara Nasional Indonesia dan Kepolisian Republik Indonesia yang mencalonkan diri dalam pemilihan Kepala Desa wajib memperoleh izin dari atasan dan membuat surat pernyataan bersedia mengundurkan diri sebagai anggota Tentara Nasional Indonesia dan Kepolisian Republik Indonesia setelah ditetapkan sebagai Kepala Desa oleh Bupati.',
      },
      {
        id: 'khusus-05',
        nomor: '05',
        profesi: 'Pegawai Pemerintah dengan Perjanjian Kerja (PPPK / P3K)',
        ketentuan:
          'Pegawai Pemerintah dengan Perjanjian Kerja yang mencalonkan diri dalam pemilihan Kepala Desa wajib mendapatkan izin tertulis dari pimpinan instansi induknya dengan ketentuan:',
        subPoin: [
          'a. Pegawai Pemerintah dengan Perjanjian Kerja di lingkungan Pemerintah Daerah, melampirkan izin tertulis dari Bupati atas usulan dari Kepala Perangkat Daerah yang bersangkutan melalui Kepala Perangkat Daerah yang melaksanakan urusan pemerintahan penunjang bidang kepegawaian;',
          'b. Pegawai Pemerintah dengan Perjanjian Kerja di luar lingkungan Pemerintah Daerah harus ada izin tertulis dari Pejabat Pembina Kepegawaian yang bersangkutan.',
        ],
      },
      {
        id: 'khusus-06',
        nomor: '06',
        profesi: 'Penjabat (Pj) Kepala Desa',
        ketentuan:
          'Penjabat Kepala Desa yang mencalonkan diri sebagai Calon Kepala Desa harus mengundurkan diri dari Penjabat Kepala Desa, sejak ditetapkan sebagai calon.',
      },
      {
        id: 'khusus-07',
        nomor: '07',
        profesi: 'Pegawai BUMN / BUMD',
        ketentuan:
          'Pegawai BUMN/BUMD yang mencalonkan diri dalam pemilihan Kepala Desa wajib memperoleh izin dari atasan dan membuat surat pernyataan bersedia mengundurkan diri sebagai pegawai BUMN/BUMD setelah ditetapkan sebagai Kepala Desa oleh Bupati.',
      },
      {
        id: 'khusus-08',
        nomor: '08',
        profesi: 'Anggota BPD & Pengurus LKD',
        ketentuan:
          'Ketentuan khusus bagi unsur Anggota BPD dan Pengurus Lembaga Kemasyarakatan Desa (LKD):',
        subPoin: [
          'a. Anggota BPD: Boleh mendaftar dengan melampirkan Surat Pernyataan bermeterai Rp 10.000 bersedia mengundurkan diri/diberhentikan secara tetap apabila resmi ditetapkan sebagai Calon Kepala Desa pada 22 Januari 2027.',
          'b. Pengurus Lembaga Kemasyarakatan Desa (LKD): Wajib menyatakan berhenti sementara terhitung sejak ditetapkan sebagai Calon Kepala Desa sampai dengan penetapan Calon terpilih.',
        ],
      },
    ] satisfies SyaratKhususItem[],
  },

  /** ------------------------------------------------------------------------
   * 6B. BERKAS PERSYARATAN PENDAFTARAN BAKAL CALON (GOOGLE DRIVE RESMI)
   * Tautan folder resmi dan 14 template formulir Microsoft Word (.docx).
   * ------------------------------------------------------------------------- */
  folderBerkasDriveUrl:
    'https://drive.google.com/drive/folders/1UyzsWHNg5CbGWtmK83pdHMqua193WG4C?usp=drive_link',
  berkasPersyaratan: [
    {
      id: 'berkas-01',
      kode: '1',
      judul: 'Surat Permohonan Menjadi Bakal Calon Kepala Desa',
      namaFile: '1. SURAT PERMOHONAN MENJADI BAKAL CALON KEPALA DESA.docx',
      ukuranFile: '10 KB',
      kategori: 'umum',
      keterangan:
        'Formulir surat permohonan utama pendaftaran Bakal Calon Kepala Desa Ngringin Tahun 2027.',
      driveFileId: '1iC4esriskG8UKtg0dkcdYuqbaoFgwa6X',
    },
    {
      id: 'berkas-02',
      kode: '2',
      judul: 'Surat Pernyataan Bertaqwa Kepada Tuhan Yang Maha Esa',
      namaFile: '2. SURAT PERNYATAAN BERTAQWA KEPADA TUHAN YME.docx',
      ukuranFile: '17 KB',
      kategori: 'umum',
      keterangan: 'Pernyataan wajib bagi seluruh bakal calon Kepala Desa.',
      driveFileId: '1j3x2RAEjzYR9oLMNl7txoOb5A1tJh8JL',
    },
    {
      id: 'berkas-03',
      kode: '3',
      judul:
        'Surat Pernyataan Memegang Teguh dan Mengamalkan Pancasila, UUD 1945, NKRI & Bhinneka Tunggal Ika',
      namaFile: '3. SURAT PERNYATAAN MEMEGANG TEGUH DAN MENGAMALKAN PANCASILA ......docx',
      ukuranFile: '17 KB',
      kategori: 'umum',
      keterangan: 'Pernyataan kesetiaan terhadap ideologi negara dan keutuhan NKRI.',
      driveFileId: '1nog1ifrd2KXEaZPSPmp0Y_VvcpSOjq-x',
    },
    {
      id: 'berkas-04',
      kode: '4',
      judul: 'Surat Pernyataan Bersedia Dicalonkan dan Bertempat Tinggal di Desa Setempat',
      namaFile: '4. SURAT PERNYATAAN BERSEDIA DICALONKAN DAN BERTEMPAT TINGGAL.docx',
      ukuranFile: '16 KB',
      kategori: 'umum',
      keterangan:
        'Pernyataan kesediaan dicalonkan serta berdomisili dan berpenduduk di Desa Ngringin setelah dilantik.',
      driveFileId: '1SNLJ4HJQUxov9SIg400WCViRSt3iCBgh',
    },
    {
      id: 'berkas-05',
      kode: '5',
      judul: 'Surat Pernyataan Tidak Sedang Menjalani Hukuman Pidana Penjara',
      namaFile: '5. SURAT PERNYATAAN TIDAK SEDANG MENJALANI HUKUMAN PIDANA PENJARA.docx',
      ukuranFile: '17 KB',
      kategori: 'umum',
      keterangan: 'Pernyataan pemenuhan syarat catatan hukum bakal calon.',
      driveFileId: '1GYStyOgEWnS0bx5QaI9i0qHYjQI2YLAn',
    },
    {
      id: 'berkas-06a',
      kode: '6a',
      judul: 'Surat Pernyataan Tidak Pernah Menjabat 2 Kali Masa Jabatan',
      namaFile: '6a. SURAT PERNYATAAN TIDAK PERNAH MENJABAT 2 KALI MASA JABATAN.docx',
      ukuranFile: '18 KB',
      kategori: 'jabatan',
      keterangan:
        'Digunakan oleh bakal calon yang belum pernah menjabat sebagai Kepala Desa selama 2 periode.',
      driveFileId: '1FBRGTygo4AbulKBT9sHaDp8cl3827wAF',
    },
    {
      id: 'berkas-06b',
      kode: '6b',
      judul: 'Surat Pernyataan Pernah Menjabat 2 Kali Masa Jabatan (Pasal 118 huruf a)',
      namaFile: '6b. SURAT PERNYATAAN PERNAH MENJABAT 2 KALI MASA JABATAN 118(a).docx',
      ukuranFile: '139 KB',
      kategori: 'jabatan',
      keterangan:
        'Khusus pemenuhan ketentuan peralihan Pasal 118 huruf a UU Nomor 3 Tahun 2024.',
      driveFileId: '1igCkuO6pVB6sSTWp42SnOcb21uzBPPI4',
    },
    {
      id: 'berkas-06c',
      kode: '6c',
      judul: 'Surat Pernyataan Pernah Menjabat 2 Kali Masa Jabatan (Pasal 118 huruf b)',
      namaFile: '6c. SURAT PERNYATAAN PERNAH MENJABAT 2 KALI MASA JABATAN 118(b).docx',
      ukuranFile: '139 KB',
      kategori: 'jabatan',
      keterangan:
        'Khusus pemenuhan ketentuan peralihan Pasal 118 huruf b UU Nomor 3 Tahun 2024.',
      driveFileId: '1j9z30h-LUGc9sSam39bGGnq6sFSUBSIO',
    },
    {
      id: 'berkas-07a',
      kode: '7a',
      judul: 'Perangkat Desa – Surat Pernyataan Mengundurkan Diri Sebagai Perangkat Desa',
      namaFile:
        '7a. PERANGKAT DESA - SURAT PERNYATAAN MENGUNDURKAN DIRI SEBAGAI PERANGKAT DESA.docx',
      ukuranFile: '18 KB',
      kategori: 'profesi',
      keterangan: 'Khusus bakal calon yang berstatus Perangkat Desa.',
      driveFileId: '1I6XJj80z6oB-Gqnyv58eK90cPXUANOfZ',
    },
    {
      id: 'berkas-07b',
      kode: '7b',
      judul: 'BPD & LKD – Surat Pernyataan Mengundurkan Diri / Berhenti Sementara',
      namaFile: '7b. BPD&LKD - SURAT PERNYATAAN MENGUNDURKAN DIRI SEBAGAI PERANGKAT DESA.docx',
      ukuranFile: '18 KB',
      kategori: 'profesi',
      keterangan: 'Khusus bakal calon dari unsur Anggota BPD maupun Pengurus LKD.',
      driveFileId: '1CQo986KD4Ufc16N5VfwpvrOUIXtYScMx',
    },
    {
      id: 'berkas-07c',
      kode: '7c',
      judul: 'Pegawai BUMN & BUMD – Surat Pernyataan Mengundurkan Diri',
      namaFile:
        '7c. BUMN&BUMD - SURAT PERNYATAAN MENGUNDURKAN DIRI SEBAGAI PERANGKAT DESA.docx',
      ukuranFile: '18 KB',
      kategori: 'profesi',
      keterangan: 'Khusus bakal calon yang bekerja sebagai pegawai BUMN atau BUMD.',
      driveFileId: '1fuLi_LeWfBvp2iJCSDtUtp7-Hv58Knrp',
    },
    {
      id: 'berkas-07d',
      kode: '7d',
      judul: 'TNI & POLRI – Surat Pernyataan Mengundurkan Diri / Pensiun',
      namaFile:
        '7d. TNI&POLRI - SURAT PERNYATAAN MENGUNDURKAN DIRI SEBAGAI PERANGKAT DESA.docx',
      ukuranFile: '18 KB',
      kategori: 'profesi',
      keterangan: 'Khusus bakal calon yang berasal dari unsur TNI maupun POLRI.',
      driveFileId: '1TdCht_d94VwIi4bRKBWgVxs0d7d0Y3LV',
    },
    {
      id: 'berkas-08',
      kode: '8',
      judul: 'PNS & PPPK (P3K) – Form Permohonan Menjadi Kepala Desa',
      namaFile: '8. PNS&P3K form permohonan menjadi kepala desa.docx',
      ukuranFile: '16 KB',
      kategori: 'profesi',
      keterangan:
        'Formulir permohonan izin tertulis bagi bakal calon berstatus PNS maupun PPPK (P3K).',
      driveFileId: '1iaYXHplrAYQc2Gz7xaD2e7145aPEDNEk',
    },
    {
      id: 'berkas-09',
      kode: '9',
      judul: 'Surat Pernyataan Tidak Mencalonkan Diri Lebih dari 1 (Satu) Desa Bersamaan',
      namaFile:
        '9. SURAT PERNYATAAN TIDAK SEDANG MENCALONKAN DIRI DARI 1 (SATU) DESA PADA SAAT BERSAMAAN PELAKSANAAN PEMILIHAN KEPALA DESA.docx',
      ukuranFile: '138 KB',
      kategori: 'umum',
      keterangan:
        'Pernyataan tidak mendaftar secara bersamaan pada pemilihan kepala desa di desa lain.',
      driveFileId: '197WP3dmlVqCwBzlcZlQTyK2O_TlXEbEF',
    },
  ] satisfies BerkasPersyaratanItem[],

  /** ------------------------------------------------------------------------
   * 7. DASAR HUKUM PEMILIHAN KEPALA DESA (HALAMAN KHUSUS DASAR HUKUM)
   * Daftar lengkap 12 regulasi (a - l) Pilkades Serentak Gelombang II 2027
   * di Kabupaten Nganjuk.
   * ------------------------------------------------------------------------- */
  judulDasarHukum: 'Dasar Hukum Pemilihan Kepala Desa',
  subjudulDasarHukum:
    'Pemilihan Kepala Desa Serentak Gelombang II Tahun 2027 di Kabupaten Nganjuk',
  dasarHukum: [
    {
      id: 'hukum-a',
      huruf: 'a',
      kategori: 'peraturan',
      tingkat: 'Peraturan Pusat · Undang-Undang',
      judulPeraturan: 'Undang-Undang Nomor 6 Tahun 2014 tentang Desa.',
    },
    {
      id: 'hukum-b',
      huruf: 'b',
      kategori: 'peraturan',
      tingkat: 'Peraturan Pusat · Undang-Undang',
      judulPeraturan:
        'Undang-Undang Nomor 3 Tahun 2024 tentang Perubahan Kedua atas Undang-Undang Nomor 6 Tahun 2014 tentang Desa.',
    },
    {
      id: 'hukum-c',
      huruf: 'c',
      kategori: 'peraturan',
      tingkat: 'Peraturan Pusat · Peraturan Pemerintah',
      judulPeraturan:
        'Peraturan Pemerintah Nomor 16 Tahun 2026 tentang Peraturan Pelaksanaan Undang-Undang Nomor 6 Tahun 2014 tentang Desa.',
    },
    {
      id: 'hukum-d',
      huruf: 'd',
      kategori: 'peraturan',
      tingkat: 'Peraturan Daerah · Kabupaten Nganjuk',
      judulPeraturan: 'Peraturan Daerah Kabupaten Nganjuk Nomor 6 Tahun 2026 tentang Desa.',
    },
    {
      id: 'hukum-e',
      huruf: 'e',
      kategori: 'peraturan',
      tingkat: 'Peraturan Bupati · Kabupaten Nganjuk',
      judulPeraturan:
        'Peraturan Bupati Nganjuk Nomor 22 Tahun 2022 tentang Pemilihan Kepala Desa, Pemilihan Kepala Desa Antar Waktu dan Pemberhentian Kepala Desa.',
    },
    {
      id: 'hukum-f',
      huruf: 'f',
      kategori: 'keputusan_surat',
      tingkat: 'Keputusan Bupati Nganjuk',
      judulPeraturan:
        'SK Bupati Nganjuk Nomor 100.3.3.2/334/K/411.013/2026 tanggal 23 Juli 2026 tentang Penetapan Hari Pelaksanaan Pemilihan Kepala Desa tahun 2027.',
    },
    {
      id: 'hukum-g',
      huruf: 'g',
      kategori: 'keputusan_surat',
      tingkat: 'Surat Dinas PMD Kabupaten Nganjuk',
      judulPeraturan:
        'Surat Kepala Dinas PMD Kabupaten Nganjuk Nomor 400.10.2/855/411.307/2026 tanggal 4 Agustus 2026 Perihal Petunjuk Pelaksanaan Pemilihan Kepala Desa Serentak Gelombang II Tahun 2027.',
    },
    {
      id: 'hukum-h',
      huruf: 'h',
      kategori: 'keputusan_surat',
      tingkat: 'Surat Dinas PMD Kabupaten Nganjuk',
      judulPeraturan:
        'Surat Kepala Dinas PMD Kabupaten Nganjuk Nomor 400.10.2/951/411.307/2026 tanggal 26 Agustus 2026 perihal koordinasi Daftar Pemilih Sementara (DPS) Desa.',
    },
    {
      id: 'hukum-i',
      huruf: 'i',
      kategori: 'keputusan_surat',
      tingkat: 'Surat Sekretaris Daerah Kabupaten Nganjuk',
      judulPeraturan:
        'Surat Sekretaris Daerah Kabupaten Nganjuk Nomor 400.10.2/2928/411.307/2026 tanggal 3 September 2026 perihal Pembentukan Jadwal Tahapan Pelaksanaan Pemilihan Kepala Desa Serentak Gelombang II Tahun 2027.',
    },
    {
      id: 'hukum-j',
      huruf: 'j',
      kategori: 'keputusan_surat',
      tingkat: 'Keputusan Bupati Nganjuk',
      judulPeraturan:
        'SK Bupati Nganjuk Nomor 100.3.3.2/420/K/411.013/2026 tanggal 15 September 2026 tentang Penetapan Desa yang Melaksanakan Pemilihan Kepala Desa Serentak Gelombang II tahun 2027.',
    },
    {
      id: 'hukum-k',
      huruf: 'k',
      kategori: 'keputusan_surat',
      tingkat: 'Surat Dinas PMD Kabupaten Nganjuk',
      judulPeraturan:
        'Surat Kepala Dinas PMD Kabupaten Nganjuk Nomor 400.10.2/1059/411.307/2026 tanggal 2 September 2026 tentang Laporan Pertanggungjawaban Penyelenggaraan Pemerintahan Desa Akhir Masa Jabatan.',
    },
    {
      id: 'hukum-l',
      huruf: 'l',
      kategori: 'keputusan_surat',
      tingkat: 'Surat Edaran Bupati Nganjuk',
      judulPeraturan:
        'SE Bupati Nganjuk Nomor 400.10.2/4027/411.000/2026 tentang Persyaratan Bagi Calon Kepala Desa Dalam Pemilihan Kepala Desa Serentak Gelombang II Tahun 2027 Kabupaten Nganjuk.',
    },
    {
      id: 'hukum-m',
      huruf: 'm',
      kategori: 'peraturan',
      tingkat: 'Peraturan Bupati · Kabupaten Nganjuk',
      judulPeraturan:
        'Peraturan Bupati Nganjuk Nomor 45 Tahun 2026 tentang Pemilihan, Pengangkatan, dan Pemberhentian Kepala Desa.',
    },
  ] satisfies DasarHukumItem[],
};
