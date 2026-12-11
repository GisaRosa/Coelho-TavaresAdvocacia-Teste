import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Clock, Check, ArrowUpRight, ShieldCheck, ExternalLink } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/data/siteConfig';
import {
  EmailLogo,
  InstagramLogo,
  PhoneLogo,
  WhatsAppLogo,
} from '@/components/ui/OfficialChannelIcons';
import { priorityDemands, specialties } from '@/data/specialties';
import { SEOHead } from '@/components/seo/SEOHead';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import {
  isValidBrazilPhone,
  isValidEmail,
  sanitizeInput,
  trackEvent,
} from '@/lib/analytics';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  modality: string;
  specialty: string;
  summary: string;
  lgpdConsent: boolean;
  honeypot: string;
}

export const ContatoPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const initialTopic = searchParams.get('assunto');

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    modality: searchParams.get('modalidade') || 'santa-cruz',
    specialty: searchParams.get('area') || '',
    summary: initialTopic ? `Gostaria de orientação sobre: ${initialTopic}. ` : '',
    lgpdConsent: false,
    honeypot: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmitTs, setLastSubmitTs] = useState<number>(0);

  useEffect(() => {
    const mod = searchParams.get('modalidade');
    const area = searchParams.get('area');
    const topic = searchParams.get('assunto');
    if (mod || area || topic) {
      setValues((prev) => ({
        ...prev,
        modality: mod || prev.modality,
        specialty: area || prev.specialty,
        summary:
          topic && !prev.summary.includes(topic)
            ? `Gostaria de orientação sobre: ${topic}. `
            : prev.summary,
      }));
    }
  }, [searchParams]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    const cleanName = sanitizeInput(values.name, 120);
    const cleanSummary = sanitizeInput(values.summary, 500);

    if (cleanName.length < 3) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    if (!isValidEmail(values.email)) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }
    if (!isValidBrazilPhone(values.phone)) {
      nextErrors.phone = 'Informe um telefone com DDD (10 ou 11 dígitos).';
    }
    if (cleanSummary.length < 10) {
      nextErrors.summary = 'Descreva brevemente o assunto do atendimento (mínimo de 10 caracteres).';
    }
    if (!values.lgpdConsent) {
      nextErrors.lgpdConsent =
        'É necessário confirmar ciência da Política de Privacidade para prosseguir.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Proteção anti-spam (honeypot silencioso)
    if (values.honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    // Proteção de intervalo mínimo entre envios
    const now = Date.now();
    if (now - lastSubmitTs < 15000) {
      setSubmitError('Aguarde alguns instantes antes de enviar uma nova solicitação.');
      return;
    }

    if (!validate()) return;

    setSubmitting(true);
    const payload = {
      name: sanitizeInput(values.name, 120),
      email: sanitizeInput(values.email, 160),
      phone: sanitizeInput(values.phone, 24),
      modality: sanitizeInput(values.modality, 40),
      specialty: sanitizeInput(values.specialty, 60) || 'geral',
      summary: sanitizeInput(values.summary, 500),
    };

    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) {
          throw new Error('Falha temporária no envio');
        }
      }

      setLastSubmitTs(now);
      setSubmitted(true);
      trackEvent('submit_contact_form', {
        modality: payload.modality,
        specialty: payload.specialty,
      });
    } catch {
      setSubmitError(
        'Não foi possível concluir o envio automático no momento. Utilize o e-mail institucional indicado ao lado.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const breadcrumbs = [{ label: 'Contato' }];
  const hqUnit = siteConfig.units[0];
  const hqGoogleMapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${hqUnit.mapQuery}`;
  const hqGoogleMapsEmbedUrl = `https://www.google.com/maps?q=${hqUnit.mapQuery}&output=embed`;

  return (
    <>
      <SEOHead
        title="Contato e Agendamento | Coelho & Tavares Advocacia"
        description="Entre em contato com a Coelho & Tavares Advocacia. Solicite informações sobre agendamento de atendimento digital por videoconferência ou presencial em nossas unidades."
        canonicalPath="/contato"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-trama-navy pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="editorial-container">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <span className="font-eyebrow text-gold">Atendimento Próximo • Coelho &amp; Tavares</span>
          <h1 className="font-editorial mt-4 max-w-4xl text-4xl text-white sm:text-6xl lg:text-[4.5rem]">
            FALE SOBRE O SEU CASO DE FORMA SIMPLES, SIGILOSA E DIRETA.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Atendemos presencialmente em Santa Cruz do Capibaribe e Caruaru, ou online pelo celular
            para qualquer cidade do Brasil.
          </p>
        </div>
      </section>

      <section className="surface-light bg-white py-20 lg:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Formulário Acessível e Protegido (7 colunas) */}
            <div className="lg:col-span-7 bg-paper p-7 sm:p-10 lg:p-12">
              <h2 className="font-editorial text-3xl text-navy sm:text-4xl">
                SOLICITAR INFORMAÇÕES DE ATENDIMENTO
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/80">
                Preencha os dados básicos abaixo. Para sua segurança, não inclua senhas, números de
                documentos bancários ou detalhes sigilosos antes do contato formal com nossa equipe.
              </p>

              {submitted ? (
                <div role="status" className="mt-8 bg-navy p-8 text-white space-y-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-gold text-navy">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-editorial text-3xl text-gold">
                    SOLICITAÇÃO REGISTRADA COM SUCESSO.
                  </h3>
                  <p className="text-sm leading-relaxed text-white/85">
                    Recebemos suas informações iniciais para triagem administrativa. Nossa equipe
                    retornará pelos canais informados dentro do horário de expediente institucional.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setValues((v) => ({ ...v, summary: '' }));
                    }}
                    className="bg-navy-mid px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-gold hover:bg-gold hover:text-navy"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                <form
                  name="contato-institucional"
                  method="POST"
                  data-netlify="true"
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >
                  <input type="hidden" name="form-name" value="contato-institucional" />

                  {/* Campo Honeypot Anti-Spam */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website_url">Não preencha este campo</label>
                    <input
                      id="website_url"
                      name="website_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.honeypot}
                      onChange={(e) => setValues({ ...values, honeypot: e.target.value })}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="campo-nome"
                      className="block text-xs font-extrabold uppercase tracking-[0.14em] text-navy"
                    >
                      Nome Completo *
                    </label>
                    <input
                      id="campo-nome"
                      name="name"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'erro-nome' : undefined}
                      value={values.name}
                      onChange={(e) => setValues({ ...values, name: e.target.value })}
                      className="mt-2 min-h-[48px] w-full bg-white px-4 py-3 text-sm font-medium text-navy focus:outline-2 focus:outline-navy"
                    />
                    {errors.name && (
                      <p id="erro-nome" className="mt-1.5 text-xs font-bold text-navy">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="campo-email"
                        className="block text-xs font-extrabold uppercase tracking-[0.14em] text-navy"
                      >
                        E-mail *
                      </label>
                      <input
                        id="campo-email"
                        name="email"
                        type="email"
                        required
                        maxLength={160}
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'erro-email' : undefined}
                        value={values.email}
                        onChange={(e) => setValues({ ...values, email: e.target.value })}
                        className="mt-2 min-h-[48px] w-full bg-white px-4 py-3 text-sm font-medium text-navy focus:outline-2 focus:outline-navy"
                      />
                      {errors.email && (
                        <p id="erro-email" className="mt-1.5 text-xs font-bold text-navy">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="campo-telefone"
                        className="block text-xs font-extrabold uppercase tracking-[0.14em] text-navy"
                      >
                        Telefone / WhatsApp com DDD *
                      </label>
                      <input
                        id="campo-telefone"
                        name="phone"
                        type="tel"
                        required
                        maxLength={24}
                        autoComplete="tel"
                        placeholder="(81) 90000-0000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'erro-telefone' : undefined}
                        value={values.phone}
                        onChange={(e) => setValues({ ...values, phone: e.target.value })}
                        className="mt-2 min-h-[48px] w-full bg-white px-4 py-3 text-sm font-medium text-navy focus:outline-2 focus:outline-navy"
                      />
                      {errors.phone && (
                        <p id="erro-telefone" className="mt-1.5 text-xs font-bold text-navy">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="campo-modalidade"
                        className="block text-xs font-extrabold uppercase tracking-[0.14em] text-navy"
                      >
                        Unidade ou Modalidade Preferida
                      </label>
                      <select
                        id="campo-modalidade"
                        name="modality"
                        value={values.modality}
                        onChange={(e) => setValues({ ...values, modality: e.target.value })}
                        className="mt-2 min-h-[48px] w-full bg-white px-4 py-3 text-sm font-medium text-navy focus:outline-2 focus:outline-navy"
                      >
                        <option value="santa-cruz">Presencial • Santa Cruz do Capibaribe</option>
                        <option value="caruaru">Presencial • Caruaru</option>
                        <option value="digital">Atendimento Digital • Videoconferência</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="campo-especialidade"
                        className="block text-xs font-extrabold uppercase tracking-[0.14em] text-navy"
                      >
                        Área Jurídica Relacionada
                      </label>
                      <select
                        id="campo-especialidade"
                        name="specialty"
                        value={values.specialty}
                        onChange={(e) => setValues({ ...values, specialty: e.target.value })}
                        className="mt-2 min-h-[48px] w-full bg-white px-4 py-3 text-sm font-medium text-navy focus:outline-2 focus:outline-navy"
                      >
                        <option value="">Selecionar área (ou dúvida geral)</option>
                        {specialties.map((spec) => (
                          <option key={spec.slug} value={spec.slug}>
                            {spec.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-navy">
                      Seleção rápida (se for um destes casos):
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {priorityDemands.map((demand) => {
                        const isSelected = values.summary.includes(demand.shortLabel);
                        return (
                          <button
                            key={demand.id}
                            type="button"
                            onClick={() =>
                              setValues((prev) => ({
                                ...prev,
                                specialty: demand.specialtySlug,
                                summary: prev.summary.includes(demand.shortLabel)
                                  ? prev.summary
                                  : `Assunto: ${demand.shortLabel}. ${prev.summary}`.trim(),
                              }))
                            }
                            className={`min-h-[38px] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors ${
                              isSelected
                                ? 'bg-navy text-gold'
                                : 'bg-white text-navy hover:bg-gold'
                            }`}
                          >
                            {demand.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="campo-resumo"
                      className="block text-xs font-extrabold uppercase tracking-[0.14em] text-navy"
                    >
                      Conte Resumidamente o Seu Caso *
                    </label>
                    <textarea
                      id="campo-resumo"
                      name="summary"
                      rows={4}
                      required
                      maxLength={500}
                      placeholder="Ex.: Tive bebê desempregada / Trabalhei 2 anos sem carteira assinada / Sofri acidente e fiquei com sequela / Empresa não deposita meu FGTS..."
                      aria-invalid={Boolean(errors.summary)}
                      aria-describedby={errors.summary ? 'erro-resumo' : undefined}
                      value={values.summary}
                      onChange={(e) => setValues({ ...values, summary: e.target.value })}
                      className="mt-2 w-full bg-white p-4 text-sm font-medium text-navy focus:outline-2 focus:outline-navy"
                    />
                    {errors.summary && (
                      <p id="erro-resumo" className="mt-1.5 text-xs font-bold text-navy">
                        {errors.summary}
                      </p>
                    )}
                  </div>

                  <div className="bg-white p-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={values.lgpdConsent}
                        onChange={(e) =>
                          setValues({ ...values, lgpdConsent: e.target.checked })
                        }
                        className="mt-1 h-4 w-4 accent-navy"
                      />
                      <span className="text-xs leading-relaxed text-navy/85">
                        Declaro ciência de que os dados informados serão utilizados exclusivamente
                        para retorno institucional de atendimento, nos termos da{' '}
                        <Link
                          to="/politica-de-privacidade"
                          className="font-bold text-navy underline underline-offset-4"
                        >
                          Política de Privacidade
                        </Link>
                        , e que o simples envio deste formulário não constitui contratação
                        automática de serviços advocatícios. *
                      </span>
                    </label>
                    {errors.lgpdConsent && (
                      <p className="mt-2 text-xs font-bold text-navy">{errors.lgpdConsent}</p>
                    )}
                  </div>

                  {submitError && (
                    <div role="alert" className="bg-gold p-4 text-xs font-bold text-navy">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-ct bg-navy text-gold transition-colors hover:bg-gold hover:text-navy disabled:opacity-60"
                  >
                    <span>{submitting ? 'Enviando...' : 'Enviar solicitação'}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </form>
              )}
            </div>

            {/* Unidades e Informações Diretas (5 colunas) */}
            <div className="lg:col-span-5 space-y-6">
              {siteConfig.units.map((unit) => (
                <div key={unit.id} className="bg-navy p-8 text-white">
                  <span className="font-eyebrow text-gold">{unit.roleLabel}</span>
                  <h2 className="font-editorial mt-2 text-3xl text-white">
                    {unit.city}, {unit.stateCode}
                  </h2>

                  <div className="mt-5 space-y-3 text-sm text-white/85">
                    <p className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <span>{unit.address.fullDisplay}</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <span>{unit.hours.display}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a
                        href={`tel:${unit.phone.rawDigits}`}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-bold text-white hover:text-gold"
                      >
                        <PhoneLogo className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{unit.phone.display}</span>
                      </a>
                      <a
                        href={`tel:${unit.secondaryPhone.rawDigits}`}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-bold text-white hover:text-gold"
                      >
                        <PhoneLogo className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{unit.secondaryPhone.display}</span>
                      </a>
                    </div>
                  </div>

                  <Link
                    to={unit.route}
                    onClick={() =>
                      trackEvent('interact_unit', { unit: unit.id, origin: 'contact_page' })
                    }
                    className="btn-ct mt-6 bg-gold text-navy transition-colors hover:bg-white"
                  >
                    <span>Detalhes da unidade</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </Link>
                </div>
              ))}

              <div className="bg-gold-soft p-6 sm:p-8 text-navy space-y-4">
                <div className="flex items-center gap-3">
                  <WhatsAppLogo className="h-5 w-5 shrink-0 text-navy" />
                  <h3 className="font-editorial text-2xl">WHATSAPP E CANAIS DIRETOS</h3>
                </div>
                <div className="space-y-2.5">
                  {siteConfig.generalContact.phones.map((phone) => (
                    <div
                      key={phone.whatsappDigits}
                      className="flex flex-col gap-3 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <a
                        href={`tel:${phone.rawDigits}`}
                        onClick={() => trackEvent('click_phone', { origin: 'contact_page' })}
                        className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-extrabold text-navy hover:underline"
                      >
                        <PhoneLogo className="h-4 w-4 shrink-0 text-navy" />
                        <span>{phone.display}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          'Olá! Gostaria de falar sobre o meu caso com o escritório Coelho & Tavares Advocacia.',
                          phone.whatsappDigits
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('click_whatsapp', { origin: 'contact_page' })}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap bg-navy px-3.5 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-navy"
                      >
                        <WhatsAppLogo className="h-3.5 w-3.5 shrink-0" />
                        <span>Chamar no WhatsApp</span>
                      </a>
                    </div>
                  ))}
                </div>
                {!siteConfig.generalContact.emailIsProvisional && (
                  <p className="pt-1 text-sm text-navy/85 flex items-center gap-2 flex-wrap">
                    <span>E-mail:</span>
                    <a
                      href={`mailto:${siteConfig.generalContact.email}`}
                      onClick={() => trackEvent('click_email', { origin: 'contact_page' })}
                      className="inline-flex items-center gap-1.5 font-bold underline underline-offset-4"
                    >
                      <EmailLogo className="h-4 w-4 text-navy" />
                      <span>{siteConfig.generalContact.email}</span>
                    </a>
                  </p>
                )}
                <p className="text-sm text-navy/85 flex items-center gap-2 flex-wrap">
                  <span>Instagram oficial:</span>
                  <a
                    href={siteConfig.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold underline underline-offset-4"
                  >
                    <InstagramLogo className="h-4 w-4 text-navy" />
                    <span>{siteConfig.social.instagramHandle}</span>
                  </a>
                </p>
              </div>

              <div className="bg-paper p-7 text-xs leading-relaxed text-navy/80 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                <p>
                  Em respeito à Lei Geral de Proteção de Dados (Lei nº 13.709/2018) e ao sigilo
                  profissional da advocacia, os dados encaminhados são tratados exclusivamente para
                  agendamento e comunicação institucional.
                </p>
              </div>
            </div>
          </div>

          {/* Mapa do Google com o endereço oficial da Sede do Escritório */}
          <div className="mt-14 bg-navy text-white">
            <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-9 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="font-eyebrow text-gold">Mapa e Localização do Escritório</span>
                <h2 className="font-editorial mt-2 text-2xl text-white sm:text-4xl">
                  SEDE EM SANTA CRUZ DO CAPIBARIBE, PE
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  {hqUnit.address.fullDisplay} • CEP {hqUnit.address.postalCode}
                </p>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <a
                  href={hqGoogleMapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('interact_unit', {
                      unit: 'santa-cruz',
                      action: 'open_maps_contact_page',
                    })
                  }
                  className="btn-ct bg-gold text-navy transition-colors hover:bg-white"
                >
                  <span>Traçar rota no Maps</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>

            <div className="bg-navy-deep p-2">
              <iframe
                title="Mapa Google com o endereço da sede Coelho & Tavares Advocacia em Santa Cruz do Capibaribe"
                src={hqGoogleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-80 w-full sm:h-96"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
