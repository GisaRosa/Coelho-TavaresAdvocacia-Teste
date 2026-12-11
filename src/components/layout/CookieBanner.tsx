import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CONSENT_KEY = 'ct_cookie_consent';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = window.localStorage.getItem(CONSENT_KEY);
    if (!existing) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    window.localStorage.setItem(CONSENT_KEY, choice);
    window.dispatchEvent(new Event('ct:consent-updated'));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Preferências de privacidade e cookies"
      className="fixed bottom-0 inset-x-0 z-40 bg-navy-deep p-4 sm:p-5 text-white shadow-[0_-16px_40px_rgba(6,14,40,0.45)]"
    >
      <div className="editorial-container flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-3xl text-xs leading-relaxed text-white/85">
          Utilizamos cookies essenciais para o funcionamento seguro deste site e, mediante sua
          concordância, métricas anônimas de navegação em conformidade com a LGPD. Consulte nossa{' '}
          <Link
            to="/politica-de-privacidade"
            className="font-bold text-gold underline underline-offset-4 hover:text-white"
          >
            Política de Privacidade
          </Link>
          .
        </p>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="min-h-[44px] bg-navy-mid px-3.5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-navy"
          >
            Apenas essenciais
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="min-h-[44px] bg-gold px-4 py-2.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-navy transition-colors hover:bg-white"
          >
            Concordar
          </button>
        </div>
      </div>
    </aside>
  );
};
