import React from 'react';
import { Phone, Mail, MapPin, Heart, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface FooterProps {
  language: Language;
  onOpenImpressum: (tab?: 'impressum' | 'datenschutz') => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onOpenImpressum }) => {
  const t = translations[language];
  const year = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300 py-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-stone-800">
          {/* Brand & Mission */}
          <div className="space-y-4 lg:col-span-1">
            <span className="font-serif-display text-xl text-white font-medium block">
              Hebamme Janna Isenova
            </span>
            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
              {t.footer.madeWithCare}
            </p>
            <div className="text-xs text-amber-200/90 pt-1 font-medium">
              {language === 'de'
                ? 'Staatlich anerkannte Hebamme in Hamburg & Geesthacht'
                : 'Дипломированная акушерка в Гамбурге и Гестхахте'}
            </div>
            <div className="text-2xs text-stone-400 leading-normal">
              {language === 'de'
                ? 'Heilkundliche Leistungen nach § 134a SGB V · Umsatzsteuerbefreit nach § 4 Nr. 14 Buchst. a UStG'
                : 'Медицинские услуги по § 134a SGB V · Освобождено от НДС по § 4 Nr. 14 a UStG'}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-100 block">
              {t.footer.quickLinks}
            </span>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#leistungen" className="hover:text-white transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#ueber-mich" className="hover:text-white transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#rechner" className="hover:text-white transition-colors">
                  {t.nav.calculator}
                </a>
              </li>
              <li>
                <a href="#einsatzgebiet" className="hover:text-white transition-colors">
                  {t.nav.area}
                </a>
              </li>
              <li>
                <a href="#krankenkasse" className="hover:text-white transition-colors">
                  {t.nav.insurance}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>

          {/* Practice Addresses */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-100 block">
              {t.footer.contactDirect}
            </span>
            <div className="space-y-2 text-xs sm:text-sm text-stone-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-200 block">
                    {language === 'de' ? 'Praxisstandort:' : 'Адрес практики:'}
                  </strong>
                  <span>Gerhart-Hauptmann-Weg 31, 21502 Geesthacht</span>
                </div>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-200 block">
                    {language === 'de' ? 'Hausbesuche vor Ort:' : 'Выезд на дом:'}
                  </strong>
                  <span>Hamburg Ost (Bergedorf, Billstedt u.a.) & Geesthacht</span>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Communication */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-100 block">
              {language === 'de' ? 'Sprechzeiten & Kontakt' : 'Связь и запись'}
            </span>
            <div className="space-y-2 text-xs sm:text-sm">
              <a
                href="tel:+4917634920020"
                className="flex items-center gap-2 hover:text-white transition-colors font-mono"
              >
                <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                <span>+49 176 34920020</span>
              </a>
              <a
                href="mailto:hebammejanna@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="truncate">hebammejanna@gmail.com</span>
              </a>
              <div className="pt-2 text-2xs text-stone-400 leading-relaxed">
                {language === 'de'
                  ? 'Abrechnung direkt mit allen gesetzlichen Krankenkassen (GKV) sowie privaten Versicherungen nach Hebammen-Gebührenordnung.'
                  : 'Прямой расчет со всеми государственными (GKV) и частными страховыми кассами Германии.'}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & German Statutory Disclosures (§ 5 DDG & DSGVO) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {year} Hebamme Janna Isenova. {t.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => onOpenImpressum('impressum')}
              className="hover:text-stone-200 underline cursor-pointer"
            >
              Impressum (§ 5 DDG)
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <button
              type="button"
              onClick={() => onOpenImpressum('datenschutz')}
              className="hover:text-stone-200 underline cursor-pointer"
            >
              Datenschutz (DSGVO)
            </button>
            <span aria-hidden="true" className="text-stone-700">·</span>
            <span className="text-stone-500">§ 203 StGB Schweigepflicht</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
