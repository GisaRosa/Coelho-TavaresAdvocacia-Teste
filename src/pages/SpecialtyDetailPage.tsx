import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getSpecialtyBySlug, specialties } from '@/data/specialties';
import { getPartnerBySlug } from '@/data/partners';
import { articles } from '@/data/articles';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PartnerEditorialPortrait } from '@/components/ui/BrandMarks';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import {
  EditorialReveal,
  MaskLinesReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';

export const SpecialtyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { openAttendance } = useAttendanceModal();

  const specialty = slug ? getSpecialtyBySlug(slug) : undefined;
  if (!specialty) {
    return <Navigate to="/areas-de-atuacao" replace />;
  }

  const leadPartner = getPartnerBySlug(specialty.leadPartnerSlug);
  const relatedArticles = articles.filter((a) =>
    specialty.relatedArticleSlugs.includes(a.slug)
  );
  const otherSpecialties = specialties.filter((s) => s.slug !== specialty.slug);

  const breadcrumbs = [
    { label: 'Áreas de Atuação', to: '/areas-de-atuacao' },
    { label: specialty.name },
  ];

  return (
    <>
      <SEOHead
        title={specialty.seoTitle}
        description={specialty.seoDescription}
        canonicalPath={specialty.route}
        ogImage={`${specialty.heroImage}.webp`}
        breadcrumbs={breadcrumbs}
      />

      {/* Hero Próprio da Especialidade sem cantos arredondados nem contornos finos */}
      <section className="relative overflow-hidden bg-navy pt-28 pb-16 text-white sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <EditorialPicture
            basePath={specialty.heroImage}
            alt={specialty.heroImageAlt}
            priority
            overlay="hero"
            className="h-full w-full"
          />
        </div>

        <div className="editorial-container relative z-10">
          <Breadcrumbs items={breadcrumbs} tone="dark" />

          <div className="max-w-4xl">
            <span className="font-eyebrow inline-block bg-gold px-3.5 py-1.5 text-[11px] text-navy">
              {specialty.eyebrow}
            </span>
            <MaskLinesReveal
              as="h1"
              immediate
              lines={[specialty.heroHeadline]}
              className="font-editorial mt-5 text-[2.15rem] text-white sm:text-5xl lg:text-[4.2rem]"
            />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
              {specialty.heroLead}
            </p>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() =>
                  openAttendance({
                    areaSlug: specialty.slug,
                    source: `specialty_hero_${specialty.slug}`,
                  })
                }
                className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
              >
                <span>Tirar dúvida do caso</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              {leadPartner && (
                <Link
                  to={leadPartner.route}
                  className="group inline-flex items-center gap-3.5 bg-navy-deep/90 px-4 py-3 transition-colors hover:bg-navy-mid"
                >
                  <PartnerEditorialPortrait
                    partner={leadPartner}
                    className="h-14 w-11 shrink-0"
                  />
                  <div className="text-left">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
                      {specialty.leadPartnerRoleLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-white group-hover:text-gold">
                      {leadPartner.fullName}
                    </span>
                    <span className="block text-[11px] text-white/75">
                      {leadPartner.oab.label}
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Apresentação da Área + Situações Pertinentes sem linhas finas nem números */}
      <section className="surface-light bg-white py-16 sm:py-20 lg:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <EditorialReveal className="lg:col-span-7 space-y-5">
              <span className="font-eyebrow text-navy/65">Contextualização Jurídica</span>
              <h2 className="font-editorial text-[2rem] text-navy sm:text-5xl">
                ATUAÇÃO EM {specialty.name.toUpperCase()}
              </h2>
              {specialty.overviewParagraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[66ch] text-base leading-relaxed text-navy/85">
                  {paragraph}
                </p>
              ))}
            </EditorialReveal>

            <EditorialReveal delay={0.12} className="lg:col-span-5 bg-trama-navy p-7 sm:p-9 text-white">
              <span className="font-eyebrow text-gold">Quando buscar orientação</span>
              <h2 className="font-editorial mt-3 text-2xl text-white sm:text-3xl">
                SITUAÇÕES PERTINENTES
              </h2>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-white/85">
                {specialty.pertinentSituations.map((situation, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-navy-deep/85 p-4">
                    <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-gold" />
                    <span>{situation}</span>
                  </li>
                ))}
              </ul>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Escopo da Área entrando um por vez, sem linhas finas nem números */}
      <section className="surface-light bg-trama-light py-16 sm:py-20 lg:py-28">
        <div className="editorial-container">
          <div className="max-w-3xl">
            <span className="font-eyebrow text-navy/65">Escopo da Área</span>
            <h2 className="font-editorial mt-3 text-[2rem] text-navy sm:text-5xl">
              DEMANDAS ACOMPANHADAS PELO ESCRITÓRIO.
            </h2>
          </div>

          {specialty.servicesProvisionalNote && (
            <div className="mt-6 bg-gold p-4 text-xs font-bold uppercase tracking-wider text-navy">
              Nota institucional: {specialty.servicesProvisionalNote}
            </div>
          )}

          <StaggerGroup stagger={0.06} className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
            {specialty.services.map((service, idx) => (
              <StaggerItem key={idx}>
                <div className="flex h-full items-start gap-3.5 bg-white/85 p-5 transition-colors hover:bg-white">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-navy" />
                  <p className="text-sm font-semibold leading-relaxed text-navy sm:text-base">
                    {service}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Perguntas Frequentes da Área */}
      <section className="surface-light bg-paper py-16 sm:py-20 lg:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="font-eyebrow text-navy/65">Esclarecimentos Informativos</span>
              <h2 className="font-editorial mt-3 text-[2rem] text-navy sm:text-5xl">
                PERGUNTAS FREQUENTES
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-navy/80">
                As respostas ao lado possuem finalidade exclusivamente educativa e geral, não
                substituindo a análise individualizada dos documentos de cada caso concreto.
              </p>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion
                items={specialty.faqs}
                idPrefix={`spec-${specialty.slug}`}
                defaultOpenIndex={0}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdos Relacionados + Outras Áreas */}
      <section className="surface-light bg-gold-soft py-16 sm:py-20 lg:py-24">
        <div className="editorial-container">
          {relatedArticles.length > 0 && (
            <div className="mb-14">
              <span className="font-eyebrow text-navy/70">Leitura Relacionada</span>
              <h2 className="font-editorial mt-2 text-[1.9rem] text-navy sm:text-4xl">
                ARTIGOS SOBRE {specialty.name.toUpperCase()}
              </h2>
              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={art.route}
                    className="group flex flex-col justify-between bg-white p-6 sm:p-7 transition-colors hover:bg-navy hover:text-white"
                  >
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-navy/60 group-hover:text-gold">
                        {art.specialtyName}
                      </span>
                      <h3 className="font-editorial mt-2 text-2xl">{art.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed opacity-85">{art.excerpt}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider group-hover:text-gold">
                      Ler artigo <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <span className="font-eyebrow text-navy/70">Outras áreas de atuação</span>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherSpecialties.map((other) => (
                <Link
                  key={other.slug}
                  to={other.route}
                  className="inline-flex min-h-[42px] items-center bg-white px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-navy transition-colors hover:bg-navy hover:text-gold"
                >
                  {other.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA de Contato Ético com botão quadrado padrão */}
      <section className="bg-navy py-16 text-white lg:py-24">
        <div className="editorial-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-eyebrow text-gold">Atendimento em {specialty.name}</span>
            <h2 className="font-editorial mt-3 text-[2rem] text-white sm:text-5xl">
              DESEJA AVALIAR SUA SITUAÇÃO COM O ESCRITÓRIO?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Atendimento presencial agendado em Santa Cruz do Capibaribe e Caruaru ou reunião
              digital para qualquer localidade.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openAttendance({
                areaSlug: specialty.slug,
                source: `specialty_bottom_${specialty.slug}`,
              })
            }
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
