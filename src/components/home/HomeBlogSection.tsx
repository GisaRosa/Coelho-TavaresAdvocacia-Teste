import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, HelpCircle } from 'lucide-react';
import { articles } from '@/data/articles';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import {
  MaskLinesReveal,
  ScrollChapter,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';

export const HomeBlogSection: React.FC = () => {
  const [leadArticle, ...sideArticles] = articles.slice(0, 3);

  if (!leadArticle) return null;

  return (
    <ScrollChapter
      ariaLabel="Publicações informativas e dúvidas frequentes"
      className="surface-light bg-white py-20 sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-eyebrow inline-block bg-navy px-3.5 py-1.5 text-[11px] text-gold">
              Conteúdo Informativo
            </span>
            <MaskLinesReveal
              as="h2"
              lines={['LEITURAS SELECIONADAS.']}
              className="font-editorial mt-4 text-[2.35rem] text-navy sm:text-5xl lg:text-[4.1rem]"
            />
          </div>

          <Link
            to="/artigos"
            className="btn-ct group bg-navy text-gold transition-colors duration-200 hover:bg-gold hover:text-navy"
          >
            <span>Ver todos os artigos</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Layout editorial aberto sem linhas finas e sem números */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Link to={leadArticle.route} className="group block">
              <div className="overflow-hidden aspect-[16/10] w-full">
                <EditorialPicture
                  basePath={leadArticle.coverImage}
                  alt={leadArticle.coverAlt}
                  rawQuality
                  overlay="none"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="pt-6">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-navy/65">
                  {leadArticle.specialtyName}
                </span>

                <h3 className="font-editorial mt-2.5 text-2xl text-navy transition-colors group-hover:text-navy-mid sm:text-4xl">
                  {leadArticle.title}
                </h3>

                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-navy/75 sm:text-base">
                  {leadArticle.excerpt}
                </p>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-navy">
                  <span>Ler publicação</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>

          <StaggerGroup stagger={0.14} className="lg:col-span-6 space-y-5">
            {sideArticles.map((art) => (
              <StaggerItem key={art.slug}>
                <Link
                  to={art.route}
                  className="group grid grid-cols-1 gap-5 bg-paper/70 p-5 transition-colors duration-200 hover:bg-gold-soft sm:grid-cols-12 sm:items-center"
                >
                  <div className="overflow-hidden aspect-[16/10] sm:col-span-4 sm:aspect-[4/3]">
                    <EditorialPicture
                      basePath={art.coverImage}
                      alt={art.coverAlt}
                      rawQuality
                      overlay="none"
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="sm:col-span-8">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-navy/65">
                      {art.specialtyName}
                    </span>

                    <h3 className="font-editorial mt-1.5 text-xl text-navy transition-colors group-hover:text-navy-mid sm:text-2xl">
                      {art.title}
                    </h3>

                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy">
                      <span>Ler artigo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}

            {/* Ponte quadrada sem bordas para a página dedicada de Perguntas Frequentes */}
            <StaggerItem>
              <Link
                to="/perguntas-frequentes"
                className="group flex items-center justify-between gap-4 bg-gold-soft px-6 py-5 text-navy transition-colors duration-200 hover:bg-navy hover:text-white"
              >
                <div className="flex items-center gap-3.5">
                  <HelpCircle className="h-5 w-5 shrink-0 text-navy group-hover:text-gold" />
                  <div>
                    <span className="block text-xs font-extrabold uppercase tracking-[0.14em] group-hover:text-gold">
                      Tem uma dúvida rápida?
                    </span>
                    <span className="mt-0.5 block text-xs text-navy/75 group-hover:text-white/80">
                      Acesse a central de Perguntas Frequentes organizada por área jurídica
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 group-hover:text-gold" />
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </div>
    </ScrollChapter>
  );
};
