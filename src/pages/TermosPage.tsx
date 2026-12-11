import React from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { siteConfig } from '@/data/siteConfig';

export const TermosPage: React.FC = () => {
  const breadcrumbs = [{ label: 'Termos de Uso' }];

  return (
    <>
      <SEOHead
        title="Termos de Uso | Coelho & Tavares Advocacia"
        description="Termos e condições de uso institucional e informativo do portal Coelho & Tavares Advocacia."
        canonicalPath="/termos-de-uso"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-trama-navy pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="editorial-container max-w-4xl">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <span className="font-eyebrow text-gold">Diretrizes Institucionais</span>
          <h1 className="font-editorial mt-4 text-4xl text-white sm:text-6xl">
            TERMOS DE USO
          </h1>
          <p className="mt-4 text-sm text-white/80">
            Condições de acesso e natureza informativa do conteúdo disponibilizado por{' '}
            {siteConfig.firmName}.
          </p>
        </div>
      </section>

      <section className="surface-light bg-white py-16 lg:py-24">
        <div className="editorial-container max-w-4xl space-y-10 text-sm leading-[1.8] text-navy/90 sm:text-base">
          <div className="space-y-3">
            <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
              NATUREZA INFORMATIVA E EDUCATIVA DO CONTEÚDO
            </h2>
            <p>
              Todo o conteúdo publicado neste site, incluindo textos institucionais, descrições de
              áreas de atuação, perguntas frequentes e artigos jurídicos, possui finalidade
              exclusivamente informativa e educativa, em estrita conformidade com a Lei nº
              8.906/1994, o Código de Ética e Disciplina da OAB e o Provimento nº 205/2021.
            </p>
            <p>
              Nenhuma publicação deste portal constitui parecer jurídico individualizado nem
              promessa ou garantia de resultado administrativo ou judicial.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
              AUSÊNCIA DE CONTRATAÇÃO AUTOMÁTICA
            </h2>
            <p>
              A navegação neste site ou o envio de mensagem pelo formulário de contato destinam-se
              apenas à triagem inicial de agendamento e não estabelecem, por si sós, vínculo
              contratual de mandato ou prestação de serviços advocatícios, o qual somente se
              formaliza mediante instrumento próprio celebrado com os sócios.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
              PROPRIEDADE INTELECTUAL E IDENTIDADE VISUAL
            </h2>
            <p>
              A denominação <strong>{siteConfig.firmName}</strong>, o logotipo oficial, o monograma
              CT, o selo institucional, os textos autorais e a arquitetura visual deste portal são
              protegidos pela legislação de propriedade intelectual, sendo vedada sua reprodução
              indevida ou utilização desautorizada por terceiros.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
