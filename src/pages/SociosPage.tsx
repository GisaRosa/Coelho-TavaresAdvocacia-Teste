import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PartnerEditorialPortrait } from '@/components/ui/BrandMarks';
import { EditorialReveal } from '@/components/ui/MotionPrimitives';
import { partners } from '@/data/partners';

export const SociosPage: React.FC = () => {
  const breadcrumbs = [{ label: 'Sócios' }];

  return (
    <>
      <SEOHead
        title="Sócios Titulares | Míriam Coelho e Arinaldo Tavares | Coelho & Tavares Advocacia"
        description="Conheça os sócios titulares Míriam da Silva Coelho e Arinaldo Tavares dos Santos Júnior, responsáveis pela condução técnica e estratégica da Coelho & Tavares Advocacia."
        canonicalPath="/socios"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-trama-navy pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="editorial-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <span className="font-eyebrow text-gold">Corpo Jurídico • Liderança Institucional</span>
          <h1 className="font-editorial mt-4 max-w-4xl text-4xl text-white sm:text-6xl lg:text-[4.5rem]">
            EXPERIÊNCIA COMPLEMENTAR E COMPROMISSO DIRETO COM CADA DEMANDA.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Os sócios conduzem pessoalmente a definição de estratégia jurídica, o exame documental e
            o acompanhamento técnico das demandas confiadas à banca.
          </p>
        </div>
      </section>

      <section className="surface-light bg-white py-20 lg:py-28">
        <div className="editorial-container space-y-20">
          {partners.map((partner, idx) => (
            <EditorialReveal
              key={partner.slug}
              className="grid grid-cols-1 gap-10 bg-paper lg:grid-cols-12 lg:gap-0"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <PartnerEditorialPortrait
                  partner={partner}
                  className="aspect-[4/5] w-full lg:aspect-auto lg:h-full lg:min-h-[460px]"
                />
              </div>

              <div
                className={`lg:col-span-7 flex flex-col justify-between p-8 sm:p-12 lg:p-16 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-navy px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-gold">
                      {partner.oab.label}
                    </span>
                    <span className="bg-gold px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-navy">
                      {partner.primaryArea}
                    </span>
                  </div>

                  <h2 className="font-editorial mt-6 text-3xl text-navy sm:text-5xl">
                    {partner.fullName}
                  </h2>

                  <div className="mt-6 space-y-4 text-base leading-relaxed text-navy/85">
                    {partner.trajectoryParagraphs.slice(0, 2).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <blockquote className="mt-7 bg-navy p-6 text-sm font-medium leading-relaxed text-gold">
                    “{partner.practicePhilosophy}”
                  </blockquote>

                  <div className="mt-7">
                    <span className="font-eyebrow block text-navy/65">Áreas de Atuação</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {partner.specialties.map((spec) => (
                        <Link
                          key={spec.route}
                          to={spec.route}
                          className="bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:bg-navy hover:text-gold"
                        >
                          {spec.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-9">
                  <Link
                    to={partner.route}
                    className="btn-ct group bg-navy text-white transition-colors hover:bg-gold hover:text-navy"
                  >
                    <span>Perfil de {partner.shortName}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-gold group-hover:text-navy" />
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </section>
    </>
  );
};
