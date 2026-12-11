import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogoStacked, BrandSeal } from '@/components/ui/BrandMarks';
import {
  EmailLogo,
  InstagramLogo,
  PhoneLogo,
  WhatsAppLogo,
} from '@/components/ui/OfficialChannelIcons';
import { buildWhatsAppUrl, siteConfig } from '@/data/siteConfig';
import { specialties } from '@/data/specialties';
import { trackEvent } from '@/lib/analytics';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep text-white" aria-label="Rodapé institucional">
      <div className="editorial-container py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Coluna 1: Marca e Assinatura */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
            <div>
              <Link to="/" aria-label="Coelho & Tavares Advocacia">
                <BrandLogoStacked variant="dark" className="h-20 w-auto" />
              </Link>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/70">
                Atuação próxima, ética e técnica com atendimento presencial em Pernambuco e digital
                para todo o Brasil.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <BrandSeal variant="dark" className="h-14 w-14 shrink-0 opacity-90" />
              <div>
                <span className="font-eyebrow text-[10px] text-gold/80">Instagram Oficial</span>
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gold"
                >
                  <InstagramLogo className="h-4 w-4 text-gold" />
                  <span>{siteConfig.social.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
                </a>
              </div>
            </div>
          </div>

          {/* Coluna 2: Navegação e Especialidades */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-5">
            <div>
              <h2 className="font-eyebrow text-[11px] text-gold">Navegação</h2>
              <ul className="mt-5 space-y-2.5 text-sm">
                <li>
                  <Link to="/" className="text-white/75 transition-colors hover:text-gold">
                    Início
                  </Link>
                </li>
                <li>
                  <Link to="/escritorio" className="text-white/75 transition-colors hover:text-gold">
                    O Escritório
                  </Link>
                </li>
                <li>
                  <Link to="/socios" className="text-white/75 transition-colors hover:text-gold">
                    Sócios
                  </Link>
                </li>
                <li>
                  <Link to="/areas-de-atuacao" className="text-white/75 transition-colors hover:text-gold">
                    Áreas de Atuação
                  </Link>
                </li>
                <li>
                  <Link to="/artigos" className="text-white/75 transition-colors hover:text-gold">
                    Artigos
                  </Link>
                </li>
                <li>
                  <Link
                    to="/perguntas-frequentes"
                    className="text-white/75 transition-colors hover:text-gold"
                  >
                    Dúvidas Frequentes
                  </Link>
                </li>
                <li>
                  <Link to="/contato" className="text-white/75 transition-colors hover:text-gold">
                    Contato e Mapa
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-eyebrow text-[11px] text-gold">Especialidades</h2>
              <ul className="mt-5 space-y-2.5 text-sm">
                {specialties.map((spec) => (
                  <li key={spec.slug}>
                    <Link
                      to={spec.route}
                      onClick={() =>
                        trackEvent('navigate_specialty', {
                          specialty: spec.slug,
                          origin: 'footer',
                        })
                      }
                      className="text-white/75 transition-colors hover:text-gold"
                    >
                      {spec.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Coluna 3: Unidades e WhatsApp Direto sem linhas finas */}
          <div className="lg:col-span-3 space-y-7">
            <div>
              <h2 className="font-eyebrow text-[11px] text-gold">Telefones &amp; WhatsApp</h2>
              <div className="mt-4 space-y-2.5">
                {siteConfig.generalContact.phones.map((phone) => (
                  <div
                    key={phone.whatsappDigits}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5"
                  >
                    <a
                      href={`tel:${phone.rawDigits}`}
                      onClick={() => trackEvent('click_phone', { origin: 'footer' })}
                      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-white hover:text-gold"
                    >
                      <PhoneLogo className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{phone.display}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        'Olá! Gostaria de informações sobre atendimento no escritório Coelho & Tavares Advocacia.',
                        phone.whatsappDigits
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('click_whatsapp', { origin: 'footer' })}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-gold hover:text-white"
                    >
                      <WhatsAppLogo className="h-3.5 w-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
              {!siteConfig.generalContact.emailIsProvisional && (
                <a
                  href={`mailto:${siteConfig.generalContact.email}`}
                  onClick={() => trackEvent('click_email', { origin: 'footer' })}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white/85 hover:text-gold"
                >
                  <EmailLogo className="h-3.5 w-3.5 text-gold" />
                  <span>{siteConfig.generalContact.email}</span>
                </a>
              )}
            </div>

            <div className="space-y-4 pt-2">
              {siteConfig.units.map((unit) => (
                <div key={unit.id}>
                  <Link
                    to={unit.route}
                    className="group inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:text-gold"
                  >
                    <span>{unit.city}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <p className="mt-1 text-xs leading-relaxed text-white/60">
                    {unit.address.fullDisplay}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Faixa inferior sólida por mudança de superfície (zero linha fina) */}
      <div className="bg-navy py-8">
        <div className="editorial-container flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between text-xs text-white/60">
          <div className="max-w-3xl leading-relaxed">
            <p>
              © {currentYear} {siteConfig.firmName}. Caráter exclusivamente informativo e educativo,
              conforme o Código de Ética e Disciplina da OAB. Sócios: Míriam da Silva Coelho
              (OAB/PE 30.592) e Arinaldo Tavares dos Santos Júnior (OAB/PE 28.112).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link to="/politica-de-privacidade" className="text-white/75 hover:text-gold">
              Privacidade
            </Link>
            <Link to="/termos-de-uso" className="text-white/75 hover:text-gold">
              Termos de Uso
            </Link>
            <span className="text-white/50">
              Projeto por{' '}
              <strong className="font-semibold text-gold/90">
                {siteConfig.studioCredit.name}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
