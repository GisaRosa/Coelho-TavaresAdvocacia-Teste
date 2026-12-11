import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import { BrandSeal, BrandMonogramCT, PartnerEditorialPortrait } from '@/components/ui/BrandMarks';
import {
  EditorialReveal,
  MaskLinesReveal,
  ProgressiveImageReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
import { siteConfig } from '@/data/siteConfig';
import { partners } from '@/data/partners';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';

const valuesLedger = [
  {
    title: 'Condução Direta pelos Sócios',
    text: 'Míriam da Silva Coelho e Arinaldo Tavares dos Santos Júnior participam pessoalmente da escuta inicial, da orientação jurídica e do acompanhamento das audiências e processos.',
  },
  {
    title: 'Análise Documental Criteriosa',
    text: 'Antes de qualquer requerimento administrativo ou ação judicial, examinamos documentos, vínculos, laudos, cálculos e prazos aplicáveis a cada situação individual.',
  },
  {
    title: 'Visão Integrada entre Trabalho e INSS',
    text: 'Avaliamos de forma conjunta os reflexos trabalhistas e previdenciários quando um mesmo fato, como vínculo sem registro ou acidente, repercute nas duas esferas.',
  },
  {
    title: 'Ética, Clareza e Sigilo Profissional',
    text: 'Atuamos em estrita observância ao Código de Ética e Disciplina da OAB, com explicação acessível ao cidadão e reserva absoluta das informações confiadas.',
  },
];

export const EscritorioPage: React.FC = () => {
  const { openAttendance } = useAttendanceModal();
  const breadcrumbs = [{ label: 'O Escritório' }];

  return (
    <>
      <SEOHead
        title="O Escritório | Coelho & Tavares Advocacia Especializada"
        description="Conheça a história, a metodologia de atuação, os pilares éticos e a relevância institucional do escritório Coelho & Tavares Advocacia."
        canonicalPath="/escritorio"
        ogImage="/images/hero-escritorio.webp"
        breadcrumbs={breadcrumbs}
      />

      {/* Hero Institucional */}
      <section className="relative overflow-hidden bg-trama-navy pt-32 pb-20 text-white lg:pt-40 lg:pb-28">
        <div className="editorial-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="font-eyebrow text-gold">
                Institucional • Coelho &amp; Tavares Advocacia
              </span>
              <MaskLinesReveal
                as="h1"
                immediate
                lines={[
                  'ADVOCACIA PRÓXIMA DAS PESSOAS,',
                  <span key="g" className="text-gold">
                    FIRME NA LEI E CLARA EM CADA EXPLICAÇÃO.
                  </span>,
                ]}
                className="font-editorial mt-4 text-[2.3rem] text-white sm:text-6xl lg:text-[4.4rem]"
              />
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="flex items-center gap-5 bg-navy-deep p-6">
                <BrandSeal variant="dark" className="h-20 w-20 shrink-0" />
                <p className="text-xs leading-relaxed text-white/80">
                  Sociedade formada pela união de trajetórias consolidadas na advocacia pernambucana.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trajetória e Relevância da Banca */}
      <section className="surface-light bg-white py-20 lg:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-6 space-y-6">
              <span className="font-eyebrow inline-block bg-gold px-3.5 py-1.5 text-navy">
                Nossa Essência e Relevância
              </span>
              <h2 className="font-editorial text-3xl text-navy sm:text-4xl lg:text-5xl">
                UM ESCRITÓRIO FEITO PARA ACOLHER E GARANTIR OS DIREITOS DE QUEM TRABALHA.
              </h2>
              <p className="text-base leading-relaxed text-navy/85">
                Míriam da Silva Coelho (OAB/PE 30.592, com passagem como assessora de magistrado no
                TJPE) e Arinaldo Tavares dos Santos Júnior (OAB/PE 28.112, especialista em Direito
                Trabalhista e Direito Civil) somam suas trajetórias na Coelho &amp; Tavares
                Advocacia com foco especial na defesa das pessoas, trabalhadores e famílias.
              </p>
              <p className="text-base leading-relaxed text-navy/85">
                Na rotina real de nossas unidades em Santa Cruz do Capibaribe e Caruaru, e no
                atendimento online para todo o país, orientamos diariamente mães que buscam o
                Salário-Maternidade, trabalhadores com sequelas para avaliação do Auxílio-Acidente e
                pessoas que trabalharam na informalidade ou sob descumprimento contratual.
              </p>
              <p className="text-base leading-relaxed text-navy/85">
                Nossa missão é transformar o conhecimento técnico da lei em amparo acessível, humano
                e eficiente, tratando cada história com o respeito e a dedicação que ela merece.
              </p>
            </EditorialReveal>

            <div className="lg:col-span-6 space-y-5">
              <ProgressiveImageReveal className="clip-ct-notch">
                <EditorialPicture
                  basePath={siteConfig.images.heroEscritorio}
                  alt="Fachada oficial em vidro do escritório Coelho & Tavares Advocacia"
                  rawQuality
                  overlay="none"
                  className="aspect-[16/10] w-full"
                />
              </ProgressiveImageReveal>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <ProgressiveImageReveal>
                  <EditorialPicture
                    basePath={siteConfig.images.atendimentoEstrategico}
                    alt="Sala interna real de atendimento do escritório Coelho & Tavares Advocacia"
                    rawQuality
                    overlay="none"
                    className="aspect-[16/10] w-full"
                  />
                </ProgressiveImageReveal>
                <ProgressiveImageReveal>
                  <EditorialPicture
                    basePath={siteConfig.images.escritorioRecepcaoReal}
                    alt="Divisória institucional em vidro e recepção real da Coelho & Tavares Advocacia"
                    rawQuality
                    overlay="none"
                    className="aspect-[16/10] w-full"
                  />
                </ProgressiveImageReveal>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="bg-navy p-6 text-white">
                  <span className="font-eyebrow text-gold">Foco Principal</span>
                  <p className="font-editorial mt-2 text-2xl">Trabalhador e INSS</p>
                  <p className="mt-2 text-xs leading-relaxed text-white/80">
                    Salário-Maternidade, Auxílio-Acidente, Rescisão Indireta, Trabalho sem Registro,
                    Família, Consumidor, Cível e Empresarial.
                  </p>
                </div>
                <div className="bg-gold p-6 text-navy">
                  <span className="font-eyebrow text-navy/75">Atuação Híbrida</span>
                  <p className="font-editorial mt-2 text-2xl">Presencial e Digital</p>
                  <p className="mt-2 text-xs leading-relaxed text-navy/85">
                    Estrutura física reservada e reuniões remotas por videoconferência para qualquer
                    localidade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Princípios em ledger arquitetônico aberto sem cards quadrados */}
      <section className="surface-light bg-trama-light py-20 lg:py-28">
        <div className="editorial-container">
          <EditorialReveal className="max-w-3xl">
            <span className="font-eyebrow text-navy/65">Padrão de Atuação</span>
            <h2 className="font-editorial mt-3 text-3xl text-navy sm:text-5xl">
              OS PILARES QUE ORIENTAM O ESCRITÓRIO.
            </h2>
          </EditorialReveal>

          <StaggerGroup stagger={0.11} className="mt-12 space-y-3">
            {valuesLedger.map((item) => (
              <StaggerItem key={item.title}>
                <div className="grid grid-cols-1 items-baseline gap-4 bg-white/85 p-7 sm:p-9 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="font-editorial text-2xl text-navy sm:text-3xl">{item.title}</h3>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-sm leading-relaxed text-navy/80 sm:text-base">{item.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Síntese dos Sócios */}
      <section className="surface-light bg-white py-20 lg:py-28">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-eyebrow text-navy/65">Liderança Técnica</span>
              <h2 className="font-editorial mt-3 text-3xl text-navy sm:text-5xl">
                SÓCIOS TITULARES DA BANCA.
              </h2>
            </div>
            <Link
              to="/socios"
              className="btn-ct bg-navy text-gold transition-colors hover:bg-gold hover:text-navy"
            >
              <span>Ver perfis completos</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {partners.map((partner) => (
              <div key={partner.slug} className="flex flex-col bg-paper sm:flex-row">
                <div className="shrink-0 sm:w-2/5">
                  <PartnerEditorialPortrait
                    partner={partner}
                    className="aspect-[4/5] w-full sm:aspect-auto sm:h-full sm:min-h-[300px]"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:w-3/5">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-navy/65">
                      {partner.oab.label}
                    </span>
                    <h3 className="font-editorial mt-2 text-2xl text-navy sm:text-3xl">
                      {partner.fullName}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-navy/80">{partner.shortBio}</p>
                  </div>
                  <Link
                    to={partner.route}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-navy hover:underline"
                  >
                    <span>Ler biografia completa</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Institucional */}
      <section className="bg-navy py-16 text-white lg:py-24">
        <div className="editorial-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <BrandMonogramCT tone="gold" className="h-7 w-auto" />
              <span className="font-eyebrow text-gold">Coelho &amp; Tavares Advocacia</span>
            </div>
            <h2 className="font-editorial mt-4 text-3xl text-white sm:text-5xl">
              APRESENTE SUA DEMANDA PARA ANÁLISE TÉCNICA DO ESCRITÓRIO.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openAttendance({ source: 'escritorio_page' })}
            className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
          >
            <span>Agendar atendimento</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </section>
    </>
  );
};
