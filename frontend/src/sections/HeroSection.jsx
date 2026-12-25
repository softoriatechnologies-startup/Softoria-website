import React from 'react';
import { ArrowRight, CheckCircle2, Code2 } from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { COMPANY_CONFIG } from '../config/companyConfig';

export default function HeroSection({ onStartProject, onExploreServices }) {
  return (
    <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 overflow-hidden bg-gradient-to-b from-gray-50/90 via-white to-white">
      {/* Subtle geometric dot background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#0B0B0B 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Restrained gold ambient glow */}
      <div className="absolute -top-12 right-0 w-[28rem] h-[28rem] bg-softoria-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-softoria-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Headlines & Call to Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-7 text-left animate-fade-up">
            
            {/* Brand Eyebrow Tag */}
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <Badge variant="gold">
                Corporate Software Engineering
              </Badge>
              <span className="text-xs font-semibold tracking-wider text-softoria-greyLight uppercase">
                {COMPANY_CONFIG.tagline}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-softoria-black tracking-[-0.025em] leading-[1.08]">
              Engineering Digital Solutions That Help{' '}
              <span className="bg-gradient-to-r from-softoria-black via-softoria-goldDark to-softoria-gold bg-clip-text text-transparent">
                Businesses Grow.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg lg:text-[1.125rem] text-softoria-greyDark leading-relaxed max-w-2xl font-normal">
              At Softoria Technologies, we design and build bespoke software systems and modern web applications that streamline business workflows, improve operational clarity, and support sustainable digital growth.
            </p>

            {/* CTAs */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={onStartProject}
                icon={ArrowRight}
                iconPosition="right"
                className="shadow-gold-sm hover:shadow-gold-md"
              >
                Start a Project
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={onExploreServices}
              >
                Explore Our Services
              </Button>
            </div>

            {/* Verifiable Trust Information Strip */}
            <div className="pt-6 border-t border-gray-200/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-softoria-greyDark">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-softoria-gold shrink-0" />
                <span>Custom-Built Solutions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-softoria-gold shrink-0" />
                <span>Modern Tech Stack</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-softoria-gold shrink-0" />
                <span>Responsive Development</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-softoria-gold shrink-0" />
                <span>Business-Focused</span>
              </div>
            </div>
          </div>

          {/* Right Column: Enterprise Software Dashboard Visual (5 cols) */}
          <div className="lg:col-span-5 relative animate-fade-up" style={{ animationDelay: '100ms' }}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Premium image container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-softoria-greyMedium/50 bg-softoria-dark group">
                <img
                  src="/assets/hero/enterprise-software-dashboard.jpg"
                  alt="Softoria Technologies Enterprise Software Application Dashboard"
                  className="w-full h-auto aspect-[16/10] object-cover rounded-3xl transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                  loading="eager"
                />

                {/* Subtle soft gradient overlay on bottom to anchor with brand */}
                <div className="absolute inset-0 bg-gradient-to-t from-softoria-black/30 via-transparent to-transparent pointer-events-none rounded-3xl" />
              </div>

              {/* Floating accent badge */}
              <div className="absolute -bottom-5 -left-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:flex items-center gap-3 z-10 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none">
                <div className="w-10 h-10 rounded-xl bg-softoria-gold/15 flex items-center justify-center text-softoria-gold font-bold">
                  <Code2 className="w-5 h-5 text-softoria-gold" />
                </div>
                <div>
                  <div className="text-xs font-bold text-softoria-black">Enterprise Solutions</div>
                  <div className="text-[11px] text-softoria-greyLight">Tailored Architecture</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
