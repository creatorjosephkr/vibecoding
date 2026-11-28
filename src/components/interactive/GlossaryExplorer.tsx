import { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../../data/glossary';
import { GlossaryItem } from '../../types/curriculum';

const CATEGORIES: ('전체' | GlossaryItem['category'])[] = [
  '전체',
  'AI·프롬프트',
  '개발 기초',
  '웹·앱 구조',
  '버전·배포'
];

export function GlossaryExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'전체' | GlossaryItem['category']>('전체');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      const matchCat = category === '전체' || item.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.english.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.analogy.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title">
          <BookOpen size={20} color="#047857" />
          <span>바이브 코딩 필수 용어 사전</span>
        </div>
        <span className="widget-badge">{filtered.length}개 표시 중</span>
      </div>

      <div className="glossary-controls">
        <input
          type="text"
          className="text-input"
          placeholder="궁금한 용어를 검색해보세요 (예: API, 커밋, 로컬호스트, MCP...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="tab-row" style={{ marginBottom: 0 }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`tab-btn ${category === cat ? 'is-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: '24px', textAlign: 'center', fontSize: '14px', color: '#64748b' }}>
          검색 결과가 없습니다. 다른 단어나 영문 철자로 검색해 보세요.
        </div>
      ) : (
        <div className="glossary-grid">
          {filtered.map((item) => (
            <div key={item.term} className="glossary-item">
              <div>
                <span className="glossary-term">{item.term}</span>
                <span className="glossary-en">{item.english}</span>
              </div>
              <p className="glossary-def">{item.definition}</p>
              <div className="glossary-analogy">비유: {item.analogy}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
