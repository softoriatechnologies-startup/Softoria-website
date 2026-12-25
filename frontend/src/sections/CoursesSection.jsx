import React from 'react';
import {
  BookOpen,
  FileText,
  Eye,
  Download,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import Reveal from '../components/common/Reveal';

const COURSE_HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: 'Practical Beginner-Friendly Courses',
    description: 'Clear, step-by-step programming lessons built for self-paced learning.',
  },
  {
    icon: FileText,
    title: 'Downloadable Programming PDFs',
    description: 'Cleanly formatted study guides you can read offline on any device.',
  },
  {
    icon: Eye,
    title: 'Course & Sample Previews',
    description: 'Inspect course outlines and approved sample pages before purchasing.',
  },
  {
    icon: Download,
    title: 'Dashboard Re-Downloads',
    description: 'Access and re-download your purchased PDFs anytime from your dashboard.',
  },
];

export default function CoursesSection() {
  return (
    <section
      id="courses"
      aria-labelledby="softoria-courses-heading"
      className="py-16 sm:py-24 bg-gray-50/70 border-t border-gray-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-10 lg:p-12 shadow-premium">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-softoria-gold/10 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Editorial Intro & CTA */}
              <div className="space-y-4 lg:col-span-7">
                <Badge variant="gold" className="gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Softoria Courses</span>
                </Badge>

                <h2
                  id="softoria-courses-heading"
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-softoria-black tracking-tight leading-tight"
                >
                  Practical Programming Courses &amp; Downloadable PDFs
                </h2>

                <p className="max-w-2xl text-sm sm:text-base text-softoria-greyDark leading-relaxed">
                  Explore Softoria Courses—our dedicated learning platform offering practical, beginner-friendly programming courses and downloadable programming PDFs, complete with course previews and anytime dashboard re-downloads.
                </p>

                <div className="pt-2">
                  <a
                    href="https://softoria-courses.web.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-softoria-gold px-7 py-3.5 text-base font-semibold tracking-wide text-softoria-black shadow-gold-sm transition-[transform,box-shadow,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-softoria-goldLight hover:shadow-gold-md active:translate-y-0 motion-reduce:transform-none focus:outline-none focus:ring-2 focus:ring-softoria-gold focus:ring-offset-2 select-none"
                  >
                    <span>Visit Softoria Courses</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Column: Platform Highlights */}
              <div className="lg:col-span-5">
                <Card
                  variant="outline"
                  hoverEffect={false}
                  className="rounded-2xl border-gray-200/90 bg-gray-50/70 p-5 sm:p-6"
                >
                  <p className="mb-4 text-xs font-bold uppercase tracking-wider text-softoria-goldDark">
                    What You Get on Softoria Courses
                  </p>
                  <ul className="space-y-3">
                    {COURSE_HIGHLIGHTS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li
                          key={item.title}
                          className="flex items-start gap-3 rounded-xl border border-gray-200/80 bg-white px-3.5 py-3"
                        >
                          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-softoria-gold/30 bg-softoria-gold/15 text-softoria-goldDark">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-softoria-black leading-snug">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs text-softoria-greyDark leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
