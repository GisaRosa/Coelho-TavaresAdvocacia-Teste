import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { partners } from '@/data/partners';
import { PartnerEditorialPortrait } from '@/components/ui/BrandMarks';
import {
  MaskLinesReveal,
  ScrollChapter,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';

export const HomePartnersSection: React.FC = () => {
  return (
    <ScrollChapter
      ariaLabel="Apresentação dos sócios titulares"
      className="surface-light bg-trama-light py-20 sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-eyebrow inline-block bg-gold px-3.5 py-1.5 text-[11px] text-navy">
              Corpo Jurídico
            </span>
            <MaskLinesReveal
              as="h2"
              lines={['QUEM CONDUZ O SEU CASO.']}
              className="font-editorial mt-4 text-[2.35rem] text-navy sm:text-5xl lg:text-[4.15rem]"
            />
          </div>

          <Link
            to="/socios"
            className="btn-ct group bg-navy text-gold transition-colors duration-200 hover:bg-gold hover:text-navy"
          >
            <span>Currículos completos</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Spread editorial aberto sem linhas finas, sem números decorativos e com botões quadrados */}
        <StaggerGroup
          stagger={0.16}
          className="mt-14 grid grid-cols-1 gap-14 lg:mt-16 lg:grid-cols-2 lg:gap-16"
        >
          {partners.map((partner) => (
            <StaggerItem key={partner.slug}>
              <div className="group flex h-full flex-col justify-between">
                <div>
                  <Link to={partner.route} className="relative block overflow-hidden">
                    <PartnerEditorialPortrait
                      partner={partner}
                      className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                      <span className="inline-block bg-navy-deep/95 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-gold">
                        {partner.oab.label}
                      </span>
                    </div>
                  </Link>

                  <div className="pt-7">
                    <span className="font-eyebrow text-[11px] text-navy/60">
                      {partner.primaryArea}
                    </span>

                    <h3 className="font-editorial mt-2 text-3xl text-navy sm:text-4xl">
                      {partner.fullName}
                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-navy/75 sm:text-[0.95rem]">
                      {partner.academicBackground.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <Link
                    to={partner.route}
                    className="btn-ct bg-navy text-white transition-colors duration-200 hover:bg-gold hover:text-navy"
                  >
                    <span>Ver trajetória</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-gold group-hover:text-navy" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </ScrollChapter>
  );
};
