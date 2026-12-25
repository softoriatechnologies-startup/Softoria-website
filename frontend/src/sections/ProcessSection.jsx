import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Award } from 'lucide-react';
import Badge from '../components/common/Badge';
import { COMPANY_CONFIG } from '../config/companyConfig';

const DELIVERABLE_MAP = {
  '01': {
    outcome: 'Project Scope Brief',
    deliverables: ['Stakeholder Requirements Document', 'Scope Boundaries & Deliverables Matrix', 'Initial Feasibility Assessment']
  },
  '02': {
    outcome: 'Architecture Plan & Roadmap',
    deliverables: ['Database Schema & ER Diagrams', 'System Architecture Blueprints', 'Sprint Milestones & Timeline']
  },
  '03': {
    outcome: 'Responsive UI Prototypes',
    deliverables: ['Figma UX Wireframes & Prototypes', 'Brand Color & Component Guide', 'User Flow & Interaction States']
  },
  '04': {
    outcome: 'Modular Code Sprints',
    deliverables: ['Clean Modular Frontend & Backend Logic', 'Documented RESTful Endpoints', 'Continuous Git Code Reviews']
  },
  '05': {
    outcome: 'QA Testing & Sign-Off',
    deliverables: ['Cross-Device Responsive Validation', 'Input Sanitization & Security Scans', 'Performance & Load Testing Sign-Off']
  },
  '06': {
    outcome: 'Production Deployment',
    deliverables: ['Secure Cloud Infrastructure Setup', 'Automated CI/CD Deployment Pipeline', 'SSL & DNS Domain Provisioning']
  },
  '07': {
    outcome: 'Ongoing Maintenance & Support',
    deliverables: ['Proactive Uptime & Health Monitoring', 'Security Patch Management', 'Continuous Performance Optimization']
  }
};

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const mobileScrollerRef = useRef(null);
  const mobileCardRefs = useRef([]);
  const desktopCardRefs = useRef([]);

  const [activeStage, setActiveStage] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 1024;
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const stages = COMPANY_CONFIG.processStages;
  const totalStages = stages.length;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setPrefersReducedMotion(e.matches);
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);

    setPrefersReducedMotion(motionQuery.matches);
    setIsDesktop(window.innerWidth >= 1024);

    motionQuery.addEventListener('change', onMotionChange);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Calculate and update horizontal translation based on vertical scroll through the pinned desktop section
  const handleScroll = useCallback(() => {
    if (prefersReducedMotion || !isDesktop) return;
    if (!sectionRef.current || !trackRef.current || !viewportRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const totalScrollable = sectionRef.current.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    // How far user has scrolled into the section
    const scrolled = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));

    // Calculate maximum horizontal travel distance
    const trackWidth = trackRef.current.scrollWidth;
    const viewportWidth = viewportRef.current.clientWidth;
    const maxTranslate = Math.max(0, trackWidth - viewportWidth + 16);

    setTranslateX(progress * maxTranslate);

    // Synchronize activeStage with whichever card center is closest to the viewport center
    const viewportRect = viewportRef.current.getBoundingClientRect();
    const viewportCenter = viewportRect.left + viewportRect.width / 2;
    let closestIndex = 0;
    let minDistance = Infinity;

    desktopCardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl) return;
      const cardRect = cardEl.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const dist = Math.abs(cardCenter - viewportCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    setActiveStage(closestIndex);
  }, [prefersReducedMotion, isDesktop]);

  useEffect(() => {
    if (prefersReducedMotion || !isDesktop) return;
    let rafId = null;
    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          handleScroll();
        });
      }
    };
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    handleScroll();
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [handleScroll, prefersReducedMotion, isDesktop]);

  // Synchronize activeStage on mobile/tablet horizontal snap scroller
  const handleMobileScroll = useCallback(() => {
    const scroller = mobileScrollerRef.current;
    if (!scroller) return;
    const scrollerRect = scroller.getBoundingClientRect();
    const scrollerCenter = scrollerRect.left + scrollerRect.width / 2;
    let closestIndex = 0;
    let minDistance = Infinity;

    mobileCardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl) return;
      const cardRect = cardEl.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const dist = Math.abs(cardCenter - scrollerCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    setActiveStage(closestIndex);
  }, []);

  // Re-synchronize activeStage whenever viewport crosses the desktop/mobile breakpoint or reduced-motion changes
  useEffect(() => {
    if (prefersReducedMotion) return;
    const rafId = window.requestAnimationFrame(() => {
      if (isDesktop) {
        handleScroll();
      } else {
        setTranslateX(0);
        handleMobileScroll();
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [isDesktop, prefersReducedMotion, handleScroll, handleMobileScroll]);

  const scrollToStage = (index) => {
    const clampedIndex = Math.min(totalStages - 1, Math.max(0, index));
    setActiveStage(clampedIndex);

    if (!isDesktop && mobileCardRefs.current[clampedIndex]) {
      mobileCardRefs.current[clampedIndex].scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest'
      });
      return;
    }

    if (prefersReducedMotion || !sectionRef.current) return;
    const sectionTop = window.scrollY + sectionRef.current.getBoundingClientRect().top;
    const totalScrollable = sectionRef.current.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const ratio = totalStages > 1 ? clampedIndex / (totalStages - 1) : 0;
    window.scrollTo({
      top: sectionTop + ratio * totalScrollable,
      behavior: 'smooth'
    });
  };

  const formattedActive = (activeStage + 1).toString().padStart(2, '0');
  const formattedTotal = totalStages.toString().padStart(2, '0');

  // Reduced-motion accessible static layout: all 7 stages visible without scroll-driven translation
  if (prefersReducedMotion) {
    return (
      <section id="process" className="py-20 sm:py-28 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <Badge variant="gold">Engineering Methodology</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-softoria-black tracking-tight">
              Our 7-Stage Software Development Lifecycle
            </h2>
            <p className="text-base text-softoria-greyDark leading-relaxed">
              A structured, transparent delivery pipeline designed to minimize project risk, maintain velocity, and ensure high code quality from initial concept to launch and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stages.map((stage, index) => {
              const stageDetails = DELIVERABLE_MAP[stage.number] || {
                outcome: 'Milestone Delivery',
                deliverables: ['Scope Review', 'Deliverables Document', 'Sign-Off']
              };
              return (
                <div
                  key={stage.number}
                  className="rounded-3xl p-6 sm:p-7 bg-softoria-bgLight text-softoria-black border border-gray-200/90 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200/70 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl font-mono font-extrabold text-sm bg-softoria-black text-softoria-gold flex items-center justify-center">
                          {stage.number}
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-softoria-greyLight">
                          Phase {index + 1}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-softoria-gold">
                        {stage.number} / {formattedTotal}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-softoria-black mb-2">{stage.title}</h3>
                    <p className="text-sm text-softoria-greyDark leading-relaxed mb-4">{stage.description}</p>
                    <div className="space-y-1.5 pt-3 border-t border-gray-200/60">
                      {stageDetails.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs font-medium text-softoria-greyDark">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-softoria-goldDark" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Mobile & Tablet (< 1024px): Snap-scroll strip so active card is never clipped and indicator stays 100% in sync
  if (!isDesktop) {
    return (
      <section id="process" className="py-16 sm:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Header & Stage Counter */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-gray-100">
            <div className="space-y-2">
              <Badge variant="gold">Engineering Methodology</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-softoria-black tracking-tight">
                Our 7-Stage Software Development Lifecycle
              </h2>
              <p className="text-sm text-softoria-greyDark leading-relaxed">
                A structured, transparent delivery pipeline designed to minimize project risk, maintain velocity, and ensure high code quality from initial concept to launch and beyond.
              </p>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              <div className="font-mono text-xs font-semibold tracking-wider text-softoria-greyLight bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200 shadow-2xs select-none flex items-center gap-1.5">
                <span className="text-[10px] uppercase font-bold text-softoria-gold">STAGE</span>
                <span className="text-softoria-black font-extrabold text-sm">{formattedActive}</span>
                <span className="text-gray-300">/</span>
                <span>{formattedTotal}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToStage(activeStage - 1)}
                  disabled={activeStage === 0}
                  aria-label="Previous lifecycle stage"
                  className="p-2 rounded-full border border-gray-200 bg-white text-softoria-black hover:border-softoria-gold disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToStage(activeStage + 1)}
                  disabled={activeStage === totalStages - 1}
                  aria-label="Next lifecycle stage"
                  className="p-2 rounded-full border border-gray-200 bg-white text-softoria-black hover:border-softoria-gold disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Stage Quick-Select Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {stages.map((s, idx) => (
              <button
                key={s.number}
                type="button"
                onClick={() => scrollToStage(idx)}
                aria-label={`View stage ${s.number}: ${s.title}`}
                className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold shrink-0 transition-all duration-200 cursor-pointer ${
                  idx === activeStage
                    ? 'bg-softoria-black text-softoria-gold shadow-2xs'
                    : 'bg-gray-100 text-softoria-greyDark hover:bg-gray-200/80'
                }`}
              >
                {s.number}
              </button>
            ))}
          </div>

          {/* Horizontal Snap Scroller */}
          <div
            ref={mobileScrollerRef}
            onScroll={() => {
              window.requestAnimationFrame(handleMobileScroll);
            }}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scroll-smooth"
          >
            {stages.map((stage, index) => {
              const isActive = index === activeStage;
              const isLast = index === totalStages - 1;
              const stageDetails = DELIVERABLE_MAP[stage.number] || {
                outcome: 'Milestone Delivery',
                deliverables: ['Scope Review', 'Deliverables Document', 'Sign-Off']
              };

              return (
                <div
                  key={stage.number}
                  ref={(el) => {
                    mobileCardRefs.current[index] = el;
                  }}
                  className={`w-[calc(100vw-2rem)] sm:w-[400px] snap-center shrink-0 rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300 ${
                    isActive
                      ? 'bg-softoria-black text-white border-2 border-softoria-gold shadow-gold-md'
                      : 'bg-softoria-bgLight text-softoria-black border border-gray-200/90 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between pb-4 border-b border-gray-200/40 mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-2xl font-mono font-extrabold text-sm flex items-center justify-center ${
                          isActive
                            ? 'bg-softoria-gold text-softoria-black'
                            : 'bg-white text-softoria-black border border-gray-200'
                        }`}>
                          {stage.number}
                        </div>
                        <div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                            isActive ? 'text-softoria-gold' : 'text-softoria-greyLight'
                          }`}>
                            Phase {index + 1}
                          </span>
                          <span className={`text-xs font-bold ${
                            isActive ? 'text-white' : 'text-softoria-black'
                          }`}>
                            {stage.title}
                          </span>
                        </div>
                      </div>

                      {isLast ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-softoria-gold/20 text-softoria-gold border border-softoria-gold/40 text-[10px] font-mono font-bold tracking-wider">
                          <Award className="w-3 h-3 text-softoria-gold" />
                          <span>FINAL PHASE</span>
                        </span>
                      ) : isActive ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-softoria-gold text-softoria-black text-[10px] font-mono font-bold tracking-wider">
                          <span>ACTIVE</span>
                          <ArrowRight className="w-3 h-3 text-softoria-black" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-200/70 text-gray-500 text-[10px] font-mono font-medium">
                          Stage {stage.number}
                        </span>
                      )}
                    </div>

                    <h3 className={`text-xl font-extrabold tracking-tight mb-2 ${
                      isActive ? 'text-white' : 'text-softoria-black'
                    }`}>
                      {stage.title}
                    </h3>

                    <p className={`text-sm leading-relaxed mb-4 ${
                      isActive ? 'text-gray-300' : 'text-softoria-greyDark'
                    }`}>
                      {stage.description}
                    </p>

                    <div className="space-y-2 mb-4 pt-3 border-t border-gray-200/30">
                      <div className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${
                        isActive ? 'text-softoria-gold' : 'text-softoria-greyLight'
                      }`}>
                        Key Sprint Deliverables:
                      </div>
                      {stageDetails.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className={`flex items-start gap-2 text-xs font-medium ${
                          isActive ? 'text-gray-200' : 'text-softoria-greyDark'
                        }`}>
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isActive ? 'text-softoria-gold' : 'text-softoria-goldDark'
                          }`} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-200/30 flex items-center justify-between text-xs mt-auto">
                    <div className="flex items-center gap-1.5 min-w-0 mr-2">
                      <span className={`text-[10px] font-semibold shrink-0 ${
                        isActive ? 'text-gray-400' : 'text-softoria-greyLight'
                      }`}>
                        Outcome:
                      </span>
                      <span className={`font-bold text-xs truncate ${
                        isActive ? 'text-softoria-gold' : 'text-softoria-black'
                      }`}>
                        {stageDetails.outcome}
                      </span>
                    </div>
                    <span className="font-mono text-softoria-gold font-extrabold text-xs shrink-0">
                      {stage.number}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div className="flex items-center justify-center">
            <div className="w-44 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-softoria-gold transition-all duration-200 ease-out"
                style={{ width: `${((activeStage + 1) / totalStages) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      id="process" 
      ref={sectionRef} 
      className="relative bg-white"
      style={{ height: `${totalStages * 42}vh` }} // ~294vh natural vertical scroll track
    >
      {/* Sticky Pinned Viewport Container with safe clearance for fixed navbar */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden border-b border-gray-200 z-10 pt-24 pb-5 sm:pt-24 sm:pb-8 lg:pt-28 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-between h-full max-h-[740px]">
          
          {/* Section Header with Stage Indicator */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0 pb-3 sm:pb-4 border-b border-gray-100">
            <div className="max-w-2xl space-y-1.5">
              <Badge variant="gold">Engineering Methodology</Badge>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-softoria-black tracking-tight">
                Our 7-Stage Software Development Lifecycle
              </h2>
              <p className="text-xs sm:text-sm text-softoria-greyDark leading-relaxed font-normal hidden sm:block">
                A structured, transparent delivery pipeline designed to minimize project risk, maintain velocity, and ensure high code quality from initial concept to launch and beyond.
              </p>
            </div>

            {/* Interactive Stage Counter & Quick Pills */}
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto flex-wrap">
              <div className="hidden md:flex items-center gap-1 bg-gray-100/80 p-1 rounded-full border border-gray-200/70">
                {stages.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => scrollToStage(idx)}
                    aria-label={`Jump to stage ${s.number}: ${s.title}`}
                    className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-bold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-softoria-gold ${
                      idx === activeStage
                        ? 'bg-softoria-black text-softoria-gold shadow-2xs'
                        : 'text-softoria-greyLight hover:text-softoria-black hover:bg-white'
                    }`}
                  >
                    {s.number}
                  </button>
                ))}
              </div>
              <div className="font-mono text-xs font-semibold tracking-wider text-softoria-greyLight bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200 shadow-2xs select-none flex items-center gap-1.5">
                <span className="text-[10px] uppercase font-bold text-softoria-gold">STAGE</span>
                <span className="text-softoria-black font-extrabold text-sm">{formattedActive}</span>
                <span className="text-gray-300">/</span>
                <span>{formattedTotal}</span>
              </div>
            </div>
          </div>

          {/* Horizontally Progressing Stages Track (Controlled by Natural Page Scroll) */}
          <div 
            ref={viewportRef}
            className="w-full overflow-hidden flex-1 flex items-center my-auto min-h-0 py-3 sm:py-4"
          >
            <div
              ref={trackRef}
              className="flex gap-5 sm:gap-6 will-change-transform"
              style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
            >
              {stages.map((stage, index) => {
                const isActive = index === activeStage;
                const isLast = index === totalStages - 1;
                const stageDetails = DELIVERABLE_MAP[stage.number] || {
                  outcome: 'Milestone Delivery',
                  deliverables: ['Scope Review', 'Deliverables Document', 'Sign-Off']
                };

                return (
                  <div
                    key={stage.number}
                    ref={(el) => {
                      desktopCardRefs.current[index] = el;
                    }}
                    className={`w-[84vw] sm:w-[380px] lg:w-[420px] shrink-0 rounded-3xl p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 ${
                      isActive
                        ? 'bg-softoria-black text-white border-2 border-softoria-gold shadow-gold-md scale-102 ring-1 ring-softoria-gold/30'
                        : 'bg-softoria-bgLight text-softoria-black border border-gray-200/90 shadow-sm opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div>
                      {/* Top Bar with Number & Phase Indicator */}
                      <div className="flex items-start justify-between pb-4 border-b border-gray-200/40 mb-4 sm:mb-5">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl font-mono font-extrabold text-sm sm:text-base flex items-center justify-center shadow-2xs ${
                            isActive
                              ? 'bg-softoria-gold text-softoria-black'
                              : 'bg-white text-softoria-black border border-gray-200'
                          }`}>
                            {stage.number}
                          </div>
                          <div>
                            <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-wider block ${
                              isActive ? 'text-softoria-gold' : 'text-softoria-greyLight'
                            }`}>
                              Phase {index + 1}
                            </span>
                            <span className={`text-xs font-bold ${
                              isActive ? 'text-white' : 'text-softoria-black'
                            }`}>
                              {stage.title}
                            </span>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div>
                          {isLast ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-softoria-gold/20 text-softoria-gold border border-softoria-gold/40 text-[10px] font-mono font-bold tracking-wider">
                              <Award className="w-3 h-3 text-softoria-gold" />
                              <span>FINAL PHASE</span>
                            </span>
                          ) : isActive ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-softoria-gold text-softoria-black text-[10px] font-mono font-bold tracking-wider">
                              <span>ACTIVE</span>
                              <ArrowRight className="w-3 h-3 text-softoria-black" />
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-200/70 text-gray-500 text-[10px] font-mono font-medium">
                              Stage {stage.number}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Stage Heading & Description */}
                      <h3 className={`text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight mb-2 ${
                        isActive ? 'text-white' : 'text-softoria-black'
                      }`}>
                        {stage.title}
                      </h3>
                      
                      <p className={`text-xs sm:text-sm leading-relaxed font-normal mb-4 sm:mb-5 ${
                        isActive ? 'text-gray-300' : 'text-softoria-greyDark'
                      }`}>
                        {stage.description}
                      </p>

                      {/* Key Sprint Deliverables */}
                      <div className="space-y-1.5 sm:space-y-2 mb-4 pt-3 border-t border-gray-200/30">
                        <div className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${
                          isActive ? 'text-softoria-gold' : 'text-softoria-greyLight'
                        }`}>
                          Key Sprint Deliverables:
                        </div>
                        {stageDetails.deliverables.map((item, dIdx) => (
                          <div key={dIdx} className={`flex items-start gap-2 text-xs font-medium ${
                            isActive ? 'text-gray-200' : 'text-softoria-greyDark'
                          }`}>
                            <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isActive ? 'text-softoria-gold' : 'text-softoria-goldDark'
                            }`} />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Grounded Deliverable Tag */}
                    <div className="pt-3 border-t border-gray-200/30 flex items-center justify-between text-xs mt-auto">
                      <div className="flex items-center gap-1.5 truncate mr-2">
                        <span className={`text-[10px] font-semibold ${
                          isActive ? 'text-gray-400' : 'text-softoria-greyLight'
                        }`}>
                          Outcome:
                        </span>
                        <span className={`font-bold text-xs truncate ${
                          isActive ? 'text-softoria-gold' : 'text-softoria-black'
                        }`}>
                          {stageDetails.outcome}
                        </span>
                      </div>
                      <span className="font-mono text-softoria-gold font-extrabold text-xs shrink-0">
                        {stage.number}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Progress Track tied to horizontal scroll progress */}
          <div className="pt-2 shrink-0 flex items-center justify-center">
            <div className="w-36 sm:w-56 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-softoria-gold transition-all duration-150 ease-out"
                style={{ width: `${((activeStage + 1) / totalStages) * 100}%` }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
