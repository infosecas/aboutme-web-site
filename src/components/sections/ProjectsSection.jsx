import React, { useEffect, useRef, useState, useMemo } from 'react';

export const ProjectsSection = ({ accentColor }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const containerRef = useRef(null);

  // Фильтрация (оптимизировано)
  const projects = useMemo(() => [
    {
      id: 1,
      title: "SLOBODA",
      image: "/img/projects/Sloboda.png",
      fullImage: true,
      bgColor: "#000000",
      tags: ["WordPress", "PHP", "Elementor PRO","JavaScript","CSS","HTML"],
      live: "https://sloboda.kyrylobahlyk.com.de/",
    },
    {
      id: 2,
      title: "FOOD",
      image: "/img/projects/Food.png",
      fullImage: false,
      bgColor: "#ffffff",
      tags: ["WordPress", "CSS","HTML","Elementor"],
      live: "https://food.kyrylobahlyk.com.de/",
    },
    {
      id: 3,
      title: "Praxisanleiter:in",
      image: "/img/projects/GE-BR.png",
      fullImage: false,
      bgColor: "#ffffff",
      tags: ["WordPress", "Commercial","CSS","HTML","Elementor"],
      live: "https://www.ga-bs.de/weiterbildung-zum-zur-praxisanleiterin/",
    },
    {
      id: 4,
      title: "Fachkraft für Leitungsaufgaben",
      image: "/img/projects/GE-BR.png",
      fullImage: false,
      bgColor: "#ffffff",
      tags: ["WordPress", "Commercial","CSS","HTML","Elementor"],
      live: "https://www.ga-bs.de/staatlich-anerkannte-weiterbildung-zur-fachkraft-fuer-leitungsaufgaben-in-der-pflege/",
    },
    {
      id: 5,
      title: "Team Jennifer",
      image: "/img/projects/TeamJenifer.png",
      fullImage: false,
      bgColor: "#ffffff",
      tags: ["WordPress", "SEO","IONOS","Commercial"],
      live: "https://team-jennifer.de/",
    },
    {
      id: 6,
      title: "ARCHÉTYPE",
      image: "/img/projects/ARCHETYPE.png",
      fullImage: false,
      bgColor: "#ffffff",
      tags: ["WordPress","SEO", "Hostinger","Commercial"],
      live: "https://archetype-fragrances.com/",
    },
    // ← НОВЫЙ ПРОЕКТ (id 7)
    {
      id: 7,
      title: "To Do List",
      image: "/img/projects/TodoList.png",   // ← сюда закинь скрин который ты скинул
      fullImage: true,                       // растянуто на весь блок как в SLOBODA
      bgColor: "#f8fafc",
      tags: ["React", "JavaScript", "CSS", "HTML", "Vite", "Learning"],
      live: "https://infosecas.github.io/todo-react-old/",
      github: "https://github.com/infosecas/todo-react-old",
    },
  ], []);

  // Реальная фильтрация
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter(project => 
      project.tags.some(tag => tag.toLowerCase() === activeFilter.toLowerCase())
    );
  }, [activeFilter, projects]);

  // Анимация при скролле (один observer)
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!containerRef.current) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const cards = entry.target.querySelectorAll('.project-card');
              cards.forEach((card, index) => {
                setTimeout(() => {
                  card.classList.add('visible');
                }, index * 80);
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -100px 0px" }
      );

      const items = containerRef.current.querySelectorAll('.scroll-reveal');
      items.forEach(item => observer.observe(item));

      return () => observer.disconnect();
    }, 300);

    return () => clearTimeout(timeout);
  }, [activeFilter]);

  return (
    <div ref={containerRef}>
      {/* Фильтры */}
      <div className="flex flex-wrap gap-2 mb-10 scroll-reveal">
        {['All', 'WordPress', 'PHP', 'SEO', 'React', 'Commercial'].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 text-sm font-medium rounded-3xl transition-all border ${
              activeFilter === filter
                ? 'bg-[#22d3ee] text-black border-[#22d3ee]'
                : 'bg-[#111]/95 border-neutral-700 text-neutral-400 hover:border-neutral-500'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid проектов */}
      <div className="projects-grid scroll-reveal grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="project-card scroll-reveal bg-[#111]/95 border border-neutral-800 rounded-3xl overflow-hidden hover:border-neutral-600 transition-all backdrop-blur-sm flex flex-col h-full"
          >
            <div
              className="h-52 flex items-center justify-center border-b border-neutral-800 overflow-hidden"
              style={{ backgroundColor: project.bgColor }}
            >
              <img
                src={project.image}
                alt={project.title}
                className={`w-full h-full ${project.fullImage ? 'object-cover' : 'object-contain p-8'}`}
              />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-white text-2xl font-semibold mb-4">{project.title}</h3>
              
              <div className="flex flex-wrap gap-1.5 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-neutral-900 text-neutral-400 rounded-3xl"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* ← ДВЕ КНОПКИ: Live + GitHub (только у нового проекта) */}
              <div className="mt-auto flex gap-3">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 border-2 text-sm font-medium rounded-3xl text-center transition-all hover:scale-105"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Live →
                </a>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 border-2 text-sm font-medium rounded-3xl text-center transition-all hover:scale-105"
                    style={{ borderColor: accentColor, color: accentColor }}
                  >
                    GitHub →
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Если после фильтра ничего не найдено */}
      {filteredProjects.length === 0 && (
        <div className="text-center text-neutral-400 py-12">
          Nothing...
        </div>
      )}
    </div>
  );
};