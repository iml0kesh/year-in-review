import { useEffect, useState } from 'react';
import { NavigationShell } from './components/NavigationShell';
import { HeroCanvas2026 } from './components/HeroCanvas2026';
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
        <HeroCanvas2026 />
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
      </main>
    </div>
  );
}

export default App;
