export interface CalendarTheme {
  primaryColor: string; // Tailwind class like 'text-blue-600' or hex
  secondaryColor: string; // Tailwind class
  backgroundColor: string; // Tailwind class
  fontStyle: string;
  imagePrompt: string;
  quote: string;
}

export interface CalendarSettings {
  year: number;
  month: number; // 0-11
  topic: string; // User input topic
  generatedImage?: string; // Base64
  theme: CalendarTheme;
}

export const MONTHS_RU = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

export const DAYS_RU = [
  'Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'
];

export const INITIAL_THEME: CalendarTheme = {
  primaryColor: '#1e293b', // slate-800
  secondaryColor: '#64748b', // slate-500
  backgroundColor: '#ffffff',
  fontStyle: 'sans-serif',
  imagePrompt: '',
  quote: 'Создайте свой уникальный календарь.'
};