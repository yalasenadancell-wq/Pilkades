/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BerkasPersyaratanPage } from './components/BerkasPersyaratanPage';
import { DasarHukumPage } from './components/DasarHukumPage';
import { FooterSekretariat } from './components/FooterSekretariat';
import { HeroSection } from './components/HeroSection';
import { JadwalPage } from './components/JadwalPage';
import { Navbar, type ActivePage } from './components/Navbar';
import { PanitiaPage } from './components/PanitiaPage';
import { SyaratCalonPage } from './components/SyaratCalonPage';
import { TahapanRingkasSection } from './components/TahapanRingkasSection';

function resolveInitialPage(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/jadwal' || window.location.hash === '#/jadwal') {
    return 'jadwal';
  }
  if (path === '/syarat-calon' || window.location.hash === '#/syarat-calon') {
    return 'syarat-calon';
  }
  if (
    path === '/berkas-persyaratan' ||
    path === '/persyaratan' ||
    window.location.hash === '#/berkas-persyaratan' ||
    window.location.hash === '#/persyaratan'
  ) {
    return 'berkas-persyaratan';
  }
  if (path === '/dasar-hukum' || window.location.hash === '#/dasar-hukum') {
    return 'dasar-hukum';
  }
  if (
    path === '/susunan-panitia' ||
    path === '/panitia' ||
    window.location.hash === '#/susunan-panitia' ||
    window.location.hash === '#/panitia'
  ) {
    return 'susunan-panitia';
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(resolveInitialPage);
  const [focusJadwalStage, setFocusJadwalStage] = useState<number | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(resolveInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (page: ActivePage, sectionId?: string, stageIndex?: number) => {
      if (
        page === 'jadwal' ||
        page === 'syarat-calon' ||
        page === 'berkas-persyaratan' ||
        page === 'dasar-hukum' ||
        page === 'susunan-panitia'
      ) {
        if (page === 'jadwal') {
          setFocusJadwalStage(typeof stageIndex === 'number' ? stageIndex : null);
        }
        const targetPath = `/${page}`;
        if (window.location.pathname !== targetPath) {
          window.history.pushState({}, '', targetPath);
        }
        setActivePage(page);
        if (page !== 'jadwal' || typeof stageIndex !== 'number') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const nextUrl = sectionId && sectionId !== 'beranda' ? `/#${sectionId}` : '/';
      if (
        window.location.pathname !== '/' ||
        window.location.hash !== (sectionId ? `#${sectionId}` : '')
      ) {
        window.history.pushState({}, '', nextUrl);
      }
      setActivePage('home');

      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          if (!sectionId || sectionId === 'beranda') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            const target = document.getElementById(sectionId);
            target?.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    },
    []
  );

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-slate-50 text-slate-900">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main id="konten-utama" className="flex-1">
        {activePage === 'jadwal' ? (
          <JadwalPage
            focusStageIndex={focusJadwalStage}
            onBackHome={(sectionId) => handleNavigate('home', sectionId)}
            onOpenSyaratCalon={() => handleNavigate('syarat-calon')}
            onOpenDasarHukum={() => handleNavigate('dasar-hukum')}
          />
        ) : activePage === 'syarat-calon' ? (
          <SyaratCalonPage
            onBackHome={(sectionId) => handleNavigate('home', sectionId)}
            onOpenJadwal={() => handleNavigate('jadwal')}
            onOpenDasarHukum={() => handleNavigate('dasar-hukum')}
            onOpenBerkasPersyaratan={() => handleNavigate('berkas-persyaratan')}
          />
        ) : activePage === 'berkas-persyaratan' ? (
          <BerkasPersyaratanPage
            onBackHome={(sectionId) => handleNavigate('home', sectionId)}
            onOpenSyaratCalon={() => handleNavigate('syarat-calon')}
            onOpenJadwal={() => handleNavigate('jadwal')}
          />
        ) : activePage === 'dasar-hukum' ? (
          <DasarHukumPage
            onBackHome={(sectionId) => handleNavigate('home', sectionId)}
            onOpenJadwal={() => handleNavigate('jadwal')}
            onOpenSyaratCalon={() => handleNavigate('syarat-calon')}
          />
        ) : activePage === 'susunan-panitia' ? (
          <PanitiaPage
            onBackHome={(sectionId) => handleNavigate('home', sectionId)}
            onOpenJadwal={() => handleNavigate('jadwal')}
            onOpenDasarHukum={() => handleNavigate('dasar-hukum')}
          />
        ) : (
          <>
            <HeroSection
              onOpenJadwal={() => handleNavigate('jadwal')}
              onOpenSyaratCalon={() => handleNavigate('syarat-calon')}
              onOpenBerkasPersyaratan={() => handleNavigate('berkas-persyaratan')}
            />
            <TahapanRingkasSection
              onOpenJadwal={(stageIdx) => handleNavigate('jadwal', undefined, stageIdx)}
              onOpenSyaratCalon={() => handleNavigate('syarat-calon')}
            />
          </>
        )}
      </main>

      <FooterSekretariat />
    </div>
  );
}
