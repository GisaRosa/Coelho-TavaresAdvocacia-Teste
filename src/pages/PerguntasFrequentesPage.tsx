import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { specialties, type SpecialtyFAQ } from '@/data/specialties';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import {
  EDITORIAL_EASE,
  MaskLinesReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';

interface FaqCategoryGroup {
  id: string;
  label: string;
  specialtySlug: string;
  route: string;
  items: SpecialtyFAQ[];
}

function buildFaqGroups(): FaqCategoryGroup[] {
  const bySlug = (slug: string) => specialties.find((s) => s.slug === slug);
  const prev = bySlug('direito-previdenciario');
  const trab = bySlug('direito-trabalhista');
  const fam = bySlug('familia-e-sucessoes');
  const cons = bySlug('direito-do-consumidor');
  const civ = bySlug('direito-civil');
  const emp = bySlug('direito-empresarial');

  const groups: FaqCategoryGroup[] = [];

  if (prev) {
    groups.push({
      id: 'previdenciario',
      label: 'Direito Previdenciário',
      specialtySlug: prev.slug,
      route: prev.route,
      items: prev.faqs,
    });
  }
  if (trab) {
    groups.push({
      id: 'trabalhista',
      label: 'Direito Trabalhista',
      specialtySlug: trab.slug,
      route: trab.route,
      items: trab.faqs,
    });
  }
  if (fam) {
    groups.push({
      id: 'familia-sucessoes',
      label: 'Família e Sucessões',
      specialtySlug: fam.slug,
      route: fam.route,
      items: fam.faqs,
    });
  }
  if (cons) {
    groups.push({
      id: 'consumidor',
      label: 'Direito do Consumidor',
      specialtySlug: cons.slug,
      route: cons.route,
      items: cons.faqs,
    });
  }
  if (civ) {
    groups.push({
      id: 'civil',
      label: 'Direito Civil',
      specialtySlug: civ.slug,
      route: civ.route,
      items: civ.faqs,
    });
  }
  if (emp) {
    groups.push({
      id: 'empresarial',
      label: 'Direito Empresarial',
      specialtySlug: emp.slug,
      route: emp.route,
      items: emp.faqs,
    });
  }

  return groups;
}

const faqGroups = buildFaqGroups();

export const PerguntasFrequentesPage: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>(faqGroups[0]?.id || 'previdenciario');
  const { openAttendance } = useAttendanceModal();
  const breadcrumbs = [{ label: 'Perguntas Frequentes' }];

  const activeGroup = faqGroups.find((g) => g.id === activeGroupId) || faqGroups[0];

  return (
    <>
      <SEOHead
        title="Perguntas Frequentes por Área Jurídica | Coelho & Tavares Advocacia"
        description="Esclarecimentos jurídicos informativos da Coelho & Tavares Advocacia sobre Direito Previdenciário (Salário-Maternidade, Auxílio-Acidente, BPC/LOAS), Trabalhista, Família, Consumidor, Cível e Empresarial."
        canonicalPath="/perguntas-frequentes"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-trama-navy pt-32 pb-20 text-white lg:pt-44 lg:pb-24">
        <div className="editorial-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <span className="font-eyebrow text-gold">Central de Esclarecimentos • Coelho &amp; Tavares</span>
          <MaskLinesReveal
            as="h1"
            immediate
            lines={[
              'DÚVIDAS FREQUENTES',
              <span key="l2" className="text-gold">
                ORGANIZADAS POR ESPECIALIDADE.
              </span>,
            ]}
            className="font-editorial mt-4 max-w-4xl text-[2.3rem] text-white sm:text-6xl lg:text-[4.6rem]"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Respostas objetivas e em linguagem acessível sobre situações comuns no INSS, nas
            relações de trabalho, na família e no dia a dia civil e do consumidor.
          </p>
        </div>
      </section>

      <section className="surface-light bg-trama-light py-16 sm:py-24 lg:py-32">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Navegação lateral quadrada com indicador deslizante sem bordas nem números */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <span className="font-eyebrow text-navy/60">Filtrar por área</span>
                <StaggerGroup stagger={0.07} className="mt-5 flex flex-col gap-2">
                  {faqGroups.map((group) => {
                    const isSelected = group.id === activeGroup.id;
                    return (
                      <StaggerItem key={group.id}>
                        <button
                          id={`faq-page-tab-${group.id}`}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-controls={`faq-page-panel-${group.id}`}
                          onClick={() => setActiveGroupId(group.id)}
                          className="relative flex min-h-[50px] w-full items-center justify-between bg-white px-5 py-3.5 text-left transition-colors"
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="faqPageActiveSquare"
                              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                              className="pointer-events-none absolute inset-0 bg-navy"
                            />
                          )}
                          <span
                            className={`relative z-10 text-xs font-extrabold uppercase tracking-[0.14em] transition-colors ${
                              isSelected ? 'text-gold' : 'text-navy/85 hover:text-navy'
                            }`}
                          >
                            {group.label}
                          </span>
                          <ArrowUpRight
                            className={`relative z-10 h-4 w-4 ${
                              isSelected ? 'text-gold' : 'text-navy/35'
                            }`}
                          />
                        </button>
                      </StaggerItem>
                    );
                  })}
                </StaggerGroup>

                <p className="mt-7 text-xs leading-relaxed text-navy/65">
                  Conteúdo de caráter estritamente informativo e educativo, conforme diretrizes da
                  OAB, não substituindo a análise documental individualizada de cada caso concreto.
                </p>
              </div>
            </div>

            {/* Lista de perguntas sem linhas finas */}
            <div
              id={`faq-page-panel-${activeGroup.id}`}
              role="tabpanel"
              aria-labelledby={`faq-page-tab-${activeGroup.id}`}
              className="lg:col-span-8"
            >
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-eyebrow text-navy/55">Área selecionada</span>
                  <h2 className="font-editorial mt-1 text-3xl text-navy sm:text-5xl">
                    {activeGroup.label}
                  </h2>
                </div>
                <Link
                  to={activeGroup.route}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-navy hover:text-navy-mid"
                >
                  <span>Explorar esta especialidade</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <FaqAccordion
                items={activeGroup.items}
                idPrefix={`page-${activeGroup.id}`}
                defaultOpenIndex={0}
              />

              <div className="mt-12 flex flex-col justify-between gap-6 bg-navy p-8 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="font-editorial text-2xl text-white sm:text-3xl">
                    SUA SITUAÇÃO EXIGE ANÁLISE INDIVIDUAL?
                  </p>
                  <p className="mt-1.5 text-sm text-white/80">
                    Converse diretamente com os sócios pelo WhatsApp ou agende atendimento.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openAttendance({
                      areaSlug: activeGroup.specialtySlug,
                      source: `faq_page_${activeGroup.id}`,
                    })
                  }
                  className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
                >
                  <span>Tirar dúvida do caso</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
