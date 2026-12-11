import React from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { HomeHeroSection } from '@/components/home/HomeHeroSection';
import { HomeInstitutionalSection } from '@/components/home/HomeInstitutionalSection';
import { HomePriorityDemandsSection } from '@/components/home/HomePriorityDemandsSection';
import { HomeSpecialtiesSection } from '@/components/home/HomeSpecialtiesSection';
import { HomePartnersSection } from '@/components/home/HomePartnersSection';
import { HomeBlogSection } from '@/components/home/HomeBlogSection';
import { HomeUnitsSection } from '@/components/home/HomeUnitsSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Coelho & Tavares Advocacia | Direito Previdenciário, Trabalhista e Cidadania"
        description="Coelho & Tavares Advocacia: atendimento humano, técnico e direto com os sócios em Direito Previdenciário (Salário-Maternidade, Auxílio-Acidente, BPC/LOAS), Trabalhista, Empresarial, Família, Consumidor e Cível."
        canonicalPath="/"
        ogImage="/images/hero-escritorio.webp"
      />
      {/* 1. Conhecer o escritório */}
      <HomeHeroSection />
      <HomeInstitutionalSection />

      {/* 2. Entender as áreas de atuação (interativo e enxuto; detalhes nas páginas internas) */}
      <HomePriorityDemandsSection />
      <HomeSpecialtiesSection />

      {/* 3. Conhecer os profissionais (editorial aberto; currículos completos em /socios) */}
      <HomePartnersSection />

      {/* 4. Encontrar informações relevantes (destaques + ponte para /artigos e /perguntas-frequentes) */}
      <HomeBlogSection />

      {/* 5. Entrar em contato e saber a localização (mapa interativo integrado) */}
      <HomeUnitsSection />
    </>
  );
};
