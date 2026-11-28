import { BookOpen, Code2, Menu, Search, X } from 'lucide-react';

interface HeaderProps {
  isHome: boolean;
  completedCount: number;
  totalCount: number;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onGoHome: () => void;
  onStartCurriculum: () => void;
  onOpenSearch: () => void;
}

export function Header({
  isHome,
  completedCount,
  totalCount,
  mobileMenuOpen,
  onToggleMobileMenu,
  onGoHome,
  onStartCurriculum,
  onOpenSearch
}: HeaderProps) {
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-left">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? '목차 닫기' : '목차 열기'}
            onClick={onToggleMobileMenu}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button type="button" className="brand-btn" onClick={onGoHome}>
            <span className="brand-icon" aria-hidden="true">
              <Code2 size={20} strokeWidth={2.25} />
            </span>
            <span>
              <span className="brand-title">크리에이터 요셉의 바이브 코딩 입문자 교실</span>
              <span className="brand-sub">초보자를 위한 AI 앱 제작 가이드</span>
            </span>
          </button>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className={`nav-pill-btn ${isHome ? 'is-active' : ''}`}
            onClick={onGoHome}
          >
            전체 로드맵
          </button>
          <button
            type="button"
            className={`nav-pill-btn ${!isHome ? 'is-active' : ''}`}
            onClick={onStartCurriculum}
          >
            <BookOpen size={15} />
            <span>강의 보기</span>
          </button>

          <button
            type="button"
            className="search-trigger-btn"
            onClick={onOpenSearch}
            aria-label="강의 및 용어 검색"
          >
            <span className="search-trigger-left">
              <Search size={15} />
              <span className="search-label-text">검색</span>
            </span>
            <span className="kbd-hint">⌘K</span>
          </button>

          <div className="progress-pill" title={`완료한 강의 ${completedCount} / ${totalCount}`}>
            <div className="progress-pill-bar" aria-hidden="true">
              <div className="progress-pill-fill" style={{ width: `${pct}%` }} />
            </div>
            <span>
              {completedCount}/{totalCount} 완료
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
