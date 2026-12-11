import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { BrandSeal } from '@/components/ui/BrandMarks';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { siteConfig } from '@/data/siteConfig';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';

export const HomeHeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const { openAttendance } = useAttendanceModal();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Silencioso caso o navegador aguarde interação
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Apresentação principal Coelho & Tavares Advocacia"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy pt-72 pb-10 sm:pt-80 lg:pt-32 lg:pb-20"
    >
      {/* Apenas o vídeo institucional em tela cheia sobre o fundo azul-marinho (sem flash de imagem anterior) */}
      <motion.div
        style={prefersReduced ? undefined : { scale: bgScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src={siteConfig.videos.heroInstitucional} type="video/mp4" />
        </video>

        {/* Véu vertical mínimo no mobile: deixa praticamente todo o vídeo limpo e escurece apenas a base dos textos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(10, 22, 60, 0.30) 0%, rgba(10, 22, 60, 0.00) 24%, rgba(10, 22, 60, 0.00) 56%, rgba(10, 22, 60, 0.78) 80%, rgba(10, 22, 60, 0.94) 100%)',
          }}
        />

        {/* Véu direcional no Desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(105deg, rgba(10, 22, 60, 0.76) 0%, rgba(10, 22, 60, 0.44) 52%, rgba(10, 22, 60, 0.20) 100%)',
          }}
        />
      </motion.div>

      {/* Recorte geométrico angular apenas no Desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 hidden h-[72%] w-[40%] bg-navy-deep/65 lg:block"
        style={{ clipPath: 'polygon(26% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      <div className="editorial-container relative z-10 mt-auto lg:my-auto">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Coluna principal: minimalista no mobile para dar protagonismo ao vídeo */}
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="hidden lg:inline-flex items-center gap-2.5 bg-navy-deep/95 px-4 py-2"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span className="font-eyebrow text-gold">
                Coelho &amp; Tavares • Advocacia Especializada
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EDITORIAL_EASE }}
              className="font-editorial text-[2.2rem] leading-[0.96] text-white sm:text-5xl md:text-6xl lg:mt-6 xl:text-[5.25rem]"
            >
              SOLIDEZ JURÍDICA.{' '}
              <span className="mt-1 block text-gold">
                ESPECIALIZAÇÃO EM CADA DECISÃO.
              </span>
            </motion.h1>

            {/* Texto complementar exibido apenas em telas maiores para manter o mobile limpo */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-6 hidden max-w-2xl text-base leading-relaxed text-white/90 lg:block lg:text-lg"
            >
              Unindo experiências individuais na advocacia desde 2008 e 2009, a Coelho &amp; Tavares
              Advocacia oferece atendimento presencial e remoto para todo o Brasil com rigor
              técnico, escuta atenta e atuação estratégica conduzida pelos sócios.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-9 lg:gap-4"
            >
              <Link
                to="/areas-de-atuacao"
                className="group inline-flex min-h-[50px] items-center justify-between gap-4 bg-gold px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition-colors duration-200 hover:bg-white lg:min-h-[54px] lg:px-7 lg:py-4"
              >
                <span>Conhecer especialidades</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => openAttendance({ source: 'hero_cta' })}
                className="group hidden min-h-[54px] items-center justify-between gap-3 bg-navy-mid/90 px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors duration-200 hover:bg-white hover:text-navy sm:inline-flex"
              >
                <span>Agendar atendimento</span>
                <ArrowUpRight className="h-4 w-4 text-gold group-hover:text-navy" />
              </button>
            </motion.div>
          </div>

          {/* Coluna lateral exibida apenas no Desktop para não poluir a tela mobile */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: EDITORIAL_EASE }}
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="clip-ct-notch bg-navy-deep/95 p-7 sm:p-8 text-white">
              <div className="flex items-center justify-between gap-4">
                <BrandSeal variant="dark" className="h-20 w-20 shrink-0" />
                <div className="text-right">
                  <span className="font-eyebrow block text-gold">Sociedade desde 2025</span>
                  <span className="mt-1 block text-xs font-medium text-white/75">
                    Sócios atuantes desde 2008 e 2009
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="bg-navy p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-gold">
                    Atuação Multidisciplinar
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">
                    Domínio técnico em Previdenciário, Trabalhista, Empresarial, Civil, Família e
                    Direito do Consumidor.
                  </p>
                </div>

                <div className="flex items-center justify-between bg-navy/75 px-4 py-3.5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold/90">
                      Condução Pessoal
                    </p>
                    <p className="text-xs font-semibold text-white">
                      Acompanhamento direto pelos sócios
                    </p>
                  </div>
                  <Link
                    to="/escritorio"
                    aria-label="Conhecer a estrutura e a relevância do escritório"
                    className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy-mid text-gold transition-colors hover:bg-gold hover:text-navy"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
