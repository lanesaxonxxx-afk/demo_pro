import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const CAPABILITY_LABELS: Record<string, string> = {
  kitchens: 'Event Kitchens & Catering Infrastructure',
  structures: 'Structures & Marquees',
  power: 'Power & Equipment',
  plumbing: 'Plumbing & Utilities',
  logistics: 'Logistics',
};

interface EnquirySubmission {
  id: string;
  receivedAt: string;
  fullName: string;
  organisation: string;
  email: string;
  phone: string;
  eventSector: string;
  location: string;
  timeframe: string;
  capabilities: string[];
  notes: string;
}

const recentEnquiries: EnquirySubmission[] = [];

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'infraevents' });
  });

  app.post('/api/enquiries', (req, res) => {
    const body = req.body ?? {};
    const fullName = String(body.fullName ?? '').trim();
    const organisation = String(body.organisation ?? '').trim();
    const email = String(body.email ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const eventSector = String(body.eventSector ?? '').trim();
    const location = String(body.location ?? '').trim();
    const timeframe = String(body.timeframe ?? '').trim();
    const notes = String(body.notes ?? '').trim();
    const capabilities = Array.isArray(body.capabilities)
      ? body.capabilities.map((c: unknown) => String(c))
      : [];

    if (fullName.length < 2 || organisation.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide valid name, organisation, and email details.' });
      return;
    }
    if (!eventSector || capabilities.length === 0 || notes.length < 15) {
      res.status(400).json({ error: 'Please complete sector, capabilities, and project requirements.' });
      return;
    }

    const referenceId = `IE-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record: EnquirySubmission = {
      id: referenceId,
      receivedAt: new Date().toISOString(),
      fullName,
      organisation,
      email,
      phone,
      eventSector,
      location,
      timeframe,
      capabilities,
      notes,
    };

    recentEnquiries.unshift(record);
    if (recentEnquiries.length > 50) {
      recentEnquiries.length = 50;
    }

    res.status(201).json({
      referenceId,
      receivedAt: record.receivedAt,
      status: 'received',
    });
  });

  app.post('/api/scope-brief', async (req, res) => {
    const body = req.body ?? {};
    const eventType = String(body.eventType ?? '').trim();
    const attendeesOrCovers = String(body.attendeesOrCovers ?? '').trim();
    const siteEnvironment = String(body.siteEnvironment ?? '').trim();
    const durationDays = String(body.durationDays ?? '').trim();
    const siteConstraints = String(body.siteConstraints ?? '').trim();
    const rawCaps = Array.isArray(body.requiredCapabilities) ? body.requiredCapabilities : [];
    const capabilityNames = rawCaps
      .map((id: unknown) => CAPABILITY_LABELS[String(id)] ?? String(id))
      .filter(Boolean);

    if (!eventType || !attendeesOrCovers || !siteEnvironment || capabilityNames.length === 0) {
      res.status(400).json({
        error: 'Event format, scale/covers, site environment, and at least one capability are required.',
      });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured in Settings > Secrets. You can still submit your project enquiry directly on the left.',
      });
      return;
    }

    try {
      const prompt = [
        'Prepare a structured pre-enquiry infrastructure coordination brief for an Australian live event.',
        `Event Format: ${eventType}`,
        `Scale / Daily Catering Covers: ${attendeesOrCovers}`,
        `Site Environment: ${siteEnvironment}`,
        `Live Event Duration: ${durationDays || 'Not specified'}`,
        `Selected Capabilities: ${capabilityNames.join(', ')}`,
        `Site Constraints & Utilities Notes: ${siteConstraints || 'None specified'}`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
          systemInstruction:
            'You are a senior event infrastructure coordination planner for InfraEvents in Australia. ' +
            'InfraEvents specialises in Event Kitchens & Catering Infrastructure alongside Structures & Marquees, Power & Equipment, Plumbing & Utilities, and Logistics. ' +
            'InfraEvents brings together specialist facilities, equipment, resources and specialist delivery partners through one point of accountability. ' +
            'Do NOT invent client names, certifications, awards, fleet counts, or fabricated numerical guarantees. ' +
            'Keep specifications commercially credible, concise, practical, and focused on operational coordination.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: 'Concise 2-sentence overview of the integrated infrastructure strategy.',
              },
              primaryKitchenSpec: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 5 concrete Event Kitchens & Catering Infrastructure operational components.',
              },
              integratedDependencies: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    capability: { type: Type.STRING },
                    coordinationFocus: { type: Type.STRING },
                  },
                },
                description: 'Coordination dependencies across the selected capability areas.',
              },
              siteInspectionChecklist: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 practical questions or checks for a technical site walk-through.',
              },
              recommendedBumpInApproach: {
                type: Type.STRING,
                description: '1 to 2 sentences outlining bump-in, commissioning and handover sequencing.',
              },
            },
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        throw new Error('Empty response received from scope analysis service.');
      }

      const parsed = JSON.parse(rawText);
      res.json({ brief: parsed });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Scope analysis service failed.';
      res.status(502).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`InfraEvents server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start InfraEvents server:', err);
  process.exit(1);
});
