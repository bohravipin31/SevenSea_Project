import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface TranslatedTextProps {
  text: string;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const TranslatedText: React.FC<TranslatedTextProps> = ({ 
  text, 
  className = '', 
  as: Component = 'span' 
}) => {
  const { translate, language } = useLanguage();
  const [translatedText, setTranslatedText] = useState(text);

  useEffect(() => {
    const translateText = async () => {
      if (language.code !== 'en') {
        const translated = await translate(text);
        setTranslatedText(translated);
      } else {
        setTranslatedText(text);
      }
    };

    translateText();
  }, [text, language.code, translate]);

  return (
    <Component className={className}>
      {translatedText}
    </Component>
  );
};

export default TranslatedText; 