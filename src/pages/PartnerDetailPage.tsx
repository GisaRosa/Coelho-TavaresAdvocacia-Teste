import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getPartnerBySlug, partners } from '@/data/partners';
import { siteConfig } from '@/data/siteConfig';
import { articles } from '@/data/articles';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PartnerEditorialPortrait } from '@/components/ui/BrandMarks';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';

export const PartnerDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { openAttendance } = useAttendanceModal();
  const partner = slug ? getPartnerBySlug(slug) : undefined;

  if (!partner) {
    return <Navigate to="/socios" replace />;
  }

  const authoredArticles = articles.filter((a) => a.authorSlug === partner.slug);
  const otherPartner = partners.find((p) => p.slug !== partner.slug);

  const breadcrumbs = [
    { label: 'Sócios', to: '/socios' },
    { label: partner.fullName },
  ];

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const personJsonLd: Record<string, unknown> = {
    '@type': 'Person',
    name: partner.fullName,
    jobTitle: partner.roleTitle,
    ...(partner.portraitUrl ? { image: `${baseUrl}${partner.portraitUrl}` } : {}),
    worksFor: {
      '@type': 'Organization',
      name: 'Coelho & Tavares Advocacia',
    },
  };

  return (
    <>
      <SEOHead
        title={`${partner.fullName} | ${partner.roleTitle} | Coelho & Tavares Advocacia`}
        description={partner.shortBio}
        canonicalPath={partner.route}
        ogImage={partner.portraitUrl || undefined}
        breadcrumbs={breadcrumbs}
        customJsonLd={[personJsonLd]}
      />

      <section className="bg-trama-navy pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="editorial-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-gold px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-navy">
                  {partner.roleTitle}
                </span>
                <span className="bg-navy-deep px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-gold">
                  {partner.oab.label}
                </span>
              </div>
              <h1 className="font-editorial mt-5 text-4xl text-white sm:text-6xl lg:text-[4.4rem]">
                {partner.fullName}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {partner.shortBio}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-light bg-white py-20 lg:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Coluna Lateral com Retrato e Formação */}
            <div className="lg:col-span-5 space-y-6">
              <PartnerEditorialPortrait partner={partner} className="aspect-[4/5] w-full" />

              <div className="bg-paper p-7">
                <h2 className="font-eyebrow text-navy/70">Formação e Qualificação</h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy/85">
                  {partner.academicBackground.details.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-navy" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Biografia, Filosofia e Áreas */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-editorial text-3xl text-navy sm:text-4xl">
                  TRAJETÓRIA PROFISSIONAL
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-navy/85">
                  {partner.trajectoryParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="bg-gold p-8 sm:p-10 text-navy">
                <span className="font-eyebrow text-navy/70">Diretriz de Atuação</span>
                <p className="mt-3 text-lg font-bold leading-relaxed sm:text-xl">
                  “{partner.practicePhilosophy}”
                </p>
              </div>

              <div>
                <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
                  ESPECIALIDADES DE ATUAÇÃO
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {partner.specialties.map((spec) => (
                    <Link
                      key={spec.route}
                      to={spec.route}
                      className="group flex items-center justify-between bg-paper p-5 text-sm font-bold uppercase tracking-wider text-navy transition-colors hover:bg-navy hover:text-gold"
                    >
                      <span>{spec.name}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-navy p-8 text-white">
                <h3 className="font-editorial text-2xl text-white">
                  AGENDAMENTO DE ORIENTAÇÃO JURÍDICA
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Consulte a disponibilidade de atendimento presencial em Santa Cruz do Capibaribe e
                  Caruaru ou remoto por videoconferência.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openAttendance({
                      areaSlug: partner.primaryAreaSlug,
                      source: `partner_${partner.slug}`,
                    })
                  }
                  className="btn-ct mt-5 bg-gold text-navy transition-colors hover:bg-white"
                >
                  <span>Solicitar atendimento</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>

          {/* Artigos assinados pelo sócio */}
          {authoredArticles.length > 0 && (
            <div className="mt-20">
              <h2 className="font-editorial text-3xl text-navy sm:text-4xl">
                PUBLICAÇÕES DE {partner.shortName.toUpperCase()}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {authoredArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={art.route}
                    className="group flex flex-col justify-between bg-paper p-7 transition-colors hover:bg-gold-soft"
                  >
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-navy/65">
                        {art.specialtyName}
                      </span>
                      <h3 className="font-editorial mt-3 text-2xl text-navy">{art.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy/80">{art.excerpt}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-navy">
                      Ler artigo <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {otherPartner && (
            <div className="mt-16 bg-paper p-7 sm:p-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="font-eyebrow text-navy/65">Conheça também</span>
                <p className="font-editorial mt-1 text-2xl text-navy">{otherPartner.fullName}</p>
              </div>
              <Link
                to={otherPartner.route}
                className="btn-ct bg-navy text-white transition-colors hover:bg-gold hover:text-navy"
              >
                <span>Ver perfil do sócio</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
