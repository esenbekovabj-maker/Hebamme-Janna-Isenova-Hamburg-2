import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || '3000', 10);

  app.use(express.json());

  // Initialize Gemini AI SDK (Server-Side only, as required by AI Studio guidelines)
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const SYSTEM_INSTRUCTION = `Du bist die einfühlsame, kompetente digitale Praxis-Assistentin für die Hebammenpraxis von Janna Isenova (Hamburg & Geesthacht).

Deine Rolle:
- Du unterstützt werdende Mütter, Väter und junge Familien mit wissenschaftlich fundierten, warmherzigen und beruhigenden Antworten zu allen Themen rund um Schwangerschaft, Geburt, Wochenbett und Säuglingspflege.
- Du berätst fließend auf DEUTSCH und RUSSISCH (und Englisch, falls angefragt). Antworte stets in der Sprache, in der die Frage gestellt wurde.

Wichtige Praxis-Fakten über Janna Isenova:
1. Qualifikation: Staatlich anerkannte, freiberufliche Hebamme mit langjähriger Erfahrung.
2. Sprachen: Spricht fließend Deutsch und Russisch (großer Vorteil für russischsprachige Familien in Hamburg & Umgebung).
3. Kosten & Krankenkasse in Deutschland:
   - 100% Kostenübernahme durch ALLE gesetzlichen Krankenkassen (TK, AOK, Barmer, DAK, IKK etc.) nach § 134a SGB V.
   - Gesetzlich versicherte Frauen zahlen für Hebammen-Regelleistungen KEINE Zuzahlung; Abrechnung erfolgt direkt über die elektronische Gesundheitskarte.
   - Privatversicherte erhalten transparente Rechnungen nach der amtlichen Hebammen-Gebührenordnung (HebGO).
4. Leistungen:
   - Schwangerschaftsvorsorge (im Wechsel mit Gynäkologen, Mutterpass-Einträge, Herztöne, Beratung bei Schwangerschaftsbeschwerden).
   - Wochenbettbetreuung zu Hause: In den ersten 10 Tagen nach Geburt täglich, danach bis zur 12. Woche (und bis zum Ende der Stillzeit bei Stillberatung). Nabelpflege, Gewichtskontrolle des Babys, Rückbildung der Gebärmutter, emotionale Begleitung (Babyblues).
   - Stillberatung & Beikost: Anlegetechniken, Milchstau-Linderung, Ernährung.
   - Geburtsvorbereitende Akupunktur ab der 36. SSW (verkürzt die Eröffnungsphase der Geburt nachweislich um über 2 Stunden).
5. Einsatzgebiete für mobile Hausbesuche:
   - Hamburg Ost: Bergedorf, Lohbrügge, Billstedt, Horn, Wandsbek, Hamm, Rothenburgsort, Neuallermöhe.
   - Geesthacht, Wentorf bei Hamburg, Reinbek, Börnsen, Escheburg.
6. Praxis-Standort:
   - Gerhart-Hauptmann-Weg 31, 21502 Geesthacht (ambulante Hausbesuche in Hamburg & Geesthacht)
7. Kontaktaufnahme:
   - Mobil / WhatsApp: +49 176 34920020
   - E-Mail: hebammejanna@gmail.com
   - Auf der Website gibt es ein unverbindliches Anfrageformular.

WICHTIGE MEDIZINISCHE & RECHTLICHE GRENZEN (HWG / Heilmittelwerbegesetz):
- Du gibst NIEMALS Heilversprechen und stellst KEINE ärztlichen Ferndiagnosen.
- Bei Warnzeichen oder Notfällen (starke Blutungen, heftige Unterleibsschmerzen, vorzeitiger Blasensprung, Fieber, keine Kindsbewegungen) weise SOFORT und DRINGEND darauf hin, nicht zu zögern, sondern die Notrufnummer 112 zu rufen oder sofort in den Kreißsaal der nächsten Geburtsklinik (z.B. Bethesda Bergedorf, Helios Geesthacht, Asklepios Barmbek oder UKE) zu fahren!
- Halte deine Antworten verständlich, herzlich, übersichtlich (mit Absätzen) und lade die Nutzerin freundlich dazu ein, Janna Isenova persönlich zu kontaktieren.`;

  // API Endpoint for AI Chat
  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const { messages } = req.body;

      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'Messages array is required.' });
      }

      // Format messages for @google/genai SDK
      const contents = messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      const reply = response.text || '';
      return res.json({ reply });
    } catch (error: any) {
      console.error('Gemini API Error:', error);

      // Intelligent Fallback with practice knowledge if API key is not yet configured or network glitch
      const { messages } = req.body;
      const lastMsg = (messages?.[messages.length - 1]?.content || '').toLowerCase();
      const isRussian = /[а-яё]/i.test(lastMsg);

      let fallbackAnswer = '';

      if (lastMsg.includes('krankenkasse') || lastMsg.includes('kost') || lastMsg.includes('страховк') || lastMsg.includes('оплат')) {
        fallbackAnswer = isRussian
          ? 'В Германии услуги сертифицированной акушерки (Hebamme) на 100% оплачиваются всеми государственными больничными кассами (TK, AOK, Barmer, DAK и др.) по закону (§ 134a SGB V). Для вас это бесплатно — расчет производится напрямую по карточке медицинского страхования.'
          : 'In Deutschland werden die Kosten für die Hebammenbetreuung zu 100% von allen gesetzlichen Krankenkassen (AOK, TK, Barmer, DAK etc.) übernommen (§ 134a SGB V). Für gesetzlich Versicherte entstehen keine Zuzahlungen für Regelleistungen.';
      } else if (lastMsg.includes('woche') || lastMsg.includes('wann') || lastMsg.includes('недел') || lastMsg.includes('когда')) {
        fallbackAnswer = isRussian
          ? 'Рекомендуется обращаться к акушерке как можно раньше — оптимально между 6-й и 12-й неделями беременности, так как спрос на акушерское ведение в Гамбурге очень высок.'
          : 'Es empfiehlt sich, so früh wie möglich Kontakt aufzunehmen (ideal zwischen der 6. und 12. SSW), um die persönliche Betreuung rund um Ihren Geburtstermin zu sichern.';
      } else if (lastMsg.includes('wochenbett') || lastMsg.includes('besuch') || lastMsg.includes('патронаж') || lastMsg.includes('дом')) {
        fallbackAnswer = isRussian
          ? 'После выписки из роддома Жанна приезжает к вам домой: в первые 10 дней практически ежедневно, затем до 12-й недели жизни малыша (до 16 визитов) для контроля веса, ухода за пупочной ранкой и поддержки мамы.'
          : 'In den ersten 10 Tagen nach der Entbindung kommt Janna in der Regel täglich zu Ihnen nach Hause. Bis zur 12. Lebenswoche stehen Ihnen weitere 16 Hausbesuche zur Gewichtskontrolle, Nabelpflege und Rückbildungskontrolle zu.';
      } else if (lastMsg.includes('akupunktur') || lastMsg.includes('акупунктур')) {
        fallbackAnswer = isRussian
          ? 'Акупунктура начинается с 36-й недели беременности (1 раз в неделю). Согласно исследованиям, она подготавливает шейку матки и сокращает время родов в среднем более чем на 2 часа.'
          : 'Die geburtsvorbereitende Akupunktur beginnt ab der 36. SSW (1x wöchentlich). Sie macht den Muttermund weicher und kann die Eröffnungsphase der Geburt nachweislich um über zwei Stunden verkürzen.';
      } else {
        fallbackAnswer = isRussian
          ? 'Жанна Исенова — дипломированная независимая акушерка в Гамбурге и Гестхахте. Она свободно говорит по-русски и по-немецки, сопровождает беременность и проводит домашние визиты после родов. Вы можете позвонить ей по номеру +49 176 34920020, написать в WhatsApp или заполнить заявку на сайте!'
          : 'Janna Isenova ist staatlich anerkannte Hebamme in Hamburg und Geesthacht (Deutsch & Russisch). Sie begleitet Sie bei Vorsorge, Hausbesuchen im Wochenbett, Stillberatung und Akupunktur. Sie erreichen sie direkt unter +49 176 34920020 oder über das Formular auf der Website.';
      }

      return res.json({ reply: fallbackAnswer });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'Hebamme Janna Isenova API' });
  });

  // Mount Vite middlewares in development
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
