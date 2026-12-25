import React, { useState } from 'react';
import { ExternalLink, ArrowRight, Building2, ShieldAlert, UtensilsCrossed } from 'lucide-react';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Reveal from '../components/common/Reveal';
import ProjectModal from '../components/portfolio/ProjectModal';
import { COMPANY_CONFIG } from '../config/companyConfig';

export default function ProjectsSection({ onStartProject }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectIcons = {
    'construction-management': Building2,
    'upi-fraud-detection': ShieldAlert,
    'mini-food-ordering': UtensilsCrossed
  };

  return (
    <section id="work" className="py-20 sm:py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Left Column: Sticky Details Panel (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <Reveal className="space-y-4">
              <Badge variant="gold">Proven Solutions</Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-softoria-black tracking-tight leading-[1.12]">
                Featured Engineering Projects
              </h2>
              <p className="text-base sm:text-lg text-softoria-greyDark leading-relaxed">
                Real software systems engineered for client workflow automation, payment security, and digital commerce.
              </p>
            </Reveal>

            {/* Quick Project Index */}
            <div className="space-y-2.5 pt-2">
              {COMPANY_CONFIG.projects.map((project, idx) => {
                const formattedIndex = (idx + 1).toString().padStart(2, '0');
                return (
                  <a
                    key={project.id}
                    href={`#project-${project.id}`}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-gray-50/80 border border-gray-200/70 hover:border-softoria-gold/60 hover:bg-white transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs font-bold text-softoria-gold shrink-0">
                        {formattedIndex}
                      </span>
                      <span className="text-sm font-semibold text-softoria-black truncate group-hover:text-softoria-goldDark transition-colors">
                        {project.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-softoria-gold group-hover:translate-x-0.5 transition-all shrink-0" />
                  </a>
                );
              })}
            </div>

            {onStartProject && (
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onStartProject()}
                  icon={ArrowRight}
                  iconPosition="right"
                  className="shadow-gold-sm hover:shadow-gold-md"
                >
                  Start a Similar Project
                </Button>
              </div>
            )}
          </div>

          {/* Right Column: Scrolling Project Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {COMPANY_CONFIG.projects.map((project, idx) => {
              const IconComponent = projectIcons[project.id] || Building2;
              const formattedIndex = (idx + 1).toString().padStart(2, '0');

              return (
                <Reveal
                  key={project.id}
                  delay={idx * 80}
                  className="scroll-mt-28"
                >
                  <article
                    id={`project-${project.id}`}
                    className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-200/90 shadow-sm hover:border-softoria-gold/70 hover:shadow-gold-md hover:-translate-y-1 motion-reduce:hover:translate-y-0 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Visual Category Banner Header */}
                      <div className="h-44 sm:h-48 rounded-2xl bg-gradient-to-br from-softoria-black via-softoria-dark to-softoria-greyDark p-5 sm:p-6 flex flex-col justify-between text-white mb-6 relative overflow-hidden">
                        <div className="flex items-center justify-between z-10">
                          <Badge variant="gold" size="sm">{project.badge}</Badge>
                          <div className="w-10 h-10 rounded-xl bg-softoria-gold/15 flex items-center justify-center text-softoria-gold">
                            <IconComponent className="w-5 h-5" />
                          </div>
                        </div>

                        <div className="z-10 flex items-end justify-between gap-4">
                          <div>
                            <div className="text-xs text-softoria-gold font-mono uppercase tracking-wider mb-1">
                              Case Study {formattedIndex}
                            </div>
                            <h4 className="text-lg font-bold text-white line-clamp-1">
                              {project.title}
                            </h4>
                          </div>
                          <span className="font-mono text-2xl font-extrabold text-white/20 group-hover:text-softoria-gold/40 transition-colors">
                            {formattedIndex}
                          </span>
                        </div>

                        {/* Background pattern */}
                        <div className="absolute inset-0 bg-radial-gradient opacity-10 pointer-events-none" />
                      </div>

                      {/* Title & Description */}
                      <h3 className="text-xl sm:text-2xl font-bold text-softoria-black mb-2.5 group-hover:text-softoria-goldDark transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-softoria-greyDark leading-relaxed mb-5">
                        {project.description}
                      </p>

                      {/* Tech stack tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gray-100 text-softoria-greyDark rounded-full text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="px-3 py-1 bg-gray-50 text-gray-500 rounded-full text-xs font-medium">
                            +{project.technologies.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Action Buttons */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-softoria-black text-white hover:bg-softoria-gold hover:text-softoria-black text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="p-2.5 text-gray-400 hover:text-softoria-black hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                        aria-label={`View ${project.title} links`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        onEnquireAboutProject={(title) => {
          setSelectedProject(null);
          if (onStartProject) onStartProject(title);
        }}
      />
    </section>
  );
}

