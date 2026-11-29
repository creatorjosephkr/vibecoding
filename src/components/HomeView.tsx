import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Maximize2,
  PlayCircle,
  Smartphone,
  Sparkles,
  X
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { ALL_LESSONS, PARTS } from '../data/curriculum';

const SITE_URL = 'https://creatorjosephkr.github.io/vibecoding/';

interface HomeViewProps {
  completedIds: string[];
  essentialOnly: boolean;
  onChangeEssentialOnly: (val: boolean) => void;
  onSelectLesson: (id: string) => void;
}

const QUICK_LABS = [
  {
    tag: '2강 직접 체험',
    title: 'HTML 미니게임 실행 & 코드 보기',
    desc: '설치 없이 브라우저에서 바로 움직이는 "별똥별 잡기" 2D→3D 게임을 해보고 코드를 다운받으세요.',
    lessonId: '02-chatgpt-html-game'
  },
  {
    tag: '05-1강 앱 쇼케이스',
    title: '크리에이터 요셉의 실전 앱 16선',
    desc: '바리스타 시험 웹앱부터 영상·음성·캡처·PDF·로스팅·AI 영상 제작 앱까지 실제 바이브 코딩 결과물을 둘러보세요.',
    lessonId: '05-1-creator-apps'
  },
  {
    tag: '6강 용어 사전',
    title: '바이브 코딩 필수 용어 검색',
    desc: '프롬프트, 로컬호스트, API 키, 커밋, 빌드 등 헷갈리는 개발 용어를 쉬운 비유로 찾아보세요.',
    lessonId: '06-glossary'
  },
  {
    tag: '7강 형태 추천기',
    title: '내 아이디어에 맞는 앱 형태 찾기',
    desc: '웹앱·PWA·데스크톱·모바일 중 초보자가 가장 실패 없이 시작할 수 있는 형태를 진단해 줍니다.',
    lessonId: '07-app-types'
  },
  {
    tag: '10강 실습장',
    title: '마크다운(Markdown) 실시간 연습장',
    desc: 'README나 AI 프롬프트 양식을 직접 적으면서 오른쪽 화면에 어떻게 변환되는지 바로 확인하세요.',
    lessonId: '10-markdown'
  },
  {
    tag: '17강 추천기',
    title: '내 상황에 맞는 안티그래비티 모델 찾기',
    desc: '요금제와 작업 난이도를 고르면 Orchestrator·Neon·Hydrogen 중 최적 모델을 추천해 줍니다.',
    lessonId: '17-antigravity-models'
  },
  {
    tag: '27-1강 모션 스튜디오',
    title: '음성·로고 모션그래픽 체험 & 녹화',
    desc: '예시 음성에 맞춰 글자가 움직이는 타이포그래피와 회사 로고 5초 인트로를 직접 체험하고 녹화하세요.',
    lessonId: '27-1-practice-motion-graphics'
  },
  {
    tag: '37강 배포 길잡이',
    title: '내 앱 종류별 최적 배포 경로 찾기',
    desc: '정적 웹·React 앱·데스크톱·모바일 앱 중 내 프로젝트에 딱 맞는 무료·유료 배포 순서를 안내합니다.',
    lessonId: '37-build-and-deploy'
  }
];

export function HomeView({
  completedIds,
  essentialOnly,
  onChangeEssentialOnly,
  onSelectLesson
}: HomeViewProps) {
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [webtoonModalOpen, setWebtoonModalOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [trackFilter, setTrackFilter] = useState<'all' | 'essential' | 'optional'>(
    essentialOnly ? 'essential' : 'all'
  );

  useEffect(() => {
    setTrackFilter((prev) => {
      if (essentialOnly) return 'essential';
      return prev === 'essential' ? 'all' : prev;
    });
  }, [essentialOnly]);

  const handleSelectTrackFilter = (next: 'all' | 'essential' | 'optional') => {
    setTrackFilter(next);
    onChangeEssentialOnly(next === 'essential');
  };

  const essentialLessons = ALL_LESSONS.filter((l) => l.isEssential);
  const essentialCount = essentialLessons.length;
  const optionalCount = ALL_LESSONS.length - essentialCount;

  const completedSet = new Set(completedIds);
  const activeTrackLessons = essentialOnly ? essentialLessons : ALL_LESSONS;
  const nextLesson =
    activeTrackLessons.find((l) => !completedSet.has(l.id)) ?? activeTrackLessons[0];
  const secondaryCtaLessonId =
    completedIds.length > 0 ? nextLesson.id : '02-chatgpt-html-game';

  useEffect(() => {
    if (!qrModalOpen && !webtoonModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQrModalOpen(false);
        setWebtoonModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrModalOpen, webtoonModalOpen]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div>
      <section className="hero-card">
        <div className="hero-top">
          <div className="hero-main">
            <div className="hero-eyebrow">
              <Code2 size={15} />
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
                onClick={() => onSelectLesson(secondaryCtaLessonId)}
              >
                <span>
                  {completedIds.length > 0
                    ? `이어서 학습하기 (${nextLesson.number}강)`
                    : '2강 HTML 게임 체험 바로가기'}
                </span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          <div className="hero-qr-card" aria-label="모바일 접속 QR 코드">
            <button
              type="button"
              className="hero-qr-box"
              onClick={() => setQrModalOpen(true)}
              aria-label="모바일 접속 QR 코드 크게 보기"
              title="클릭하면 크게 볼 수 있습니다"
            >
              <QRCodeSVG
                value={SITE_URL}
                size={124}
                level="M"
                bgColor="#ffffff"
                fgColor="#0f172a"
              />
            </button>

            <div className="hero-qr-info">
              <div className="hero-qr-label">
                <Smartphone size={14} />
                <span>모바일로 바로 접속</span>
              </div>
              <p className="hero-qr-caption">카메라로 QR을 비춰보세요</p>
              <div className="hero-qr-actions">
                <button
                  type="button"
                  className="qr-mini-btn"
                  onClick={() => setQrModalOpen(true)}
                >
                  <Maximize2 size={13} />
                  <span>크게 보기</span>
                </button>
                <button
                  type="button"
                  className="qr-mini-btn"
                  onClick={handleCopyUrl}
                >
                  {copiedUrl ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedUrl ? '복사됨!' : '주소 복사'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stats-grid">
          <div className="hero-stat-box">
            <div className="hero-stat-value">6개 파트 · {ALL_LESSONS.length}강</div>
            <div className="hero-stat-label">
              입문자 필수 {essentialCount}강 + 선택 심화 {optionalCount}강
            </div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-value">8종 인터랙티브 도구</div>
            <div className="hero-stat-label">게임·앱 쇼케이스·모션그래픽·용어사전 등</div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-value">
              {completedIds.length} / {ALL_LESSONS.length} 완료
            </div>
            <div className="hero-stat-label">학습 완료 체크가 브라우저에 자동 저장</div>
          </div>
        </div>
      </section>

      <section className="home-section webtoon-section">
        <div className="home-section-header">
          <h2 className="home-section-title">4컷 웹툰으로 보는 바이브 코딩</h2>
          <span className="home-section-sub">
            코드를 몰라도 괜찮아요! AI와 대화하며 앱이 완성되는 과정을 한눈에 보세요
          </span>
        </div>

        <div className="webtoon-card">
          <button
            type="button"
            className="webtoon-image-btn"
            onClick={() => setWebtoonModalOpen(true)}
            aria-label="바이브 코딩 4컷 웹툰 크게 보기"
            title="클릭하면 큰 화면으로 볼 수 있습니다"
          >
            <img
              src="./images/vibe-coding-webtoon.jpg"
              alt="바이브 코딩 소개 4컷 웹툰: 1컷 코딩이 어렵게 느껴져도, 2컷 AI가 말로 설명하라고 안내하고, 3컷 원하는 앱을 말로 주문하면, 4컷 내 첫 앱이 완성됩니다"
              className="webtoon-img"
            />
          </button>

          <div className="webtoon-footer">
            <p className="webtoon-caption">
              말로 설명하고(프롬프트) → AI가 코드를 만들고 → 내 손으로 첫 앱을 완성하는 과정이 바로 바이브 코딩입니다.
            </p>
            <div className="webtoon-actions">
              <button
                type="button"
                className="qr-mini-btn"
                onClick={() => setWebtoonModalOpen(true)}
              >
                <Maximize2 size={14} />
                <span>크게 보기</span>
              </button>
              <button
                type="button"
                className="qr-mini-btn webtoon-start-btn"
                onClick={() => onSelectLesson(ALL_LESSONS[0].id)}
              >
                <span>1강에서 자세히 보기</span>
                <ArrowRight size={14} />
              </button>
            </div>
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
          <span className="home-section-sub">완전 초보자는 &quot;입문자 필수 코스&quot;만 먼저 따라와도 충분합니다</span>
        </div>

        <div className="roadmap-filter-bar" role="tablist" aria-label="난이도 코스 필터">
          <button
            type="button"
            className={`tab-btn ${trackFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => handleSelectTrackFilter('all')}
          >
            전체 커리큘럼 ({ALL_LESSONS.length}강)
          </button>
          <button
            type="button"
            className={`tab-btn ${trackFilter === 'essential' ? 'is-active' : ''}`}
            onClick={() => handleSelectTrackFilter('essential')}
          >
            입문자 필수 코스 ({essentialCount}강 · 0원 완주)
          </button>
          <button
            type="button"
            className={`tab-btn ${trackFilter === 'optional' ? 'is-active' : ''}`}
            onClick={() => handleSelectTrackFilter('optional')}
          >
            선택 심화 · 실전 ({optionalCount}강)
          </button>
        </div>

        {trackFilter === 'essential' && (
          <div className="essential-guide-banner">
            <strong>0원으로 완주하는 입문자 필수 코스 ({essentialCount}강):</strong> 결제나 복잡한 모바일·데스크톱·MCP 설정 없이, 무료 도구만으로 AI와 기획하고 웹앱을 만들어 GitHub Pages로 공개하는 핵심 경로만 모았습니다. 이 코스를 선택하면 왼쪽 목차와 강의 하단 <strong>다음 필수 강의</strong> 버튼도 필수 순서대로 자동 연결됩니다.
          </div>
        )}

        <div className="roadmap-parts">
          {PARTS.map((part) => {
            const partLessons = ALL_LESSONS.filter((l) => {
              if (l.partId !== part.id) return false;
              if (trackFilter === 'essential') return Boolean(l.isEssential);
              if (trackFilter === 'optional') return !l.isEssential;
              return true;
            });
            if (partLessons.length === 0) return null;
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
                          <div className="roadmap-lesson-num" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
                            <span>
                              {lesson.number}강 · {lesson.difficulty} · {lesson.readingTime}
                            </span>
                            <span className={lesson.isEssential ? 'track-badge-essential' : 'track-badge-optional'}>
                              {lesson.isEssential ? '입문자 필수' : '선택 심화'}
                            </span>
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

      {qrModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="모바일 접속 QR 코드 확대"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQrModalOpen(false);
          }}
        >
          <div className="qr-modal-panel">
            <div className="qr-modal-header">
              <div className="qr-modal-title">
                <Smartphone size={18} color="#2563eb" />
                <span>스마트폰으로 스캔해서 접속하기</span>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => setQrModalOpen(false)}
                aria-label="QR 창 닫기"
              >
                <X size={15} />
                <span>닫기</span>
              </button>
            </div>

            <div className="qr-modal-box">
              <QRCodeSVG
                value={SITE_URL}
                size={260}
                level="M"
                bgColor="#ffffff"
                fgColor="#0f172a"
              />
            </div>

            <div className="qr-modal-url">{SITE_URL}</div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '12px' }}>
              <button type="button" className="btn-primary" onClick={handleCopyUrl}>
                {copiedUrl ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedUrl ? '주소가 복사되었습니다!' : '사이트 주소 복사하기'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {webtoonModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="바이브 코딩 4컷 웹툰 크게 보기"
          onClick={(e) => {
            if (e.target === e.currentTarget) setWebtoonModalOpen(false);
          }}
        >
          <div className="webtoon-modal-panel">
            <div className="qr-modal-header">
              <div className="qr-modal-title">
                <Sparkles size={18} color="#2563eb" />
                <span>4컷 웹툰으로 보는 바이브 코딩</span>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => setWebtoonModalOpen(false)}
                aria-label="웹툰 창 닫기"
              >
                <X size={15} />
                <span>닫기</span>
              </button>
            </div>
            <img
              src="./images/vibe-coding-webtoon.jpg"
              alt="바이브 코딩 소개 4컷 웹툰 확대 화면"
              className="webtoon-modal-img"
            />
          </div>
        </div>
      )}
    </div>
  );
}
