import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { articles, getArticleBySlug } from '@/data/articles';
import { getPartnerBySlug } from '@/data/partners';
import { siteConfig } from '@/data/siteConfig';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PartnerEditorialPortrait } from '@/components/ui/BrandMarks';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { openAttendance } = useAttendanceModal();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <Navigate to="/artigos" replace />;
  }

  const authorPartner = getPartnerBySlug(article.authorSlug);

  const related = articles
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) =>
      a.specialtySlug === article.specialtySlug
        ? -1
        : b.specialtySlug === article.specialtySlug
        ? 1
        : 0
    )
    .slice(0, 2);

  const breadcrumbs = [
    { label: 'Artigos', to: '/artigos' },
    { label: article.specialtyName, to: `/areas-de-atuacao/${article.specialtySlug}` },
    { label: 'Leitura' },
  ];

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const blogPostingJsonLd: Record<string, unknown> = {
    '@type': 'BlogPosting',
    '@id': `${baseUrl}${article.route}#article`,
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    image: `${baseUrl}${article.coverImage}.webp`,
    author: {
      '@type': 'Person',
      name: article.authorName,
      url: `${baseUrl}/socios/${article.authorSlug}`,
    },
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    mainEntityOfPage: `${baseUrl}${article.route}`,
  };

  const jsonLd = [blogPostingJsonLd];

  return (
    <>
      <SEOHead
        title={`${article.title} | Coelho & Tavares Advocacia`}
        description={article.excerpt}
        canonicalPath={article.route}
        ogType="article"
        ogImage={`${article.coverImage}.webp`}
        breadcrumbs={breadcrumbs}
        customJsonLd={jsonLd}
      />

      <article>
        {/* Cabeçalho Editorial do Artigo */}
        <header className="bg-trama-navy pt-32 pb-16 text-white lg:pt-40 lg:pb-24">
          <div className="editorial-container max-w-5xl">
            <Breadcrumbs items={breadcrumbs} tone="dark" />

            <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold uppercase tracking-[0.15em]">
              <Link
                to={`/areas-de-atuacao/${article.specialtySlug}`}
                className="bg-gold px-3.5 py-1.5 text-navy hover:bg-white"
              >
                {article.specialtyName}
              </Link>
              <span className="text-white/75">Publicação Informativa</span>
            </div>

            <h1 className="font-editorial mt-6 text-3xl text-white sm:text-5xl lg:text-[3.75rem]">
              {article.title}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-8 inline-flex items-center gap-4 bg-navy-deep px-5 py-3 text-xs text-white/85">
              {authorPartner && (
                <PartnerEditorialPortrait
                  partner={authorPartner}
                  className="h-12 w-10 shrink-0"
                />
              )}
              <div>
                <span className="block text-white/70">Artigo informativo por</span>
                <Link
                  to={`/socios/${article.authorSlug}`}
                  className="mt-0.5 inline-block text-sm font-bold text-gold hover:underline"
                >
                  {article.authorName}
                  {authorPartner ? ` • ${authorPartner.oab.label}` : ''}
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Imagem de capa e corpo de leitura confortável */}
        <div className="surface-light bg-white py-14 lg:py-20">
          <div className="editorial-container max-w-4xl">
            <EditorialPicture
              basePath={article.coverImage}
              alt={article.coverAlt}
              rawQuality
              overlay="none"
              className="aspect-[16/9] w-full mb-12"
            />

            <div className="mx-auto max-w-[68ch] space-y-10">
              {article.sections.map((sec, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base leading-[1.8] text-navy/90 sm:text-[1.0625rem]"
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}

              {/* Nota Ética OAB */}
              <aside className="bg-paper p-7 text-xs leading-relaxed text-navy/80">
                <strong className="block font-extrabold uppercase tracking-wider text-navy">
                  Nota informativa
                </strong>
                <p className="mt-2">
                  Este texto possui caráter estritamente educativo e institucional, elaborado em
                  conformidade com o Provimento nº 205/2021 da Ordem dos Advogados do Brasil. A
                  aplicação das normas jurídicas depende sempre da análise individualizada dos
                  fatos e documentos de cada situação concreta.
                </p>
              </aside>

              {/* Bloco da área relacionada */}
              <div className="bg-navy p-8 text-white flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <span className="font-eyebrow text-gold">Especialidade Relacionada</span>
                  <p className="font-editorial mt-1 text-2xl">{article.specialtyName}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openAttendance({
                      areaSlug: article.specialtySlug,
                      source: `article_${article.slug}`,
                    })
                  }
                  className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
                >
                  <span>Agendar atendimento</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Conteúdos relacionados */}
      <section className="surface-light bg-paper py-16 lg:py-24">
        <div className="editorial-container">
          <h2 className="font-editorial text-3xl text-navy sm:text-4xl">
            OUTRAS LEITURAS RECOMENDADAS
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={item.route}
                className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-gold-soft"
              >
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-navy/65">
                    {item.specialtyName}
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/80">{item.excerpt}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-navy">
                  Ler artigo <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
