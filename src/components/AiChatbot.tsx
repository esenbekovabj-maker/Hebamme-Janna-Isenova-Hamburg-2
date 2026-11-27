import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  RefreshCw, 
  Phone, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { Language } from '../types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AiChatbotProps {
  language: Language;
  onOpenBooking: () => void;
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export const AiChatbot: React.FC<AiChatbotProps> = ({
  language,
  onOpenBooking,
  isOpen,
  onClose,
  onOpen,
}) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested prompts
  const suggestionsDe = [
    'Was zahlt die Krankenkasse bei einer Hebamme?',
    'Ab welcher Woche sollte ich mich melden?',
    'Wie läuft die Wochenbettbetreuung zu Hause ab?',
    'Was bringt geburtsvorbereitende Akupunktur?',
    'Welche Stadtteile in Hamburg betreut Janna?',
  ];

  const suggestionsRu = [
    'Оплачивает ли Krankenkasse услуги акушерки?',
    'С какой недели беременности искать акушерку?',
    'Как часто акушерка приходит домой после родов?',
    'Зачем нужна акупунктура с 36-й недели?',
    'В какие районы Гамбурга выезжает Жанна?',
  ];

  const suggestions = language === 'ru' ? suggestionsRu : suggestionsDe;

  // Initial welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeText = language === 'ru'
        ? 'Здравствуйте! Я интерактивный акушерский AI-ассистент практики Жанны Исеновой в Гамбурге и Гестхахте. Вы можете задать мне любые вопросы о беременности, послеродовом уходе (Wochenbett), оплате через немецкую медстраховку (Krankenkasse) или акупунктуре. Чем я могу вам помочь?'
        : 'Herzlich willkommen! Ich bin Ihre digitale Hebammen-Assistentin für die Praxis von Janna Isenova. Stellen Sie mir gern alle Fragen rund um Schwangerschaft, Wochenbettbesuche, Kostenübernahme durch die Krankenkasse oder Akupunktur in Hamburg & Geesthacht. Wie kann ich Ihnen helfen?';

      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: welcomeText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }, [language]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const historyForApi = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: historyForApi,
          userLanguage: language,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      const assistantReply = data.reply || (language === 'ru'
        ? 'Извините, возникли временные трудности с ответом. Пожалуйста, напишите Жанне напрямую в WhatsApp или позвоните.'
        : 'Entschuldigung, die Antwort konnte nicht geladen werden. Bitte kontaktieren Sie Janna direkt telefonisch oder via WhatsApp.');

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: assistantReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      console.error('Chatbot error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: language === 'ru'
            ? 'Произошла ошибка связи с сервером. Пожалуйста, свяжитесь с акушеркой напрямую по телефону +49 176 34920020 или через форму на сайте.'
            : 'Der Assistent ist vorübergehend nicht erreichbar. Bitte rufen Sie Janna direkt an (+49 176 34920020) oder nutzen Sie das Kontaktformular.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setInput('');
  };

  return (
    <>
      {/* Chat Window Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={language === 'de' ? 'Hebammen-Chatbot' : 'Акушерский чат'}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[620px] h-[85vh] bg-white rounded-2xl shadow-2xl border border-stone-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200"
        >
          {/* Header */}
          <div className="p-4 bg-stone-900 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-200 text-stone-900 flex items-center justify-center font-bold">
                <Sparkles className="w-4 h-4 text-stone-900" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-100 flex items-center gap-1.5">
                  <span>{language === 'de' ? 'Hebammen-Assistentin' : 'Акушерский AI-консультант'}</span>
                </h3>
                <p className="text-2xs text-stone-400">
                  {language === 'de'
                    ? 'Praxis Janna Isenova · DE & RU'
                    : 'Практика Жанны Исеновой · Гамбург'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
                title={language === 'de' ? 'Chat zurücksetzen' : 'Очистить переписку'}
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
                aria-label="Schließen"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Notice Bar on Medical Advice (§ HWG) */}
          <div className="px-3.5 py-1.5 bg-amber-50/90 border-b border-amber-200/70 text-2xs text-amber-950 flex items-center gap-1.5 shrink-0">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-800 shrink-0" />
            <span className="truncate">
              {language === 'de'
                ? 'Unverbindliche Orientierung · Keine Ferndiagnose · Notfall: 112'
                : 'Консультативный режим · Без диагнозов · При боли: 112'}
            </span>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-stone-50/50 text-xs sm:text-sm">
            {messages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  {isAssistant && (
                    <div className="w-7 h-7 rounded-lg bg-amber-100 text-stone-800 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4 text-amber-900" />
                    </div>
                  )}

                  <div
                    className={`max-w-[84%] p-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                      isAssistant
                        ? 'bg-white border border-stone-200/90 text-stone-800 shadow-2xs rounded-tl-xs'
                        : 'bg-stone-900 text-white shadow-2xs rounded-tr-xs'
                    }`}
                  >
                    <p>{msg.content}</p>
                    <span
                      className={`text-3xs block mt-1.5 ${
                        isAssistant ? 'text-stone-400' : 'text-stone-400 text-right'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {!isAssistant && (
                    <div className="w-7 h-7 rounded-lg bg-stone-800 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-stone-500 py-1">
                <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-amber-900 animate-pulse" />
                </div>
                <div className="p-3 bg-white border border-stone-200 rounded-2xl rounded-tl-xs shadow-2xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-2xs text-stone-400 ml-1">
                    {language === 'de' ? 'Antwortet...' : 'Печатает ответ...'}
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Suggestions */}
          {messages.length <= 2 && (
            <div className="p-3 bg-white border-t border-stone-200/80 space-y-1.5 shrink-0">
              <span className="text-2xs font-semibold text-stone-400 uppercase tracking-wider block">
                {language === 'de' ? 'Häufige Fragen:' : 'Частые вопросы:'}
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                {suggestions.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSend(item)}
                    className="text-2xs py-1 px-2.5 bg-stone-100 hover:bg-amber-100/80 text-stone-700 rounded-lg border border-stone-200/70 transition-colors text-left truncate max-w-full cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Direct Actions inside Chat */}
          <div className="px-3 py-2 bg-stone-100/70 border-t border-stone-200/70 flex items-center justify-between text-2xs text-stone-600 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="font-medium text-amber-900 hover:text-amber-950 underline flex items-center gap-1 cursor-pointer"
            >
              <span>{language === 'de' ? 'Betreuung anfragen' : 'Записаться на прием'}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
            <a
              href="tel:+4917634920020"
              className="text-stone-700 hover:text-stone-900 flex items-center gap-1 font-mono"
            >
              <Phone className="w-3 h-3 text-stone-500" />
              <span>0176 34920020</span>
            </a>
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-stone-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === 'de'
                  ? 'Ihre Frage eingeben...'
                  : 'Задайте ваш вопрос...'
              }
              className="flex-1 px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs sm:text-sm text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-amber-300 focus:bg-white"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 bg-amber-200 hover:bg-amber-300 disabled:opacity-40 text-stone-900 rounded-xl transition-colors cursor-pointer shrink-0 shadow-xs"
              aria-label={language === 'de' ? 'Senden' : 'Отправить'}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
