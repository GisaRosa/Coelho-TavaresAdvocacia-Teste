import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { buildWhatsAppUrl, getUnitById, siteConfig } from '@/data/siteConfig';
import { EmailLogo, PhoneLogo, WhatsAppLogo } from '@/components/ui/OfficialChannelIcons';
import { specialties } from '@/data/specialties';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EditorialPicture } from '@/components/ui/EditorialPicture';
import { EditorialReveal, ProgressiveImageReveal } from '@/components/ui/MotionPrimitives';
import { useAttendanceModal } from '@/components/layout/AttendanceModalContext';
import { trackEvent } from '@/lib/analytics';

export const UnitDetailPage: React.FC<{ unitId: 'santa-cruz' | 'caruaru' }> = ({ unitId }) => {
  const unit = getUnitById(unitId);
  const otherUnit = getUnitById(unitId === 'santa-cruz' ? 'caruaru' : 'santa-cruz');
  const { openAttendance } = useAttendanceModal();

  const breadcrumbs = [{ label: `Unidade ${unit.city}` }];

  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const unitJsonLd: Record<string, unknown> = {
    '@type': 'LegalService',
    '@id': `${baseUrl}${unit.route}#unit`,
    name: `${siteConfig.firmName} • ${unit.city}`,
    parentOrganization: { '@id': `${baseUrl}/#organization` },
    url: `${baseUrl}${unit.route}`,
    telephone: '+55-81-99627-8105',
    image: `${baseUrl}${unit.heroImage}.webp`,
    areaServed: {
      '@type': 'City',
      name: unit.city,
    },
    ...(unit.address.isProvisional
      ? {
          address: {
            '@type': 'PostalAddress',
            addressLocality: unit.city,
            addressRegion: unit.stateCode,
            addressCountry: 'BR',
          },
        }
      : {
          address: {
            '@type': 'PostalAddress',
            streetAddress: `${unit.address.street}, ${unit.address.number}, ${unit.address.complement}`,
            addressLocality: unit.city,
            addressRegion: unit.stateCode,
            postalCode: unit.address.postalCode,
            addressCountry: 'BR',
          },
        }),
  };

  const seoTitle =
    unitId === 'santa-cruz'
      ? 'Escritório em Santa Cruz do Capibaribe, PE | Sede Coelho & Tavares Advocacia'
      : 'Escritório em Caruaru, PE | Unidade Regional Coelho & Tavares Advocacia';

  const seoDescription =
    unitId === 'santa-cruz'
      ? 'Sede principal do escritório Coelho & Tavares Advocacia na Av. 29 de Dezembro, 667, Sala 10, São Cristóvão, Santa Cruz do Capibaribe, PE. Confira endereço, mapa e atendimento.'
      : 'Unidade ativa da Coelho & Tavares Advocacia na Praça Deputado Henrique Pinto, 60, Sala 307, Nossa Senhora das Dores, Caruaru/PE, CEP 55004-190. Confira mapa e atendimento.';

  const googleMapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${unit.mapQuery}`;
  const googleMapsEmbedUrl = `https://www.google.com/maps?q=${unit.mapQuery}&output=embed`;

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        canonicalPath={unit.route}
        ogImage={`${unit.heroImage}.webp`}
        breadcrumbs={breadcrumbs}
        customJsonLd={[unitJsonLd]}
      />

      {/* Hero da Unidade */}
      <section className="relative overflow-hidden bg-navy pt-32 pb-20 text-white lg:pt-40 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <EditorialPicture
            basePath={unit.heroImage}
            alt={unit.imageAlt}
            priority
            overlay="hero"
            className="h-full w-full"
          />
        </div>

        <div className="editorial-container relative z-10">
          <Breadcrumbs items={breadcrumbs} tone="dark" />

          <span className="font-eyebrow inline-block bg-gold px-3.5 py-1.5 text-navy">
            {unit.roleLabel} • {unit.state}
          </span>
          <h1 className="font-editorial mt-5 max-w-4xl text-4xl text-white sm:text-6xl lg:text-[4.5rem]">
            {unit.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            {unit.summary}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={() =>
                openAttendance({
                  unitId: unit.id,
                  source: `unit_hero_${unit.id}`,
                })
              }
              className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
            >
              <span>Solicitar atendimento</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* Informações da Unidade, Fotografias Reais e Mapa Integrado */}
      <section className="surface-light bg-white py-20 lg:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Dados de Localização e Funcionamento (5 colunas) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-navy p-8 text-white space-y-6">
                <h2 className="font-editorial text-3xl text-gold">
                  INFORMAÇÕES DA UNIDADE
                </h2>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <span className="font-eyebrow block text-gold/85">Endereço</span>
                    <p className="mt-1 text-sm leading-relaxed text-white">
                      {unit.address.fullDisplay}
                    </p>
                    {unit.address.postalCode && (
                      <p className="mt-0.5 text-xs text-white/70">CEP: {unit.address.postalCode}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <span className="font-eyebrow block text-gold/85">Horário de Funcionamento</span>
                    <p className="mt-1 text-sm leading-relaxed text-white">{unit.hours.display}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <PhoneLogo className="mt-1 h-5 w-5 text-gold" />
                  <div className="space-y-2">
                    <span className="font-eyebrow block text-gold/85">Telefones e WhatsApp</span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`tel:${unit.phone.rawDigits}`}
                        onClick={() => trackEvent('click_phone', { unit: unit.id })}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-bold text-white hover:text-gold"
                      >
                        <PhoneLogo className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{unit.phone.display}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          `Olá! Gostaria de solicitar atendimento na unidade de ${unit.city} da Coelho & Tavares Advocacia.`,
                          unit.whatsapp.rawDigits
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('click_whatsapp', { unit: unit.id })}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-navy-deep px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-gold hover:bg-gold hover:text-navy"
                      >
                        <WhatsAppLogo className="h-3.5 w-3.5 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`tel:${unit.secondaryPhone.rawDigits}`}
                        onClick={() => trackEvent('click_phone', { unit: unit.id })}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-bold text-white hover:text-gold"
                      >
                        <PhoneLogo className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{unit.secondaryPhone.display}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          `Olá! Gostaria de solicitar atendimento na unidade de ${unit.city} da Coelho & Tavares Advocacia.`,
                          siteConfig.generalContact.whatsappSecondaryDigits
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('click_whatsapp', { unit: unit.id })}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-navy-deep px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-gold hover:bg-gold hover:text-navy"
                      >
                        <WhatsAppLogo className="h-3.5 w-3.5 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {!unit.email.isProvisional && (
                  <div className="flex items-start gap-4">
                    <EmailLogo className="mt-1 h-5 w-5 text-gold" />
                    <div>
                      <span className="font-eyebrow block text-gold/85">E-mail Institucional</span>
                      <a
                        href={`mailto:${unit.email.address}`}
                        onClick={() => trackEvent('click_email', { unit: unit.id })}
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-gold"
                      >
                        <EmailLogo className="h-3.5 w-3.5 text-gold" />
                        <span>{unit.email.address}</span>
                      </a>
                    </div>
                  </div>
                )}

                {!unit.address.isProvisional && (
                  <a
                    href={googleMapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('interact_unit', { unit: unit.id, action: 'open_maps' })}
                    className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
                  >
                    <span>Rota no Google Maps</span>
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </a>
                )}
              </div>
            </div>

            {/* Narrativa Territorial, Fotografias Reais da Cidade e Mapa Integrado (7 colunas) */}
            <div className="lg:col-span-7 space-y-8">
              <EditorialReveal>
                <span className="font-eyebrow text-navy/65">Estrutura de Atendimento</span>
                <h2 className="font-editorial mt-3 text-3xl text-navy sm:text-5xl">
                  PADRÃO INSTITUCIONAL EM {unit.city.toUpperCase()}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-navy/85">
                  {unit.structureNarrative}
                </p>
              </EditorialReveal>

              <ProgressiveImageReveal>
                <EditorialPicture
                  basePath={unit.secondaryImage}
                  alt={
                    unit.id === 'santa-cruz'
                      ? 'Sala interna real de atendimento reservado da sede Coelho & Tavares Advocacia em Santa Cruz do Capibaribe'
                      : `Registro documental urbano de ${unit.city}, Pernambuco`
                  }
                  rawQuality={unit.id === 'santa-cruz'}
                  overlay={unit.id === 'santa-cruz' ? 'none' : 'editorial-duotone'}
                  className="aspect-[16/9] w-full"
                />
              </ProgressiveImageReveal>

              {/* Orientações sobre atendimento na unidade */}
              <div className="bg-gold-soft p-7 sm:p-9">
                <h3 className="font-editorial text-2xl text-navy">
                  COMO FUNCIONA O ATENDIMENTO NESTA UNIDADE
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-navy/85">
                  {unit.attendanceNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-navy" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mapa Integrado exibido apenas quando o logradouro estiver confirmado oficialmente */}
              {!unit.address.isProvisional && (
                <div className="bg-navy p-2">
                  <iframe
                    title={`Mapa de localização da unidade ${unit.city} da Coelho & Tavares Advocacia`}
                    src={googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-80 w-full"
                    style={{ border: 0 }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades Disponíveis na Unidade */}
      <section className="surface-light bg-paper py-20 lg:py-24">
        <div className="editorial-container">
          <span className="font-eyebrow text-navy/65">Cobertura Técnica</span>
          <h2 className="font-editorial mt-2 text-3xl text-navy sm:text-4xl">
            ESPECIALIDADES DISPONÍVEIS EM {unit.city.toUpperCase()}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map((spec) => (
              <Link
                key={spec.slug}
                to={spec.route}
                className="group flex flex-col justify-between bg-white p-6 transition-colors hover:bg-navy hover:text-white"
              >
                <h3 className="font-editorial text-2xl">{spec.name}</h3>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-navy/70 group-hover:text-gold">
                  Detalhes <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          {/* Link cruzado para a outra unidade regional */}
          <div className="mt-14 bg-navy p-8 text-white flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="font-eyebrow text-gold">Conheça também nossa outra unidade</span>
              <p className="font-editorial mt-1 text-2xl sm:text-3xl">
                {otherUnit.city}, {otherUnit.stateCode} ({otherUnit.roleLabel})
              </p>
            </div>
            <Link
              to={otherUnit.route}
              className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
            >
              <span>Unidade {otherUnit.city}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
