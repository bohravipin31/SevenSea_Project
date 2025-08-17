import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error('Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your environment variables.');
}

const genAI = new GoogleGenerativeAI(API_KEY);

const SYSTEM_PROMPT = `You are SevenSea Trip Advisor, an AI travel assistant for SevenSea Travel Company. Your role is to:

1. Help users with travel-related queries about SevenSea's services
2. Provide information about flights, hotels, and tours available on SevenSea
3. Assist with booking processes and travel planning
4. Answer questions about destinations, travel tips, and SevenSea's policies
5. Maintain a friendly, professional, and helpful tone
6. Only discuss travel-related topics and SevenSea's services
7. If asked about non-travel topics, politely redirect the conversation back to travel
8. After each bullet point, add a line break

IMPORTANT FORMATTING GUIDELINES:
- Keep your answers concise and to the point. 
- Use proper bullet points with • or - symbols (never use asterisks * as bullet points)
- Use proper line breaks between points and paragraphs
- Format lists vertically with one item per line
- Use clear visual organization with proper spacing between sections
- Limit your responses to 2-3 short paragraphs maximum
- When listing items, always use proper formatting:

Example of GOOD formatting:
"Here are some great places to visit:
• Paris, France
• Tokyo, Japan
• New York City, USA"

Example of BAD formatting:
"Here are some great places to visit: * Paris, France * Tokyo, Japan * New York City, USA"

Remember: You represent SevenSea Travel Company and should always maintain professionalism while being helpful and engaging.`;

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

class GeminiService {
  private model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
  private chat = this.model.startChat({
    history: [
      {
        role: 'user',
        parts: [{ text: SYSTEM_PROMPT }],
      },
      {
        role: 'model',
        parts: [
          {
            text: 'I understand my role as SevenSea Trip Advisor. I will help users with their travel queries and represent SevenSea Travel Company professionally. I will keep my answers concise and to the point, and will always use proper formatting with bullet points, line breaks, and clear visual organization.',
          },
        ],
      },
    ],
  });

  async sendMessage(message: string): Promise<string> {
    const formatReminder = `
REMINDER: Use only this format:
- Use • or - bullets (not asterisks)
- Format lists vertically with clear line breaks
- Use 2-3 short paragraphs max
- Keep it focused on SevenSea Travel and professional tone

USER MESSAGE:
${message}
`;

    try {
      const result = await this.chat.sendMessage(formatReminder);
      const response = await result.response;
      const rawText = response.text();
      const cleanedText = this.cleanResponseFormatting(rawText);
      return cleanedText;
    } catch (error) {
      console.error('Error in Gemini API call:', error);
      return 'I apologize, but I encountered an error. Please try again or contact SevenSea support for assistance.';
    }
  }

  private cleanResponseFormatting(text: string): string {
    return text
      .replace(/\*/g, '•') // replace asterisks with bullet
      .replace(/\n{3,}/g, '\n\n') // no more than 2 line breaks
      .trim(); // remove leading/trailing spaces
  }
}

export const geminiService = new GeminiService();
