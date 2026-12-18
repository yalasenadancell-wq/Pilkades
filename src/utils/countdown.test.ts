import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateCountdown,
  filterPanitia,
  filterTahapanByStatus,
  getInitials,
  getTahapanSummary,
  padTwoDigits,
} from './countdown';
import { buildCompactTahapanMilestones, stepSlideIndex } from './tahapan';
import {
  buildGoogleDriveDownloadUrl,
  buildGoogleDrivePreviewUrl,
  filterBerkasPersyaratan,
} from './berkas';
import { PILKADES_CONFIG } from '../data/pilkadesConfig';

test('calculateCountdown returns accurate days, hours, minutes, seconds before Feb 11 2027', () => {
  const target = PILKADES_CONFIG.identitas.tanggalPemungutanSuaraISO;
  const targetMs = new Date(target).getTime();
  const deltaMs = ((10 * 86400) + (5 * 3600) + (12 * 60) + 30) * 1000;
  const result = calculateCountdown(target, targetMs - deltaMs);

  assert.equal(result.isExpired, false);
  assert.equal(result.days, 10);
  assert.equal(result.hours, 5);
  assert.equal(result.minutes, 12);
  assert.equal(result.seconds, 30);
});

test('calculateCountdown returns expired state when nowMs reaches target', () => {
  const target = PILKADES_CONFIG.identitas.tanggalPemungutanSuaraISO;
  const targetMs = new Date(target).getTime();
  const result = calculateCountdown(target, targetMs + 1000);

  assert.equal(result.isExpired, true);
  assert.equal(result.days, 0);
});

test('padTwoDigits formats single digits with leading zero', () => {
  assert.equal(padTwoDigits(4), '04');
  assert.equal(padTwoDigits(18), '18');
  assert.equal(padTwoDigits(-3), '00');
});

test('buildWhatsAppUrl normalizes Desa Ngringin WhatsApp number cleanly', () => {
  const url = buildWhatsAppUrl('0878 4606 0522', 'Halo Panitia');
  assert.equal(url, 'https://wa.me/6287846060522?text=Halo%20Panitia');
});

test('filterPanitia matches 13 SK members across inti and seksi categories', () => {
  assert.equal(PILKADES_CONFIG.daftarPanitia.length, 13);

  const intiOnly = filterPanitia(PILKADES_CONFIG.daftarPanitia, 'inti', '');
  assert.equal(intiOnly.length, 4);
  assert.equal(intiOnly[0].namaLengkap, 'ADITYA YALASENA');

  const seksiKeamanan = filterPanitia(PILKADES_CONFIG.daftarPanitia, 'semua', 'keamanan');
  assert.equal(seksiKeamanan.length, 2);
});

test('getTahapanSummary and filterTahapanByStatus match 5-stage Nganjuk schedule', () => {
  assert.equal(PILKADES_CONFIG.jadwalTahapan.length, 5);
  const summary = getTahapanSummary(PILKADES_CONFIG.jadwalTahapan);
  assert.equal(summary.total, 19);
  assert.equal(summary.selesai, 3);
  assert.equal(summary.berlangsung, 2);
  assert.equal(summary.akanDatang, 14);

  const ongoing = filterTahapanByStatus(PILKADES_CONFIG.jadwalTahapan, 'berlangsung');
  assert.equal(ongoing.length, 2);
});

test('getInitials extracts clean initials from SK names', () => {
  assert.equal(getInitials('ADITYA YALASENA'), 'AY');
  assert.equal(getInitials('MOCH. HADI PUNOMO'), 'HP');
  assert.equal(getInitials('SIDIN'), 'SI');
});

test('syaratCalon and dasarHukum match official Nganjuk 2027 requirements', () => {
  assert.equal(PILKADES_CONFIG.syaratCalon.syaratUtama.length, 13);
  assert.equal(PILKADES_CONFIG.syaratCalon.kelengkapanAdministrasi.length, 13);
  assert.equal(PILKADES_CONFIG.syaratCalon.syaratKhusus.length, 8);
  assert.ok(
    PILKADES_CONFIG.syaratCalon.syaratKhusus[7].subPoin?.[0].includes('22 Januari 2027')
  );
  assert.equal(PILKADES_CONFIG.dasarHukum.length, 13);
  assert.equal(PILKADES_CONFIG.dasarHukum[0].huruf, 'a');
  assert.equal(PILKADES_CONFIG.dasarHukum[12].huruf, 'm');
  assert.ok(
    PILKADES_CONFIG.dasarHukum[12].judulPeraturan.includes('Nomor 45 Tahun 2026')
  );
});

test('buildCompactTahapanMilestones maps 15 synced milestones across 5 stages', () => {
  const milestones = buildCompactTahapanMilestones(PILKADES_CONFIG.jadwalTahapan);
  assert.equal(milestones.length, 15);
  assert.equal(milestones[0].status, 'selesai');
  assert.equal(milestones[3].status, 'berlangsung');
  assert.equal(milestones[9].status, 'berlangsung');
  assert.equal(milestones[12].tanggal, '11 Februari 2027');
  assert.equal(milestones[14].stageIndex, 4);
});

test('pengumumanUtama and stepSlideIndex support official registration slide and manual cycling', () => {
  assert.ok(PILKADES_CONFIG.pengumumanUtama.length >= 1);
  const first = PILKADES_CONFIG.pengumumanUtama[0];
  assert.equal(first.label, 'PENGUMUMAN RESMI PANITIA PILKADES');
  assert.equal(first.tanggalPelaksanaan, '7 – 17 Desember 2026');
  assert.equal(first.ctaSekunderLabel, 'Unduh Berkas Pendaftaran');

  assert.equal(stepSlideIndex(0, 'next', 1), 0);
  assert.equal(stepSlideIndex(0, 'prev', 1), 0);
  assert.equal(stepSlideIndex(0, 'next', 3), 1);
  assert.equal(stepSlideIndex(2, 'next', 3), 0);
  assert.equal(stepSlideIndex(0, 'prev', 3), 2);
});

test('berkasPersyaratan provides 14 official Google Drive files and automatic download URLs', () => {
  const docs = PILKADES_CONFIG.berkasPersyaratan;
  assert.equal(docs.length, 14);
  assert.equal(docs[0].kode, '1');
  assert.equal(
    buildGoogleDriveDownloadUrl(docs[0].driveFileId),
    'https://drive.google.com/uc?export=download&id=1iC4esriskG8UKtg0dkcdYuqbaoFgwa6X'
  );
  assert.equal(
    buildGoogleDrivePreviewUrl(docs[0].driveFileId),
    'https://drive.google.com/file/d/1iC4esriskG8UKtg0dkcdYuqbaoFgwa6X/view'
  );

  assert.equal(filterBerkasPersyaratan(docs, 'umum', '').length, 6);
  assert.equal(filterBerkasPersyaratan(docs, 'jabatan', '').length, 3);
  assert.equal(filterBerkasPersyaratan(docs, 'profesi', '').length, 5);
  assert.equal(filterBerkasPersyaratan(docs, 'semua', 'permohonan').length, 2);
});
