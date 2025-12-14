import React, { useMemo } from 'react';
import { CalendarSettings, MONTHS_RU, DAYS_RU } from '../types';

interface CalendarPreviewProps {
  settings: CalendarSettings;
}

const CalendarPreview: React.FC<CalendarPreviewProps> = ({ settings }) => {
  const { year, month, generatedImage, theme } = settings;

  const calendarData = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    // Adjust for Russian week start (Monday = 1, Sunday = 0 -> converted to Mon=0...Sun=6)
    let startDayOfWeek = firstDay.getDay(); 
    // JS getDay(): Sun=0, Mon=1...Sat=6
    // We want Mon=0, Tue=1... Sun=6.
    // So if 0 (Sun) -> 6. If 1 (Mon) -> 0.
    startDayOfWeek = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

    const days = [];
    // Padding days
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null);
    }
    // Actual days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  }, [year, month]);

  return (
    <div className="flex-1 bg-slate-100 overflow-y-auto p-4 md:p-8 flex justify-center print-area">
      <div 
        className="w-full max-w-[210mm] bg-white shadow-xl aspect-[210/297] flex flex-col overflow-hidden relative print:shadow-none print:w-full print:max-w-none print:h-screen"
        style={{ backgroundColor: theme.backgroundColor }}
      >
        {/* Header Image Area */}
        <div className="h-2/5 w-full relative bg-slate-200 overflow-hidden">
          {generatedImage ? (
            <img 
              src={generatedImage} 
              alt="Calendar Header" 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center" style={{ backgroundColor: theme.secondaryColor + '20' }}>
               <span className="text-4xl mb-2 opacity-20">🎨</span>
               <p className="text-sm opacity-60">Изображение появится здесь</p>
            </div>
          )}
          
          {/* Overlay Title */}
          <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/70 to-transparent">
             <h2 className="text-5xl font-bold text-white tracking-tight uppercase" style={{ fontFamily: theme.fontStyle }}>
                {MONTHS_RU[month]}
             </h2>
             <p className="text-white/90 text-xl font-light">{year}</p>
          </div>
        </div>

        {/* Calendar Grid Area */}
        <div className="flex-1 p-8 flex flex-col">
          
          {/* Quote Area */}
          <div className="mb-6 text-center">
            <p className="text-sm italic opacity-80 max-w-md mx-auto" style={{ color: theme.secondaryColor }}>
              "{theme.quote}"
            </p>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 mb-4 border-b pb-2" style={{ borderColor: theme.secondaryColor + '40' }}>
            {DAYS_RU.map((day, idx) => (
              <div 
                key={day} 
                className={`text-center text-xs font-bold uppercase tracking-widest ${idx >= 5 ? 'text-red-400' : ''}`}
                style={{ color: idx < 5 ? theme.primaryColor : undefined }}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 flex-1 auto-rows-fr gap-2">
            {calendarData.map((day, idx) => {
              const isWeekend = (idx % 7) === 5 || (idx % 7) === 6;
              if (day === null) {
                return <div key={idx} className="p-2" />;
              }
              return (
                <div 
                  key={idx} 
                  className="relative p-2 border-t border-l border-transparent hover:bg-black/5 transition-colors rounded-sm group"
                >
                  <span 
                    className={`text-xl font-medium ${isWeekend ? 'text-red-500' : ''}`}
                    style={{ color: !isWeekend ? theme.primaryColor : undefined }}
                  >
                    {day}
                  </span>
                  {/* Lines for writing notes */}
                  <div className="mt-4 space-y-2 opacity-20 group-hover:opacity-40 transition-opacity">
                      <div className="h-px bg-current w-full"></div>
                      <div className="h-px bg-current w-3/4"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 text-center text-[10px] opacity-40" style={{ color: theme.primaryColor }}>
          Сгенерировано AI Calendar • {year}
        </div>
      </div>
    </div>
  );
};

export default CalendarPreview;