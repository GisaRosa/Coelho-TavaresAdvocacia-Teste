import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, MapPin, Video, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl, siteConfig } from '@/data/siteConfig';
import { priorityDemands, specialties } from '@/data/specialties';
import { trackEvent } from '@/lib/analytics';
import { BrandMonogramCT } from '@/components/ui/BrandMarks';
import { WhatsAppLogo } from '@/components/ui/OfficialChannelIcons';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

interface OpenAttendanceOptions {
  areaSlug?: string;
  topic?: string;
  unitId?: 'santa-cruz' | 'caruaru';
  source?: string;
}

interface AttendanceModalContextValue {
  openAttendance: (options?: OpenAttendanceOptions) => void;
  closeAttendance: () => void;
}

const AttendanceModalContext = createContext<AttendanceModalContextValue | null>(null);

export const useAttendanceModal = (): AttendanceModalContextValue => {
  const ctx = useContext(AttendanceModalContext);
  if (!ctx) {
    throw new Error('useAttendanceModal must be used inside AttendanceModalProvider');
  }
  return ctx;
};

export const AttendanceModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedModality, setSelectedModality] = useState<'santa-cruz' | 'caruaru' | 'digital'>('santa-cruz');
  const [selectedArea, setSelectedArea] = useState<string>('');
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const navigate = useNavigate();

  const openAttendance = useCallback((options?: OpenAttendanceOptions) => {
    if (options?.areaSlug !== undefined) setSelectedArea(options.areaSlug);
    if (options?.topic !== undefined) {
      setSelectedTopic(options.topic);
    } else if (!options?.areaSlug) {
      setSelectedTopic('');
    }
    if (options?.unitId) setSelectedModality(options.unitId);
    setCopiedSummary(false);
    setIsOpen(true);
    trackEvent('interact_unit', {
      action: 'open_attendance_modal',
      source: options?.source || 'global',
    });
  }, []);

  const closeAttendance = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAttendance();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeAttendance]);

  const activeSpecialtyName =
    specialties.find((s) => s.slug === selectedArea)?.name || 'Orientação Jurídica Geral';

  const modalityTitle =
    selectedModality === 'santa-cruz'
      ? 'Presencial • Sede Santa Cruz do Capibaribe'
      : selectedModality === 'caruaru'
      ? 'Presencial • Unidade Caruaru'
      : 'Atendimento Digital • Online para qualquer cidade';

  const handleSelectPriorityDemand = (demandLabel: string, specialtySlug: string) => {
    if (selectedTopic === demandLabel) {
      setSelectedTopic('');
    } else {
      setSelectedTopic(demandLabel);
      setSelectedArea(specialtySlug);
    }
  };

  const summaryMessage = (() => {
    const topicLine = selectedTopic ? `\nSituação específica: ${selectedTopic}.` : '';
    return `Olá! Gostaria de conversar sobre o meu caso com o escritório Coelho & Tavares Advocacia.\nComo prefiro ser atendido(a): ${modalityTitle}.\nÁrea: ${activeSpecialtyName}.${topicLine}`;
  })();

  const handleProceedToContact = () => {
    const params = new URLSearchParams();
    if (selectedArea) params.set('area', selectedArea);
    if (selectedTopic) params.set('assunto', selectedTopic);
    params.set('modalidade', selectedModality);
    closeAttendance();
    navigate(`/contato?${params.toString()}`);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopiedSummary(true);
      trackEvent('click_whatsapp', { mode: 'copy_summary', modality: selectedModality });
      setTimeout(() => setCopiedSummary(false), 3000);
    } catch {
      handleProceedToContact();
    }
  };

  return (
    <AttendanceModalContext.Provider value={{ openAttendance, closeAttendance }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end bg-navy-deep/80 backdrop-blur-sm"
            onClick={closeAttendance}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="attendance-drawer-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto bg-navy text-white p-6 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <BrandMonogramCT tone="gold" className="h-7 w-auto" />
                    <span className="font-eyebrow text-gold">Agendamento Simplificado</span>
                  </div>
                  <button
                    type="button"
                    onClick={closeAttendance}
                    aria-label="Fechar painel de atendimento"
                    className="flex h-11 w-11 items-center justify-center bg-navy-mid text-white transition-colors duration-200 hover:bg-gold hover:text-navy"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <h2
                  id="attendance-drawer-title"
                  className="font-editorial mt-7 text-3xl text-white sm:text-4xl"
                >
                  CONTE QUAL É A SUA SITUAÇÃO E COMO PREFERE SER ATENDIDO(A).
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Escolha abaixo o tema do seu caso e se prefere conversar presencialmente em nossas
                  unidades ou pelo celular/computador sem sair de casa.
                </p>

                {/* Atalhos rápidos quadrados sem bordas */}
                <div className="mt-6">
                  <p className="font-eyebrow text-[11px] text-gold/85">Casos mais procurados</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {priorityDemands.map((demand) => {
                      const active = selectedTopic === demand.shortLabel;
                      return (
                        <button
                          key={demand.id}
                          type="button"
                          onClick={() =>
                            handleSelectPriorityDemand(demand.shortLabel, demand.specialtySlug)
                          }
                          className={`min-h-[42px] px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 ${
                            active
                              ? 'bg-gold text-navy'
                              : 'bg-navy-deep text-white/90 hover:bg-navy-mid hover:text-gold'
                          }`}
                        >
                          {demand.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Seleção de modalidade em blocos sólidos sem bordas finas */}
                <div className="mt-6 space-y-2.5">
                  <p className="font-eyebrow text-gold/90">Onde prefere ser atendido(a)?</p>

                  <button
                    type="button"
                    onClick={() => setSelectedModality('santa-cruz')}
                    className={`flex w-full items-start gap-4 p-4 text-left transition-colors duration-200 ${
                      selectedModality === 'santa-cruz'
                        ? 'bg-gold text-navy'
                        : 'bg-navy-mid/70 text-white hover:bg-navy-mid'
                    }`}
                  >
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0" />
                    <div>
                      <span className="block text-sm font-bold uppercase tracking-wider">
                        Santa Cruz do Capibaribe (Presencial)
                      </span>
                      <span
                        className={`mt-1 block text-xs leading-relaxed ${
                          selectedModality === 'santa-cruz' ? 'text-navy/85' : 'text-white/75'
                        }`}
                      >
                        {siteConfig.units[0].address.fullDisplay}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedModality('caruaru')}
                    className={`flex w-full items-start gap-4 p-4 text-left transition-colors duration-200 ${
                      selectedModality === 'caruaru'
                        ? 'bg-gold text-navy'
                        : 'bg-navy-mid/70 text-white hover:bg-navy-mid'
                    }`}
                  >
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0" />
                    <div>
                      <span className="block text-sm font-bold uppercase tracking-wider">
                        Caruaru (Presencial)
                      </span>
                      <span
                        className={`mt-1 block text-xs leading-relaxed ${
                          selectedModality === 'caruaru' ? 'text-navy/85' : 'text-white/75'
                        }`}
                      >
                        {siteConfig.units[1].address.fullDisplay}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedModality('digital')}
                    className={`flex w-full items-start gap-4 p-4 text-left transition-colors duration-200 ${
                      selectedModality === 'digital'
                        ? 'bg-gold text-navy'
                        : 'bg-navy-mid/70 text-white hover:bg-navy-mid'
                    }`}
                  >
                    <Video className="mt-0.5 h-5 w-5 shrink-0" />
                    <div>
                      <span className="block text-sm font-bold uppercase tracking-wider">
                        Atendimento Online (Pelo Celular ou Computador)
                      </span>
                      <span
                        className={`mt-1 block text-xs leading-relaxed ${
                          selectedModality === 'digital' ? 'text-navy/85' : 'text-white/75'
                        }`}
                      >
                        Converse de qualquer cidade com a mesma atenção e envie fotos/documentos de
                        forma simples e segura.
                      </span>
                    </div>
                  </button>
                </div>

                {/* Área de interesse */}
                <div className="mt-6">
                  <p className="font-eyebrow text-gold/90">Outra área do Direito (opcional)</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {specialties.map((spec) => {
                      const active = selectedArea === spec.slug;
                      return (
                        <button
                          key={spec.slug}
                          type="button"
                          onClick={() => {
                            setSelectedArea(active ? '' : spec.slug);
                            if (active) setSelectedTopic('');
                          }}
                          className={`min-h-[38px] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                            active
                              ? 'bg-white text-navy'
                              : 'bg-navy-deep text-white/85 hover:bg-navy-mid'
                          }`}
                        >
                          {spec.shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-2.5 bg-navy-deep p-5">
                <a
                  href={buildWhatsAppUrl(
                    summaryMessage,
                    siteConfig.generalContact.phones[0].whatsappDigits
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      channel: 'primary',
                      modality: selectedModality,
                    })
                  }
                  className="group flex h-[52px] w-full items-center justify-between bg-gold px-6 text-xs font-extrabold uppercase tracking-[0.14em] text-navy transition-colors duration-200 hover:bg-white"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WhatsAppLogo className="h-4 w-4" />
                    <span>WhatsApp • {siteConfig.generalContact.phones[0].display}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    summaryMessage,
                    siteConfig.generalContact.phones[1].whatsappDigits
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      channel: 'secondary',
                      modality: selectedModality,
                    })
                  }
                  className="group flex h-[52px] w-full items-center justify-between bg-navy-mid px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-white hover:text-navy"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WhatsAppLogo className="h-4 w-4 text-gold group-hover:text-navy" />
                    <span>WhatsApp • {siteConfig.generalContact.phones[1].display}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-gold group-hover:text-navy" />
                </a>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleProceedToContact}
                    className="flex h-[46px] items-center justify-center gap-1.5 bg-navy px-4 text-[11px] font-bold uppercase tracking-[0.13em] text-white/90 transition-colors hover:bg-white hover:text-navy"
                  >
                    <span>Formulário</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="flex h-[46px] items-center justify-center gap-1.5 bg-navy px-4 text-[11px] font-bold uppercase tracking-[0.13em] text-white/90 transition-colors hover:bg-white hover:text-navy"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-gold" />
                        <span>Resumo copiado</span>
                      </>
                    ) : (
                      <span>Copiar resumo</span>
                    )}
                  </button>
                </div>

                <p className="pt-1 text-[11px] leading-relaxed text-white/55">
                  Atendimento ético e sigiloso conforme normas da OAB. Não envie senhas do Meu INSS
                  ou dados bancários antes do contato oficial com nossa equipe.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AttendanceModalContext.Provider>
  );
};
