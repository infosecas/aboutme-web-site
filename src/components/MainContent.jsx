import React, { useEffect, useRef } from 'react';
import { Briefcase, User } from 'lucide-react';

import { ResumeSection } from './sections/ResumeSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';

export const MainContent = ({ activeTab, setActiveTab, accentColor }) => {
  const mainRef = useRef(null);

  // Один общий observer на всю главную область
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.scroll-reveal');
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add('visible');
              }, index * 70); // красивая задержка между всеми блоками
            });
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -100px 0px"
      }
    );

    if (mainRef.current) {
      observer.observe(mainRef.current);
    }

    return () => observer.disconnect();
  }, [activeTab]); // перезапускается при смене вкладки

  const tabs = ['About', 'Resume', 'Projects'];

  return (
    <main 
      ref={mainRef}
      className="flex-1 bg-[#0d0d0d]/95 border border-neutral-800 rounded-3xl p-8 md:p-10 relative z-10 flex flex-col overflow-hidden backdrop-blur-xl"
    >
      {/* Top navigation pills */}
      <div className="flex justify-end mb-8 border-b border-neutral-800 pb-6">
        <nav className="flex bg-[#111]/95 border border-neutral-700 rounded-3xl px-2 py-1 shadow-inner backdrop-blur-md">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 text-sm font-medium rounded-3xl transition-all ${
                activeTab === tab
                  ? 'bg-neutral-800 text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-white mb-8 flex items-center gap-3 scroll-reveal">
        {activeTab === 'Resume' && <Briefcase className="w-8 h-8" style={{ color: accentColor }} />}
        {activeTab === 'About' && <User className="w-8 h-8" style={{ color: accentColor }} />}
        {activeTab === 'About' ? 'About Me' : activeTab}
      </h1>

      {/* Контент с анимацией */}
      <div className="flex-1">
        {activeTab === 'Resume' && <ResumeSection accentColor={accentColor} />}
        {activeTab === 'About' && <AboutSection accentColor={accentColor} />}
        {activeTab === 'Projects' && <ProjectsSection accentColor={accentColor} />}
      </div>
    </main>
  );
};