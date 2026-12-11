import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { priorityDemands } from '@/data/specialties';
import {
  EDITORIAL_EASE,
  MaskLinesReveal,
  ScrollChapter,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';
import { trackEvent } from '@/lib/analytics';

export const HomePriorityDemandsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const { openAttendance } = useAttendanceModal();

  const activeDemand = priorityDemands[activeIndex] || priorityDemands[0];

  return (
    <ScrollChapter
      id="demandas-principais"
      ariaLabel="Situações mais atendidas pelo escritório"
      className="relative overflow-hidden bg-trama-navy py-20 text-white sm:py-28 lg:py-36"
    >
      <div className="editorial-container relative z-10">
        {/* Cabeçalho enxuto sem linhas e sem números */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-eyebrow inline-block bg-navy-deep px-3.5 py-1.5 text-[11px] text-gold">
              Foco no Trabalhador e no Segurado
            </span>
            <MaskLinesReveal
              as="h2"
              lines={['SITUAÇÕES EM DESTAQUE.']}
              className="font-editorial mt-4 text-[2.35rem] text-white sm:text-5xl lg:text-[4.1rem]"
            />
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-white/75">
            Selecione um tema abaixo para ver como atuamos ou acesse a orientação completa de cada
            caso.
          </p>
        </div>

        {/* Seletor interativo quadrado com indicador deslizante (zero bordas, zero números) */}
        <StaggerGroup
          stagger={0.09}
          className="mt-10 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3"
        >
          {priorityDemands.map((demand, idx) => {
            const isActive = idx === activeIndex;
            return (
              <StaggerItem key={demand.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="group relative flex h-[52px] w-full items-center justify-between bg-navy-deep/85 px-5 text-left transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="priorityDemandActiveSquare"
                      transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                      className="pointer-events-none absolute inset-0 bg-gold"
                    />
                  )}
                  <span
                    className={`relative z-10 text-xs font-extrabold uppercase tracking-[0.13em] transition-colors ${
                      isActive ? 'text-navy' : 'text-white/80 group-hover:text-white'
                    }`}
                  >
                    {demand.shortLabel}
                  </span>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Palco ativo: exibe um caso por vez sem card pesado, sem números e com botões quadrados padrão */}
        <div className="mt-12 min-h-[260px] bg-navy-deep/65 p-7 sm:mt-14 sm:p-11">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDemand.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14"
            >
              <div className="lg:col-span-6">
                <span className="font-eyebrow text-[11px] text-gold">
                  {activeDemand.specialtyName}
                </span>
                <h3 className="font-editorial mt-2 text-3xl text-white sm:text-5xl">
                  {activeDemand.title}
                </h3>
                <p className="mt-5 text-lg font-semibold leading-snug text-gold/95 sm:text-xl">
                  “{activeDemand.clientQuestion}”
                </p>
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-[1.05rem]">
                  {activeDemand.description}
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('interact_unit', {
                        action: 'click_priority_demand',
                        demand: activeDemand.id,
                      });
                      openAttendance({
                        areaSlug: activeDemand.specialtySlug,
                        topic: activeDemand.shortLabel,
                        source: `home_priority_${activeDemand.id}`,
                      });
                    }}
                    className="btn-ct group bg-gold text-navy transition-colors duration-200 hover:bg-white"
                  >
                    <span>Tirar dúvida do caso</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>

                  <Link
                    to={activeDemand.articleRoute}
                    className="btn-ct group bg-navy-mid text-white transition-colors duration-200 hover:bg-white hover:text-navy"
                  >
                    <span>Explicação completa</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-gold group-hover:text-navy" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </ScrollChapter>
  );
};
