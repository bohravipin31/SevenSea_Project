import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../services/api/axios.config';

export type Language = {
  code: string;
  name: string;
  nativeName: string;
};

const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' }
];

const DEFAULT_LANGUAGE: Language = LANGUAGES[0];

const TRANSLATE_API_URL = '/api/translate/translate';

const CACHE_KEY = 'translation_cache';
const CACHE_EXPIRY = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

interface CachedTranslation {
  text: string;
  timestamp: number;
}

interface TranslationCache {
  [key: string]: CachedTranslation;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translate: (text: string) => Promise<string>;
  translateBulk: (texts: string[]) => Promise<string[]>;
  isLoading: boolean;
  translations: Record<string, string>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [translationQueue, setTranslationQueue] = useState<string[]>([]);
  const [isProcessingQueue, setIsProcessingQueue] = useState(false);

  // Load cached translations from localStorage on mount
  useEffect(() => {
    try {
      const cachedData = localStorage.getItem(CACHE_KEY);
      if (cachedData) {
        const parsedCache: TranslationCache = JSON.parse(cachedData);
        const now = Date.now();
        
        // Filter out expired cache entries
        const validCache: Record<string, string> = {};
        Object.entries(parsedCache).forEach(([key, value]) => {
          if (now - value.timestamp < CACHE_EXPIRY) {
            validCache[key] = value.text;
          }
        });
        
        setTranslations(validCache);
      }
    } catch (error) {
      console.error('Error loading translation cache:', error);
    }
  }, []);

  // Save translations to localStorage when they change
  useEffect(() => {
    try {
      const cacheToSave: TranslationCache = {};
      Object.entries(translations).forEach(([key, text]) => {
        cacheToSave[key] = {
          text,
          timestamp: Date.now()
        };
      });
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheToSave));
    } catch (error) {
      console.error('Error saving translation cache:', error);
    }
  }, [translations]);

  // Process translation queue
  useEffect(() => {
    const processQueue = async () => {
      if (translationQueue.length === 0 || isProcessingQueue) return;

      setIsProcessingQueue(true);
      const batchSize = 5; // Process 5 translations at a time
      const batch = translationQueue.slice(0, batchSize);
      
      try {
        const translatedTexts = await Promise.all(
          batch.map(async (text) => {
            const cacheKey = `${text}:${language.code}`;
            
            // Check memory cache first
            if (translations[cacheKey]) {
              return translations[cacheKey];
            }

            // Make API call if not in cache
            const response = await api.post('/api/translate/translate', {
              q: text,
              source: 'en',
              target: language.code,
              format: 'text'
            });

            if (!response.data.translatedText) {
              console.error('No translated text in response:', response.data);
              return text;
            }

            return response.data.translatedText;
          })
        );

        // Update translations cache
        const newTranslations = { ...translations };
        batch.forEach((text, index) => {
          const cacheKey = `${text}:${language.code}`;
          newTranslations[cacheKey] = translatedTexts[index];
        });
        setTranslations(newTranslations);

        // Remove processed items from queue
        setTranslationQueue(prev => prev.slice(batchSize));
      } catch (error) {
        console.error('Error processing translation queue:', error);
      } finally {
        setIsProcessingQueue(false);
      }
    };

    processQueue();
  }, [translationQueue, isProcessingQueue, language.code, translations]);

  const translate = async (text: string): Promise<string> => {
    if (language.code === DEFAULT_LANGUAGE.code) return text;
    
    const cacheKey = `${text}:${language.code}`;
    
    // Check memory cache first
    if (translations[cacheKey]) {
      return translations[cacheKey];
    }
    
    // Add to queue if not in cache
    setTranslationQueue(prev => [...prev, text]);
    
    // Return original text while waiting for translation
    return text;
  };

  const translateBulk = async (texts: string[]): Promise<string[]> => {
    if (language.code === DEFAULT_LANGUAGE.code) return texts;
    
    const results: string[] = [];
    const uncachedTexts: string[] = [];
    const uncachedIndices: number[] = [];

    // Check cache first
    texts.forEach((text, index) => {
      const cacheKey = `${text}:${language.code}`;
      if (translations[cacheKey]) {
        results[index] = translations[cacheKey];
      } else {
        uncachedTexts.push(text);
        uncachedIndices.push(index);
      }
    });

    if (uncachedTexts.length === 0) return results;

    try {
      // Add uncached texts to queue
      setTranslationQueue(prev => [...prev, ...uncachedTexts]);
      
      // Return original texts while waiting for translation
      return texts;
    } catch (error) {
      console.error('Bulk translation error:', error);
      return texts;
    }
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      translate, 
      translateBulk, 
      isLoading,
      translations 
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export { LANGUAGES, DEFAULT_LANGUAGE }; 