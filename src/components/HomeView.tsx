import { ArrowRight, CheckCircle2, Circle, PlayCircle, Sparkles } from 'lucide-react';
import { ALL_LESSONS, PARTS } from '../data/curriculum';

interface HomeViewProps {
  completedIds: string[];
  onSelectLesson: (id: string) => void;
}

const QUICK_LABS = [
  {
    tag: '2강 직접 체험',
    title: 'HTML 미니게임 실행 & 코드 보기',
    desc: '설치 없이 브라우저에서 바로 움직이는 "별똥별 잡기" 게임을 해보고 코드를 다운받으세요.',
    lessonId: '02-chatgpt-html-game'
  },
  {
    tag: '5강 용어 사전',
    title: '바이브 코딩 필수 용어 30선 검색',
    desc: '프롬프트, 로컬호스트, API, 커밋, 빌드 등 헷갈리는 개발 용어를 쉬운 비유로 찾아보세요.',
    lessonId: '05-glossary'
  },
  {
    tag: '8강 실습장',
    title: '마크다운(Markdown) 실시간 연습장',
    desc: 'README나 AI 프롬프트 양식을 직접 적으면서 오른쪽 화면에 어떻게 변환되는지 바로 확인하세요.',
    lessonId: '08-markdown'
  },
  {
    tag: '13강 추천기',
    title: '내 상황에 맞는 안티그래비티 모델 찾기',
    desc: '요금제와 작업 난이도를 고르면 Orchestrator·Neon·Hydrogen 중 최적 모델을 추천해 줍니다.',
    lessonId: '13-antigravity-models'
  }
];

export function HomeView({ completedIds, onSelectLesson }: HomeViewProps) {
  const completedSet = new Set(completedIds);
  const nextLesson =
    ALL_LESSONS.find((l) => !completedSet.has(l.id)) ?? ALL_LESSONS[0];

  return (
    <div>
      <section className="hero-card">
        <div className="hero-eyebrow">
          <Sparkles size={14} />
          <span>완전 초보자를 위한 밝은 테마 학습 사이트</span>
        </div>
        <h1 className="hero-title">
          코드를 외우지 않고
          <br />
          AI와 대화하며 앱을 만드는 바이브 코딩
        </h1>
        <p className="hero-desc">
          ChatGPT로 만드는 첫 HTML 미니게임부터 Google Antigravity 설치·Google AI Pro
          가입·모델 활용, 그리고 GitHub 웹페이지 공개와 애플·MS 개발자 인증서 및 배포까지
          초보자 눈높이에서 순서대로 안내합니다.
        </p>

        <div className="hero-cta-row">
          <button
            type="button"
            className="btn-primary"
            onClick={() => onSelectLesson(ALL_LESSONS[0].id)}
          >
            <PlayCircle size={18} />
            <span>1강부터 차근차근 시작하기</span>
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onSelectLesson(nextLesson.id)}
          >
            <span>
              {completedIds.length > 0
                ? `이어서 학습하기 (${nextLesson.number}강)`
                : '2강 HTML 게임 체험 바로가기'}
            </span>
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="hero-stats-grid">
          <div className="hero-stat-box">
            <div className="hero-stat-value">6개 파트 · 32강</div>
            <div className="hero-stat-label">기본 18 + 실전 6 + MCP 5 + 보충 3강</div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-value">6종 실습 도구</div>
            <div className="hero-stat-label">게임·용어사전·마크다운·모델추천</div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-value">
              {completedIds.length} / {ALL_LESSONS.length} 완료
            </div>
            <div className="hero-stat-label">학습 완료 체크가 브라우저에 자동 저장</div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-header">
          <h2 className="home-section-title">바로 해보는 인터랙티브 실습실</h2>
          <span className="home-section-sub">강의 속에 들어있는 체험 도구를 바로 열어보세요</span>
        </div>
        <div className="quick-labs-grid">
          {QUICK_LABS.map((lab) => (
            <button
              key={lab.lessonId}
              type="button"
              className="quick-lab-card"
              onClick={() => onSelectLesson(lab.lessonId)}
            >
              <span className="quick-lab-tag">{lab.tag}</span>
              <div className="quick-lab-title">{lab.title}</div>
              <p className="quick-lab-desc">{lab.desc}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-header">
          <h2 className="home-section-title">전체 커리큘럼 로드맵</h2>
          <span className="home-section-sub">원하는 강의를 클릭해 바로 학습할 수 있습니다</span>
        </div>

        <div className="roadmap-parts">
          {PARTS.map((part) => {
            const partLessons = ALL_LESSONS.filter((l) => l.partId === part.id);
            const partDoneCount = partLessons.filter((l) => completedSet.has(l.id)).length;

            return (
              <div key={part.id} className="roadmap-part-card">
                <div className="roadmap-part-top">
                  <div>
                    <div className="roadmap-part-title-wrap">
                      <span className={`part-badge part-badge-${part.colorIndex}`}>
                        {part.badge}
                      </span>
                      <h3 className="roadmap-part-title">{part.title}</h3>
                    </div>
                    <p className="roadmap-part-desc">{part.description}</p>
                  </div>
                  <span className="roadmap-part-count">
                    {partDoneCount} / {partLessons.length}강 완료
                  </span>
                </div>

                <div className="roadmap-lessons-grid">
                  {partLessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        className={`roadmap-lesson-item ${isDone ? 'is-completed' : ''}`}
                        onClick={() => onSelectLesson(lesson.id)}
                      >
                        <div>
                          <div className="roadmap-lesson-num">
                            {lesson.number}강 · {lesson.difficulty} · {lesson.readingTime}
                            {lesson.isSupplement ? ' · 보충' : ''}
                          </div>
                          <div className="roadmap-lesson-title">{lesson.title}</div>
                          <p className="roadmap-lesson-sub">{lesson.summary}</p>
                        </div>
                        <span style={{ flexShrink: 0, marginTop: '2px', color: isDone ? '#059669' : '#94a3b8' }}>
                          {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
