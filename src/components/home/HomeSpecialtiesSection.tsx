import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { specialties } from '@/data/specialties';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import {
  EDITORIAL_EASE,
  MaskLinesReveal,
  ScrollChapter,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { trackEvent } from '@/lib/analytics';

export const HomeSpecialtiesSection: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeSpecialty = specialties[hoveredIndex] || specialties[0];

  return (
    <ScrollChapter
      ariaLabel="Áreas de atuação da Coelho & Tavares Advocacia"
      className="surface-light relative bg-white py-20 sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        {/* Cabeçalho aberto sem linhas e sem números */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-eyebrow inline-block bg-navy px-3.5 py-1.5 text-[11px] text-gold">
              Áreas de Atuação
            </span>
            <MaskLinesReveal
              as="h2"
              lines={['ESPECIALIDADES DA BANCA.']}
              className="font-editorial mt-4 text-[2.35rem] text-navy sm:text-5xl lg:text-[4.15rem]"
            />
          </div>

          <Link
            to="/areas-de-atuacao"
            className="btn-ct group bg-navy text-gold transition-colors duration-200 hover:bg-gold hover:text-navy"
          >
            <span>Todas as áreas</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Lista interativa sem bordas e sem números + Palco visual sticky */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <StaggerGroup stagger={0.08} className="lg:col-span-7 space-y-2">
            {specialties.map((item, idx) => {
              const isActive = idx === hoveredIndex;
              return (
                <StaggerItem key={item.slug}>
                  <Link
                    to={item.route}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onFocus={() => setHoveredIndex(idx)}
                    onClick={() =>
                      trackEvent('navigate_specialty', {
                        specialty: item.slug,
                        origin: 'home_interactive_ledger',
                      })
                    }
                    className={`group flex items-center justify-between gap-4 px-5 py-5 transition-colors duration-200 ${
                      isActive
                        ? 'bg-gold-soft text-navy'
                        : 'bg-paper/65 text-navy/75 hover:bg-gold-soft hover:text-navy'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3
                          className={`font-editorial text-2xl sm:text-4xl transition-transform duration-300 ${
                            isActive ? 'translate-x-1 text-navy' : 'group-hover:translate-x-1'
                          }`}
                        >
                          {item.name}
                        </h3>
                        {item.featured && (
                          <span className="bg-navy px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold">
                            Principal
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-navy/75 lg:hidden">
                        {item.homeSummary}
                      </p>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center transition-colors duration-200 ${
                        isActive
                          ? 'bg-navy text-gold'
                          : 'bg-white text-navy group-hover:bg-navy group-hover:text-gold'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Palco visual dinâmico no Desktop */}
          <div className="hidden lg:col-span-5 lg:block lg:sticky lg:top-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpecialty.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                className="bg-paper p-7"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <EditorialPicture
                    basePath={activeSpecialty.heroImage}
                    alt={activeSpecialty.heroImageAlt}
                    rawQuality
                    overlay="none"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 scale-[1.02]"
                  />
                  <div className="absolute left-4 top-4">
                    <span className="bg-navy-deep/90 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-gold">
                      {activeSpecialty.shortName}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-editorial text-2xl text-navy">
                    {activeSpecialty.name}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy/80">
                    {activeSpecialty.homeSummary}
                  </p>
                  <div className="mt-6">
                    <Link
                      to={activeSpecialty.route}
                      className="btn-ct group bg-navy text-gold transition-colors duration-200 hover:bg-gold hover:text-navy"
                    >
                      <span>Explorar especialidade</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ScrollChapter>
  );
};
