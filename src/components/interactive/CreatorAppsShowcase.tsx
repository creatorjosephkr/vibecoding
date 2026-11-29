import { ReactNode, useState } from 'react';
import { Check, Copy, ExternalLink, KeyRound, Sparkles } from 'lucide-react';

type AppCategory = 'all' | 'webapp' | 'media' | 'display' | 'productivity';

interface CreatorAppItem {
  id: string;
  name: string;
  category: Exclude<AppCategory, 'all'>;
  categoryLabel: string;
  description: string;
  url: string;
  linkLabel: '웹앱 바로 열기' | '블로그 소개 보기' | 'GitHub 저장소';
  password?: string;
  logoSrc?: string;
}

const LOGO_GRADIENTS: Record<string, [string, string]> = {
  examstaff: ['#b45309', '#f59e0b'],
  serogochim: ['#4338ca', '#3b82f6'],
  soridam: ['#e11d48', '#fb7185'],
  boida: ['#0284c7', '#22d3ee'],
  geulsaegimi: ['#7c3aed', '#a855f7'],
  ieum: ['#0f766e', '#10b981'],
  modori: ['#1d4ed8', '#38bdf8'],
  sorisup: ['#15803d', '#22c55e'],
  'sorisup-mv': ['#c026d3', '#6366f1'],
  ieodama: ['#ea580c', '#f59e0b'],
  meok: ['#1e293b', '#475569'],
  kkachi: ['#0369a1', '#60a5fa'],
  'pdf-eolgae': ['#dc2626', '#f97316'],
  bocaboa: ['#78350f', '#d97706'],
  ladder: ['#059669', '#06b6d4']
};

function renderLogoGlyph(id: string): ReactNode {
  switch (id) {
    case 'examstaff':
      return (
        <>
          <path d="M13 21h16v9a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-9z" fill="#ffffff" />
          <path d="M29 23h3a3 3 0 0 1 0 6h-3" fill="none" stroke="#ffffff" strokeWidth="2.4" />
          <circle cx="33" cy="14" r="6" fill="#fef3c7" stroke="#92400e" strokeWidth="1.6" />
          <path d="M33 11v3l2 1.5" fill="none" stroke="#92400e" strokeWidth="1.7" strokeLinecap="round" />
        </>
      );
    case 'serogochim':
      return (
        <>
          <rect x="13" y="10" width="14" height="22" rx="3" fill="rgba(255,255,255,0.28)" stroke="#ffffff" strokeWidth="2" />
          <rect x="19" y="20" width="18" height="14" rx="3" fill="#ffffff" />
          <path d="M31 12a6 6 0 0 1 5 5M36 17l-2.5-1.5M36 17l1-2.5" fill="none" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="26,24 26,30 31,27" fill="#4338ca" />
        </>
      );
    case 'soridam':
      return (
        <>
          <rect x="19" y="11" width="10" height="16" rx="5" fill="#ffffff" />
          <path d="M14 23a10 10 0 0 0 20 0M24 33v5M19 38h10" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M11 17c-1.5 2-1.5 5 0 7M37 17c1.5 2 1.5 5 0 7" fill="none" stroke="#fecdd3" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'boida':
      return (
        <>
          <rect x="16" y="10" width="16" height="28" rx="4" fill="#ffffff" />
          <rect x="19" y="14" width="10" height="19" rx="1.5" fill="#0284c7" />
          <path d="M11 18a9 9 0 0 0 0 12M37 18a9 9 0 0 1 0 12" fill="none" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'geulsaegimi':
      return (
        <>
          <rect x="10" y="12" width="28" height="20" rx="4" fill="rgba(255,255,255,0.25)" stroke="#ffffff" strokeWidth="2" />
          <polygon points="21,17 21,25 28,21" fill="#ffffff" />
          <rect x="13" y="29" width="22" height="7" rx="2.5" fill="#ffffff" />
          <line x1="17" y1="32.5" x2="31" y2="32.5" stroke="#7c3aed" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'ieum':
      return (
        <>
          <rect x="10" y="12" width="28" height="19" rx="3.5" fill="#ffffff" />
          <rect x="13" y="15" width="22" height="13" rx="1.5" fill="#0f766e" />
          <path d="M24 31v6M17 37h14" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M17 21.5h14M27 18.5l4 3-4 3" fill="none" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'modori':
      return (
        <>
          <rect x="13" y="14" width="22" height="20" rx="3" fill="#ffffff" />
          <rect x="13" y="14" width="22" height="6" rx="2" fill="#bfdbfe" />
          <path d="M10 17v-5h5M33 12h5v5M10 31v5h5M33 36h5v-5" fill="none" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'sorisup':
      return (
        <>
          <polygon points="24,10 13,26 35,26" fill="#bbf7d0" />
          <polygon points="24,17 11,32 37,32" fill="#ffffff" />
          <rect x="22" y="32" width="4" height="6" rx="1" fill="#dcfce7" />
          <circle cx="31" cy="24" r="3" fill="#15803d" />
          <path d="M33.5 24v-8l4-1.5v3l-4 1.5" fill="none" stroke="#15803d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'sorisup-mv':
      return (
        <>
          <rect x="10" y="12" width="28" height="24" rx="4" fill="#ffffff" />
          <rect x="14" y="16" width="20" height="16" rx="2" fill="#701a75" />
          <circle cx="21" cy="27" r="2.6" fill="#f0abfc" />
          <path d="M23.5 27v-7l5-1.5v7" fill="none" stroke="#f0abfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="26.5" cy="25.5" r="2.6" fill="#f0abfc" />
        </>
      );
    case 'ieodama':
      return (
        <>
          <rect x="14" y="10" width="20" height="12" rx="2.5" fill="#ffffff" />
          <rect x="14" y="26" width="20" height="12" rx="2.5" fill="#ffedd5" />
          <path d="M20 24h8M24 20v8" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="15" r="2" fill="#ea580c" />
          <path d="M16 20l5-4 4 3 3-2 4 3" fill="none" stroke="#ea580c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'meok':
      return (
        <>
          <rect x="13" y="10" width="22" height="28" rx="3.5" fill="#ffffff" />
          <path d="M18 19l4-4 4 4M22 15v8" fill="none" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17 29h14M17 33h10" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M31 24c2.8 3.6 2.8 6.4 0 8a3.2 3.2 0 0 1-3.2-3.2c0-2 1.4-3.6 3.2-4.8z" fill="#38bdf8" />
        </>
      );
    case 'kkachi':
      return (
        <>
          <rect x="10" y="15" width="28" height="19" rx="3.5" fill="#ffffff" />
          <path d="M11 16l13 10 13-10" fill="none" stroke="#0369a1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 12l7-3-3 7" fill="#fde047" />
        </>
      );
    case 'pdf-eolgae':
      return (
        <>
          <rect x="11" y="11" width="13" height="18" rx="2.5" fill="#fee2e2" />
          <rect x="24" y="19" width="13" height="18" rx="2.5" fill="#ffffff" />
          <path d="M27 25h7M27 29h7M29 23v8M32 23v8" fill="none" stroke="#dc2626" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M26 14l4 3-3 2" fill="none" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'bocaboa':
      return (
        <>
          <ellipse cx="19" cy="20" rx="6.5" ry="9" transform="rotate(-22 19 20)" fill="#fef3c7" />
          <path d="M16 14c3 3.5 2 8 5.5 11.5" fill="none" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
          <path d="M13 35l7-6 6 3 10-12" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="36" cy="20" r="2.6" fill="#fde047" />
        </>
      );
    case 'ladder':
    default:
      return (
        <>
          <line x1="15" y1="11" x2="15" y2="37" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="24" y1="11" x2="24" y2="37" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="33" y1="11" x2="33" y2="37" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="15" y1="18" x2="24" y2="18" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="24" y1="26" x2="33" y2="26" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="15" y1="32" x2="24" y2="32" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="33" cy="36" r="3" fill="#fde047" />
        </>
      );
  }
}

function AppLogo({ id, name, logoSrc }: { id: string; name: string; logoSrc?: string }) {
  if (logoSrc) {
    return (
      <div className="showcase-logo-wrap">
        <img src={logoSrc} alt={`${name} 로고`} className="showcase-logo-img" />
      </div>
    );
  }

  const [c1, c2] = LOGO_GRADIENTS[id] ?? ['#2563eb', '#4f46e5'];
  const gradId = `logo-grad-${id}`;

  return (
    <div className="showcase-logo-wrap" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="48" height="48">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="48" height="48" rx="12" fill={`url(#${gradId})`} />
        {renderLogoGlyph(id)}
      </svg>
    </div>
  );
}

const CREATOR_APPS: CreatorAppItem[] = [
  {
    id: 'examstaff',
    name: '커피바리스타2급 실기시험 시간기록용 웹앱',
    category: 'webapp',
    categoryLabel: '웹앱 바로 체험',
    description:
      '한국커피바리스타협회 커피바리스타2급 실기시험 현장에서 시간을 정확히 측정하고 기록하기 위해 만든 웹앱입니다.',
    url: 'https://examstaff.com',
    linkLabel: '웹앱 바로 열기',
    password: '1010',
    logoSrc: './images/apps/examstaff.png'
  },
  {
    id: 'serogochim',
    name: '세로 고침',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '세로·가로 등 원하는 형태로 간편하게 동영상을 변환하는 동영상 코덱변환 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224282176634?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/serogochim.png'
  },
  {
    id: 'soridam',
    name: '소리담',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '텍스트를 자연스러운 목소리 파일로 만들어 주는 음성 생성 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224297262296?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/soridam.png'
  },
  {
    id: 'boida',
    name: '보이다',
    category: 'display',
    categoryLabel: '화면 · 캡처 · 이미지',
    description: '강의나 시연 시 아이폰 화면을 컴퓨터에 깔끔하게 띄워 보여주는 아이폰 화면 미러링 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224301169543?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/boida.png'
  },
  {
    id: 'geulsaegimi',
    name: '글새기미',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '영상 편집 시간을 크게 줄여 주는 동영상 자막 추가 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224308339410?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/geulsaegimi.png'
  },
  {
    id: 'ieum',
    name: '이음',
    category: 'display',
    categoryLabel: '화면 · 캡처 · 이미지',
    description: '카메라·외부 기기를 PC나 태블릿 화면으로 바로 출력해 확인하는 HDMI 모니터 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224315878390?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/ieum.png'
  },
  {
    id: 'modori',
    name: '모도리',
    category: 'display',
    categoryLabel: '화면 · 캡처 · 이미지',
    description: '원하는 프로그램 창만 깔끔하게 골라 찍을 수 있는 윈도우용 창 캡처 전문 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224320422302?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/modori.png'
  },
  {
    id: 'sorisup',
    name: '소리숲',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '내 컴퓨터(로컬)에서 음악·노래·효과음을 직접 만들어 내는 로컬 오디오 생성 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224468563026?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/sorisoop.png'
  },
  {
    id: 'sorisup-mv',
    name: '소리숲 뮤직비디오 스튜디오',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '만든 음악에 어울리는 장면과 영상 흐름을 엮어 주는 뮤직비디오 생성 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224478473146?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/sorisoop-mv-studio.png'
  },
  {
    id: 'ieodama',
    name: '이어담아',
    category: 'display',
    categoryLabel: '화면 · 캡처 · 이미지',
    description: '여러 장의 사진을 간편하게 붙여 긴 이미지를 만드는 쇼핑몰 상세페이지용 이미지 이어붙이기 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224485619499?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/ieodama.png'
  },
  {
    id: 'meok',
    name: '먹',
    category: 'productivity',
    categoryLabel: '문서 · 메일 · 취미',
    description: '마크다운 문서를 깔끔하게 읽고 PDF 파일로 내보낼 수 있는 마크다운 문서 뷰어/PDF 변환 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224486952430?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/meok.png'
  },
  {
    id: 'kkachi',
    name: '까치',
    category: 'productivity',
    categoryLabel: '문서 · 메일 · 취미',
    description: '내 작업 흐름에 맞게 직접 설계해 만든 깔끔한 이메일 클라이언트 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224490635719?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/kkachi.png'
  },
  {
    id: 'pdf-eolgae',
    name: 'PDF얼개',
    category: 'productivity',
    categoryLabel: '문서 · 메일 · 취미',
    description: 'AI 활용과 문서 정리를 돕기 위해 PDF 문서를 구조화된 마크다운으로 변환해 주는 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224491487108?referrerCode=1',
    linkLabel: '블로그 소개 보기',
    logoSrc: './images/apps/pdf-eolgae.png'
  },
  {
    id: 'bocaboa',
    name: '보카보아',
    category: 'productivity',
    categoryLabel: '문서 · 메일 · 취미',
    description: '보카보카250 커피 로스팅 과정을 기록하고 프로파일을 관리하는 커피 로스팅 프로파일러 앱입니다.',
    url: 'https://github.com/creatorjosephkr/bocaboa-coffee-roasting-profiler',
    linkLabel: 'GitHub 저장소',
    logoSrc: './images/apps/bocaboa.png'
  },
  {
    id: 'ladder',
    name: '간단한 사다리타기 게임',
    category: 'webapp',
    categoryLabel: '웹앱 바로 체험',
    description: '별도 설치 없이 브라우저에서 바로 즐길 수 있는 가볍고 경쾌한 사다리타기 웹 게임입니다.',
    url: 'https://apps-core.com/ladder',
    linkLabel: '웹앱 바로 열기'
  },
  {
    id: 'creadam',
    name: '크리에담(CREADAM)',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description:
      '생성형 인공지능(Gemini API Key / 유료)을 이용해 영상 콘텐츠를 자동으로 제작하는 앱입니다.',
    url: 'https://github.com/creatorjosephkr/creadam',
    linkLabel: 'GitHub 저장소',
    logoSrc: './images/apps/creadam.png'
  }
];

const CATEGORIES: { id: AppCategory; label: string }[] = [
  { id: 'all', label: `전체 (${CREATOR_APPS.length})` },
  {
    id: 'webapp',
    label: `바로 체험 · 웹앱 (${CREATOR_APPS.filter((a) => a.category === 'webapp').length})`
  },
  {
    id: 'media',
    label: `영상 · 오디오 · AI (${CREATOR_APPS.filter((a) => a.category === 'media').length})`
  },
  {
    id: 'display',
    label: `화면 · 캡처 · 이미지 (${CREATOR_APPS.filter((a) => a.category === 'display').length})`
  },
  {
    id: 'productivity',
    label: `문서 · 메일 · 취미 (${CREATOR_APPS.filter((a) => a.category === 'productivity').length})`
  }
];

export function CreatorAppsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<AppCategory>('all');
  const [copiedPw, setCopiedPw] = useState<string | null>(null);

  const visibleApps =
    selectedCategory === 'all'
      ? CREATOR_APPS
      : CREATOR_APPS.filter((app) => app.category === selectedCategory);

  const handleCopyPw = async (id: string, pw: string) => {
    try {
      await navigator.clipboard.writeText(pw);
      setCopiedPw(id);
      setTimeout(() => setCopiedPw(null), 1800);
    } catch {
      setCopiedPw(null);
    }
  };

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title">
          <Sparkles size={20} color="#2563eb" />
          <span>크리에이터 요셉의 바이브 코딩 작품 모음 ({CREATOR_APPS.length}종)</span>
        </div>
        <span className="widget-badge">{visibleApps.length}개 표시 중</span>
      </div>

      <div className="tab-row" role="tablist" aria-label="앱 카테고리 필터">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`tab-btn ${selectedCategory === cat.id ? 'is-active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="showcase-grid">
        {visibleApps.map((app) => (
          <div key={app.id} className="showcase-card">
            <div className="showcase-card-top">
              <div className="showcase-card-head">
                <AppLogo id={app.id} name={app.name} logoSrc={app.logoSrc} />
                <div className="showcase-head-meta">
                  <span
                    className={`showcase-cat-badge ${
                      app.category === 'webapp' ? 'is-live' : ''
                    }`}
                  >
                    {app.categoryLabel}
                  </span>
                  <h3 className="showcase-title">{app.name}</h3>
                </div>
              </div>
              <p className="showcase-desc">{app.description}</p>

              {app.password && (
                <div className="showcase-note-row">
                  <span className="showcase-pw-label">
                    <KeyRound size={13} />
                    <span>접속 비밀번호: </span>
                    <strong>{app.password}</strong>
                  </span>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopyPw(app.id, app.password!)}
                  >
                    {copiedPw === app.id ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedPw === app.id ? '복사됨!' : '복사'}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="showcase-card-footer">
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`showcase-link-btn ${
                  app.category === 'webapp' ? 'is-live' : ''
                }`}
              >
                <span>{app.linkLabel}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
