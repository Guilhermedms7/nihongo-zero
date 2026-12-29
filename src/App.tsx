import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/Layout';
import { TrailPage, UnitTrailPage } from './pages/TrailPage';

// Páginas fora da trilha carregam sob demanda (code-splitting): o bundle
// inicial fica só com a trilha e o progresso. Os dados do curso continuam
// no chunk principal porque o ProgressContext precisa deles para validar
// progresso salvo — separar os dados por módulo exigiria redesenhar o
// carregamento do progresso e fica para uma etapa própria.
const LessonPlayerPage = lazy(() =>
  import('./pages/LessonPlayerPage').then((m) => ({ default: m.LessonPlayerPage }))
);
const DialoguePage = lazy(() =>
  import('./pages/DialoguePage').then((m) => ({ default: m.DialoguePage }))
);
const KanaChartPage = lazy(() =>
  import('./pages/KanaChartPage').then((m) => ({ default: m.KanaChartPage }))
);
const FlashcardsPage = lazy(() =>
  import('./pages/FlashcardsPage').then((m) => ({ default: m.FlashcardsPage }))
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);
const KanjiPage = lazy(() =>
  import('./pages/KanjiPage').then((m) => ({ default: m.KanjiPage }))
);

export const App: React.FC = () => {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="p-8 text-center text-sm">Carregando…</div>}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<TrailPage />} />
              <Route path="/trilha/:unit" element={<UnitTrailPage />} />
              <Route path="/licao/:lessonId" element={<LessonPlayerPage />} />
              <Route path="/dialogo/:moduleId" element={<DialoguePage />} />
              <Route path="/kana" element={<KanaChartPage />} />
              <Route path="/kanji" element={<KanjiPage />} />
              <Route path="/revisao" element={<FlashcardsPage />} />
              <Route path="/configuracoes" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ProgressProvider>
  );
};

export default App;
