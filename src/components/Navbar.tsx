import { Menu, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG } from '../data/pilkadesConfig';

export type ActivePage =
  | 'home'
  | 'jadwal'
  | 'syarat-calon'
  | 'berkas-persyaratan'
  | 'dasar-hukum'
  | 'susunan-panitia';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleHomeSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate('home', sectionId);
  };

  const handlePageClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: Exclude<ActivePage, 'home'>
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zona 1: Logo Resmi Panitia Pilkades & Judul Satu Baris */}
        <a
          href="/"
          onClick={(e) => handleHomeSectionClick(e, 'beranda')}
          className="flex min-w-0 flex-1 items-center gap-2 text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A] md:flex-initial md:shrink-0"
        >
          {PILKADES_CONFIG.identitas.logoUrl && !logoError ? (
            <img
              src={PILKADES_CONFIG.identitas.logoUrl}
              alt={`Logo ${PILKADES_CONFIG.identitas.judulNavbar}`}
              onError={() => setLogoError(true)}
              className="h-9 w-auto shrink-0 rounded-md object-contain sm:h-11"
            />
          ) : (
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#D4AF37] shadow-xs"
              aria-hidden="true"
            >
              <ShieldCheck className="h-5 w-5" strokeWidth={2.1} />
            </span>
          )}
          <span className="min-w-0 truncate text-[12.5px] font-bold tracking-tight sm:text-base lg:text-lg">
            {PILKADES_CONFIG.identitas.judulNavbar}
          </span>
        </a>

        {/* Zona 2: Tautan Navigasi Satu Baris */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-4 md:flex lg:gap-6"
        >
          <a
            href="#beranda"
            onClick={(e) => handleHomeSectionClick(e, 'beranda')}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A] ${
              activePage === 'home'
                ? 'border-[#B91C1C] font-semibold text-[#0B1F3A]'
                : 'border-transparent font-medium text-slate-700 hover:border-[#B91C1C] hover:text-[#0B1F3A]'
            }`}
          >
            Beranda
          </a>
          <a
            href="/jadwal"
            onClick={(e) => handlePageClick(e, 'jadwal')}
            aria-current={activePage === 'jadwal' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A] ${
              activePage === 'jadwal'
                ? 'border-[#B91C1C] font-semibold text-[#0B1F3A]'
                : 'border-transparent font-medium text-slate-700 hover:border-[#B91C1C] hover:text-[#0B1F3A]'
            }`}
          >
            Jadwal
          </a>
          <a
            href="/syarat-calon"
            onClick={(e) => handlePageClick(e, 'syarat-calon')}
            aria-current={activePage === 'syarat-calon' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A] ${
              activePage === 'syarat-calon'
                ? 'border-[#B91C1C] font-semibold text-[#0B1F3A]'
                : 'border-transparent font-medium text-slate-700 hover:border-[#B91C1C] hover:text-[#0B1F3A]'
            }`}
          >
            Syarat Calon
          </a>
          <a
            href="/berkas-persyaratan"
            onClick={(e) => handlePageClick(e, 'berkas-persyaratan')}
            aria-current={activePage === 'berkas-persyaratan' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A] ${
              activePage === 'berkas-persyaratan'
                ? 'border-[#B91C1C] font-semibold text-[#0B1F3A]'
                : 'border-transparent font-medium text-slate-700 hover:border-[#B91C1C] hover:text-[#0B1F3A]'
            }`}
          >
            Persyaratan
          </a>
          <a
            href="/dasar-hukum"
            onClick={(e) => handlePageClick(e, 'dasar-hukum')}
            aria-current={activePage === 'dasar-hukum' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A] ${
              activePage === 'dasar-hukum'
                ? 'border-[#B91C1C] font-semibold text-[#0B1F3A]'
                : 'border-transparent font-medium text-slate-700 hover:border-[#B91C1C] hover:text-[#0B1F3A]'
            }`}
          >
            Dasar Hukum
          </a>
          <a
            href="/susunan-panitia"
            onClick={(e) => handlePageClick(e, 'susunan-panitia')}
            aria-current={activePage === 'susunan-panitia' ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A] ${
              activePage === 'susunan-panitia'
                ? 'border-[#B91C1C] font-semibold text-[#0B1F3A]'
                : 'border-transparent font-medium text-slate-700 hover:border-[#B91C1C] hover:text-[#0B1F3A]'
            }`}
          >
            Panitia
          </a>
        </nav>

        {/* Zona 3: 1 Tombol Aksi Utama + Tombol Menu Mobile */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#kontak-sekretariat"
            onClick={() => setMobileOpen(false)}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132E53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] md:inline-flex"
          >
            Kontak Sekretariat
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="menu-navigasi-mobile"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#0B1F3A] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] sm:h-11 sm:w-11 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Panel Menu Mobile */}
      {mobileOpen && (
        <nav
          id="menu-navigasi-mobile"
          aria-label="Navigasi Mobile"
          className="border-t border-slate-200 bg-white px-4 py-3 shadow-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#beranda"
              onClick={(e) => handleHomeSectionClick(e, 'beranda')}
              aria-current={activePage === 'home' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                activePage === 'home'
                  ? 'bg-slate-100 font-semibold text-[#0B1F3A]'
                  : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
              }`}
            >
              Beranda
            </a>
            <a
              href="/jadwal"
              onClick={(e) => handlePageClick(e, 'jadwal')}
              aria-current={activePage === 'jadwal' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                activePage === 'jadwal'
                  ? 'bg-slate-100 font-semibold text-[#0B1F3A]'
                  : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
              }`}
            >
              Jadwal Tahapan
            </a>
            <a
              href="/syarat-calon"
              onClick={(e) => handlePageClick(e, 'syarat-calon')}
              aria-current={activePage === 'syarat-calon' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                activePage === 'syarat-calon'
                  ? 'bg-slate-100 font-semibold text-[#0B1F3A]'
                  : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
              }`}
            >
              Syarat Calon
            </a>
            <a
              href="/berkas-persyaratan"
              onClick={(e) => handlePageClick(e, 'berkas-persyaratan')}
              aria-current={activePage === 'berkas-persyaratan' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                activePage === 'berkas-persyaratan'
                  ? 'bg-slate-100 font-semibold text-[#0B1F3A]'
                  : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
              }`}
            >
              Persyaratan
            </a>
            <a
              href="/dasar-hukum"
              onClick={(e) => handlePageClick(e, 'dasar-hukum')}
              aria-current={activePage === 'dasar-hukum' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                activePage === 'dasar-hukum'
                  ? 'bg-slate-100 font-semibold text-[#0B1F3A]'
                  : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
              }`}
            >
              Dasar Hukum
            </a>
            <a
              href="/susunan-panitia"
              onClick={(e) => handlePageClick(e, 'susunan-panitia')}
              aria-current={activePage === 'susunan-panitia' ? 'page' : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                activePage === 'susunan-panitia'
                  ? 'bg-slate-100 font-semibold text-[#0B1F3A]'
                  : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
              }`}
            >
              Susunan Panitia
            </a>
            <a
              href="#kontak-sekretariat"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
            >
              Kontak Sekretariat
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
