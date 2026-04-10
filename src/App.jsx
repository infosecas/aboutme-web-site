import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { ContactModal } from './components/ContactModal';
import { Mail } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('About');        // ← Изменил на 'About'
  const [accentColor, setAccentColor] = useState('#f59e0b');
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Принудительно ставим About при первой загрузке
  useEffect(() => {
    setActiveTab('About');
  }, []);

  return (
    <div 
      className="min-h-screen bg-[#050505] relative p-4 md:p-8 flex flex-col lg:flex-row gap-6 font-sans"
      style={{ '--accent-color': accentColor }}
    >
      {/* Starry background */}
      <div
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, #fff 0.8px, transparent 0), radial-gradient(circle at 75% 75%, #fff 0.8px, transparent 0)',
          backgroundSize: '80px 80px',
        }}
      />

      <Sidebar 
        accentColor={accentColor} 
        setAccentColor={setAccentColor} 
      />
      
      <MainContent 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        accentColor={accentColor}
      />

      {/* Плавающая кнопка письма */}
      <button
        onClick={() => setIsContactOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center z-50 hover:scale-110 active:scale-95 transition-all"
        style={{ backgroundColor: accentColor }}
      >
        <Mail className="w-7 h-7 text-black" />
      </button>

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
        accentColor={accentColor} 
      />
    </div>
  );
}