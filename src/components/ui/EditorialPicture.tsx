import React from 'react';

interface EditorialPictureProps {
  /** Base path without extension, e.g. "/images/santa-cruz-panorama" */
  basePath: string;
  /** Optional portrait base path for mobile screens (< 768px) */
  mobileBasePath?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Render full native color and sharpness without documentary desaturation filter */
  rawQuality?: boolean;
  overlay?: 'hero' | 'hero-real' | 'navy-strong' | 'navy-soft' | 'editorial-duotone' | 'none';
}

export const EditorialPicture: React.FC<EditorialPictureProps> = ({
  basePath,
  mobileBasePath,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  rawQuality = false,
  overlay = 'none',
}) => {
  return (
    <div className={`relative overflow-hidden bg-navy-deep ${className}`}>
      <picture className="block h-full w-full">
        {mobileBasePath && (
          <>
            <source media="(max-width: 767px)" srcSet={`${mobileBasePath}.avif`} type="image/avif" />
            <source media="(max-width: 767px)" srcSet={`${mobileBasePath}.webp`} type="image/webp" />
          </>
        )}
        <source srcSet={`${basePath}.avif`} type="image/avif" />
        <source srcSet={`${basePath}.webp`} type="image/webp" />
        <img
          src={`${basePath}.webp`}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          className={`h-full w-full object-cover ${rawQuality ? '' : 'photo-grade-navy'} ${imgClassName}`}
        />
      </picture>

      {overlay === 'hero-real' && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(6, 14, 40, 0.91) 0%, rgba(10, 22, 60, 0.76) 42%, rgba(10, 22, 60, 0.28) 74%, rgba(10, 22, 60, 0.16) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28"
            style={{
              background:
                'linear-gradient(180deg, rgba(6, 14, 40, 0.76) 0%, rgba(6, 14, 40, 0) 100%)',
            }}
          />
        </>
      )}

      {overlay === 'hero' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(10, 22, 60, 0.94) 0%, rgba(10, 22, 60, 0.82) 48%, rgba(10, 22, 60, 0.48) 100%)',
          }}
        />
      )}

      {overlay === 'navy-strong' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10, 22, 60, 0.35) 0%, rgba(10, 22, 60, 0.88) 100%)',
          }}
        />
      )}

      {overlay === 'navy-soft' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-navy/25 mix-blend-multiply"
        />
      )}

      {overlay === 'editorial-duotone' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(10, 22, 60, 0.52) 0%, rgba(10, 22, 60, 0.18) 65%, rgba(244, 219, 167, 0.14) 100%)',
          }}
        />
      )}
    </div>
  );
};
