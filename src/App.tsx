import { useEffect, useState } from 'react';
import { NavigationShell } from './components/NavigationShell';
import { HeroEditorial } from './components/HeroEditorial';
import { YearByNumbers } from './components/YearByNumbers';
import { OverviewChapters } from './components/OverviewChapters';
import { ChapterDelivery } from './components/ChapterDelivery';
import { ChapterAI } from './components/ChapterAI';
import { ChapterArchitecture } from './components/ChapterArchitecture';
import { ChapterReliability } from './components/ChapterReliability';
import { ChapterSecurity } from './components/ChapterSecurity';
import { CloserFooter } from './components/CloserFooter';

export function App() {
  const [mode, setMode] = useState<'dark' | 'light'>('dark');
  const [appendixOpen, setAppendixOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  return (
    <div>
      <NavigationShell
        mode={mode}
        onToggleMode={() => setMode((m) => (m === 'dark' ? 'light' : 'dark'))}
        onOpenAppendix={() => setAppendixOpen(true)}
      />

      <main className="yir-main">
        <HeroEditorial />
        <div className="yir-post-hero">
          <YearByNumbers />
          <OverviewChapters />
          <ChapterDelivery />
          <ChapterAI />
          <ChapterArchitecture />
          <ChapterReliability />
          <ChapterSecurity />
          <CloserFooter
            appendixOpen={appendixOpen}
            onOpenAppendix={() => setAppendixOpen(true)}
            onCloseAppendix={() => setAppendixOpen(false)}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
