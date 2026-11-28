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
  /** Bidang tugas singkat */
  bidangTugas: string;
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

export interface SyaratKhususItem {
  id: string;
  profesi: string;
  ketentuan: string;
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
    jumlahTps: '3 TPS (1 Dusun 1 TPS)',
    dataPemilihSementara: {
      lakiLaki: '1.469',
      perempuan: '1.483',
      total: '2.952',
    },
    dasarHukumSingkat:
      'Keputusan BPD Desa Ngringin Nomor 400.10.2/1/K/BPD/411.507.09/2026 (24 Agustus 2026)',
    ketuaBpd: 'Wawan Subagyo',
    logoUrl: '/assets/aistudio/Panitia-Pilkades-1536x1152_28149ee3.png',
    heroImageUrl: '/src/assets/images/hero_balai_desa_1795837684419.jpg',
  },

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
      bidangTugas:
        'Penanggung jawab umum seluruh tahapan penyelenggaraan Pemilihan Kepala Desa Ngringin Tahun 2027.',
      fotoUrl: null,
    },
    {
      nomorUrut: 2,
      id: 'panitia-02',
      namaLengkap: 'AGUS DWI WANTORO',
      jabatan: 'Wakil Ketua',
      kategori: 'inti',
      bidangTugas:
        'Koordinasi operasional antar seksi dan supervisi kelancaran pelaksanaan di setiap TPS dusun.',
      fotoUrl: null,
    },
    {
      nomorUrut: 3,
      id: 'panitia-03',
      namaLengkap: 'YUNITA SYAKIDATUS R',
      jabatan: 'Sekretaris',
      kategori: 'inti',
      bidangTugas:
        'Administrasi persuratan resmi, berita acara rapat pleno, dokumentasi berkas bakal calon, dan arsip panitia.',
      fotoUrl: null,
    },
    {
      nomorUrut: 4,
      id: 'panitia-04',
      namaLengkap: 'SIDIN',
      jabatan: 'Bendahara',
      kategori: 'inti',
      bidangTugas:
        'Pengelolaan anggaran biaya penyelenggaraan Pilkades serta penyusunan laporan pertanggungjawaban keuangan.',
      fotoUrl: null,
    },
    {
      nomorUrut: 5,
      id: 'panitia-05',
      namaLengkap: 'SUYONO',
      jabatan: 'Seksi Pendaftaran Pemilih',
      kategori: 'seksi',
      bidangTugas:
        'Pemutakhiran data pemilih sementara (DPS), pencatatan pemilih tambahan, hingga penetapan Daftar Pemilih Tetap (DPT).',
      fotoUrl: null,
    },
    {
      nomorUrut: 6,
      id: 'panitia-06',
      namaLengkap: 'SARTINI',
      jabatan: 'Seksi Pendaftaran Pemilih',
      kategori: 'seksi',
      bidangTugas:
        'Verifikasi data kependudukan warga pemilih di tingkat dusun serta layanan tanggapan masyarakat atas DPS.',
      fotoUrl: null,
    },
    {
      nomorUrut: 7,
      id: 'panitia-07',
      namaLengkap: 'ANDIKA ARMADANI',
      jabatan: 'Seksi Pendaftaran Pemilih',
      kategori: 'seksi',
      bidangTugas:
        'Rekapitulasi data pemilih per TPS dan penyiapan daftar hadir serta surat undangan memilih bagi warga.',
      fotoUrl: null,
    },
    {
      nomorUrut: 8,
      id: 'panitia-08',
      namaLengkap: 'LADIONO',
      jabatan: 'Seksi Umum dan Perlengkapan',
      kategori: 'seksi',
      bidangTugas:
        'Pengadaan sarana prasarana sekretariat, logistik TPS, bilik suara, kotak suara, dan perlengkapan pencoblosan.',
      fotoUrl: null,
    },
    {
      nomorUrut: 9,
      id: 'panitia-09',
      namaLengkap: 'KHOLIT FATHONI',
      jabatan: 'Seksi Umum dan Perlengkapan',
      kategori: 'seksi',
      bidangTugas:
        'Penataan lokasi TPS di tiap dusun, distribusi logistik pemungutan suara, dan pemeliharaan perlengkapan panitia.',
      fotoUrl: null,
    },
    {
      nomorUrut: 10,
      id: 'panitia-10',
      namaLengkap: 'SARMADI',
      jabatan: 'Seksi Konsumsi',
      kategori: 'seksi',
      bidangTugas:
        'Penyediaan dan pengaturan konsumsi rapat pleno, verifikasi berkas, sosialisasi, serta hari pemungutan suara.',
      fotoUrl: null,
    },
    {
      nomorUrut: 11,
      id: 'panitia-11',
      namaLengkap: 'HERI KORNIADI',
      jabatan: 'Seksi Publikasi dan Dokumentasi',
      kategori: 'seksi',
      bidangTugas:
        'Publikasi pengumuman resmi tahapan, pengelolaan informasi masyarakat, serta dokumentasi seluruh rangkaian Pilkades.',
      fotoUrl: null,
    },
    {
      nomorUrut: 12,
      id: 'panitia-12',
      namaLengkap: 'MOCH. HADI PUNOMO',
      jabatan: 'Seksi Keamanan',
      kategori: 'seksi',
      bidangTugas:
        'Pengamanan sekretariat panitia, masa kampanye, masa tenang, serta koordinasi bersama Linmas, Babinsa, dan Bhabinkamtibmas.',
      fotoUrl: null,
    },
    {
      nomorUrut: 13,
      id: 'panitia-13',
      namaLengkap: 'KUSNAN',
      jabatan: 'Seksi Keamanan',
      kategori: 'seksi',
      bidangTugas:
        'Penjagaan ketertiban proses pemungutan dan penghitungan suara di 3 TPS agar berjalan aman dan kondusif.',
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
            'Dibuka selama 9 hari kerja di Sekretariat Panitia (dapat diperpanjang jika pendaftar kurang dari 2 orang).',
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
            'Pemutakhiran Daftar Pemilih Sementara oleh Panitia Desa (data sementara: 1.469 Laki-laki, 1.483 Perempuan, total 2.952 pemilih).',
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
    jamOperasional: '08.00 – 15.00 WIB',
    /** Format internasional tanpa tanda '+' atau spasi */
    nomorWhatsApp: '6287846060522',
    nomorTeleponTampil: '0878 4606 0522',
    pesanWhatsAppDefault:
      'Assalamualaikum / Selamat pagi Panitia Pilkades Desa Ngringin 2027, saya ingin menanyakan informasi terkait tahapan Pilkades.',
    emailResmi: 'panitia.pilkades@ngringin-lengkong.desa.id',
    catatanLayanan:
      'Layanan informasi daftar pemilih sementara (DPS), persyaratan pendaftaran bakal calon, dan teknis 3 TPS dilayani langsung oleh Sekretariat Panitia.',
  },

  /** ------------------------------------------------------------------------
   * 6. SYARAT & KETENTUAN CALON KEPALA DESA (KABUPATEN NGANJUK TAHUN 2027)
   * ------------------------------------------------------------------------- */
  syaratCalon: {
    judulBagian:
      'Syarat & Ketentuan Calon Kepala Desa (Pilkades Serentak Kabupaten Nganjuk Tahun 2027)',
    subjudulBagian:
      'Persyaratan administratif dan ketentuan khusus yang wajib dipenuhi oleh seluruh bakal calon Kepala Desa sesuai peraturan perundang-undangan.',
    syaratUtama: [
      {
        id: 'utama-01',
        nomor: '01',
        judul: 'Kewarganegaraan & Ketakwaan',
        deskripsi: 'Warga Negara Indonesia (WNI) dan bertakwa kepada Tuhan Yang Maha Esa.',
      },
      {
        id: 'utama-02',
        nomor: '02',
        judul: 'Kesetiaan Ideologi Negara',
        deskripsi: 'Setia kepada Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.',
      },
      {
        id: 'utama-03',
        nomor: '03',
        judul: 'Pendidikan Minimal',
        deskripsi:
          'Tamat Sekolah Menengah Pertama (SMP) atau sederajat (dibuktikan ijazah dilegalisir).',
      },
      {
        id: 'utama-04',
        nomor: '04',
        judul: 'Usia Minimal',
        deskripsi: 'Paling rendah 25 tahun pada saat mendaftar.',
      },
      {
        id: 'utama-05',
        nomor: '05',
        judul: 'Kesehatan',
        deskripsi:
          'Berbadan sehat (dibuktikan surat keterangan dari RSUD Kabupaten Nganjuk).',
      },
      {
        id: 'utama-06',
        nomor: '06',
        judul: 'Domisili',
        deskripsi:
          'Bersedia dicalonkan serta bersedia bertempat tinggal dan berpenduduk di desa setempat setelah dilantik.',
      },
      {
        id: 'utama-07',
        nomor: '07',
        judul: 'Catatan Hukum & Hak Pilih',
        poin: [
          'Tidak sedang menjalani hukuman pidana penjara.',
          'Tidak sedang dicabut hak pilihnya berdasarkan putusan pengadilan berkekuatan hukum tetap.',
          'Tidak pernah dijatuhi pidana penjara dengan ancaman hukuman 5 tahun atau lebih (kecuali sudah 5 tahun selesai menjalani pidana, mengumumkan secara jujur ke publik, dan bukan pelaku kejahatan berulang).',
        ],
      },
      {
        id: 'utama-08',
        nomor: '08',
        judul: 'Batas Pencalonan & Masa Jabatan',
        poin: [
          'Tidak mencalonkan diri di lebih dari 1 desa secara bersamaan.',
          'Tidak pernah menjabat sebagai Kepala Desa selama 2 kali masa jabatan (kecuali memenuhi ketentuan peralihan Pasal 118 huruf a dan b UU Nomor 3 Tahun 2024 yang memberi kesempatan 1 periode lagi).',
          'Bagi Kepala Desa petahana yang mencalonkan diri kembali, wajib sudah menyampaikan Laporan Pertanggungjawaban (LPPPD) Akhir Masa Jabatan.',
        ],
      },
    ] satisfies SyaratUtamaItem[],
    syaratKhusus: [
      {
        id: 'khusus-01',
        profesi: 'Kepala Desa (Petahana)',
        ketentuan:
          'Wajib mengajukan cuti kepada Bupati melalui Camat sejak ditetapkan sebagai calon hingga penetapan calon terpilih.',
      },
      {
        id: 'khusus-02',
        profesi: 'Perangkat Desa',
        ketentuan:
          'Wajib mengajukan cuti sejak terdaftar sebagai bakal calon dan membuat surat pernyataan mengundurkan diri sejak ditetapkan sebagai calon.',
      },
      {
        id: 'khusus-03',
        profesi: 'Penjabat (Pj) Kepala Desa',
        ketentuan: 'Wajib mengundurkan diri sejak ditetapkan sebagai calon.',
      },
      {
        id: 'khusus-04',
        profesi: 'PNS',
        ketentuan:
          'Wajib mendapat izin tertulis dan cuti karena alasan penting dari Pejabat Pembina Kepegawaian (PPK).',
      },
      {
        id: 'khusus-05',
        profesi: 'PPPK (P3K)',
        ketentuan:
          'Wajib mendapat izin tertulis dari pimpinan instansi induk (Bupati untuk P3K Pemda, atau PPK instansi terkait) dan bersedia mengundurkan diri jika ditetapkan menjadi Kepala Desa.',
      },
      {
        id: 'khusus-06',
        profesi: 'TNI / POLRI & Pegawai BUMN/BUMD',
        ketentuan:
          'Wajib mendapat izin dari atasan dan membuat surat pernyataan bersedia mengundurkan diri/pensiun setelah ditetapkan sebagai Kepala Desa oleh Bupati.',
      },
      {
        id: 'khusus-07',
        profesi: 'Anggota BPD & Pengurus LKD',
        ketentuan:
          'Wajib menyatakan berhenti sementara sejak ditetapkan sebagai calon sampai penetapan calon terpilih.',
      },
    ] satisfies SyaratKhususItem[],
  },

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
  ] satisfies DasarHukumItem[],
};
