import React, { useState } from 'react';
import { X, ShieldCheck, Scale, FileText, Lock, Building } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ImpressumModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  initialTab?: 'impressum' | 'datenschutz';
}

export const ImpressumModal: React.FC<ImpressumModalProps> = ({
  isOpen,
  onClose,
  language,
  initialTab = 'impressum',
}) => {
  const [activeTab, setActiveTab] = useState<'impressum' | 'datenschutz'>(initialTab);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden">
        {/* Header with Tabs */}
        <div className="p-6 border-b border-stone-200 bg-stone-50/70 shrink-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-900" />
              <h3 id="legal-modal-title" className="font-serif-display text-2xl font-medium text-stone-900">
                {language === 'de' ? 'Rechtliche Angaben & Datenschutz' : 'Юридическая информация и защита данных'}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-200/60 transition-colors cursor-pointer"
              aria-label="Schließen"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 p-1 bg-stone-200/70 rounded-xl text-xs sm:text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('impressum')}
              className={`flex-1 py-2 px-4 rounded-lg transition-all text-center whitespace-nowrap cursor-pointer ${
                activeTab === 'impressum'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {language === 'de' ? 'Impressum (§ 5 DDG & Berufsrecht)' : 'Выходные данные (Impressum § 5 DDG)'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('datenschutz')}
              className={`flex-1 py-2 px-4 rounded-lg transition-all text-center whitespace-nowrap cursor-pointer ${
                activeTab === 'datenschutz'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {language === 'de' ? 'Datenschutzerklärung (DSGVO)' : 'Политика конфиденциальности (DSGVO)'}
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm text-stone-700 leading-relaxed font-light">
          {activeTab === 'impressum' ? (
            /* TAB 1: IMPRESSUM NACH DEUTSCHEM RECHT */
            <div className="space-y-6">
              <div className="p-3.5 bg-amber-50/70 border border-amber-200/70 rounded-xl text-stone-800 text-xs">
                <strong>Anbieterkennzeichnung gemäß § 5 Digitale-Dienste-Gesetz (DDG)</strong> sowie berufsrechtlichen Vorschriften für freiberufliche Hebammen in der Bundesrepublik Deutschland.
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">1. Angaben zur Person & Niederlassung</h4>
                <p className="font-medium text-stone-900">Janna Isenova</p>
                <p>Freiberufliche Hebamme</p>
                <p className="mt-1"><strong>Praxisstandort:</strong> Gerhart-Hauptmann-Weg 31, 21502 Geesthacht</p>
                <p><strong>Einsatzgebiet:</strong> Hamburg Ost & Geesthacht (ambulante Hausbesuche)</p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">2. Kontaktdaten</h4>
                <p>Telefon: <span className="font-mono">+49 176 34920020</span></p>
                <p>E-Mail: <span className="font-mono">hebammejanna@gmail.com</span></p>
                <p>Internet: www.hebamme-janna-isenova-hamburg.de</p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">3. Gesetzliche Berufsbezeichnung & Zulassung</h4>
                <p>
                  <strong>Gesetzliche Berufsbezeichnung:</strong> Hebamme<br />
                  Staatlich anerkannt und verliehen in der <strong>Bundesrepublik Deutschland</strong>.
                </p>
                <p className="mt-2 text-stone-600">
                  Zulassung zur Hebammenhilfe und Abrechnung mit den gesetzlichen Krankenkassen erteilt durch die zuständige Landesbehörde der Freien und Hansestadt Hamburg / Schleswig-Holstein.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">4. Zuständige Aufsichtsbehörden gem. § 5 Abs. 1 Nr. 4 DDG</h4>
                <div className="space-y-2 mt-1">
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <p className="font-medium text-stone-900">Freie und Hansestadt Hamburg:</p>
                    <p>Bezirksamt Hamburg-Mitte – Fachamt Gesundheit</p>
                    <p className="text-stone-500">Klosterwall 8, 20095 Hamburg</p>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <p className="font-medium text-stone-900">Kreis Herzogtum Lauenburg (Schleswig-Holstein):</p>
                    <p>Fachdienst Gesundheit des Kreises Herzogtum Lauenburg</p>
                    <p className="text-stone-500">Barlachstraße 2, 23909 Ratzeburg</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">5. Berufsrechtliche Regelungen</h4>
                <p className="text-stone-600">
                  Die heilkundliche Tätigkeit als Hebamme unterliegt folgenden bundes- und landesrechtlichen Regelungen:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-stone-700">
                  <li>Gesetz über das Studium und den Beruf von Hebammen (Hebammengesetz – HebG)</li>
                  <li>Studien- und Prüfungsverordnung für Hebammen (HebStPrV)</li>
                  <li>Hebammenberufsordnung der Freien und Hansestadt Hamburg (HmbHebBO)</li>
                  <li>Landesverordnung über die Berufsordnung für Hebammen und Entbindungspfleger Schleswig-Holstein (SHHebBO)</li>
                  <li>Hebammen-Vergütungsvereinbarung nach § 134a SGB V (HebGO)</li>
                </ul>
                <p className="mt-2 text-stone-500 text-xs">
                  Gesetzestexte sind abrufbar unter: <a href="https://www.gesetze-im-internet.de/hebg_2020/" target="_blank" rel="noreferrer" className="text-amber-900 underline">www.gesetze-im-internet.de</a>
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">6. Berufsverband</h4>
                <p>
                  Mitglied im <strong>Deutschen Hebammenverband e.V. (DHV)</strong> / Hamburger Hebammenverband e.V.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">7. Umsatzsteuerbefreiung gem. § 4 Nr. 14 Buchst. a UStG</h4>
                <p>
                  Hebammenleistungen sind als heilkundliche Tätigkeiten nach <strong>§ 4 Nr. 14 Buchstabe a des Umsatzsteuergesetzes (UStG)</strong> von der Umsatzsteuer befreit. Eine Umsatzsteuer-Identifikationsnummer (USt-IdNr.) wird daher gesetzlich nicht geführt.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">8. Gesetzliche Berufshaftpflichtversicherung</h4>
                <p>
                  Für freiberufliche Hebammen besteht nach § 16 HebG i.V.m. der Hebammenberufsordnung eine gesetzliche Pflicht zum Nachweis einer Berufshaftpflichtversicherung. Eine solche Versicherung mit vollumfänglicher Deckung für freiberufliche Hebammenhilfe, Schwangerenvorsorge und Wochenbettbetreuung besteht mit räumlichem Geltungsbereich in der <strong>Bundesrepublik Deutschland</strong>.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">9. Verbraucherstreitbeilegung (§ 36 VSBG) & OS-Plattform</h4>
                <p>
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noreferrer" className="text-amber-900 underline">https://ec.europa.eu/consumers/odr</a>.<br />
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">10. Heilmittelwerbegesetz (HWG) & Medizinische Hinweise</h4>
                <p className="text-stone-600">
                  Die auf dieser Internetseite dargestellten Informationen über Schwangerschaftsbegleitung, Wochenbettbetreuung und Akupunktur stellen kein Heilversprechen im Sinne des Heilmittelwerbegesetzes dar. Bei akuten Beschwerden, Notfällen oder unklaren Schmerzen wenden Sie sich bitte unverzüglich an Ihre betreuende Geburtsklinik oder den Notruf (112).
                </p>
              </div>
            </div>
          ) : (
            /* TAB 2: DATENSCHUTZERKLÄRUNG GEMÄSS DSGVO */
            <div className="space-y-6">
              <div className="p-3.5 bg-stone-100 rounded-xl text-stone-800 text-xs border border-stone-200">
                <strong>Datenschutzerklärung gemäß Art. 13 und 14 DSGVO</strong> sowie den Vorschriften des Bundesdatenschutzgesetzes (BDSG) und des Telekommunikation-Digitale-Dienste-Datenschutz-Gesetzes (TDDDG).
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">1. Name und Kontaktdaten der Verantwortlichen</h4>
                <p className="font-medium">Janna Isenova, freiberufliche Hebamme</p>
                <p>Gerhart-Hauptmann-Weg 31, 21502 Geesthacht</p>
                <p>Telefon: +49 176 34920020</p>
                <p>E-Mail: hebammejanna@gmail.com</p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">2. Besondere Hebammen-Schweigepflicht gem. § 203 StGB</h4>
                <p>
                  Als Hebamme unterliege ich der gesetzlichen Schweigepflicht nach <strong>§ 203 Strafgesetzbuch (StGB)</strong>. Sämtliche persönlichen, gesundheitlichen und familiären Informationen, die Sie mir im Rahmen einer Betreuung oder Anfrage anvertrauen, unterliegen dem strikten Berufsgeheimnis und werden mit höchster Sorgfalt geschützt.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">3. Verarbeitung von Gesundheitsdaten (Art. 9 DSGVO)</h4>
                <p>
                  Wenn Sie das Kontaktformular ausfüllen oder eine Hebammenbetreuung anfragen, verarbeiten wir personenbezogene Daten wie Name, Telefonnummer, E-Mail-Adresse sowie <strong>besondere Kategorien personenbezogener Daten (Gesundheitsdaten)</strong>, insbesondere den errechneten Entbindungstermin (ET), Schwangerschaftswoche und gewünschte Betreuungsleistungen.
                </p>
                <p className="mt-2 text-stone-600">
                  <strong>Rechtsgrundlagen:</strong>
                </p>
                <ul className="list-disc list-inside mt-1 space-y-1 text-stone-700">
                  <li><strong>Art. 6 Abs. 1 lit. b DSGVO:</strong> Durchführung vorvertraglicher Maßnahmen und Erfüllung des Hebammen-Behandlungsvertrages.</li>
                  <li><strong>Art. 9 Abs. 2 lit. h DSGVO i.V.m. § 22 Abs. 1 Nr. 1 lit. b BDSG:</strong> Zwecke der Gesundheitsvorsorge, der medizinischen Diagnostik und der heilkundlichen Versorgung durch eine Hebamme.</li>
                  <li><strong>Art. 6 Abs. 1 lit. a und Art. 9 Abs. 2 lit. a DSGVO:</strong> Ihre ausdrückliche, freiwillige Einwilligung über die Checkbox im Anfrageformular.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">4. Abrechnung mit gesetzlichen und privaten Krankenkassen</h4>
                <p>
                  Zur Abrechnung der erbrachten Hebammenhilfe werden Abrechnungsdaten (wie Versichertennummer, Diagnose-/Leistungsziffern, Behandlungstage) gemäß <strong>§ 301a Fünftes Buch Sozialgesetzbuch (SGB V)</strong> an Ihre gesetzliche Krankenkasse bzw. an eine zur Verschwiegenheit verpflichtete Hebammen-Abrechnungsstelle übermittelt.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">5. Bereitstellung der Website & Keine Tracking-Cookies (§ 25 TDDDG)</h4>
                <p>
                  Diese Website verwendet <strong>keine</strong> Werbe-Cookies, keine Profiling-Mechanismen und keine Tracking-Dienste (wie Google Analytics, Facebook Pixel o.ä.). Es werden ausschließlich technisch notwendige Sitzungsdaten (z.B. Ihre gewählte Sprache Deutsch/Russisch) lokal im Browser gespeichert.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">6. Freiwillige Kontaktaufnahme über WhatsApp</h4>
                <p>
                  Auf unserer Website verlinken wir auf den Messenger-Dienst WhatsApp (Anbieter: Meta Platforms Ireland Ltd., Merrion Road, Dublin 4, Irland). Die Kontaktaufnahme über WhatsApp ist vollkommen <strong>freiwillig</strong>. Wir weisen darauf hin, dass WhatsApp Daten an Server in Drittländer (u.a. USA) übertragen kann. Sollten Sie keine Kommunikation über WhatsApp wünschen, können Sie uns jederzeit datenschutzfreundlich per Telefon (+49 176 34920020) oder Brief kontaktieren.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">7. Aufbewahrungsfristen von Behandlungsdaten</h4>
                <p>
                  Nach <strong>§ 630f Abs. 3 Bürgerliches Gesetzbuch (BGB)</strong> sowie den maßgeblichen Hebammenberufsordnungen sind Hebammen gesetzlich verpflichtet, die Dokumentation über die geleistete Hebammenhilfe für die Dauer von mindestens <strong>10 Jahren</strong>, bei geburtsbezogenen Unterlagen bis zu <strong>30 Jahren</strong> aufzubewahren. Reine unverbindliche Kontaktanfragen ohne Zustandekommen eines Betreuungsvertrages werden gelöscht, sobald der Zweck der Anfrage erfüllt ist.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">8. Ihre Rechte als betroffene Person</h4>
                <p className="text-stone-600">
                  Nach der DSGVO stehen Ihnen umfassende Betroffenenrechte zu:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-stone-700">
                  <li><strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Auskunft über die von uns verarbeiteten personenbezogenen Daten.</li>
                  <li><strong>Berichtigungsrecht (Art. 16 DSGVO):</strong> Berichtigung unrichtiger Daten.</li>
                  <li><strong>Löschungsrecht (Art. 17 DSGVO):</strong> Löschung Ihrer Daten, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</li>
                  <li><strong>Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong> Einschränkung bei Bestreiten der Richtigkeit oder unrechtmäßiger Verarbeitung.</li>
                  <li><strong>Datenübertragbarkeit (Art. 20 DSGVO):</strong> Herausgabe Ihrer Daten in einem gängigen Format.</li>
                  <li><strong>Widerrufsrecht (Art. 7 Abs. 3 DSGVO):</strong> Sie können eine erteilte Einwilligung zur Verarbeitung von Gesundheitsdaten jederzeit mit Wirkung für die Zukunft widerrufen.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-stone-900 text-base mb-2">9. Beschwerderecht bei der zuständigen Datenschutzaufsichtsbehörde</h4>
                <p>
                  Sie haben das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO), beispielsweise bei der für Hamburg zuständigen Aufsichtsbehörde:
                </p>
                <div className="p-3.5 bg-stone-50 border border-stone-200 rounded-xl mt-2 text-stone-700">
                  <p className="font-medium text-stone-900">Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit</p>
                  <p>Ludwig-Erhard-Str. 22, 7. OG, 20459 Hamburg</p>
                  <p>Telefon: +49 40 42854-4040 · E-Mail: mailbox@datenschutz.hamburg.de</p>
                  <p>Internet: <a href="https://datenschutz-hamburg.de" target="_blank" rel="noreferrer" className="text-amber-900 underline">https://datenschutz-hamburg.de</a></p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 border-t border-stone-200 bg-stone-50/70 flex items-center justify-between shrink-0">
          <span className="text-2xs text-stone-400">
            Stand: 2026 · Hebamme Janna Isenova Hamburg & Geesthacht
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            {language === 'de' ? 'Schließen' : 'Закрыть'}
          </button>
        </div>
      </div>
    </div>
  );
};
