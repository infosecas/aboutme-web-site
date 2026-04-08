import React, { useEffect, useRef } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

export const ResumeSection = ({ accentColor }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!containerRef.current) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              console.log('✅ ResumeSection в поле зрения — запускаем анимацию');

              const items = entry.target.querySelectorAll('.scroll-reveal');

              items.forEach((item, index) => {
                // Специально для скиллов — более плотный stagger
                if (item.classList.contains('skill-item')) {
                  setTimeout(() => {
                    item.classList.add('visible');
                  }, index * 70);
                } else {
                  // Для всех остальных элементов
                  setTimeout(() => {
                    item.classList.add('visible');
                  }, index * 100);
                }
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

      observer.observe(containerRef.current);
      containerRef.current._observer = observer;
    }, 500);

    return () => {
      clearTimeout(timeout);
      if (containerRef.current?._observer) {
        containerRef.current._observer.disconnect();
      }
    };
  }, []);

  const skills = [
    { name: 'HTML', icon: 'HTML.png' },
    { name: 'CSS', icon: 'CSS.png' },
    { name: 'JavaScript', icon: 'JS.png' },
    { name: 'React', icon: 'React.png' },
    { name: 'Tailwind', icon: 'Tailwind_CSS.png' },
    { name: 'Vite', icon: 'Vite.png' },
    { name: 'WordPress', icon: 'WP.png' },
    { name: 'PHP', icon: 'PHP.png' },
    { name: 'MySQL', icon: 'MySQL.png' },
    { name: 'Elementor', icon: 'Elementor.png' },
    { name: 'Figma', icon: 'Figma.png' },
    { name: 'Canva', icon: 'Canva.png' },
  ];

  return (
    <div ref={containerRef} className="space-y-16">
      {/* ==================== EXPERIENCE ==================== */}
      <div>
        <h2 className="scroll-reveal text-xl font-semibold flex items-center gap-2 mb-6" style={{ color: accentColor }}>
          <Briefcase className="w-5 h-5" style={{ color: accentColor }} />
          Berufserfahrung
        </h2>

        <div className="mb-12 scroll-reveal">
          <div className="flex items-baseline gap-3 mb-2">
            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
            <h3 className="text-white font-semibold text-xl">Freiwilliges Praktikum</h3>
          </div>
          <p className="text-base mb-3" style={{ color: accentColor }}>
            Sichtbar-Concepts (3 Monate)
          </p>
          <ul className="text-neutral-300 text-[15px] space-y-2 pl-6">
            {[
              "Planung und Durchführung von Website-Migrationen zwischen Hosting-Umgebungen (Datensicherung, DNS-Konfiguration).",
              "Server-Management und Optimierung der Hosting-Strukturen für Performance und Stabilität.",
              "Technische Umsetzung von Webseiten und Landingpages mit WordPress.",
              "Erstellung von responsiven Layouts mit modernen Pagebuildern.",
              "Optimierung von Nutzerführung und Seitenstruktur nach UI/UX-Prinzipien.",
              "Pflege und Weiterentwicklung bestehender Webinhalte.",
              "Vertiefung von Kenntnissen in PHP-Programmierung, Plugin-Strukturen и Sicherheitsstandards."
            ].map((text, i) => (
              <li key={i} className="scroll-reveal relative before:absolute before:-left-4 before:content-['•'] before:text-neutral-400">
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="scroll-reveal">
          <div className="flex items-baseline gap-3 mb-2">
            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
            <h3 className="text-white font-semibold text-xl">Praktische Ausbildung im Betrieb</h3>
          </div>
          <p className="text-base mb-3" style={{ color: accentColor }}>
            Rout4Designs (1 Monat)
          </p>
          <ul className="text-neutral-300 text-[15px] space-y-2 pl-6">
            {[
              "Webentwicklung mit WordPress и Elementor.",
              "Unterstützung beim Design und Layout von Webseiten."
            ].map((text, i) => (
              <li key={i} className="scroll-reveal relative before:absolute before:-left-4 before:content-['•'] before:text-neutral-400">
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ==================== EDUCATION (Bildungsweg) ==================== */}
      <div>
        <h2 className="scroll-reveal text-xl font-semibold flex items-center gap-2 mb-6" style={{ color: accentColor }}>
          <GraduationCap className="w-5 h-5" style={{ color: accentColor }} />
          Bildungsweg
        </h2>

        <div className="space-y-8">
          <div className="scroll-reveal">
            <div className="flex items-baseline gap-3 mb-1">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
              <h3 className="text-white font-semibold text-lg">BBS II Celle - BFTI24A</h3>
            </div>
            <p className="text-base" style={{ color: accentColor }}>
              Computertechnologien (08/2024 - 04/2026)
            </p>
          </div>

          <div className="scroll-reveal">
            <div className="flex items-baseline gap-3 mb-1">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
              <h3 className="text-white font-semibold text-lg">BBS II Celle - BESI23B</h3>
            </div>
            <p className="text-base" style={{ color: accentColor }}>
              Integrationsklasse (08/2023 - 06/2024)
            </p>
          </div>

          <div className="scroll-reveal">
            <div className="flex items-baseline gap-3 mb-1">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
              <h3 className="text-white font-semibold text-lg">Anne-Frank-Oberschule Bergen</h3>
            </div>
            <p className="text-base" style={{ color: accentColor }}>
              Realschulabschluss (05/2022 - 07/2023)
            </p>
          </div>

          <div className="scroll-reveal">
            <div className="flex items-baseline gap-3 mb-1">
              <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
              <h3 className="text-white font-semibold text-lg">Allgemeinbildende Schule Nr. 22 (Cherkasy)</h3>
            </div>
            <p className="text-base" style={{ color: accentColor }}>
              Klassen I - III (09/2012 - 08/2024)
            </p>
          </div>
        </div>
      </div>

      {/* ==================== SKILLS ==================== */}
      <div className="scroll-reveal skills-container">
        <h2 className="scroll-reveal text-xl font-semibold flex items-center gap-2 mb-6" style={{ color: accentColor }}>
          <span className="text-3xl leading-none">⟨ ⟩</span>
          Tech Stack
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-item scroll-reveal bg-[#111]/95 border border-neutral-700 hover:border-neutral-500 rounded-3xl p-5 text-center hover:scale-105 transition-all"
            >
              <div className="flex justify-center mb-3 transition-transform hover:rotate-12">
                <img
                  src={`/img/skills/${skill.icon}`}
                  alt={skill.name}
                  className="w-12 h-12 object-contain"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=?'; }}
                />
              </div>
              <p className="text-sm font-medium text-neutral-200">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};