import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEOHead } from '@/components/seo/SEOHead';
import { BrandMonogramCT } from '@/components/ui/BrandMarks';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Página não encontrada | Coelho & Tavares Advocacia"
        description="O endereço acessado não foi localizado no portal da Coelho & Tavares Advocacia."
        canonicalPath="/404"
      />

      <section className="flex min-h-[80svh] items-center bg-trama-navy pt-28 pb-20 text-white">
        <div className="editorial-container max-w-3xl">
          <BrandMonogramCT tone="gold" className="h-12 w-auto" />
          <span className="font-eyebrow mt-6 block text-gold">Endereço não localizado</span>
          <h1 className="font-editorial mt-3 text-4xl text-white sm:text-6xl">
            A PÁGINA SOLICITADA NÃO ESTÁ DISPONÍVEL.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
            Verifique o endereço digitado ou retorne à página inicial para navegar pelas áreas de
            atuação, unidades e conteúdos do escritório.
          </p>
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <Link
              to="/"
              className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
            >
              <span>Voltar para o início</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              to="/areas-de-atuacao"
              className="btn-ct bg-navy-mid text-white transition-colors hover:bg-white hover:text-navy"
            >
              <span>Áreas de Atuação</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-gold" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
