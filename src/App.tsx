import { useCallback, useEffect, useState } from 'react';
import { ALL_LESSONS, getLessonById } from './data/curriculum';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HomeView } from './components/HomeView';
import { LessonView } from './components/LessonView';
import { SearchModal } from './components/SearchModal';

const STORAGE_KEY = 'vibecoding_completed_lessons';

function parseLessonIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#lesson/')) {
    const id = hash.slice('#lesson/'.length);
    return getLessonById(id) ? id : null;
  }
  return null;
}

export function App() {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(() =>
    parseLessonIdFromHash()
  );
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveLessonId(parseLessonIdFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateHome = useCallback(() => {
    window.location.hash = '#home';
    setActiveLessonId(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateLesson = useCallback((id: string) => {
    window.location.hash = `#lesson/${id}`;
    setActiveLessonId(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleComplete = useCallback((id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const activeLesson = activeLessonId ? getLessonById(activeLessonId) : undefined;

  return (
    <div>
      <Header
        isHome={!activeLesson}
        completedCount={completedIds.length}
        totalCount={ALL_LESSONS.length}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onGoHome={navigateHome}
        onStartCurriculum={() =>
          navigateLesson(activeLesson?.id ?? ALL_LESSONS[0].id)
        }
        onOpenSearch={() => setSearchOpen(true)}
      />

      <div className="app-shell">
        <div
          className={`drawer-backdrop ${mobileMenuOpen ? 'is-open' : ''}`}
          onClick={() => setMobileMenuOpen(false)}
        />

        <Sidebar
          activeLessonId={activeLesson?.id ?? null}
          completedIds={completedIds}
          mobileOpen={mobileMenuOpen}
          onSelectHome={navigateHome}
          onSelectLesson={navigateLesson}
        />

        <main className="main-content">
          <div className="content-container">
            {activeLesson ? (
              <LessonView
                lesson={activeLesson}
                isCompleted={completedIds.includes(activeLesson.id)}
                onToggleComplete={toggleComplete}
                onSelectLesson={navigateLesson}
                onSelectHome={navigateHome}
              />
            ) : (
              <HomeView
                completedIds={completedIds}
                onSelectLesson={navigateLesson}
              />
            )}

            <footer className="site-footer">
              <p className="site-footer-text">
                Copyright Ⓒ 2026 CREATOR JOSEPH (
                <a href="mailto:creatorjoseph@kakao.com">creatorjoseph@kakao.com</a>)
              </p>
            </footer>
          </div>
        </main>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectLesson={navigateLesson}
      />
    </div>
  );
}
export default App;
