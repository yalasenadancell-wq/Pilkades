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
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom 1: Identitas Resmi Panitia */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-white">
              {identitas.logoUrl && !logoError ? (
                <span className="flex h-12 w-14 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-xs">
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
              <div>
                <p className="text-lg font-bold leading-tight">
                  {identitas.judulNavbar}
                </p>
                <p className="text-xs text-slate-300">
                  {identitas.namaKecamatan} · {identitas.namaKabupaten}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {identitas.slogan}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {identitas.dasarHukumSingkat}
            </p>
          </div>

          {/* Kolom 2: Alamat & Jam Operasional Sekretariat */}
          <div className="lg:col-span-4">
            <h2 className="text-lg font-bold text-white">
              Alamat &amp; Jam Layanan Sekretariat
            </h2>

            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">{sekretariat.namaSekretariat}</dt>
                  <dd className="mt-1 leading-relaxed text-slate-300">
                    {sekretariat.alamatLengkap}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">Jam Operasional Pelayanan</dt>
                  <dd className="mt-1 text-slate-300">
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
            <div className="rounded-xl border border-white/15 bg-[#132E53]/80 p-6">
              <h2 className="text-lg font-bold text-white">
                Layanan Informasi Masyarakat
              </h2>

              <div className="mt-4 space-y-2.5 text-sm">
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
                    className="break-words text-xs transition-colors hover:text-[#FDE68A] sm:text-[13px]"
                  >
                    {sekretariat.emailResmi}
                  </a>
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Hubungi Panitia via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Baris Hak Cipta Resmi */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {identitas.tahunPemilihan} {identitas.judulNavbar}, {identitas.namaKecamatan},{' '}
            {identitas.namaKabupaten}.
          </p>
          <p>Panitia Pilkades {identitas.namaDesa} Tahun {identitas.tahunPemilihan}</p>
        </div>
      </div>
    </footer>
  );
}
