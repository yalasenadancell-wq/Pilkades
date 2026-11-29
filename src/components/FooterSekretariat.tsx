import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { PILKADES_CONFIG } from '../data/pilkadesConfig';
import { buildWhatsAppUrl } from '../utils/countdown';

export function FooterSekretariat() {
  const { identitas, sekretariat } = PILKADES_CONFIG;
  const [logoError, setLogoError] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(
    sekretariat.nomorWhatsApp,
    sekretariat.pesanWhatsAppDefault
  );

  return (
    <footer
      id="kontak-sekretariat"
      className="border-t-2 border-[#C59B27] bg-[#0B1F3A] text-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Kolom 1: Identitas Resmi Panitia */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-white">
              {identitas.logoUrl && !logoError ? (
                <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-xs sm:h-12 sm:w-14">
                  <img
                    src={identitas.logoUrl}
                    alt={`Logo ${identitas.judulNavbar}`}
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain"
                  />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-300/30 bg-[#132E53] text-[#D4AF37]"
                >
                  <ShieldCheck className="h-5 w-5" />
                </span>
              )}
              <div className="min-w-0">
                <p className="text-base font-bold leading-tight sm:text-lg">
                  {identitas.judulNavbar}
                </p>
                <p className="text-xs text-slate-300">
                  {identitas.namaKecamatan} · {identitas.namaKabupaten}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:mt-4">
              {identitas.dasarHukumSingkat}
            </p>
          </div>

          {/* Kolom 2: Alamat & Jam Layanan Sekretariat */}
          <div className="lg:col-span-4">
            <dl className="space-y-3 text-sm sm:space-y-4">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37] sm:h-5 sm:w-5" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Alamat Sekretariat</dt>
                  <dd className="leading-relaxed text-slate-200">
                    {sekretariat.alamatLengkap}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37] sm:h-5 sm:w-5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">Jam Layanan Sekretariat</dt>
                  <dd className="mt-0.5 text-slate-300 sm:mt-1">
                    {sekretariat.hariPelayanan}
                    <span className="mt-0.5 block font-semibold tabular-nums text-[#FDE68A]">
                      Pukul {sekretariat.jamOperasional}
                    </span>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Kolom 3: Layanan Informasi WhatsApp */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-white/15 bg-[#132E53]/80 p-4 sm:p-6">
              <h2 className="text-base font-bold text-white sm:text-lg">
                Layanan Informasi Masyarakat
              </h2>

              <div className="mt-2.5 space-y-1.5 text-sm sm:mt-4 sm:space-y-2.5">
                <p className="flex items-center gap-2 text-slate-200">
                  <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <a
                    href={`tel:${sekretariat.nomorTeleponTampil.replace(/\s+/g, '')}`}
                    className="font-mono tabular-nums font-medium transition-colors hover:text-[#FDE68A]"
                  >
                    {sekretariat.nomorTeleponTampil}
                  </a>
                </p>
                <p className="flex items-center gap-2 text-slate-200">
                  <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <a
                    href={`mailto:${sekretariat.emailResmi}`}
                    className="min-w-0 break-all text-xs transition-colors hover:text-[#FDE68A] sm:break-words sm:text-[13px]"
                  >
                    {sekretariat.emailResmi}
                  </a>
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:mt-5 sm:min-h-[46px] sm:px-5 sm:py-3"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Hubungi Panitia via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Baris Hak Cipta Resmi */}
        <div className="mt-6 border-t border-white/15 pt-4 text-xs text-slate-400 sm:mt-10 sm:pt-6">
          <p>
            © {identitas.tahunPemilihan} {identitas.judulNavbar}, {identitas.namaKecamatan},{' '}
            {identitas.namaKabupaten}.
          </p>
        </div>
      </div>
    </footer>
  );
}
