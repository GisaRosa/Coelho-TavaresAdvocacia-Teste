import React from 'react';
import { siteConfig } from '@/data/siteConfig';
import type { PartnerProfile } from '@/data/partners';

export const BrandLogoHorizontal: React.FC<{
  variant?: 'dark' | 'light';
  className?: string;
}> = ({ variant = 'dark', className = 'h-10 w-auto' }) => {
  const src =
    variant === 'dark'
      ? siteConfig.brandAssets.logoHorizontalDark
      : siteConfig.brandAssets.logoHorizontalLight;
  return (
    <img
      src={src}
      alt="Coelho & Tavares Advocacia"
      width={301}
      height={50}
      className={`select-none object-contain ${className}`}
    />
  );
};

export const BrandLogoStacked: React.FC<{
  variant?: 'dark' | 'light';
  className?: string;
}> = ({ variant = 'dark', className = 'h-24 w-auto' }) => {
  const src =
    variant === 'dark'
      ? siteConfig.brandAssets.logoStackedDark
      : siteConfig.brandAssets.logoStackedLight;
  return (
    <img
      src={src}
      alt="Coelho & Tavares Advocacia"
      width={226}
      height={92}
      className={`select-none object-contain ${className}`}
    />
  );
};

export const BrandSeal: React.FC<{
  variant?: 'dark' | 'light';
  className?: string;
}> = ({ variant = 'dark', className = 'h-28 w-28' }) => {
  const src =
    variant === 'dark' ? siteConfig.brandAssets.sealDark : siteConfig.brandAssets.sealLight;
  return (
    <img
      src={src}
      alt="Selo institucional Coelho & Tavares Advocacia Especializada"
      width={220}
      height={220}
      className={`select-none object-contain ${className}`}
    />
  );
};

export const BrandMonogramCT: React.FC<{
  tone?: 'gold' | 'navy' | 'white';
  className?: string;
  decorative?: boolean;
}> = ({ tone = 'gold', className = 'h-16 w-auto', decorative = true }) => {
  const src =
    tone === 'gold'
      ? siteConfig.brandAssets.monogramGold
      : tone === 'navy'
      ? siteConfig.brandAssets.monogramNavy
      : siteConfig.brandAssets.monogramWhite;
  return (
    <img
      src={src}
      alt={decorative ? '' : 'Monograma CT Coelho & Tavares'}
      aria-hidden={decorative}
      width={198}
      height={154}
      className={`select-none object-contain ${className}`}
    />
  );
};

/**
 * Retrato institucional dos sócios:
 * - Quando `partner.portraitUrl` estiver preenchido, exibe a fotografia oficial real.
 * - Enquanto a fotografia oficial estiver pendente (Regra 4 e Seção 17), exibe composição
 *   arquitetônica da marca sem recorrer a fotos genéricas de banco de imagens.
 */
export const PartnerEditorialPortrait: React.FC<{
  partner: PartnerProfile;
  className?: string;
}> = ({ partner, className = 'aspect-[4/5]' }) => {
  if (partner.portraitBasePath || partner.portraitUrl) {
    const base = partner.portraitBasePath;
    return (
      <div className={`relative overflow-hidden bg-navy-deep ${className}`}>
        <picture className="block h-full w-full">
          {base && <source srcSet={`${base}.avif`} type="image/avif" />}
          {base && <source srcSet={`${base}.webp`} type="image/webp" />}
          <img
            src={partner.portraitUrl || `${base}.webp`}
            alt={`Retrato oficial de ${partner.fullName}, ${partner.oab.label}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[center_14%]"
          />
        </picture>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-trama-navy p-7 sm:p-9 ${className}`}
      role="img"
      aria-label={`Espaço reservado para fotografia oficial de ${partner.fullName}`}
    >
      {/* Bloco diagonal inspirado na inclinação do monograma CT */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-0 h-full w-1/2 bg-navy-mid/55"
        style={{ clipPath: 'polygon(36% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <span className="inline-block bg-gold/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
          Retrato oficial em atualização
        </span>
        <BrandMonogramCT tone="gold" className="h-8 w-auto opacity-80" />
      </div>

      <div className="relative z-10 my-auto py-8">
        <span
          aria-hidden="true"
          className="font-editorial block text-[5.5rem] leading-none text-gold/25 sm:text-[7rem]"
        >
          {partner.monogramInitials}
        </span>
      </div>

      <div className="relative z-10 bg-navy-deep/85 p-4">
        <p className="font-eyebrow text-gold">{partner.roleTitle}</p>
        <p className="mt-1 text-sm font-semibold text-white">{partner.fullName}</p>
      </div>
    </div>
  );
};
