import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/Layout';
import { TrailPage } from './pages/TrailPage';
import { LessonPlayerPage } from './pages/LessonPlayerPage';
import { DialoguePage } from './pages/DialoguePage';
import { KanaChartPage } from './pages/KanaChartPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { SettingsPage } from './pages/SettingsPage';
import { KanjiPage } from './pages/KanjiPage';

export const App: React.FC = () => {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<TrailPage />} />
            <Route path="/licao/:lessonId" element={<LessonPlayerPage />} />
            <Route path="/dialogo/:moduleId" element={<DialoguePage />} />
            <Route path="/kana" element={<KanaChartPage />} />
            <Route path="/kanji" element={<KanjiPage />} />
            <Route path="/revisao" element={<FlashcardsPage />} />
            <Route path="/configuracoes" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  );
};

export default App;
