import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogoHorizontal, BrandMonogramCT } from '@/components/ui/BrandMarks';
import { specialties } from '@/data/specialties';
import { siteConfig } from '@/data/siteConfig';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';
import { trackEvent } from '@/lib/analytics';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [unitsOpen, setUnitsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAreasExpanded, setMobileAreasExpanded] = useState(false);
  const [mobileUnitsExpanded, setMobileUnitsExpanded] = useState(false);

  const location = useLocation();
  const { openAttendance } = useAttendanceModal();
  const areasRef = useRef<HTMLDivElement>(null);
  const unitsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setAreasOpen(false);
    setUnitsOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAreasOpen(false);
        setUnitsOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (areasRef.current && !areasRef.current.contains(e.target as Node)) {
        setAreasOpen(false);
      }
      if (unitsRef.current && !unitsRef.current.contains(e.target as Node)) {
        setUnitsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const headerSurface = scrolled
    ? 'bg-navy-deep/95 backdrop-blur-xl py-3 shadow-[0_18px_40px_rgba(6,14,40,0.42)]'
    : 'bg-transparent py-4 lg:py-0';

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-3 py-2 text-[11.5px] font-bold uppercase tracking-[0.16em] transition-colors duration-200 ${
      isActive ? 'text-gold' : 'text-white/88 hover:text-gold'
    }`;

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-5 focus:py-3 focus:text-xs focus:font-extrabold focus:uppercase focus:tracking-widest focus:text-navy"
      >
        Pular para o conteúdo principal
      </a>

      <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${headerSurface}`}>
        <div className={`editorial-container flex items-center justify-between gap-3 sm:gap-4 ${scrolled ? '' : 'lg:py-4'}`}>
          <Link
            to="/"
            aria-label="Coelho & Tavares Advocacia, ir para a página inicial"
            className="min-w-0 max-w-[calc(100%-3.75rem)] sm:max-w-none shrink py-1"
          >
            <BrandLogoHorizontal
              variant="dark"
              className="h-6 w-auto max-w-full sm:h-8 lg:h-[2.35rem] transition-transform duration-300"
            />
          </Link>

          {/* Navegação Desktop limpa, sem linhas finas */}
          <nav aria-label="Navegação principal" className="hidden lg:flex lg:items-center lg:gap-1 xl:gap-2">
            <NavLink to="/escritorio" className={navLinkClass}>
              Escritório
            </NavLink>

            {/* Dropdown Áreas de Atuação sem bordas e sem números */}
            <div
              ref={areasRef}
              className="relative"
              onMouseEnter={() => {
                setAreasOpen(true);
                setUnitsOpen(false);
              }}
              onMouseLeave={() => setAreasOpen(false)}
            >
              <button
                type="button"
                aria-expanded={areasOpen}
                aria-haspopup="true"
                onClick={() => setAreasOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-2 text-[11.5px] font-bold uppercase tracking-[0.16em] transition-colors duration-200 ${
                  location.pathname.startsWith('/areas-de-atuacao')
                    ? 'text-gold'
                    : 'text-white/88 hover:text-gold'
                }`}
              >
                <span>Áreas de Atuação</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    areasOpen ? 'rotate-180 text-gold' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {areasOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
                  >
                    <div className="bg-navy-deep p-7 text-white shadow-[0_28px_60px_rgba(6,14,40,0.65)]">
                      <div className="flex items-center justify-between bg-navy px-4 py-3">
                        <span className="font-eyebrow text-[11px] text-gold">
                          Especialidades da Banca
                        </span>
                        <Link
                          to="/areas-de-atuacao"
                          className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/85 hover:text-gold"
                        >
                          <span>Visão completa</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
                        </Link>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-1.5">
                        {specialties.map((area) => (
                          <Link
                            key={area.slug}
                            to={area.route}
                            onClick={() =>
                              trackEvent('navigate_specialty', {
                                specialty: area.slug,
                                origin: 'header_dropdown',
                              })
                            }
                            className="group flex items-center justify-between px-4 py-3 transition-colors hover:bg-navy"
                          >
                            <span className="text-xs font-bold uppercase tracking-[0.13em] text-white/90 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-gold">
                              {area.name}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-white/35 transition-colors group-hover:text-gold" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/socios" className={navLinkClass}>
              Sócios
            </NavLink>

            <NavLink to="/artigos" className={navLinkClass}>
              Artigos
            </NavLink>

            <NavLink to="/perguntas-frequentes" className={navLinkClass}>
              Dúvidas
            </NavLink>

            {/* Dropdown Unidades sem bordas */}
            <div
              ref={unitsRef}
              className="relative"
              onMouseEnter={() => {
                setUnitsOpen(true);
                setAreasOpen(false);
              }}
              onMouseLeave={() => setUnitsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={unitsOpen}
                aria-haspopup="true"
                onClick={() => setUnitsOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-2 text-[11.5px] font-bold uppercase tracking-[0.16em] transition-colors duration-200 ${
                  location.pathname.startsWith('/escritorio-')
                    ? 'text-gold'
                    : 'text-white/88 hover:text-gold'
                }`}
              >
                <span>Unidades</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    unitsOpen ? 'rotate-180 text-gold' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {unitsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="absolute right-0 top-full w-72 pt-3"
                  >
                    <div className="bg-navy-deep p-4 shadow-[0_28px_60px_rgba(6,14,40,0.65)] space-y-2">
                      {siteConfig.units.map((unit) => (
                        <Link
                          key={unit.id}
                          to={unit.route}
                          onClick={() =>
                            trackEvent('interact_unit', {
                              unit: unit.id,
                              origin: 'header_dropdown',
                            })
                          }
                          className="group flex items-center justify-between bg-navy p-4 transition-colors hover:bg-gold"
                        >
                          <div>
                            <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-gold group-hover:text-navy">
                              {unit.roleLabel}
                            </span>
                            <span className="font-editorial mt-0.5 block text-xl text-white transition-colors group-hover:text-navy">
                              {unit.city}
                            </span>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-gold group-hover:text-navy" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/contato" className={navLinkClass}>
              Contato
            </NavLink>
          </nav>

          {/* CTA Quadrado + Trigger Mobile Quadrado sem bordas */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => openAttendance({ source: 'header_cta' })}
              className="group hidden sm:inline-flex h-[44px] items-center justify-between gap-2 bg-gold px-5 text-xs font-extrabold uppercase tracking-[0.14em] text-navy transition-colors duration-200 hover:bg-white"
            >
              <span>Atendimento</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center bg-navy-mid text-white transition-colors duration-200 hover:bg-gold hover:text-navy lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile Full-Screen sem linhas divisórias nem bordas */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação móvel"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-trama-navy text-white px-5 pt-5 pb-8 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="min-w-0 max-w-[calc(100%-3.75rem)] py-1"
                >
                  <BrandLogoHorizontal variant="dark" className="h-6 w-auto max-w-full sm:h-7" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu de navegação"
                  className="flex h-11 w-11 shrink-0 items-center justify-center bg-navy-mid text-white hover:bg-gold hover:text-navy"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Menu móvel" className="mt-7 space-y-1.5">
                <Link
                  to="/"
                  className="font-editorial block py-2.5 text-3xl text-white hover:text-gold"
                >
                  Início
                </Link>
                <Link
                  to="/escritorio"
                  className="font-editorial block py-2.5 text-3xl text-white hover:text-gold"
                >
                  Escritório
                </Link>

                <div>
                  <button
                    type="button"
                    aria-expanded={mobileAreasExpanded}
                    onClick={() => setMobileAreasExpanded((v) => !v)}
                    className="font-editorial flex w-full items-center justify-between py-2.5 text-left text-3xl text-white hover:text-gold"
                  >
                    <span>Áreas de Atuação</span>
                    <ChevronDown
                      className={`h-6 w-6 text-gold transition-transform duration-200 ${
                        mobileAreasExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAreasExpanded && (
                    <div className="mt-2 bg-navy-deep p-4 space-y-1.5">
                      <Link
                        to="/areas-de-atuacao"
                        className="block py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-gold"
                      >
                        Ver todas as áreas
                      </Link>
                      {specialties.map((area) => (
                        <Link
                          key={area.slug}
                          to={area.route}
                          className="block py-2 text-sm font-semibold text-white/85 hover:text-gold"
                        >
                          {area.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/socios"
                  className="font-editorial block py-2.5 text-3xl text-white hover:text-gold"
                >
                  Sócios
                </Link>

                <div>
                  <button
                    type="button"
                    aria-expanded={mobileUnitsExpanded}
                    onClick={() => setMobileUnitsExpanded((v) => !v)}
                    className="font-editorial flex w-full items-center justify-between py-2.5 text-left text-3xl text-white hover:text-gold"
                  >
                    <span>Unidades</span>
                    <ChevronDown
                      className={`h-6 w-6 text-gold transition-transform duration-200 ${
                        mobileUnitsExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileUnitsExpanded && (
                    <div className="mt-2 bg-navy-deep p-4 space-y-2">
                      {siteConfig.units.map((unit) => (
                        <Link
                          key={unit.id}
                          to={unit.route}
                          className="block py-2 text-sm font-semibold text-white/85 hover:text-gold"
                        >
                          {unit.city} ({unit.roleLabel})
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/artigos"
                  className="font-editorial block py-2.5 text-3xl text-white hover:text-gold"
                >
                  Artigos
                </Link>
                <Link
                  to="/perguntas-frequentes"
                  className="font-editorial block py-2.5 text-3xl text-white hover:text-gold"
                >
                  Dúvidas Frequentes
                </Link>
                <Link
                  to="/contato"
                  className="font-editorial block py-2.5 text-3xl text-white hover:text-gold"
                >
                  Contato
                </Link>
              </nav>
            </div>

            <div className="mt-8 bg-navy-deep p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-eyebrow text-[11px] text-gold">Coelho &amp; Tavares Advocacia</p>
                  <p className="mt-1 text-xs text-white/70">
                    Atendimento presencial e online
                  </p>
                </div>
                <BrandMonogramCT tone="gold" className="h-8 w-auto" />
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAttendance({ source: 'mobile_menu' });
                  }}
                  className="btn-ct bg-gold text-navy hover:bg-white"
                >
                  <span>Falar com o escritório</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
