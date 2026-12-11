import React, { useRef, useState } from 'react';
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  delay = 0,
  y = 28,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Container que orquestra a entrada dos elementos filhos UM POR VEZ em cascata
 * (inspirado na cadência de thefutureofoffice.com).
 */
interface StaggerGroupProps {
  children: React.ReactNode;
  stagger?: number;
  delayChildren?: number;
  className?: string;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  stagger = 0.12,
  delayChildren = 0.05,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-75px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  y?: number;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  y = 30,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.76,
        ease: EDITORIAL_EASE,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
};

/**
 * Revelação tipográfica por máscara linha a linha (efeito cortina ascendente).
 */
interface MaskLinesRevealProps {
  lines: React.ReactNode[];
  as?: 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  lineClassName?: string;
  baseDelay?: number;
  stagger?: number;
  immediate?: boolean;
}

export const MaskLinesReveal: React.FC<MaskLinesRevealProps> = ({
  lines,
  as = 'h2',
  className = '',
  lineClassName = '',
  baseDelay = 0.06,
  stagger = 0.11,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className={`block ${lineClassName}`}>
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            initial={{ y: '108%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, margin: '-65px' },
                })}
            transition={{
              duration: 0.82,
              delay: baseDelay + i * stagger,
              ease: EDITORIAL_EASE,
            }}
            className={`block will-change-transform ${lineClassName}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

/**
 * Quadro fotográfico/cinematográfico com parallax suave vinculado ao scroll e abertura progressiva.
 */
interface ProgressiveImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  parallaxOffset?: number;
  className?: string;
}

export const ProgressiveImageReveal: React.FC<ProgressiveImageRevealProps> = ({
  children,
  delay = 0.08,
  parallaxOffset = 22,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset]);

  if (prefersReduced) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: 'inset(6% 3% 6% 3%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div style={{ y }} className="h-full w-full scale-[1.06] will-change-transform">
        {children}
      </motion.div>
    </motion.div>
  );
};

/**
 * Transição suave entre capítulos/seções com leve profundidade vinculada ao scroll.
 */
export const ScrollChapter: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabel?: string;
}> = ({ children, className = '', id, ariaLabel }) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.35'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);

  if (prefersReduced) {
    return (
      <section id={id} aria-label={ariaLabel} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      style={{ opacity, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.section>
  );
};

/**
 * Player de vídeo ambiente silencioso com fallback fotográfico imediato:
 * Quando o cliente enviar os vídeos oficiais (ex.: /videos/hero-escritorio.mp4 ou /videos/institucional.mp4),
 * o vídeo entra automaticamente em fade-in suave; enquanto o arquivo não existir, exibe a fotografia em alta definição
 * com movimento cinematográfico sutil (Ken Burns), sem ícone quebrado.
 */
interface AmbientCinemaMediaProps {
  videoSrc?: string;
  fallbackPicture: React.ReactNode;
  enableKenBurns?: boolean;
  className?: string;
}

export const AmbientCinemaMedia: React.FC<AmbientCinemaMediaProps> = ({
  videoSrc,
  fallbackPicture,
  enableKenBurns = true,
  className = '',
}) => {
  const [videoReady, setVideoReady] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        animate={
          enableKenBurns && !prefersReduced && !videoReady
            ? { scale: [1, 1.055, 1] }
            : undefined
        }
        transition={
          enableKenBurns && !prefersReduced
            ? { duration: 22, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className="h-full w-full will-change-transform"
      >
        {fallbackPicture}
      </motion.div>

      {videoSrc && (
        <video
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};
