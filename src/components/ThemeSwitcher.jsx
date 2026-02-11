import { useState, useEffect } from 'react';

const themes = ['organic', 'swiss', 'y2k'];

const ThemeSwitcher = () => {
  const [currentTheme, setCurrentTheme] = useState('organic');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex gap-2 p-2 bg-black/10 backdrop-blur-md rounded-full border border-black/5">
      {themes.map((t) => (
        <button
          key={t}
          onClick={() => setCurrentTheme(t)}
          className={`px-4 py-2 rounded-full text-xs font-bold uppercase transition-all
            ${currentTheme === t 
              ? 'bg-black text-white shadow-lg scale-105' 
              : 'bg-white/50 text-black hover:bg-white'}
          `}
        >
          {t}
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitcher;
