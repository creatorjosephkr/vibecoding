import { useState } from 'react';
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
    password: '1010'
  },
  {
    id: 'serogochim',
    name: '세로 고침',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '세로·가로 등 원하는 형태로 간편하게 동영상을 변환하는 동영상 코덱변환 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224282176634?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'soridam',
    name: '소리담',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '텍스트를 자연스러운 목소리 파일로 만들어 주는 음성 생성 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224297262296?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'boida',
    name: '보이다',
    category: 'display',
    categoryLabel: '화면 · 캡처 · 이미지',
    description: '강의나 시연 시 아이폰 화면을 컴퓨터에 깔끔하게 띄워 보여주는 아이폰 화면 미러링 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224301169543?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'geulsaegimi',
    name: '글새기미',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '영상 편집 시간을 크게 줄여 주는 동영상 자막 추가 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224308339410?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'ieum',
    name: '이음',
    category: 'display',
    categoryLabel: '화면 · 캡처 · 이미지',
    description: '카메라·외부 기기를 PC나 태블릿 화면으로 바로 출력해 확인하는 HDMI 모니터 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224315878390?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'modori',
    name: '모도리',
    category: 'display',
    categoryLabel: '화면 · 캡처 · 이미지',
    description: '원하는 프로그램 창만 깔끔하게 골라 찍을 수 있는 윈도우용 창 캡처 전문 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224320422302?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'sorisup',
    name: '소리숲',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '내 컴퓨터(로컬)에서 음악·노래·효과음을 직접 만들어 내는 로컬 오디오 생성 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224468563026?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'sorisup-mv',
    name: '소리숲 뮤직비디오 스튜디오',
    category: 'media',
    categoryLabel: '영상 · 오디오 · AI',
    description: '만든 음악에 어울리는 장면과 영상 흐름을 엮어 주는 뮤직비디오 생성 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224478473146?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'ieodama',
    name: '이어담아',
    category: 'display',
    categoryLabel: '화면 · 캡처 · 이미지',
    description: '여러 장의 사진을 간편하게 붙여 긴 이미지를 만드는 쇼핑몰 상세페이지용 이미지 이어붙이기 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224485619499?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'meok',
    name: '먹',
    category: 'productivity',
    categoryLabel: '문서 · 메일 · 취미',
    description: '마크다운 문서를 깔끔하게 읽고 PDF 파일로 내보낼 수 있는 마크다운 문서 뷰어/PDF 변환 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224486952430?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'kkachi',
    name: '까치',
    category: 'productivity',
    categoryLabel: '문서 · 메일 · 취미',
    description: '내 작업 흐름에 맞게 직접 설계해 만든 깔끔한 이메일 클라이언트 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224490635719?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'pdf-eolgae',
    name: 'PDF얼개',
    category: 'productivity',
    categoryLabel: '문서 · 메일 · 취미',
    description: 'AI 활용과 문서 정리를 돕기 위해 PDF 문서를 구조화된 마크다운으로 변환해 주는 앱입니다.',
    url: 'https://m.blog.naver.com/josephk1010/224491487108?referrerCode=1',
    linkLabel: '블로그 소개 보기'
  },
  {
    id: 'bocaboa',
    name: '보카보아',
    category: 'productivity',
    categoryLabel: '문서 · 메일 · 취미',
    description: '보카보카250 커피 로스팅 과정을 기록하고 프로파일을 관리하는 커피 로스팅 프로파일러 앱입니다.',
    url: 'https://github.com/creatorjosephkr/bocaboa-coffee-roasting-profiler',
    linkLabel: 'GitHub 저장소'
  },
  {
    id: 'ladder',
    name: '간단한 사다리타기 게임',
    category: 'webapp',
    categoryLabel: '웹앱 바로 체험',
    description: '별도 설치 없이 브라우저에서 바로 즐길 수 있는 가볍고 경쾌한 사다리타기 웹 게임입니다.',
    url: 'https://apps-core.com/ladder',
    linkLabel: '웹앱 바로 열기'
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
          <span>크리에이터 요셉의 바이브 코딩 작품 모음 (15종)</span>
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
              <span
                className={`showcase-cat-badge ${
                  app.category === 'webapp' ? 'is-live' : ''
                }`}
              >
                {app.categoryLabel}
              </span>
              <h3 className="showcase-title">{app.name}</h3>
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
