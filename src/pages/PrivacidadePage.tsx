import React from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { siteConfig } from '@/data/siteConfig';

export const PrivacidadePage: React.FC = () => {
  const breadcrumbs = [{ label: 'Política de Privacidade' }];

  return (
    <>
      <SEOHead
        title="Política de Privacidade e Proteção de Dados (LGPD) | Coelho & Tavares Advocacia"
        description="Política de Privacidade e diretrizes de proteção de dados pessoais do escritório Coelho & Tavares Advocacia, em conformidade com a Lei nº 13.709/2018 (LGPD)."
        canonicalPath="/politica-de-privacidade"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-trama-navy pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="editorial-container max-w-4xl">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <span className="font-eyebrow text-gold">Conformidade Legal • LGPD</span>
          <h1 className="font-editorial mt-4 text-4xl text-white sm:text-6xl">
            POLÍTICA DE PRIVACIDADE
          </h1>
          <p className="mt-4 text-sm text-white/80">
            Diretrizes sobre coleta, tratamento, segurança e direitos dos titulares de dados
            pessoais no portal institucional de {siteConfig.firmName}.
          </p>
        </div>
      </section>

      <section className="surface-light bg-white py-16 lg:py-24">
        <div className="editorial-container max-w-4xl space-y-10 text-sm leading-[1.8] text-navy/90 sm:text-base">
          <div className="space-y-3">
            <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
               COMPROMISSO COM A PRIVACIDADE E A LGPD
            </h2>
            <p>
              O escritório <strong>{siteConfig.firmName}</strong>, com sede principal na{' '}
              {siteConfig.units[0].address.fullDisplay}, adota padrões rigorosos de ética,
              confidencialidade e proteção de dados pessoais, em conformidade com a Lei Geral de
              Proteção de Dados Pessoais (Lei nº 13.709/2018) e com o Estatuto da Advocacia e da
              OAB.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
              DADOS COLETADOS NESTE PORTAL
            </h2>
            <p>
              Coletamos apenas os dados estritamente necessários ao atendimento institucional quando
              fornecidos voluntariamente pelo usuário por meio do formulário de contato: nome
              completo, endereço de e-mail, número de telefone, unidade ou modalidade de preferência
              e breve resumo do assunto.
            </p>
            <p>
              Orientamos expressamente que os usuários não enviem documentos sensíveis, senhas ou
              informações sigilosas por formulários abertos antes da formalização do atendimento.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
              FINALIDADES DO TRATAMENTO
            </h2>
            <p>
              As informações recebidas destinam-se exclusivamente a responder solicitações de
              contato, organizar agendamentos presenciais nas unidades de Santa Cruz do Capibaribe e
              Caruaru ou por videoconferência, cumprir obrigações legais e resguardar a segurança
              técnica do portal. O escritório não comercializa nem compartilha dados pessoais para
              fins publicitários.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
              COOKIES E MÉTRICAS DE NAVEGAÇÃO
            </h2>
            <p>
              Este site utiliza armazenamento técnico essencial para registrar sua preferência de
              privacidade e, somente mediante aceitação expressa no aviso de cookies, ferramentas
              analíticas voltadas à mensuração agregada de desempenho e acessibilidade das páginas.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl text-navy sm:text-3xl">
              DIREITOS DO TITULAR DE DADOS
            </h2>
            <p>
              Nos termos do artigo 18 da LGPD, o titular pode solicitar confirmação da existência de
              tratamento, acesso, correção de dados incompletos ou desatualizados, eliminação de
              dados tratados com consentimento e informações sobre o uso de seus dados pelos canais
              oficiais de atendimento indicados na página de contato ({siteConfig.generalContact.phoneDisplay}).
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
