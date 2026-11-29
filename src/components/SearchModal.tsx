import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_LESSONS } from '../data/curriculum';
import { GLOSSARY_ITEMS } from '../data/glossary';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLesson: (id: string) => void;
}

export function SearchModal({ isOpen, onClose, onSelectLesson }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const lessonMatches = ALL_LESSONS.filter((l) => {
      if (!q) return true;
      const headings = l.blocks
        .filter((b) => b.type === 'heading')
        .map((b) => (b.type === 'heading' ? b.text : ''))
        .join(' ');
      return (
        l.title.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q) ||
        headings.toLowerCase().includes(q)
      );
    }).map((l) => ({
      kind: '강의' as const,
      id: l.id,
      title: `${l.number}. ${l.title}`,
      sub: l.summary
    }));

    const glossaryMatches = q
      ? GLOSSARY_ITEMS.filter(
          (g) =>
            g.term.toLowerCase().includes(q) ||
            g.english.toLowerCase().includes(q) ||
            g.definition.toLowerCase().includes(q)
        ).map((g) => ({
          kind: '용어' as const,
          id: '07-glossary',
          title: `${g.term} (${g.english})`,
          sub: g.definition
        }))
      : [];

    return [...lessonMatches, ...glossaryMatches].slice(0, 14);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="강의 및 용어 검색"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-search-bar">
          <Search size={18} color="#64748b" />
          <input
            ref={inputRef}
            type="text"
            className="modal-search-input"
            placeholder="강의 제목, 안티그래비티, 깃허브, Swift, API 등 검색..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="copy-btn"
            onClick={onClose}
            aria-label="검색 창 닫기"
          >
            <X size={15} />
            <span>닫기</span>
          </button>
        </div>

        <div className="modal-results">
          {results.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', fontSize: '14px', color: '#64748b' }}>
              일치하는 강의나 용어가 없습니다.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.kind}-${item.title}-${idx}`}
                type="button"
                className="search-result-btn"
                onClick={() => {
                  onSelectLesson(item.id);
                  onClose();
                }}
              >
                <div className="search-result-top">
                  <span className="search-result-type">{item.kind}</span>
                  <span className="search-result-title">{item.title}</span>
                </div>
                <div className="search-result-sub">{item.sub}</div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
