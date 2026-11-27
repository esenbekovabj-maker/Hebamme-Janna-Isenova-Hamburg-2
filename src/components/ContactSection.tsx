import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  AlertTriangle, 
  CheckCircle2, 
  Send,
  Building2,
  Clock,
  Lock
} from 'lucide-react';
import { Language, BookingFormData } from '../types';
import { translations } from '../translations';

interface ContactSectionProps {
  language: Language;
  prefilledDueDate?: string;
  prefilledArea?: string;
  prefilledService?: string;
  onOpenPrivacy?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  language,
  prefilledDueDate,
  prefilledArea,
  prefilledService,
  onOpenPrivacy,
}) => {
  const t = translations[language];

  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    dueDate: prefilledDueDate || '',
    plz: prefilledArea || '',
    city: 'Hamburg',
    insuranceType: 'gesetzlich',
    insuranceName: '',
    preferredLanguage: language === 'ru' ? 'ru' : 'de',
    services: prefilledService ? [prefilledService] : ['Wochenbettbetreuung'],
    message: '',
  });

  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Update when prefilled values change
  useEffect(() => {
    if (prefilledDueDate) {
      setFormData((prev) => ({ ...prev, dueDate: prefilledDueDate }));
    }
  }, [prefilledDueDate]);

  useEffect(() => {
    if (prefilledArea) {
      setFormData((prev) => ({ ...prev, plz: prefilledArea }));
    }
  }, [prefilledArea]);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({
        ...prev,
        services: prev.services.includes(prefilledService)
          ? prev.services
          : [...prev.services, prefilledService],
      }));
    }
  }, [prefilledService]);

  const toggleService = (serviceName: string) => {
    setFormData((prev) => {
      const exists = prev.services.includes(serviceName);
      if (exists) {
        return { ...prev, services: prev.services.filter((s) => s !== serviceName) };
      }
      return { ...prev, services: [...prev.services, serviceName] };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName.trim()) {
      setErrorMsg(language === 'de' ? 'Bitte geben Sie Ihren Namen an.' : 'Пожалуйста, укажите ваше имя.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg(language === 'de' ? 'Bitte geben Sie Ihre Telefonnummer an.' : 'Пожалуйста, укажите телефон.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg(language === 'de' ? 'Bitte geben Sie eine gültige E-Mail-Adresse an.' : 'Пожалуйста, укажите корректный email.');
      return;
    }
    if (!privacyConsent) {
      setErrorMsg(
        language === 'de'
          ? 'Bitte willigen Sie in die Datenverarbeitung gemäß Datenschutzerklärung ein.'
          : 'Пожалуйста, подтвердите согласие на обработку данных в соответствии с политикой конфиденциальности.'
      );
      return;
    }

    setIsSubmitting(true);

    // Simulate sending inquiry
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const availableServices = [
    language === 'de' ? 'Schwangerschaftsvorsorge' : 'Дородовое ведение (Vorsorge)',
    language === 'de' ? 'Wochenbettbetreuung & Hausbesuche' : 'Послеродовой патронаж (Wochenbett)',
    language === 'de' ? 'Stillberatung & Ernährung' : 'Консультации по ГВ (Stillberatung)',
    language === 'de' ? 'Geburtsvorbereitende Akupunktur' : 'Акупунктура перед родами',
  ];

  return (
    <section id="kontakt" className="py-16 lg:py-24 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-900/80 mb-2">
            {language === 'de' ? 'Erstkontakt & Betreuung' : 'Первый контакт и запись'}
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-stone-900 font-normal tracking-tight">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 font-light">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-7 bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-2xs">
            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif-display text-2xl font-medium text-stone-900">
                  {t.contact.successTitle}
                </h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
                  {t.contact.successMessage}
                </p>

                <div className="p-4 bg-white rounded-xl border border-stone-200 max-w-sm mx-auto text-left text-xs text-stone-600 space-y-1 mt-6">
                  <p><strong>Name:</strong> {formData.fullName}</p>
                  <p><strong>Telefon:</strong> {formData.phone}</p>
                  <p><strong>E-Mail:</strong> {formData.email}</p>
                  {formData.dueDate && <p><strong>Geburtstermin (ET):</strong> {formData.dueDate}</p>}
                  {formData.plz && <p><strong>PLZ / Wohnort:</strong> {formData.plz}</p>}
                </div>

                <div className="pt-4 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        email: '',
                        dueDate: '',
                        plz: '',
                        city: 'Hamburg',
                        insuranceType: 'gesetzlich',
                        insuranceName: '',
                        preferredLanguage: 'de',
                        services: ['Wochenbettbetreuung'],
                        message: '',
                      });
                    }}
                    className="px-4 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-50"
                  >
                    {language === 'de' ? 'Weitere Nachricht senden' : 'Отправить еще одно сообщение'}
                  </button>
                  <a
                    href="https://wa.me/4917634920020"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-lg"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-lg font-semibold text-stone-900">
                    {t.contact.formTitle}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {t.contact.formSubtitle}
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="z.B. Anna Schmidt"
                      className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-300 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+49 176 12345678"
                      className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-300 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ihre-email@beispiel.de"
                      className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-300 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {t.contact.dueDateLabel}
                    </label>
                    <input
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-300 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {t.contact.plzLabel}
                    </label>
                    <input
                      type="text"
                      value={formData.plz}
                      onChange={(e) => setFormData({ ...formData, plz: e.target.value })}
                      placeholder="z.B. 21029 Hamburg Bergedorf"
                      className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-300 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      {t.contact.insuranceLabel}
                    </label>
                    <select
                      value={formData.insuranceType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          insuranceType: e.target.value as 'gesetzlich' | 'privat',
                        })
                      }
                      className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-300 focus:outline-hidden"
                    >
                      <option value="gesetzlich">{t.contact.insStatutory}</option>
                      <option value="privat">{t.contact.insPrivate}</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Language */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    {t.contact.langLabel}
                  </label>
                  <div className="flex gap-4 text-xs text-stone-700">
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredLanguage"
                        value="de"
                        checked={formData.preferredLanguage === 'de'}
                        onChange={() => setFormData({ ...formData, preferredLanguage: 'de' })}
                        className="text-amber-700 focus:ring-amber-400"
                      />
                      <span>{t.contact.langDe}</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredLanguage"
                        value="ru"
                        checked={formData.preferredLanguage === 'ru'}
                        onChange={() => setFormData({ ...formData, preferredLanguage: 'ru' })}
                        className="text-amber-700 focus:ring-amber-400"
                      />
                      <span>{t.contact.langRu}</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredLanguage"
                        value="both"
                        checked={formData.preferredLanguage === 'both'}
                        onChange={() => setFormData({ ...formData, preferredLanguage: 'both' })}
                        className="text-amber-700 focus:ring-amber-400"
                      />
                      <span>{t.contact.langBoth}</span>
                    </label>
                  </div>
                </div>

                {/* Desired Services checkboxes */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    {t.contact.servicesLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {availableServices.map((serviceName) => {
                      const isSelected = formData.services.includes(serviceName);
                      return (
                        <div
                          key={serviceName}
                          onClick={() => toggleService(serviceName)}
                          className={`p-2.5 rounded-lg border cursor-pointer select-none transition-colors flex items-center gap-2 ${
                            isSelected
                              ? 'bg-amber-100/70 border-amber-300 text-stone-900 font-medium'
                              : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className="rounded-sm text-amber-700 focus:ring-0"
                          />
                          <span className="truncate">{serviceName}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Notes textarea */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.contact.notesLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      language === 'de'
                        ? 'Gibt es besondere Wünsche oder Fragen? (z.B. Wunschtermin für ein erstes Kennenlerngespräch)'
                        : 'Есть ли особые пожелания или вопросы?'
                    }
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-300 focus:outline-hidden"
                  />
                </div>

                {/* Gesetzliche DSGVO & Schweigepflicht-Einwilligung (§ 203 StGB, Art. 6, 7 & 9 DSGVO) */}
                <div className="p-3.5 bg-white border border-stone-200 rounded-xl space-y-2">
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-stone-700 select-none">
                    <input
                      type="checkbox"
                      required
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                      className="mt-0.5 rounded-sm text-amber-800 focus:ring-amber-300"
                    />
                    <span className="leading-relaxed">
                      {language === 'de' ? (
                        <>
                          Ich willige ausdrücklich ein, dass meine eingegebenen Daten (inkl. Gesundheitsdaten wie ET und Betreuungsleistungen) zur Bearbeitung meiner Anfrage und zur Vorbereitung eines Hebammen-Behandlungsvertrages gemäß{' '}
                          <button
                            type="button"
                            onClick={onOpenPrivacy}
                            className="font-medium text-amber-900 underline hover:text-amber-950 inline p-0"
                          >
                            Datenschutzerklärung
                          </button>{' '}
                          verarbeitet werden. Als Hebamme unterliegt Janna Isenova der gesetzlichen Schweigepflicht (§ 203 StGB). Diese Einwilligung kann ich jederzeit mit Wirkung für die Zukunft widerrufen. *
                        </>
                      ) : (
                        <>
                          Я даю согласие на обработку моих персональных данных (включая данные о сроке родов / ET) для обработки заявки и подготовки договора на патронаж в соответствии с{' '}
                          <button
                            type="button"
                            onClick={onOpenPrivacy}
                            className="font-medium text-amber-900 underline hover:text-amber-950 inline p-0"
                          >
                            Политикой конфиденциальности
                          </button>
                          . Акушерка связана врачебной тайной (§ 203 StGB Германии). Согласие может быть отозвано в любой момент. *
                        </>
                      )}
                    </span>
                  </label>
                  <div className="flex items-center gap-1.5 text-2xs text-stone-500 pt-1 border-t border-stone-100">
                    <Lock className="w-3 h-3 text-stone-400" />
                    <span>
                      {language === 'de'
                        ? 'Sichere SSL-Übertragung · Keine Weitergabe an Werbetreibende'
                        : 'Безопасная передача данных · Без передачи третьим лицам'}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 bg-amber-200 hover:bg-amber-300 text-stone-900 font-medium rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? t.contact.submitting : t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Info & Emergency Notice */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Card */}
            <div className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-5">
              <h3 className="font-serif-display text-xl font-medium text-stone-900">
                {t.contact.directContactTitle}
              </h3>

              <div className="space-y-4 text-sm">
                <a
                  href="tel:+4917634920020"
                  className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-stone-200 hover:border-amber-300 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-800 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-stone-500 block">
                      {language === 'de' ? 'Mobil & Sprechzeiten' : 'Телефон и консультации'}
                    </span>
                    <span className="font-semibold text-stone-900 group-hover:text-amber-950 font-mono">
                      +49 176 34920020
                    </span>
                  </div>
                </a>

                <a
                  href="https://wa.me/4917634920020"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-stone-200 hover:border-emerald-300 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700 shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-stone-500 block">WhatsApp Chat</span>
                    <span className="font-semibold text-stone-900 group-hover:text-emerald-800">
                      {language === 'de' ? 'Nachricht per WhatsApp' : 'Написать в WhatsApp'}
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:hebammejanna@gmail.com"
                  className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-stone-200 hover:border-amber-300 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-800 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-stone-500 block">E-Mail</span>
                    <span className="font-semibold text-stone-900 group-hover:text-amber-950 font-mono text-xs sm:text-sm">
                      hebammejanna@gmail.com
                    </span>
                  </div>
                </a>
              </div>

              <div className="text-xs text-stone-500 space-y-1 pt-1">
                <p className="font-semibold text-stone-700">{t.contact.directPhoneText}</p>
                <p>{t.contact.directPhoneDesc}</p>
              </div>
            </div>

            {/* Emergency Box */}
            <div className="p-6 bg-red-50/70 border border-red-200/80 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-red-900 font-semibold text-sm">
                <AlertTriangle className="w-4 h-4 text-red-700" />
                <span>{t.contact.emergencyNoticeTitle}</span>
              </div>
              <p className="text-xs text-red-800 leading-relaxed">
                {t.contact.emergencyNoticeText}
              </p>

              <div className="pt-2 border-t border-red-200/60">
                <span className="text-2xs font-bold uppercase tracking-wider text-red-900 block mb-1.5">
                  {t.contact.clinicsHeading}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {t.contact.clinics.map((clinic, idx) => (
                    <div key={idx} className="bg-white/90 p-2 rounded-lg border border-red-100">
                      <p className="font-medium text-stone-800 truncate">{clinic.name}</p>
                      <a
                        href={`tel:${clinic.phone.replace(/[\s-]/g, '')}`}
                        className="text-red-700 hover:underline font-mono text-2xs block mt-0.5"
                      >
                        {clinic.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
