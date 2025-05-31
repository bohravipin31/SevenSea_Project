import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error('Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your environment variables.');
}

const genAI = new GoogleGenerativeAI(API_KEY);

export interface Advisor {
  id: string;
  name: string;
  bio: string;
  specialties: string[];
  phone: string;
  email: string;
  location: string;
  activity: string;
  fees: number;
  rating: number;
  experience: string;
}

class AdvisorService {
  private model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
  private cache: Map<string, Advisor[]> = new Map();

  private getCacheKey(location: string, activity: string): string {
    return `${location.toLowerCase()}_${activity.toLowerCase()}`;
  }

  async generateAdvisors(location: string, activity: string): Promise<Advisor[]> {
    const cacheKey = this.getCacheKey(location, activity);
    
    // Return cached data if available
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    try {
      const prompt = `Generate 3 Indian trip advisor profiles for ${activity} in ${location}.
      Each profile should include:
      - Indian name
      - Bio mentioning expertise in ${activity} and ${location}
      - 3-4 relevant specialties for ${activity} in ${location}
      - Indian phone number
      - Professional email
      - Experience in years (2-10 years)
      - Rating (4.0-5.0)
      - Fees in INR (based on ${activity} market rate)

      Format as JSON array with these fields:
      {
        "name": string,
        "bio": string,
        "specialties": string[],
        "phone": string,
        "email": string,
        "experience": string,
        "rating": number,
        "fees": number
      }

      Important:
      - Use only Indian names
      - Phone numbers should be in Indian format (+91)
      - Fees should be reasonable for the activity
      - Specialties should be specific to the activity and location
      - Keep bios professional and focused on expertise
      - Return ONLY valid JSON, no markdown or other formatting`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean the response text to ensure it's valid JSON
      const cleanedText = text.replace(/```json\n?|\n?```/g, '').trim();
      
      // Parse the JSON response
      const advisors = JSON.parse(cleanedText) as Omit<Advisor, 'id' | 'location' | 'activity'>[];
      
      // Add missing fields and generate IDs
      const completeAdvisors = advisors.map((advisor, index) => ({
        ...advisor,
        id: `adv_${Date.now()}_${index}`,
        location,
        activity
      }));

      // Cache the results
      this.cache.set(cacheKey, completeAdvisors);
      
      return completeAdvisors;
    } catch (error) {
      console.error('Error generating advisors:', error);
      // Return mock data if Gemini fails
      const mockAdvisors = this.getMockAdvisors(location, activity);
      this.cache.set(cacheKey, mockAdvisors);
      return mockAdvisors;
    }
  }

  private getMockAdvisors(location: string, activity: string): Advisor[] {
    return [
      {
        id: 'adv_1',
        name: 'Rajesh Kumar',
        bio: `I'm Rajesh, your expert guide for ${activity} in ${location}. With 5 years of experience, I've guided numerous successful trips.`,
        specialties: [`${activity} Expert`, 'Local Guide', 'Safety Training'],
        phone: '+91 98765 43210',
        email: 'rajesh.guide@gmail.com',
        location,
        activity,
        experience: '5 years',
        rating: 4.8,
        fees: 250
      },
      {
        id: 'adv_2',
        name: 'Priya Sharma',
        bio: `Hi, I'm Priya! I specialize in ${activity} tours in ${location} and have been guiding tourists for 3 years.`,
        specialties: [`${activity} Specialist`, 'Photography Guide', 'Cultural Expert'],
        phone: '+91 87654 32109',
        email: 'priya.travel@gmail.com',
        location,
        activity,
        experience: '3 years',
        rating: 4.6,
        fees: 200
      },
      {
        id: 'adv_3',
        name: 'Amit Patel',
        bio: `I'm Amit, a professional ${activity} guide in ${location} with 7 years of experience in adventure tourism.`,
        specialties: [`${activity} Professional`, 'Adventure Sports', 'First Aid Certified'],
        phone: '+91 76543 21098',
        email: 'amit.adventure@gmail.com',
        location,
        activity,
        experience: '7 years',
        rating: 4.9,
        fees: 300
      }
    ];
  }
}

export const advisorService = new AdvisorService(); 