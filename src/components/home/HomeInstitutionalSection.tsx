import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import { BrandMonogramCT, BrandSeal } from '@/components/ui/BrandMarks';
import {
  AmbientCinemaMedia,
  EditorialReveal,
  MaskLinesReveal,
  ProgressiveImageReveal,
  ScrollChapter,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { siteConfig } from '@/data/siteConfig';

const firmPillars = [
  {
    eyebrow: 'Atendimento Pessoal',
    title: 'CONDUÇÃO DIRETA PELOS SÓCIOS',
    text: 'Do primeiro atendimento às audiências e decisões estratégicas, sua demanda é conduzida pessoalmente pelos advogados titulares da banca, sem atendimento impessoal ou terceirizado.',
    span: 'lg:col-span-7',
    tone: 'navy' as const,
  },
  {
    eyebrow: 'Rigor Técnico',
    title: 'ANÁLISE DOCUMENTAL PRÉVIA',
    text: 'Estudo criterioso de vínculos, contratos, laudos e histórico no INSS antes de qualquer protocolo administrativo ou medida judicial.',
    span: 'lg:col-span-5',
    tone: 'gold' as const,
  },
  {
    eyebrow: 'Atuação Multidisciplinar',
    title: 'VISÃO INTEGRADA ENTRE ÁREAS',
    text: 'Leitura conjunta quando uma mesma situação repercute nas esferas Previdenciária, Trabalhista, Empresarial, Familiar, Consumerista e Cível.',
    span: 'lg:col-span-5',
    tone: 'white' as const,
  },
  {
    eyebrow: 'Ética e Transparência',
    title: 'CLAREZA, ESTRATÉGIA E SIGILO ABSOLUTO',
    text: 'Comunicação objetiva, sem juridiquês desnecessário, para que cada pessoa ou empresário compreenda seus direitos, riscos e etapas com reserva ética integral.',
    span: 'lg:col-span-7',
    tone: 'white' as const,
  },
];

export const HomeInstitutionalSection: React.FC = () => {
  return (
    <ScrollChapter
      ariaLabel="Apresentação institucional Coelho & Tavares Advocacia"
      className="surface-light relative bg-trama-light py-20 sm:py-24 lg:py-32"
    >
      <div className="editorial-container">
        {/* Faixa Editorial Superior: 7/5 assimétrica, eliminando vazios verticais */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span className="font-eyebrow inline-block bg-navy px-3.5 py-1.5 text-[11px] text-gold">
              O Escritório • Coelho &amp; Tavares Advocacia
            </span>

            <MaskLinesReveal
              as="h2"
              lines={['ESTRUTURA PRÓXIMA.', 'RIGOR TÉCNICO.', 'ESCUTA HUMANA.']}
              className="font-editorial mt-5 text-[2.35rem] text-navy sm:text-5xl lg:text-[4.15rem]"
            />
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-base leading-relaxed text-navy/85 sm:text-[1.05rem]">
              Em sociedade desde 2025, Míriam da Silva Coelho (OAB/PE 30.592) e Arinaldo Tavares
              dos Santos Júnior (OAB/PE 28.112) somam carreiras iniciadas em 2008 e 2009 para
              entregar uma advocacia próxima, transparente e estrategicamente preparada em todo o
              Brasil.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/escritorio"
                className="btn-ct group bg-navy text-gold transition-colors duration-200 hover:bg-gold hover:text-navy"
              >
                <span>Conhecer o escritório</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                to="/socios"
                className="group inline-flex min-h-[48px] items-center gap-2 bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-navy transition-colors duration-200 hover:bg-navy hover:text-gold"
              >
                <span>Ver sócios titulares</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </EditorialReveal>
        </div>

        {/* Composição Arquitetônica Central: 7/5 balanceado sem espaços mortos */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:mt-16 lg:grid-cols-12">
          {/* Coluna Esquerda (7 cols): Quadro Cinematográfico + Faixa Manifesto Dourada */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <ProgressiveImageReveal className="clip-ct-notch relative flex-1 min-h-[290px] sm:min-h-[380px] w-full">
              <AmbientCinemaMedia
                videoSrc={siteConfig.videos.institutionalMp4}
                enableKenBurns
                className="h-full w-full"
                fallbackPicture={
                  <EditorialPicture
                    basePath={siteConfig.images.atendimentoEstrategico}
                    alt="Sala interna de atendimento estratégico do escritório Coelho & Tavares Advocacia"
                    rawQuality
                    overlay="none"
                    className="h-full w-full"
                  />
                }
              />
              <div className="pointer-events-none absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                <span className="inline-block bg-navy-deep/92 backdrop-blur-md px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                  Atendimento Reservado • Presencial e Online
                </span>
              </div>
            </ProgressiveImageReveal>

            {/* Bloco Manifesto Sólido em Dourado Claro */}
            <EditorialReveal
              delay={0.14}
              className="flex flex-col justify-between gap-5 bg-gold p-7 text-navy sm:flex-row sm:items-center sm:p-8"
            >
              <div className="max-w-xl">
                <span className="font-eyebrow block text-[11px] text-navy/70">
                  Compromisso Institucional
                </span>
                <p className="font-editorial mt-2 text-2xl text-navy sm:text-[1.85rem]">
                  EXPERIÊNCIA, CONHECIMENTO JURÍDICO E COMPROMISSO COM A DEFESA DOS SEUS DIREITOS.
                </p>
              </div>
              <BrandMonogramCT tone="navy" className="h-11 w-auto shrink-0 self-start sm:self-center" />
            </EditorialReveal>
          </div>

          {/* Coluna Direita (5 cols): Bloco de Autoridade Azul-Marinho + Fotografia Real do Escritório */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <EditorialReveal
              delay={0.1}
              className="relative overflow-hidden bg-navy p-7 text-white sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 top-0 h-full w-2/5 bg-navy-mid/45"
                style={{ clipPath: 'polygon(36% 0, 100% 0, 100% 100%, 0% 100%)' }}
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="font-eyebrow text-[11px] text-gold">
                    Solidez e Credibilidade
                  </span>
                  <h3 className="font-editorial mt-3 text-3xl text-white sm:text-[2.15rem]">
                    ATUAÇÃO ARTESANAL PARA PESSOAS, FAMÍLIAS E EMPRESAS.
                  </h3>
                </div>
                <BrandSeal variant="dark" className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
              </div>

              <p className="relative z-10 mt-4 text-sm leading-relaxed text-white/80">
                Reunimos vivência prática na Justiça do Trabalho desde 2008, experiência prévia no
                Tribunal de Justiça de Pernambuco e especialização em Direito Previdenciário para
                conduzir cada caso com profundidade.
              </p>

              <div className="relative z-10 mt-6 grid grid-cols-2 gap-3">
                <div className="bg-navy-deep px-4 py-3.5">
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-gold">
                    Abrangência
                  </span>
                  <span className="mt-1 block text-xs font-bold text-white">
                    Pernambuco e todo o Brasil
                  </span>
                </div>
                <div className="bg-navy-deep px-4 py-3.5">
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-gold">
                    Estrutura Física
                  </span>
                  <span className="mt-1 block text-xs font-bold text-white">
                    Santa Cruz e Caruaru
                  </span>
                </div>
              </div>
            </EditorialReveal>

            <ProgressiveImageReveal delay={0.16} className="relative aspect-[16/10] w-full flex-1">
              <EditorialPicture
                basePath={siteConfig.images.escritorioRecepcaoReal}
                alt="Recepção e ambiente físico do escritório Coelho & Tavares Advocacia"
                rawQuality
                overlay="editorial-duotone"
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute bottom-4 left-4">
                <span className="inline-block bg-navy/90 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-gold">
                  Ambiente Real de Atendimento
                </span>
              </div>
            </ProgressiveImageReveal>
          </div>
        </div>

        {/* Matriz Assimétrica de Pilares (7/5 + 5/7) com blocos sólidos alternados e inversão tátil */}
        <StaggerGroup
          stagger={0.1}
          className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {firmPillars.map((pillar) => {
            const surfaceClass =
              pillar.tone === 'navy'
                ? 'bg-navy text-white hover:bg-navy-deep'
                : pillar.tone === 'gold'
                ? 'bg-gold text-navy hover:bg-gold-soft'
                : 'bg-white text-navy hover:bg-navy hover:text-white';

            const eyebrowClass =
              pillar.tone === 'navy'
                ? 'text-gold'
                : pillar.tone === 'gold'
                ? 'text-navy/70'
                : 'text-navy/60 group-hover:text-gold';

            const barClass =
              pillar.tone === 'navy'
                ? 'bg-gold'
                : pillar.tone === 'gold'
                ? 'bg-navy'
                : 'bg-navy group-hover:bg-gold';

            const bodyClass =
              pillar.tone === 'navy'
                ? 'text-white/80'
                : pillar.tone === 'gold'
                ? 'text-navy/85'
                : 'text-navy/80 group-hover:text-white/85';

            return (
              <StaggerItem key={pillar.title} className={pillar.span}>
                <div
                  className={`group flex h-full flex-col justify-between p-7 transition-colors duration-300 sm:p-8 ${surfaceClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className={`font-eyebrow text-[11px] transition-colors duration-300 ${eyebrowClass}`}>
                        {pillar.eyebrow}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-7 transition-colors duration-300 ${barClass}`}
                      />
                    </div>

                    <h3 className="font-editorial mt-4 text-2xl transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.85rem]">
                      {pillar.title}
                    </h3>
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed transition-colors duration-300 sm:text-[0.95rem] ${bodyClass}`}
                  >
                    {pillar.text}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </ScrollChapter>
  );
};
