import React, { useEffect, useRef } from 'react';

export const AboutSection = ({ accentColor }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!containerRef.current) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const item = entry.target;

              // Stagger именно для карточек (как в Skills)
              if (item.classList.contains('services-grid')) {
                const cards = item.querySelectorAll('.service-card');
                cards.forEach((card, index) => {
                  setTimeout(() => {
                    card.classList.add('visible');
                  }, index * 100);   // ← задержка между карточками (можно менять)
                });
              } else {
                // Остальные элементы (текст)
                item.classList.add('visible');
              }

              observer.unobserve(item);
            }
          });
        },
        {
          threshold: 0.2,
          rootMargin: "0px 0px -80px 0px"
        }
      );

      const items = containerRef.current.querySelectorAll('.scroll-reveal');
      items.forEach((item) => observer.observe(item));

      containerRef.current._observer = observer;
    }, 500);

    return () => {
      clearTimeout(timeout);
      if (containerRef.current?._observer) {
        containerRef.current._observer.disconnect();
      }
    };
  }, []);

  return (
    <div ref={containerRef}>
      {/* Текст About */}
      <div className="max-w-3xl mb-12 scroll-reveal">
        <p className="text-neutral-300 leading-relaxed text-[15px] mb-6">
Hallo! Ich bin Frontend-Entwickler mit fundierter Erfahrung in der Umsetzung und dem Hosting kommerzieller Projekte. Mein bisheriger Fokus lag auf der Entwicklung komplexer Lösungen auf WordPress-Basis, bei denen ich bereits großen Wert auf Performance-Optimierung und User Experience gelegt habe. Nun erweitere ich mein technisches Spektrum gezielt um moderne Frameworks wie React, um noch leistungsfähigere und skalierbare Web-Applikationen zu entwickeln. Mein Anspruch bleibt: effizienter, wartbarer Code und erstklassige UX.        </p>
        
      </div>

      {/* Grid карточек — stagger анимация */}
      <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="service-card scroll-reveal bg-[#111]/95 border border-neutral-800 rounded-3xl p-6 flex gap-6 hover:border-neutral-700 transition-all duration-300 backdrop-blur-sm">
          <div className="w-28 h-28 bg-gradient-to-br from-orange-400 to-[var(--accent-color)] rounded-3xl flex items-center justify-center flex-shrink-0">
            <span className="text-6xl">💻</span>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-semibold text-white mb-3">Commercial Web Solutions</h3>
            <p className="text-neutral-400 text-[15px] leading-relaxed">
              Entwicklung und Hosting leistungsstarker kommerzieller Webprojekte mit Fokus auf Performance und Skalierbarkeit.
            </p>
          </div>
        </div>

        <div className="service-card scroll-reveal bg-[#111]/95 border border-neutral-800 rounded-3xl p-6 flex gap-6 hover:border-neutral-700 transition-all duration-300 backdrop-blur-sm">
          <div className="w-28 h-28 bg-gradient-to-br from-violet-500 to-[var(--accent-color)] rounded-3xl flex items-center justify-center flex-shrink-0">
            <span className="text-6xl">📟</span>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-semibold text-white mb-3">Frontend Stack</h3>
            <p className="text-neutral-400 text-[15px] leading-relaxed">
             Erstellung interaktiver Interfaces mit JavaScript und React. Mein Ziel: hochperformante Anwendungen jenseits von Standard-CMS.
            </p>
          </div>
        </div>

        <div className="service-card scroll-reveal bg-[#111]/95 border border-neutral-800 rounded-3xl p-6 flex gap-6 hover:border-neutral-700 transition-all duration-300 backdrop-blur-sm">
          <div className="w-28 h-28 bg-gradient-to-br from-cyan-400 to-[var(--accent-color)] rounded-3xl flex items-center justify-center flex-shrink-0">
            <span className="text-6xl">📱</span>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-semibold text-white mb-3">CMS & Architecture</h3>
            <p className="text-neutral-400 text-[15px] leading-relaxed">
              Tiefgreifende Expertise in WordPress-Architektur, Customizing und technischem SEO für komplexe Business-Anforderungen.
            </p>
          </div>
        </div>

        <div className="service-card scroll-reveal bg-[#111]/95 border border-neutral-800 rounded-3xl p-6 flex gap-6 hover:border-neutral-700 transition-all duration-300 backdrop-blur-sm">
          <div className="w-28 h-28 bg-gradient-to-br from-pink-500 to-[var(--accent-color)] rounded-3xl flex items-center justify-center flex-shrink-0">
            <span className="text-6xl">👥</span>
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-xl font-semibold text-white mb-3">Performance & UX</h3>
            <p className="text-neutral-400 text-[15px] leading-relaxed">
              Optimierung der Nutzererfahrung durch schnelle Ladezeiten, sauberen Code und wartbare, benutzerfreundliche Lösungen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};