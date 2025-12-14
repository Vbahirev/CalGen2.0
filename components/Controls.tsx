import React from 'react';
import { MONTHS_RU } from '../types';
import { CalendarSettings } from '../types';
import { Loader2, Sparkles, Image as ImageIcon, Download } from 'lucide-react';

interface ControlsProps {
  settings: CalendarSettings;
  setSettings: React.Dispatch<React.SetStateAction<CalendarSettings>>;
  onGenerateTheme: () => void;
  onGenerateImage: () => void;
  isGeneratingTheme: boolean;
  isGeneratingImage: boolean;
}

const Controls: React.FC<ControlsProps> = ({
  settings,
  setSettings,
  onGenerateTheme,
  onGenerateImage,
  isGeneratingTheme,
  isGeneratingImage
}) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - 2 + i);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full md:w-80 bg-white border-r border-slate-200 p-6 flex flex-col h-full overflow-y-auto shadow-sm z-10 no-print">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-blue-600 text-white p-1 rounded-lg">AI</span>
          Calendar
        </h1>
        <p className="text-sm text-slate-500 mt-1">Создайте свой дизайн</p>
      </div>

      <div className="space-y-6 flex-1">
        {/* Date Selection */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Дата</label>
          <div className="grid grid-cols-2 gap-3">
            <select
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={settings.month}
              onChange={(e) => setSettings({ ...settings, month: parseInt(e.target.value) })}
            >
              {MONTHS_RU.map((m, i) => (
                <option key={i} value={i}>{m}</option>
              ))}
            </select>
            <select
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={settings.year}
              onChange={(e) => setSettings({ ...settings, year: parseInt(e.target.value) })}
            >
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Theme Generation */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Идея / Стиль</label>
          <textarea
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm min-h-[80px] focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
            placeholder="Например: Киберпанк, Уютная зима, Космические коты, Минимализм..."
            value={settings.topic}
            onChange={(e) => setSettings({ ...settings, topic: e.target.value })}
          />
          <button
            onClick={onGenerateTheme}
            disabled={isGeneratingTheme || !settings.topic}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            {isGeneratingTheme ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Придумать тему
          </button>
        </div>

        {/* Image Generation */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
           <label className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Изображение</label>
           <p className="text-xs text-slate-500">
             {settings.theme.imagePrompt ? "Промпт готов. Нажмите, чтобы создать картинку." : "Сначала создайте тему для получения промпта."}
           </p>
           <button
            onClick={onGenerateImage}
            disabled={isGeneratingImage || !settings.theme.imagePrompt}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            {isGeneratingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
            Сгенерировать Арт
          </button>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-6 border-t border-slate-100 mt-auto">
        <button 
          onClick={handlePrint}
          className="w-full py-3 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all"
        >
          <Download className="w-4 h-4" />
          Печать / PDF
        </button>
      </div>
    </div>
  );
};

export default Controls;