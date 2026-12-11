import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink, MapPin, Video } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { buildWhatsAppUrl, siteConfig } from '@/data/siteConfig';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import { WhatsAppLogo } from '@/components/ui/OfficialChannelIcons';
import {
  EDITORIAL_EASE,
  MaskLinesReveal,
  ScrollChapter,
} from '@/components/ui/MotionPrimitives';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';
import { trackEvent } from '@/lib/analytics';

type LocationTab = 'santa-cruz' | 'caruaru' | 'online';

export const HomeUnitsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LocationTab>('santa-cruz');
  const prefersReduced = useReducedMotion();
  const { openAttendance } = useAttendanceModal();
  const [hqUnit, caruaruUnit] = siteConfig.units;

  const hqMapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${hqUnit.mapQuery}`;
  const hqMapsEmbedUrl = `https://www.google.com/maps?q=${hqUnit.mapQuery}&output=embed`;
  const primaryPhone = siteConfig.generalContact.phones[0];

  const tabs: { id: LocationTab; label: string }[] = [
    { id: 'santa-cruz', label: 'Santa Cruz (Sede)' },
    { id: 'caruaru', label: 'Caruaru' },
    { id: 'online', label: 'Online (Brasil)' },
  ];

  return (
    <ScrollChapter
      id="localizacao-e-contato"
      ariaLabel="Localização, atendimento e contato"
      className="relative overflow-hidden bg-trama-navy py-20 text-white sm:py-28 lg:py-36"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Coluna Esquerda: Seletor Interativo Quadrado + Botões Padrão */}
          <div className="lg:col-span-5">
            <span className="font-eyebrow inline-block bg-navy-deep px-3.5 py-1.5 text-[11px] text-gold">
              Atendimento e Localização
            </span>

            <MaskLinesReveal
              as="h2"
              lines={[
                'VAMOS CONVERSAR',
                <span key="g" className="text-gold">
                  SOBRE O SEU CASO.
                </span>,
              ]}
              className="font-editorial mt-4 text-[2.35rem] text-white sm:text-5xl lg:text-[4rem]"
            />

            {/* Seletor interativo quadrado sem bordas */}
            <div
              role="tablist"
              aria-label="Escolher unidade ou atendimento online"
              className="mt-8 inline-flex flex-wrap gap-1.5 bg-navy-deep p-1.5"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className="relative min-h-[42px] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.13em] transition-colors"
                  >
                    {active && (
                      <motion.span
                        layoutId="locationUnitActiveSquare"
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        className="pointer-events-none absolute inset-0 bg-gold"
                      />
                    )}
                    <span className={`relative z-10 ${active ? 'text-navy' : 'text-white/75'}`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Informação enxuta sem travessão */}
            <div className="mt-8 min-h-[150px]">
              <AnimatePresence mode="wait">
                {activeTab === 'santa-cruz' && (
                  <motion.div
                    key="info-sc"
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  >
                    <p className="flex items-start gap-2.5 text-base font-medium leading-relaxed text-white/90">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />
                      <span>
                        {hqUnit.address.fullDisplay}, CEP {hqUnit.address.postalCode}
                      </span>
                    </p>
                    <p className="mt-2 pl-6.5 text-xs text-white/65">{hqUnit.hours.display}.</p>
                    <div className="mt-4 pl-6.5 flex flex-wrap items-center gap-5">
                      <a
                        href={hqMapsExternalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-gold hover:text-white"
                      >
                        <span>Traçar rota no Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <Link
                        to={hqUnit.route}
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-white/75 hover:text-white"
                      >
                        <span>Detalhes da sede</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'caruaru' && (
                  <motion.div
                    key="info-caruaru"
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  >
                    <p className="flex items-start gap-2.5 text-base font-medium leading-relaxed text-white/90">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />
                      <span>{caruaruUnit.address.fullDisplay}</span>
                    </p>
                    <p className="mt-2 pl-6.5 text-sm leading-relaxed text-white/75">
                      Reuniões presenciais reservadas diretamente com os sócios mediante agendamento
                      prévio.
                    </p>
                    <div className="mt-4 pl-6.5">
                      <Link
                        to={caruaruUnit.route}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-gold hover:text-white"
                      >
                        <span>Ver página de Caruaru</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'online' && (
                  <motion.div
                    key="info-online"
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  >
                    <p className="flex items-start gap-2.5 text-base font-medium leading-relaxed text-white/90">
                      <Video className="mt-1 h-4 w-4 shrink-0 text-gold" />
                      <span>Atendimento digital por celular ou computador para todo o Brasil</span>
                    </p>
                    <p className="mt-2 pl-6.5 text-sm leading-relaxed text-white/75">
                      Envio digital seguro de documentos e acompanhamento processual completo sem
                      sair de casa.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Botões quadrados padronizados (.btn-ct) sem contornos */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() =>
                  openAttendance({
                    unitId: activeTab === 'caruaru' ? 'caruaru' : 'santa-cruz',
                    source: `home_location_${activeTab}`,
                  })
                }
                className="btn-ct group bg-gold text-navy transition-colors duration-200 hover:bg-white"
              >
                <span>Agendar atendimento</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de conversar sobre o meu caso com o escritório Coelho & Tavares Advocacia.',
                  primaryPhone.whatsappDigits
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { origin: 'home_bottom_stage' })}
                className="btn-ct group bg-navy-mid text-white transition-colors duration-200 hover:bg-white hover:text-navy"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsAppLogo className="h-4 w-4 text-gold group-hover:text-navy" />
                  <span>WhatsApp Direto</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-gold group-hover:text-navy" />
              </a>
            </div>
          </div>

          {/* Coluna Direita: Mapa Google ao vivo sem contorno de linha fina */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeTab === 'santa-cruz' ? (
                <motion.div
                  key="stage-map"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="overflow-hidden bg-navy-deep p-2"
                >
                  <iframe
                    title="Localização da sede Coelho & Tavares Advocacia no Google Maps"
                    src={hqMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-[340px] w-full sm:h-[420px]"
                    style={{ border: 0 }}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={`stage-img-${activeTab}`}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="relative h-[340px] w-full overflow-hidden sm:h-[420px]"
                >
                  <EditorialPicture
                    basePath={
                      activeTab === 'caruaru'
                        ? siteConfig.images.caruaruPanorama
                        : siteConfig.images.escritorioRecepcaoReal
                    }
                    alt={
                      activeTab === 'caruaru'
                        ? 'Vista urbana de Caruaru, Pernambuco'
                        : 'Sala e recepção reais do escritório Coelho & Tavares Advocacia para atendimento presencial e digital'
                    }
                    rawQuality={activeTab !== 'caruaru'}
                    overlay={activeTab === 'caruaru' ? 'editorial-duotone' : 'none'}
                    className="h-full w-full"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="bg-navy-deep/95 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold">
                      {activeTab === 'caruaru'
                        ? 'Caruaru • Agendamento Presencial'
                        : 'Videoconferência • Todo o Brasil'}
                    </span>
                    <Link
                      to="/contato"
                      className="bg-gold px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy hover:bg-white"
                    >
                      Página de contato
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ScrollChapter>
  );
};
