import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { articles } from '@/data/articles';
import { specialties } from '@/data/specialties';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import { sanitizeInput } from '@/lib/analytics';

export const ArtigosPage: React.FC = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('todas');
  const [query, setQuery] = useState('');

  const cleanQuery = sanitizeInput(query, 80).toLowerCase();

  const filtered = articles.filter((art) => {
    const matchesArea =
      selectedSpecialty === 'todas' || art.specialtySlug === selectedSpecialty;
    const matchesText =
      !cleanQuery ||
      art.title.toLowerCase().includes(cleanQuery) ||
      art.excerpt.toLowerCase().includes(cleanQuery) ||
      art.specialtyName.toLowerCase().includes(cleanQuery);
    return matchesArea && matchesText;
  });

  const breadcrumbs = [{ label: 'Artigos' }];

  return (
    <>
      <SEOHead
        title="Artigos e Análises Jurídicas | Coelho & Tavares Advocacia"
        description="Artigos técnicos e informativos da Coelho & Tavares Advocacia sobre Direito Previdenciário, Trabalhista, Empresarial, Civil, Família e Sucessões e Direito do Consumidor."
        canonicalPath="/artigos"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-trama-navy pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="editorial-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <span className="font-eyebrow text-gold">Publicações e Educação Jurídica</span>
          <h1 className="font-editorial mt-4 max-w-4xl text-4xl text-white sm:text-6xl lg:text-[4.5rem]">
            CONTEÚDO INFORMATIVO CLARO, TÉCNICO E ACESSÍVEL.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Análises jurídicas elaboradas pelos sócios da Coelho &amp; Tavares Advocacia sobre temas
            relevantes nas seis especialidades do escritório.
          </p>
        </div>
      </section>

      <section className="surface-light bg-white py-16 lg:py-24">
        <div className="editorial-container">
          {/* Barra de filtro e busca */}
          <div className="bg-paper p-6 sm:p-8 space-y-6">
            <div className="relative max-w-xl">
              <label htmlFor="busca-artigos" className="sr-only">
                Buscar artigos por tema ou palavra-chave
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/55"
                aria-hidden="true"
              />
              <input
                id="busca-artigos"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar tema (ex.: BPC, salário-maternidade, pensão, vizinhança, vício do produto, custódia)..."
                className="min-h-[48px] w-full bg-white pl-11 pr-4 text-sm font-medium text-navy placeholder:text-navy/45 focus:outline-2 focus:outline-navy"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedSpecialty('todas')}
                className={`min-h-[40px] px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors ${
                  selectedSpecialty === 'todas'
                    ? 'bg-navy text-gold'
                    : 'bg-white text-navy hover:bg-gold/55'
                }`}
              >
                Todas as áreas
              </button>
              {specialties.map((spec) => (
                <button
                  key={spec.slug}
                  type="button"
                  onClick={() => setSelectedSpecialty(spec.slug)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors ${
                    selectedSpecialty === spec.slug
                      ? 'bg-navy text-gold'
                      : 'bg-white text-navy hover:bg-gold/55'
                  }`}
                >
                  {spec.shortName}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-12 bg-paper p-10 text-center">
              <p className="font-editorial text-2xl text-navy">
                NENHUM ARTIGO ENCONTRADO PARA ESTE FILTRO.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSpecialty('todas');
                  setQuery('');
                }}
                className="mt-4 bg-navy px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-gold"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {filtered.map((art) => (
                <article
                  key={art.slug}
                  className="flex flex-col justify-between bg-paper transition-colors hover:bg-gold-soft"
                >
                  <Link to={art.route} className="group block">
                    <div className="h-56 overflow-hidden sm:h-64">
                      <EditorialPicture
                        basePath={art.coverImage}
                        alt={art.coverAlt}
                        rawQuality
                        overlay="none"
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-7 sm:p-9">
                      <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy/65">
                        <span className="bg-navy px-2.5 py-1 text-gold">{art.specialtyName}</span>
                      </div>

                      <h2 className="font-editorial mt-4 text-2xl text-navy sm:text-3xl">
                        {art.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-navy/80">
                        {art.excerpt}
                      </p>
                    </div>
                  </Link>

                  <div className="px-7 pb-7 sm:px-9 sm:pb-9 flex items-center justify-between text-xs font-bold text-navy">
                    <span>Por {art.authorName}</span>
                    <Link
                      to={art.route}
                      className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider hover:underline"
                    >
                      <span>Ler artigo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
