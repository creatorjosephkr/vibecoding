import { useState } from 'react';
import { Layers } from 'lucide-react';

type DeviceTarget = 'browser' | 'mobile' | 'desktop';
type ShareNeed = 'link' | 'store' | 'offline';

interface AppRecommendation {
  title: string;
  stack: string;
  summary: string;
  nextStep: string;
}

function getAppRecommendation(target: DeviceTarget, need: ShareNeed): AppRecommendation {
  if (target === 'browser' && need === 'link') {
    return {
      title: '웹앱 (Web App) — 가장 추천!',
      stack: 'HTML/CSS/JS 또는 Vite + React + TypeScript',
      summary:
        '링크만 보내면 PC와 스마트폰 브라우저에서 설치 없이 바로 열립니다. 수정 후 1분 만에 새 버전을 반영할 수 있어 초보자에게 가장 좋습니다.',
      nextStep: '24강(웹앱 실전)과 34강 GitHub Pages 또는 41강 Vercel 무료 배포를 참고해 보세요.'
    };
  }
  if (target === 'desktop' || (target === 'browser' && need === 'offline')) {
    return {
      title: '데스크톱 앱 (Desktop App)',
      stack: 'Electron (React 기반) 또는 Python(파일 자동화)',
      summary:
        '내 컴퓨터의 폴더 파일을 직접 정리하거나 인터넷 없이도 오프라인으로 실행되는 macOS(.dmg) / Windows(.exe) 설치형 프로그램입니다.',
      nextStep: '26강(데스크톱 앱 실전)과 40강의 애플/MS 코드 서명 인증서 개념을 확인해 보세요.'
    };
  }
  if (target === 'mobile' && need === 'link') {
    return {
      title: '모바일 최적화 웹앱 / PWA',
      stack: '반응형 React 웹앱 + PWA 설정',
      summary:
        '앱스토어 등록 비용($99/년)과 심사 대기 없이 모바일 웹 브라우저로 바로 쓰고, "홈 화면에 추가"로 앱 아이콘처럼 쓸 수 있습니다.',
      nextStep: '25강(PWA 실전)에서 스마트폰 홈 화면에 설치 가능한 PWA를 직접 만들어 보세요.'
    };
  }
  if (target === 'mobile' && need === 'store') {
    return {
      title: '네이티브 또는 크로스플랫폼 모바일 앱',
      stack: 'iOS 전용은 Swift(SwiftUI), 동시 출시는 React Native(Expo) / Flutter',
      summary:
        'App Store와 Google Play에 정식 출시하고 푸시 알림·카메라·GPS 등 기기 기능을 깊이 활용할 때 적합합니다.',
      nextStep: '12강에서 기술 차이를 확인하고, 27강(네이티브)·28강(크로스플랫폼) 실전과 40강 개발자 등록을 따라해 보세요.'
    };
  }
  return {
    title: '웹앱 + 필요 시 데스크톱/모바일 확장',
    stack: 'Vite + React + Supabase (또는 Firebase)',
    summary:
      '먼저 반응형 웹앱으로 핵심 기능을 빠르게 완성하고, 이후 오프라인이나 스토어 기능이 꼭 필요할 때 Electron이나 모바일 래핑으로 확장하는 전략이 가장 안전합니다.',
    nextStep: '9강에서 프론트엔드·백엔드 구조를 먼저 익히고 24강 실전으로 넘어가 보세요.'
  };
}

export function AppTypeChooser() {
  const [target, setTarget] = useState<DeviceTarget>('browser');
  const [need, setNeed] = useState<ShareNeed>('link');

  const result = getAppRecommendation(target, need);

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title">
          <Layers size={20} color="#047857" />
          <span>내 아이디어에 맞는 앱 형태 선택기</span>
        </div>
        <span className="widget-badge">맞춤 추천</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
            1. 주로 어떤 기기에서 사용하나요?
          </div>
          <div className="tab-row" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`tab-btn ${target === 'browser' ? 'is-active' : ''}`}
              onClick={() => setTarget('browser')}
            >
              PC·모바일 웹 브라우저
            </button>
            <button
              type="button"
              className={`tab-btn ${target === 'mobile' ? 'is-active' : ''}`}
              onClick={() => setTarget('mobile')}
            >
              스마트폰 전용 (iOS/Android)
            </button>
            <button
              type="button"
              className={`tab-btn ${target === 'desktop' ? 'is-active' : ''}`}
              onClick={() => setTarget('desktop')}
            >
              내 컴퓨터 설치 프로그램 (Mac/PC)
            </button>
          </div>
        </div>

        <div>
          <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
            2. 가장 중요한 조건은 무엇인가요?
          </div>
          <div className="tab-row" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`tab-btn ${need === 'link' ? 'is-active' : ''}`}
              onClick={() => setNeed('link')}
            >
              설치 없이 링크로 바로 공유
            </button>
            <button
              type="button"
              className={`tab-btn ${need === 'store' ? 'is-active' : ''}`}
              onClick={() => setNeed('store')}
            >
              앱스토어 정식 등록 · 푸시 알림
            </button>
            <button
              type="button"
              className={`tab-btn ${need === 'offline' ? 'is-active' : ''}`}
              onClick={() => setNeed('offline')}
            >
              오프라인 실행 · 내 파일 직접 제어
            </button>
          </div>
        </div>

        <div className="recommender-result">
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#1d4ed8', marginBottom: '4px' }}>
            추천 앱 형태
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
            {result.title}
          </div>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
            추천 기술: {result.stack}
          </div>
          <p style={{ fontSize: '14px', color: '#1e293b', lineHeight: 1.65, marginBottom: '6px' }}>
            {result.summary}
          </p>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#047857' }}>
            다음 추천 단계: {result.nextStep}
          </div>
        </div>
      </div>
    </div>
  );
}
