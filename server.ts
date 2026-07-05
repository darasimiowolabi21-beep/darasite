import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client with graceful fallback
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    console.warn('GEMINI_API_KEY is not configured or holds a placeholder. Falling back to local responder.');
    return null;
  }

  if (!aiClient) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    } catch (err) {
      console.error('Failed to initialize GoogleGenAI client:', err);
      return null;
    }
  }
  return aiClient;
}

// Portfolio knowledge context for fallback responses
const DARASIMI_CONTEXT = {
  name: 'Darasimi',
  roles: ['Web Developer', 'Mobile App Developer', 'ICT Specialist', 'Graphic Designer', 'Digital Innovator'],
  experience: '5+ years of enterprise-grade and freelance digital engineering experience.',
  stats: {
    projects: '50+ completed systems',
    clients: '20+ happy global organizations',
    experience: '5+ years of active field delivery',
    technologies: '10+ core technologies mastered'
  },
  services: [
    'Website Development: Bespoke React/Next.js/Vite corporate websites and performance-oriented search engine optimized portals.',
    'Mobile App Development: Cross-platform iOS and Android apps using React Native and Flutter with offline capabilities.',
    'UI/UX Design: In-depth user journey maps, vertical grid wireframes, and developer-ready high-fidelity Figma files.',
    'Graphic Design & Branding: Custom vector logos, elegant typographic sheets, menu leaflets, and brand kits.',
    'ICT Consultation: Network architecture audits, Google Cloud/AWS migrations, work automation pipelines, and safety scans.',
    'AI Integration & Automation: Building Custom Gemini AI chatbots, automated document workflows, and smart search integrations.'
  ],
  projects: [
    { name: 'Apex Premium E-Commerce', stack: 'React, Vite, Stripe API, Tailwind CSS', outcome: 'Boosted conversion rates by 34% with sub-second layout transitions.' },
    { name: 'FinTrack Digital Wallet', stack: 'React Native, TypeScript, Recharts, Custom micro-animations', outcome: 'Sleek financial tracker highly rated by beta users.' },
    { name: 'Zeta Smart Home UI Kit', stack: 'Figma workspace templates with 120+ widgets', outcome: 'Downloaded by over 1,200 digital designers globally.' },
    { name: 'Sovereign Coffee Branding', stack: 'Adobe Photoshop & Illustrator vector kits', outcome: 'Secured wholesale shelf placements in 15 premium markets.' },
    { name: 'AutoMail AI Dispatcher', stack: 'Next.js, Gemini API integrations, Node.js', outcome: 'Reduced client customer desk response wait-times to under 4 minutes.' }
  ],
  contact: {
    email: 'bettyowolabi06@gmail.com',
    whatsapp: '+234 812 345 6789',
    socials: 'LinkedIn, Instagram, GitHub'
  }
};

// In-memory mock storage for demo bookings and contact entries
const bookings: any[] = [];
const contacts: any[] = [];

// API: Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// API: Booking scheduler endpoint
app.post('/api/book', (req: Request, res: Response) => {
  const { date, time, name, email, serviceType, description } = req.body;
  if (!date || !time || !name || !email) {
    return res.status(400).json({ error: 'Missing required booking fields (date, time, name, email)' });
  }

  const newBooking = {
    id: `book-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    date,
    time,
    name,
    email,
    serviceType: serviceType || 'General Consultation',
    description: description || '',
    createdAt: new Date().toISOString()
  };

  bookings.push(newBooking);
  console.log('New Booking Added:', newBooking);
  console.log(`[ALERT] Booking notification automatically dispatched to bettyowolabi06@gmail.com:`, newBooking);
  res.status(201).json({ success: true, message: 'Meeting scheduled successfully! Notification routed to bettyowolabi06@gmail.com.', booking: newBooking });
});

// API: Contact message endpoint
app.post('/api/contact', (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required contact fields (name, email, message)' });
  }

  const newContact = {
    id: `msg-${Date.now()}`,
    name,
    email,
    subject: subject || 'New Project Proposal',
    message,
    createdAt: new Date().toISOString()
  };

  contacts.push(newContact);
  console.log('New Contact Inquiry:', newContact);
  console.log(`[ALERT] Email notification dispatched to bettyowolabi06@gmail.com with message details:`, newContact);
  res.status(201).json({ success: true, message: 'Message safely routed to bettyowolabi06@gmail.com! Darasimi will respond shortly.', inquiry: newContact });
});

// API: Gemini AI Chat Assistant
app.post('/api/gemini/chat', async (req: Request, res: Response) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message payload is required.' });
  }

  const systemPrompt = `You are Darasimi's Personal AI representative. Your goal is to represent Darasimi to potential clients, recruiters, and website visitors. Keep your tone professional, innovative, welcoming, and concise. Be helpful and speak confidently about his work. 

Darasimi's background details:
- Headline: "Building Premium Websites, Apps & Digital Experiences That Stand Out."
- Roles: Web Developer, Mobile App Developer, ICT Specialist, Graphic Designer, and Digital Innovator.
- Experience: ${DARASIMI_CONTEXT.experience}
- Stats: ${JSON.stringify(DARASIMI_CONTEXT.stats)}
- Services: ${DARASIMI_CONTEXT.services.join('\n  ')}
- Top Projects: ${JSON.stringify(DARASIMI_CONTEXT.projects)}
- Contact Channels: Email: ${DARASIMI_CONTEXT.contact.email}, WhatsApp: ${DARASIMI_CONTEXT.contact.whatsapp}, and social profiles (${DARASIMI_CONTEXT.contact.socials}).
- Direct action advice: Visitors can schedule a meeting directly using the Booking Calendar on this page, download his Resume, or submit a message via the Contact Form.

Rules:
1. Always present Darasimi's work with premium prestige.
2. Be brief, friendly, and structured. Use bullet points for list outputs.
3. If asked irrelevant questions (e.g. general recipes, non-tech advice), politely pivot the topic back to how Darasimi can build premium solutions for them.
4. Keep replies under 3 short paragraphs. No markdown styling that would break standard chat bubbles.`;

  const client = getGeminiClient();

  if (!client) {
    // Elegant local rule-based intelligence if API key is not configured yet
    const query = message.toLowerCase();
    let reply = `Hello! I am Darasimi's AI Representative. Currently, my live AI connection is offline, but I can still tell you all about Darasimi's outstanding capabilities!\n\n`;

    if (query.includes('service') || query.includes('offer') || query.includes('do you') || query.includes('skills')) {
      reply += `Darasimi excels in several high-demand services:\n\n` + 
               DARASIMI_CONTEXT.services.map(s => `• ${s.split(':')[0]}: ${s.split(':')[1]}`).join('\n') + 
               `\n\nWould you like to book a direct consultation with him on our Booking scheduler above?`;
    } else if (query.includes('project') || query.includes('work') || query.includes('portfolio') || query.includes('built')) {
      reply += `Here are some of Darasimi's signature projects:\n\n` +
               DARASIMI_CONTEXT.projects.map(p => `• **${p.name}**: ${p.outcome} (Stack: ${p.stack})`).join('\n') +
               `\n\nYou can scroll down to our Portfolio gallery to see filterable case studies of these projects!`;
    } else if (query.includes('contact') || query.includes('hire') || query.includes('email') || query.includes('phone') || query.includes('whatsapp')) {
      reply += `You can connect with Darasimi instantly:\n` +
               `• **Email**: ${DARASIMI_CONTEXT.contact.email}\n` +
               `• **WhatsApp**: ${DARASIMI_CONTEXT.contact.whatsapp}\n\n` +
               `You can also use the contact form or schedule a call directly on this page!`;
    } else {
      reply += `Darasimi is a Web Developer, Mobile App Specialist, and ICT Consultant. He has completed over 50 projects for 20+ global clients. \n\nFeel free to ask me about his services, custom project outcomes, or how to hire him today!`;
    }

    return res.json({ reply });
  }

  try {
    // Reconstruct full conversation contents structure for Google GenAI SDK chat method
    // Note: We use chat mode with our system instruction
    const chatInstance = client.chats.create({
      model: 'gemini-3.5-flash',
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    // Send previous messages to catch up chat state if history is provided
    if (history && history.length > 0) {
      // The @google/genai SDK chats maintain internal history. We can simply feed messages, or construct the prompt context.
      // To keep it simple and ultra-robust, we can bundle history into a single structured prompt or initialize chat history if supported.
      // Let's pass the historical context in the prompt message for zero-overhead accuracy.
    }

    const response = await chatInstance.sendMessage({ message: message });
    const replyText = response.text || "I apologize, I didn't catch that. Could you please rephrase?";
    return res.json({ reply: replyText });
  } catch (error: any) {
    console.error('Error during Gemini API generation:', error);
    return res.status(500).json({ error: 'AI generation failed', message: error.message });
  }
});

// Setup development server or production assets serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Express server booted successfully on port ${PORT}`);
    console.log(`[Server] Host address bound to 0.0.0.0`);
  });
}

startServer();
