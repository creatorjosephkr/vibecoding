import { useCallback, useEffect, useState } from 'react';
import { ALL_LESSONS, getLessonById, resolveLessonId } from './data/curriculum';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HomeView } from './components/HomeView';
import { LessonView } from './components/LessonView';
import { SearchModal } from './components/SearchModal';

const STORAGE_KEY = 'vibecoding_completed_lessons';
const TRACK_STORAGE_KEY = 'vibecoding_essential_only';
const BASE_TITLE = '크리에이터 요셉의 바이브 코딩 입문자 교실';

function parseLessonIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#lesson/')) {
    const rawId = hash.slice('#lesson/'.length);
    const resolved = resolveLessonId(rawId);
    if (!getLessonById(resolved)) return null;
    if (resolved !== rawId) {
      window.history.replaceState(null, '', `#lesson/${resolved}`);
    }
    return resolved;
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
      if (!Array.isArray(parsed)) return [];
      const validIds = new Set(ALL_LESSONS.map((l) => l.id));
      const migrated = Array.from(
        new Set(
          parsed
            .filter((item): item is string => typeof item === 'string')
            .map((item) => resolveLessonId(item))
            .filter((item) => validIds.has(item))
        )
      );
      return migrated;
    } catch {
      return [];
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [essentialOnly, setEssentialOnly] = useState<boolean>(() => {
    try {
      return localStorage.getItem(TRACK_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(TRACK_STORAGE_KEY, String(essentialOnly));
    } catch {
      // ignore storage errors
    }
  }, [essentialOnly]);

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
  const activeTrackLessons = essentialOnly
    ? ALL_LESSONS.filter((l) => l.isEssential)
    : ALL_LESSONS;
  const completedSet = new Set(completedIds);
  const trackCompletedCount = activeTrackLessons.filter((l) =>
    completedSet.has(l.id)
  ).length;

  useEffect(() => {
    document.title = activeLesson
      ? `${activeLesson.number}. ${activeLesson.title} | ${BASE_TITLE}`
      : BASE_TITLE;
  }, [activeLesson]);

  return (
    <div>
      <Header
        isHome={!activeLesson}
        completedCount={trackCompletedCount}
        totalCount={activeTrackLessons.length}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onGoHome={navigateHome}
        onStartCurriculum={() =>
          navigateLesson(activeLesson?.id ?? activeTrackLessons[0].id)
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
          essentialOnly={essentialOnly}
          onChangeEssentialOnly={setEssentialOnly}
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
                essentialOnly={essentialOnly}
                onToggleComplete={toggleComplete}
                onSelectLesson={navigateLesson}
                onSelectHome={navigateHome}
              />
            ) : (
              <HomeView
                completedIds={completedIds}
                essentialOnly={essentialOnly}
                onChangeEssentialOnly={setEssentialOnly}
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
