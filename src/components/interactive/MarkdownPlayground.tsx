import { useMemo, useState } from 'react';
import { FileText } from 'lucide-react';

const PRESETS: { id: string; label: string; content: string }[] = [
  {
    id: 'readme',
    label: '프로젝트 README 예시',
    content: `# 🍅 나의 첫 뽀모도로 타이머

바이브 코딩으로 만든 **집중 타이머 웹앱**입니다.

## 주요 기능
- [x] 25분 집중 / 5분 휴식 전환
- [x] 오늘의 할 일 목록 저장
- [ ] 주간 집중 통계 그래프

> 팁: \`npm run dev\` 명령어로 내 컴퓨터에서 바로 실행할 수 있어요!

[안티그래비티 공식 사이트](https://antigravity.google)`
  },
  {
    id: 'prompt',
    label: 'AI 프롬프트 구조화',
    content: `# 가계부 웹앱 제작 요청

## 1. 목표
지출 내역을 쉽게 기록하는 **밝은 테마** 웹앱을 만들어줘.

## 2. 필수 조건
- 최소 글자 크기 \`12px\` 이상
- 새로고침해도 기록 유지
- 모바일 화면 지원

| 항목 | 설명 |
| --- | --- |
| 날짜 | 지출한 날짜 선택 |
| 분류 | 식비, 교통, 쇼핑 |`
  },
  {
    id: 'intro',
    label: '기초 문법 연습',
    content: `# 제목 1 (가장 큰 제목)
## 제목 2 (중간 제목)
### 제목 3 (작은 제목)

일반 문장 안에서 **굵은 글씨**와 *기울인 글씨*, 그리고 \`짧은 코드\`를 섞어 쓸 수 있습니다.

- 순서 없는 목록 1
- 순서 없는 목록 2

> 인용문 상자는 중요한 안내를 강조할 때 유용합니다.`
  }
];

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInline(escaped: string): string {
  return escaped
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );
}

function renderSafeMarkdown(md: string): string {
  const lines = md.split('\n');
  const out: string[] = [];
  let inList = false;
  let inCode = false;
  let codeBuf: string[] = [];
  let tableRows: string[][] = [];

  const flushList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };

  const flushTable = () => {
    if (tableRows.length > 0) {
      const [header, ...rest] = tableRows;
      const bodyRows = rest.filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c.trim())));
      out.push('<table><thead><tr>');
      header.forEach((cell) => out.push(`<th>${formatInline(escapeHtml(cell.trim()))}</th>`));
      out.push('</tr></thead><tbody>');
      bodyRows.forEach((row) => {
        out.push('<tr>');
        row.forEach((cell) => out.push(`<td>${formatInline(escapeHtml(cell.trim()))}</td>`));
        out.push('</tr>');
      });
      out.push('</tbody></table>');
      tableRows = [];
    }
  };

  for (const rawLine of lines) {
    if (rawLine.trim().startsWith('```')) {
      flushList();
      flushTable();
      if (!inCode) {
        inCode = true;
        codeBuf = [];
      } else {
        inCode = false;
        out.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
      }
      continue;
    }

    if (inCode) {
      codeBuf.push(rawLine);
      continue;
    }

    const trimmed = rawLine.trim();

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      flushList();
      const cells = trimmed.slice(1, -1).split('|');
      tableRows.push(cells);
      continue;
    } else {
      flushTable();
    }

    if (trimmed === '') {
      flushList();
      continue;
    }

    if (trimmed.startsWith('### ')) {
      flushList();
      out.push(`<h3>${formatInline(escapeHtml(trimmed.slice(4)))}</h3>`);
    } else if (trimmed.startsWith('## ')) {
      flushList();
      out.push(`<h2>${formatInline(escapeHtml(trimmed.slice(3)))}</h2>`);
    } else if (trimmed.startsWith('# ')) {
      flushList();
      out.push(`<h1>${formatInline(escapeHtml(trimmed.slice(2)))}</h1>`);
    } else if (trimmed.startsWith('> ')) {
      flushList();
      out.push(`<blockquote>${formatInline(escapeHtml(trimmed.slice(2)))}</blockquote>`);
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      let itemText = trimmed.slice(2);
      if (itemText.startsWith('[ ] ')) {
        itemText = '☐ ' + itemText.slice(4);
      } else if (itemText.startsWith('[x] ') || itemText.startsWith('[X] ')) {
        itemText = '☑ ' + itemText.slice(4);
      }
      out.push(`<li>${formatInline(escapeHtml(itemText))}</li>`);
    } else {
      flushList();
      out.push(`<p>${formatInline(escapeHtml(trimmed))}</p>`);
    }
  }

  flushList();
  flushTable();
  if (inCode) {
    out.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
  }
  return out.join('');
}

export function MarkdownPlayground() {
  const [text, setText] = useState(PRESETS[0].content);

  const previewHtml = useMemo(() => renderSafeMarkdown(text), [text]);

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title">
          <FileText size={20} color="#047857" />
          <span>마크다운 실시간 연습장</span>
        </div>
        <span className="widget-badge">왼쪽 입력 → 오른쪽 변환</span>
      </div>

      <div className="tab-row">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="tab-btn"
            onClick={() => setText(preset.content)}
          >
            {preset.label} 불러오기
          </button>
        ))}
      </div>

      <div className="md-split">
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>
            마크다운 원문 입력
          </div>
          <textarea
            aria-label="마크다운 입력창"
            className="md-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#475569', marginBottom: '6px' }}>
            변환된 화면 미리보기
          </div>
          <div
            className="md-preview"
            dangerouslySetInnerHTML={{ __html: previewHtml }}
          />
        </div>
      </div>
    </div>
  );
}
