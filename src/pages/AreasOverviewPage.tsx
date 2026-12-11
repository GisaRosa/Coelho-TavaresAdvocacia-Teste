import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { priorityDemands, specialties } from '@/data/specialties';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import {
  MaskLinesReveal,
  ProgressiveImageReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';
import { trackEvent } from '@/lib/analytics';

export const AreasOverviewPage: React.FC = () => {
  const { openAttendance } = useAttendanceModal();
  const breadcrumbs = [{ label: 'Áreas de Atuação' }];

  const featured = specialties.filter((s) => s.featured);
  const secondary = specialties.filter((s) => !s.featured);

  return (
    <>
      <SEOHead
        title="Áreas de Atuação: Previdenciário, Trabalhista e Cidadania | Coelho & Tavares"
        description="Conheça a atuação da Coelho & Tavares Advocacia: Direito Previdenciário (Salário-Maternidade, Auxílio-Acidente, BPC/LOAS), Trabalhista (trabalhadores e empresas), Empresarial, Família, Consumidor e Civil."
        canonicalPath="/areas-de-atuacao"
        ogImage="/images/areas/area-previdenciario.webp"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-trama-navy pt-32 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="editorial-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <span className="font-eyebrow text-gold">Especialidades Jurídicas</span>
          <MaskLinesReveal
            as="h1"
            immediate
            lines={[
              'ATUAÇÃO COMPLETA',
              <span key="g" className="text-gold">
                NAS SEIS ÁREAS DA BANCA.
              </span>,
            ]}
            className="font-editorial mt-4 max-w-4xl text-[2.4rem] text-white sm:text-6xl lg:text-[4.6rem]"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Atuamos com foco prioritário nos direitos previdenciários e trabalhistas, integrados às
            demais frentes essenciais da vida familiar, patrimonial e civil.
          </p>

          {/* Atalhos quadrados sem contornos finos */}
          <div className="mt-9 flex flex-wrap gap-2.5">
            {priorityDemands.map((demand) => (
              <button
                key={demand.id}
                type="button"
                onClick={() =>
                  openAttendance({
                    areaSlug: demand.specialtySlug,
                    topic: demand.shortLabel,
                    source: `areas_hero_${demand.id}`,
                  })
                }
                className="group inline-flex min-h-[44px] items-center gap-2 bg-navy-deep px-5 py-2.5 text-xs font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-gold hover:text-navy"
              >
                <span>{demand.shortLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gold group-hover:text-navy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Frentes Principais em composição editorial aberta sem linhas finas nem números */}
      <section className="surface-light bg-white py-20 lg:py-28">
        <div className="editorial-container space-y-24">
          {featured.map((spec, idx) => (
            <div
              key={spec.slug}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <ProgressiveImageReveal className="aspect-[4/3] w-full">
                  <EditorialPicture
                    basePath={spec.heroImage}
                    alt={spec.heroImageAlt}
                    rawQuality
                    overlay="none"
                    className="h-full w-full"
                  />
                </ProgressiveImageReveal>
              </div>

              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="inline-block bg-gold px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.15em] text-navy">
                  Especialidade Principal
                </span>
                <h2 className="font-editorial mt-4 text-3xl text-navy sm:text-5xl">
                  {spec.name}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy/80">
                  {spec.heroLead}
                </p>

                <ul className="mt-7 space-y-2.5 text-sm text-navy/85">
                  {spec.services.slice(0, 4).map((srv, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-3 bg-paper px-4 py-3">
                      <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-navy" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    to={spec.route}
                    onClick={() =>
                      trackEvent('navigate_specialty', {
                        specialty: spec.slug,
                        origin: 'areas_overview',
                      })
                    }
                    className="btn-ct group bg-navy text-gold transition-colors hover:bg-gold hover:text-navy"
                  >
                    <span>Explorar especialidade</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Demais cinco especialidades sem linhas finas nem números */}
      <section className="surface-light bg-trama-light py-20 lg:py-28">
        <div className="editorial-container">
          <span className="font-eyebrow text-navy/60">Atuação Integrada</span>
          <h2 className="font-editorial mt-2 text-3xl text-navy sm:text-5xl">
            DEMAIS ESPECIALIDADES DA BANCA.
          </h2>

          <StaggerGroup stagger={0.09} className="mt-12 space-y-3">
            {secondary.map((spec) => (
              <StaggerItem key={spec.slug}>
                <Link
                  to={spec.route}
                  onClick={() =>
                    trackEvent('navigate_specialty', {
                      specialty: spec.slug,
                      origin: 'areas_overview_list',
                    })
                  }
                  className="group grid grid-cols-1 items-center gap-5 bg-white/85 p-7 transition-colors hover:bg-white lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <span className="font-eyebrow block text-[10px] text-navy/55">
                      {spec.eyebrow}
                    </span>
                    <h3 className="font-editorial mt-1 text-3xl text-navy transition-transform duration-300 group-hover:translate-x-1">
                      {spec.name}
                    </h3>
                  </div>

                  <div className="lg:col-span-6">
                    <p className="text-sm leading-relaxed text-navy/80 sm:text-base">
                      {spec.heroLead}
                    </p>
                  </div>

                  <div className="lg:col-span-2 lg:flex lg:justify-end">
                    <span className="inline-flex h-11 w-11 items-center justify-center bg-paper text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-gold">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-trama-navy py-16 text-white lg:py-24">
        <div className="editorial-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-eyebrow text-gold">Visão Integrada</span>
            <h2 className="font-editorial mt-3 text-3xl text-white sm:text-4xl">
              MUITAS SITUAÇÕES NO TRABALHO TAMBÉM GERAM REFLEXOS NO INSS.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Avaliamos conjuntamente os reflexos trabalhistas, previdenciários e cíveis de cada
              caso concreto.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openAttendance({ source: 'areas_overview_cta' })}
            className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
          >
            <span>Quero falar sobre meu caso</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </section>
    </>
  );
};
