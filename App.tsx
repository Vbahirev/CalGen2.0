import React, { useState } from 'react';
import Controls from './components/Controls';
import CalendarPreview from './components/CalendarPreview';
import { CalendarSettings, INITIAL_THEME } from './types';
import { generateCalendarTheme, generateCalendarImage } from './services/geminiService';

const App: React.FC = () => {
  const [isGeneratingTheme, setIsGeneratingTheme] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  
  const [settings, setSettings] = useState<CalendarSettings>({
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    topic: 'Природа и горы',
    theme: INITIAL_THEME
  });

  const handleGenerateTheme = async () => {
    if (!settings.topic) return;
    setIsGeneratingTheme(true);
    try {
      const monthName = new Date(settings.year, settings.month).toLocaleString('ru', { month: 'long' });
      const newTheme = await generateCalendarTheme(settings.topic, settings.year, monthName);
      setSettings(prev => ({
        ...prev,
        theme: newTheme
      }));
    } catch (e) {
      alert("Не удалось сгенерировать тему. Попробуйте еще раз.");
    } finally {
      setIsGeneratingTheme(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!settings.theme.imagePrompt) return;
    setIsGeneratingImage(true);
    try {
      // Append some generic quality enhancers to the prompt
      const enhancedPrompt = `${settings.theme.imagePrompt}, high quality, high resolution, photorealistic, 4k, cinematic lighting, aesthetically pleasing`;
      const base64Image = await generateCalendarImage(enhancedPrompt);
      setSettings(prev => ({
        ...prev,
        generatedImage: base64Image
      }));
    } catch (e) {
      console.error(e);
      alert("Не удалось сгенерировать изображение. Пожалуйста, попробуйте еще раз.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-slate-100 flex-col md:flex-row">
      <Controls 
        settings={settings} 
        setSettings={setSettings}
        onGenerateTheme={handleGenerateTheme}
        onGenerateImage={handleGenerateImage}
        isGeneratingTheme={isGeneratingTheme}
        isGeneratingImage={isGeneratingImage}
      />
      <CalendarPreview settings={settings} />
    </div>
  );
};

export default App;