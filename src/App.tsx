import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionProvider } from '@/components/ui/MotionPrimitives';
import { AttendanceModalProvider } from '@/components/layout/AttendanceModalContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { AnalyticsLoader } from '@/components/seo/AnalyticsLoader';
import { HomePage } from '@/pages/HomePage';

const EscritorioPage = lazy(() =>
  import('@/pages/EscritorioPage').then((m) => ({ default: m.EscritorioPage }))
);
const SociosPage = lazy(() =>
  import('@/pages/SociosPage').then((m) => ({ default: m.SociosPage }))
);
const PartnerDetailPage = lazy(() =>
  import('@/pages/PartnerDetailPage').then((m) => ({ default: m.PartnerDetailPage }))
);
const AreasOverviewPage = lazy(() =>
  import('@/pages/AreasOverviewPage').then((m) => ({ default: m.AreasOverviewPage }))
);
const SpecialtyDetailPage = lazy(() =>
  import('@/pages/SpecialtyDetailPage').then((m) => ({ default: m.SpecialtyDetailPage }))
);
const UnitDetailPage = lazy(() =>
  import('@/pages/UnitDetailPage').then((m) => ({ default: m.UnitDetailPage }))
);
const ArtigosPage = lazy(() =>
  import('@/pages/ArtigosPage').then((m) => ({ default: m.ArtigosPage }))
);
const ArticleDetailPage = lazy(() =>
  import('@/pages/ArticleDetailPage').then((m) => ({ default: m.ArticleDetailPage }))
);
const PerguntasFrequentesPage = lazy(() =>
  import('@/pages/PerguntasFrequentesPage').then((m) => ({
    default: m.PerguntasFrequentesPage,
  }))
);
const ContatoPage = lazy(() =>
  import('@/pages/ContatoPage').then((m) => ({ default: m.ContatoPage }))
);
const PrivacidadePage = lazy(() =>
  import('@/pages/PrivacidadePage').then((m) => ({ default: m.PrivacidadePage }))
);
const TermosPage = lazy(() =>
  import('@/pages/TermosPage').then((m) => ({ default: m.TermosPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <MotionProvider>
        <AttendanceModalProvider>
          <ScrollToTop />
          <AnalyticsLoader />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="conteudo-principal" className="flex-1">
              <Suspense
                fallback={
                  <div
                    aria-busy="true"
                    className="flex min-h-[65svh] items-center justify-center bg-navy text-gold font-eyebrow"
                  >
                    Carregando...
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/escritorio" element={<EscritorioPage />} />
                  <Route path="/socios" element={<SociosPage />} />
                  <Route path="/socios/:slug" element={<PartnerDetailPage />} />
                  <Route path="/areas-de-atuacao" element={<AreasOverviewPage />} />
                  <Route path="/areas-de-atuacao/:slug" element={<SpecialtyDetailPage />} />
                  <Route
                    path="/escritorio-santa-cruz-do-capibaribe"
                    element={<UnitDetailPage unitId="santa-cruz" />}
                  />
                  <Route
                    path="/escritorio-caruaru"
                    element={<UnitDetailPage unitId="caruaru" />}
                  />
                  <Route path="/artigos" element={<ArtigosPage />} />
                  <Route path="/artigos/:slug" element={<ArticleDetailPage />} />
                  <Route path="/perguntas-frequentes" element={<PerguntasFrequentesPage />} />
                  <Route path="/contato" element={<ContatoPage />} />
                  <Route path="/politica-de-privacidade" element={<PrivacidadePage />} />
                  <Route path="/termos-de-uso" element={<TermosPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <CookieBanner />
          </div>
        </AttendanceModalProvider>
      </MotionProvider>
    </BrowserRouter>
  );
};

export default App;
