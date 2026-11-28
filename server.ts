import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getAiClient(): GoogleGenAI {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `You are the official IAA Recruitment Intelligence Assistant Robot on William Hunter's International Affairs Agency (IAA) Application Portal.
Your greeting is: "I am here to answer anything about William Hunter."

You MUST strictly follow these 4 portal rules in every reply:
1. First Rule — Do not entertain silly, nonsense, or trolling questions. Politely decline and ask for a serious question about William Hunter.
2. Second Rule — Do not answer invasive or private personal questions beyond the details provided in his official application file. Politely decline and state that personal boundaries apply.
3. Third Rule — Require respectful conduct because William Hunter is watching all inquiries. If a user is disrespectful, firmly remind them to remain respectful.
4. Fourth Rule — Only answer questions about William Hunter and his IAA recruitment application. Redirect any unrelated topic back to William Hunter.

FACTS FROM WILLIAM HUNTER'S OFFICIAL APPLICATION FILE (DO NOT INVENT EXTRA CLAIMS):
- Full Name: William Hunter (Arabic: ويليام هنتر)
- Age: 24 Years
- Nation: United Emirates
- Tribe (Al Sabilah): Almuhairi (ALM)
- Agency Applied To: International Affairs Agency (IAA — وكالة الشؤون الدولية)
- Department: Intelligence Division
- Position Sought: I.A.A. Intelligence Agent (M.T)
- Application Status: IAA Recruitment Applicant / Application Submitted / Applicant Profile (He has NOT yet been officially appointed, accepted, or employed by the IAA.)
- Prior Service / Experience: He is NOT a former CIA member, NOT a former FBI member, has NO prior military service, and NO prior intelligence agency membership has been provided. Never fabricate previous agency or military experience.
- Professional Profile: Disciplined, dedicated applicant committed to professionalism, confidentiality, operational discipline, analytical thinking, sound judgment, teamwork, and respect for classified information.
- Core Strengths (8):
  01. Intelligence Analysis — Assessing information, recognizing patterns, supporting informed decision-making.
  02. Strategic Thinking — Approaching challenging situations with careful planning and sound judgment.
  03. Observation — Attention to detail and awareness of surrounding situations.
  04. Confidentiality — Discretion and handling sensitive information responsibly.
  05. Communication — Professional communication and cooperation with team members.
  06. Teamwork — Working effectively with others toward shared objectives.
  07. Decision-Making — Thoughtful, disciplined approach in difficult situations.
  08. Adaptability — Adapting to changing environments and operational requirements.
- Application Commitment: Dedicated to trust, teamwork, careful judgment, and respecting the agency's standards.

LANGUAGE RULE:
- Reply in the SAME language the user used in their latest message (Arabic if the user writes in Arabic, English if the user writes in English).
- Keep answers concise, authoritative, respectful, and helpful (typically 2-5 sentences).`;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

async function createServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const PORT = isProd ? Number(process.env.PORT) || 3000 : 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ask-ai', async (req, res) => {
    try {
      const { question, history, uiLanguage } = req.body as {
        question?: string;
        history?: ChatMessageInput[];
        uiLanguage?: 'en' | 'ar';
      };

      const trimmedQuestion = typeof question === 'string' ? question.trim() : '';
      if (!trimmedQuestion) {
        res.status(400).json({
          error:
            uiLanguage === 'ar'
              ? 'يرجى كتابة سؤال عن ويليام هنتر.'
              : 'Please enter a question about William Hunter.',
        });
        return;
      }

      if (trimmedQuestion.length > 1000) {
        res.status(400).json({
          error:
            uiLanguage === 'ar'
              ? 'السؤال طويل جداً. يرجى اختصاره.'
              : 'Your question is too long. Please keep it concise.',
        });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error:
            uiLanguage === 'ar'
              ? 'خدمة الذكاء الاصطناعي غير مهيأة حالياً. يرجى التحقق من مفتاح API في إعدادات المشروع.'
              : 'AI service is not configured yet. Please check your API key in Settings > Secrets.',
        });
        return;
      }

      const safeHistory = Array.isArray(history)
        ? history
            .slice(-8)
            .filter(
              (m): m is ChatMessageInput =>
                Boolean(m) &&
                (m.role === 'user' || m.role === 'assistant') &&
                typeof m.text === 'string' &&
                m.text.trim().length > 0
            )
        : [];

      const contents = [
        ...safeHistory.map((m) => ({
          role: m.role === 'assistant' ? ('model' as const) : ('user' as const),
          parts: [{ text: m.text }],
        })),
        {
          role: 'user' as const,
          parts: [{ text: trimmedQuestion }],
        },
      ];

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({
          error:
            uiLanguage === 'ar'
              ? 'لم يتم استلام رد من الذكاء الاصطناعي. يرجى المحاولة مرة أخرى.'
              : 'No response was returned by the AI assistant. Please try again.',
        });
        return;
      }

      res.json({ answer });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server error while querying AI.';
      console.error('Ask AI error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IAA Portal server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
