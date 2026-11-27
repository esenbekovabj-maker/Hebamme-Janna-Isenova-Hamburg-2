import React, { useState, useEffect } from 'react';
import { Scale, ShieldCheck, Lock, ExternalLink, Printer } from 'lucide-react';
import { Language } from '../types';

interface LegalSectionProps {
  language: Language;
  defaultTab?: 'impressum' | 'datenschutz';
}

export const LegalSection: React.FC<LegalSectionProps> = ({
  language,
  defaultTab = 'impressum',
}) => {
  const [activeTab, setActiveTab] = useState<'impressum' | 'datenschutz'>(defaultTab);

  // Listen for hash changes like #impressum or #datenschutz
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#impressum') {
        setActiveTab('impressum');
      } else if (hash === '#datenschutz') {
        setActiveTab('datenschutz');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="impressum-und-datenschutz"
      className="py-16 lg:py-20 bg-stone-100/80 border-t border-b border-stone-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-900/80 mb-2">
              <Scale className="w-4 h-4 text-amber-800" />
              <span>
                {language === 'de'
                  ? 'Gesetzliche Pflichtangaben & Transparenz'
                  : 'Официальные данные и конфиденциальность'}
              </span>
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl text-stone-900 font-normal tracking-tight">
              {language === 'de'
                ? 'Impressum & Datenschutzerklärung'
                : 'Выходные данные (Impressum) и защита данных'}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-stone-600 font-light">
              {language === 'de'
                ? 'Vollständige Angaben gemäß § 5 DDG, HebG, § 203 StGB und der Datenschutz-Grundverordnung (DSGVO)'
                : 'Сведения в соответствии с § 5 DDG, законом об акушерстве (HebG) и регламентом DSGVO'}
            </p>
          </div>

          {/* Print button */}
          <button
            type="button"
            onClick={handlePrint}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-600 bg-white hover:bg-stone-50 border border-stone-200 rounded-lg transition-colors cursor-pointer shrink-0"
            title={language === 'de' ? 'Angaben drucken' : 'Печать'}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Druckansicht' : 'Печать'}</span>
          </button>
        </div>

        {/* Anchor targets for direct linking */}
        <div id="impressum" className="sr-only">Impressum Anchor</div>
        <div id="datenschutz" className="sr-only">Datenschutz Anchor</div>

        {/* Tab Controls */}
        <div className="flex items-center p-1.5 bg-stone-200/80 rounded-xl mb-6 max-w-md">
          <button
            type="button"
            onClick={() => setActiveTab('impressum')}
            className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-lg transition-all text-center whitespace-nowrap cursor-pointer ${
              activeTab === 'impressum'
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {language === 'de' ? 'Impressum (§ 5 DDG)' : 'Impressum (§ 5 DDG)'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('datenschutz')}
            className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-lg transition-all text-center whitespace-nowrap cursor-pointer ${
              activeTab === 'datenschutz'
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {language === 'de' ? 'Datenschutzerklärung (DSGVO)' : 'Защита данных (DSGVO)'}
          </button>
        </div>

        {/* Card Body */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-6 sm:p-10 space-y-6 text-xs sm:text-sm text-stone-700 leading-relaxed font-light">
          {activeTab === 'impressum' ? (
            /* =================== FULL IMPRESSUM =================== */
            <div className="space-y-6">
              <div className="p-3.5 bg-amber-50/70 border border-amber-200/70 rounded-xl text-stone-800 text-xs">
                <strong>Anbieterkennzeichnung gemäß § 5 Digitale-Dienste-Gesetz (DDG):</strong> Gesetzliche Pflichtangaben für freiberuflich tätige Hebammen in der Bundesrepublik Deutschland.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4 border-b border-stone-100">
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm mb-1.5">1. Verantwortliche Person</h3>
                  <p className="font-medium text-stone-900">Janna Isenova</p>
                  <p className="text-stone-600">Staatlich anerkannte Hebamme</p>
                  <p className="mt-2 text-stone-600">
                    <strong>Praxisstandort:</strong><br />
                    Gerhart-Hauptmann-Weg 31, 21502 Geesthacht
                  </p>
                  <p className="mt-1 text-stone-600">
                    <strong>Tätigkeitsgebiet:</strong><br />
                    Hamburg & Geesthacht (ambulante Hausbesuche)
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-stone-900 text-sm mb-1.5">2. Kontaktmöglichkeiten</h3>
                  <p>
                    Telefon: <a href="tel:+4917634920020" className="font-mono text-stone-900 font-medium hover:underline">+49 176 34920020</a>
                  </p>
                  <p>
                    E-Mail: <a href="mailto:hebammejanna@gmail.com" className="font-mono text-stone-900 font-medium hover:underline">hebammejanna@gmail.com</a>
                  </p>
                  <p>
                    Internet:{' '}
                    <a
                      href="https://www.hebamme-janna-isenova-hamburg.de"
                      className="text-amber-900 underline"
                    >
                      www.hebamme-janna-isenova-hamburg.de
                    </a>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">3. Gesetzliche Berufsbezeichnung & Zulassung</h3>
                <p>
                  <strong>Gesetzliche Berufsbezeichnung:</strong> Hebamme.<br />
                  Die Berufsbezeichnung wurde staatlich verliehen in der <strong>Bundesrepublik Deutschland</strong>.
                </p>
                <p className="mt-1 text-stone-600">
                  Die behördliche Zulassung zur Ausübung der Hebammenhilfe sowie die Abrechnungsbefugnis mit den gesetzlichen Krankenkassen (IK-Nummer) wurde durch die zuständige Landesbehörde der Freien und Hansestadt Hamburg erteilt.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">4. Zuständige Aufsichtsbehörden gem. § 5 Abs. 1 Nr. 4 DDG</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <p className="font-semibold text-stone-900">Hamburg:</p>
                    <p className="text-stone-700">Bezirksamt Hamburg-Mitte – Fachamt Gesundheit</p>
                    <p className="text-stone-500 text-xs">Klosterwall 8, 20095 Hamburg</p>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <p className="font-semibold text-stone-900">Schleswig-Holstein:</p>
                    <p className="text-stone-700">Fachdienst Gesundheit Kreis Herzogtum Lauenburg</p>
                    <p className="text-stone-500 text-xs">Barlachstraße 2, 23909 Ratzeburg</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">5. Berufsrechtliche Regelungen</h3>
                <p className="text-stone-600">
                  Die heilkundliche Tätigkeit als Hebamme unterliegt folgenden Gesetzen und Verordnungen:
                </p>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-stone-700">
                  <li>Gesetz über das Studium und den Beruf von Hebammen (Hebammengesetz – HebG)</li>
                  <li>Studien- und Prüfungsverordnung für Hebammen (HebStPrV)</li>
                  <li>Berufsordnung für Hebammen und Entbindungspfleger der Freien und Hansestadt Hamburg (HmbHebBO)</li>
                  <li>Hebammenberufsordnung des Landes Schleswig-Holstein (SHHebBO)</li>
                  <li>Vertrag über die Versorgung mit Hebammenhilfe nach § 134a SGB V (HebGO)</li>
                </ul>
                <p className="text-stone-500 text-xs mt-1">
                  Die berufsrechtlichen Vorschriften können unter{' '}
                  <a
                    href="https://www.gesetze-im-internet.de/hebg_2020/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-900 underline inline-flex items-center gap-0.5"
                  >
                    <span>www.gesetze-im-internet.de</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>{' '}
                  eingesehen werden.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">6. Berufsverband</h3>
                <p>
                  Mitglied im <strong>Deutschen Hebammenverband e.V. (DHV)</strong> / Hamburger Hebammenverband e.V.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">7. Umsatzsteuerbefreiung</h3>
                <p>
                  Hebammenleistungen sind als heilkundliche Tätigkeiten nach <strong>§ 4 Nr. 14 Buchstabe a des Umsatzsteuergesetzes (UStG)</strong> von der Umsatzsteuer befreit. Eine Umsatzsteuer-Identifikationsnummer (USt-IdNr.) wird daher nicht vergeben.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">8. Gesetzliche Berufshaftpflichtversicherung</h3>
                <p>
                  Nach § 16 HebG besteht eine gesetzlich vorgeschriebene Berufshaftpflichtversicherung für freiberufliche Hebammenhilfe, Schwangerenvorsorge und Wochenbettbetreuung. Geltungsbereich: Bundesrepublik Deutschland.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">9. Verbraucherstreitbeilegung (§ 36 VSBG)</h3>
                <p className="text-stone-600">
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noreferrer" className="text-amber-900 underline">https://ec.europa.eu/consumers/odr</a>.<br />
                  Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle weder verpflichtet noch bereit.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">10. Heilmittelwerbegesetz (HWG)</h3>
                <p className="text-stone-600">
                  Die Inhalte dieser Website dienen der Information über Hebammenhilfe und enthalten keine Heilversprechen. Bei Notfällen, Blutungen oder unklaren Beschwerden wenden Sie sich bitte unverzüglich an den Rettungsdienst (112) oder die nächste Geburtsklinik.
                </p>
              </div>
            </div>
          ) : (
            /* =================== FULL DATENSCHUTZERKLÄRUNG =================== */
            <div className="space-y-6">
              <div className="p-3.5 bg-stone-100 rounded-xl text-stone-800 text-xs border border-stone-200">
                <strong>Datenschutzerklärung gemäß Art. 13 und 14 Datenschutz-Grundverordnung (DSGVO):</strong> Schutz Ihrer persönlichen und gesundheitlichen Daten beim Besuch unserer Website und bei der Betreuungsanfrage.
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">1. Verantwortliche Stelle</h3>
                <p className="font-medium">Janna Isenova, freiberufliche Hebamme</p>
                <p>Gerhart-Hauptmann-Weg 31, 21502 Geesthacht</p>
                <p>Telefon: +49 176 34920020 · E-Mail: hebammejanna@gmail.com</p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">2. Gesetzliche Hebammen-Schweigepflicht (§ 203 StGB)</h3>
                <p>
                  Als Hebamme bin ich gesetzlich zur Verschwiegenheit verpflichtet (<strong>§ 203 Strafgesetzbuch</strong>). Alle gesundheitlichen, familiären und persönlichen Angaben, die Sie mir mitteilen, unterliegen dem strengen Berufsgeheimnis.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">3. Verarbeitung von Gesundheitsdaten (Art. 9 Abs. 2 lit. h DSGVO)</h3>
                <p>
                  Im Rahmen Ihrer Betreuungsanfrage (über das Kontaktformular oder per E-Mail/Telefon) werden personenbezogene Daten sowie <strong>besondere Kategorien personenbezogener Daten (Gesundheitsdaten)</strong> erhoben. Dazu gehören:
                </p>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-stone-700">
                  <li>Name, Telefonnummer, E-Mail-Adresse und Wohnanschrift / PLZ</li>
                  <li>Errechneter Entbindungstermin (ET), aktuelle Schwangerschaftswoche</li>
                  <li>Art der Krankenversicherung (gesetzlich oder privat)</li>
                  <li>Gewünschte Leistungen (Vorsorge, Wochenbettbetreuung, Akupunktur, Stillberatung)</li>
                </ul>
                <p className="mt-2 text-stone-600">
                  <strong>Rechtsgrundlagen:</strong>
                </p>
                <ul className="list-disc list-inside mt-1 space-y-1 text-stone-700">
                  <li><strong>Art. 6 Abs. 1 lit. b DSGVO:</strong> Anbahnung und Durchführung des Hebammen-Behandlungsvertrages.</li>
                  <li><strong>Art. 9 Abs. 2 lit. h DSGVO i.V.m. § 22 Abs. 1 Nr. 1 lit. b BDSG:</strong> Zwecke der medizinischen Diagnostik, der heilkundlichen Versorgung und Gesundheitsvorsorge.</li>
                  <li><strong>Art. 6 Abs. 1 lit. a / Art. 9 Abs. 2 lit. a DSGVO:</strong> Ihre ausdrückliche Einwilligung über das Kontrollkästchen im Formular.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">4. Abrechnung mit Krankenkassen (§ 301a SGB V)</h3>
                <p>
                  Bei gesetzlich versicherten Frauen erfolgt die Abrechnung der Hebammenleistungen direkt mit der zuständigen gesetzlichen Krankenkasse (z.B. TK, AOK, Barmer etc.) oder über eine zur Verschwiegenheit verpflichtete Abrechnungsstelle gemäß <strong>§ 301a SGB V</strong>.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">5. Keine Werbe-Cookies & Datenschutz gem. § 25 TDDDG</h3>
                <p>
                  Diese Internetseite verwendet <strong>keine Tracking-Cookies, keine Werbenetzwerke und keine Analyse-Dienste Dritter</strong> (wie Google Analytics oder Meta Pixel). Wir speichern im Browser ausschließlich technisch notwendige Informationen (wie Ihre gewählte Sprache Deutsch oder Russisch).
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">6. Freiwillige Nutzung von WhatsApp</h3>
                <p>
                  Wir bieten Ihnen die Möglichkeit, uns freiwillig per WhatsApp zu kontaktieren. WhatsApp wird betrieben von der Meta Platforms Ireland Ltd., Merrion Road, Dublin 4, Irland. Wenn Sie WhatsApp nutzen, verarbeitet WhatsApp personenbezogene Daten und kann diese an Server in Drittländern (USA) übermitteln. Wenn Sie dies nicht wünschen, können Sie jederzeit datenschutzfreundlich telefonisch (+49 176 34920020) oder per E-Mail Kontakt aufnehmen.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">7. Gesetzliche Aufbewahrungsfristen (§ 630f Abs. 3 BGB)</h3>
                <p>
                  Aufgrund von § 630f Abs. 3 BGB und berufsrechtlichen Vorschriften für Hebammen sind Behandlungs- und Betreuungsunterlagen mindestens <strong>10 Jahre</strong>, bei geburtsbezogenen Dokumenten bis zu <strong>30 Jahre</strong> sicher aufzubewahren. Reine Anfragen ohne Vertragsschluss werden nach Erledigung unverzüglich gelöscht.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">8. Ihre Rechte als betroffene Person (Art. 15–21 DSGVO)</h3>
                <p className="text-stone-600">
                  Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie das Recht, eine erteilte Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen (Art. 7 Abs. 3 DSGVO).
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1.5">9. Beschwerderecht bei der Aufsichtsbehörde</h3>
                <div className="p-3.5 bg-stone-50 border border-stone-200 rounded-xl mt-1 text-stone-700">
                  <p className="font-medium text-stone-900">Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit</p>
                  <p className="text-xs">Ludwig-Erhard-Str. 22, 7. OG, 20459 Hamburg</p>
                  <p className="text-xs">Telefon: +49 40 42854-4040 · E-Mail: mailbox@datenschutz.hamburg.de</p>
                  <p className="text-xs">
                    Web:{' '}
                    <a
                      href="https://datenschutz-hamburg.de"
                      target="_blank"
                      rel="noreferrer"
                      className="text-amber-900 underline"
                    >
                      https://datenschutz-hamburg.de
                    </a>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
