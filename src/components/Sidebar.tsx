import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, Circle, Home } from 'lucide-react';
import { ALL_LESSONS, PARTS } from '../data/curriculum';

interface SidebarProps {
  activeLessonId: string | null;
  completedIds: string[];
  essentialOnly: boolean;
  onChangeEssentialOnly: (val: boolean) => void;
  mobileOpen: boolean;
  onSelectHome: () => void;
  onSelectLesson: (id: string) => void;
}

export function Sidebar({
  activeLessonId,
  completedIds,
  essentialOnly,
  onChangeEssentialOnly,
  mobileOpen,
  onSelectHome,
  onSelectLesson
}: SidebarProps) {
  const [collapsedParts, setCollapsedParts] = useState<Record<string, boolean>>({});
  const completedSet = new Set(completedIds);
  const essentialLessons = ALL_LESSONS.filter((l) => l.isEssential);
  const activePool = essentialOnly ? essentialLessons : ALL_LESSONS;
  const totalCount = ALL_LESSONS.length;
  const essentialCount = essentialLessons.length;
  const poolTotal = activePool.length;
  const poolCompleted = activePool.filter((l) => completedSet.has(l.id)).length;
  const pct = poolTotal > 0 ? Math.round((poolCompleted / poolTotal) * 100) : 0;

  const togglePart = (partId: string) => {
    setCollapsedParts((prev) => ({ ...prev, [partId]: !prev[partId] }));
  };

  return (
    <aside className={`sidebar ${mobileOpen ? 'is-open' : ''}`} aria-label="커리큘럼 목차">
      <div className="sidebar-top-card">
        <div className="sidebar-progress-row">
          <span>{essentialOnly ? '입문자 필수 진행률' : '내 학습 진행률'}</span>
          <span>
            {poolCompleted} / {poolTotal}강 ({pct}%)
          </span>
        </div>
        <div className="sidebar-progress-track">
          <div className="sidebar-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <button type="button" className="sidebar-home-btn" onClick={onSelectHome}>
          <Home size={15} />
          <span>커리큘럼 홈으로</span>
        </button>
        <div className="sidebar-filter-row" role="group" aria-label="사이드바 코스 필터">
          <button
            type="button"
            className={`sidebar-filter-btn ${!essentialOnly ? 'is-active' : ''}`}
            onClick={() => onChangeEssentialOnly(false)}
          >
            전체 ({totalCount})
          </button>
          <button
            type="button"
            className={`sidebar-filter-btn ${essentialOnly ? 'is-active' : ''}`}
            onClick={() => onChangeEssentialOnly(true)}
          >
            입문자 필수 ({essentialCount})
          </button>
        </div>
      </div>

      {PARTS.map((part) => {
        const lessons = ALL_LESSONS.filter(
          (l) => l.partId === part.id && (!essentialOnly || l.isEssential)
        );
        if (lessons.length === 0) return null;
        const isCollapsed = Boolean(collapsedParts[part.id]);

        return (
          <div key={part.id} className="part-group">
            <button
              type="button"
              className="part-header-btn"
              aria-expanded={!isCollapsed}
              onClick={() => togglePart(part.id)}
            >
              <span className="part-header-left">
                <span className={`part-badge part-badge-${part.colorIndex}`}>{part.badge}</span>
                <span className="part-title-text">{part.title}</span>
              </span>
              {isCollapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
            </button>

            {!isCollapsed && (
              <ul className="part-lessons-list">
                {lessons.map((lesson) => {
                  const isActive = lesson.id === activeLessonId;
                  const isDone = completedSet.has(lesson.id);
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        className={`lesson-nav-btn ${isActive ? 'is-active' : ''} ${
                          isDone ? 'is-completed' : ''
                        }`}
                        onClick={() => onSelectLesson(lesson.id)}
                      >
                        <span className="lesson-nav-icon">
                          {isDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                        </span>
                        <span className="lesson-nav-meta">
                          <span className="lesson-nav-title">
                            {lesson.number}. {lesson.title}
                          </span>
                          {lesson.isSupplement && (
                            <span className="lesson-nav-sup">보충 가이드</span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </aside>
  );
}
