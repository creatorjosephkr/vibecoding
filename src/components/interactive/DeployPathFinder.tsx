import { useState } from 'react';
import { Rocket } from 'lucide-react';

type DeployCategory = 'static' | 'fullstack' | 'desktop' | 'mobile';

interface DeployGuide {
  title: string;
  buildCmd: string;
  platforms: string;
  cost: string;
  steps: string[];
}

const DEPLOY_GUIDES: Record<DeployCategory, DeployGuide> = {
  static: {
    title: '정적 웹사이트 / 프론트엔드 앱 (React, HTML)',
    buildCmd: 'npm run build  (결과 폴더: dist/)',
    platforms: 'GitHub Pages, Vercel, Netlify, Cloudflare Pages',
    cost: '개인 취미·소규모 프로젝트 무료 티어 매우 넉넉함',
    steps: [
      '완성된 코드를 GitHub 저장소에 Push합니다.',
      'GitHub Pages(Settings > Pages) 또는 Vercel에 저장소를 연결합니다.',
      'Build Command(npm run build), Output Directory(dist)를 확인하고 배포합니다.',
      '발급된 https://... URL을 스마트폰과 PC에서 열어 정상 동작을 확인합니다.'
    ]
  },
  fullstack: {
    title: '로그인·DB가 포함된 풀스택 웹앱',
    buildCmd: 'npm run build + 클라우드 환경 변수(.env) 등록',
    platforms: 'Vercel + Supabase, Firebase Hosting, Render, Google Cloud Run',
    cost: '초기 무료 티어 가능 (트래픽·DB 용량 증가 시 유료 전환)',
    steps: [
      'API 키와 DB 주소를 코드에 직접 적지 말고 호스팅 플랫폼의 Environment Variables에 등록합니다.',
      '데이터베이스 보안 규칙(예: Supabase RLS, Firebase Rules)을 점검합니다.',
      '배포 후 실제 회원가입·글쓰기·새로고침이 잘 동작하는지 테스트합니다.',
      '로그인·DB로 사용자 정보를 받으므로 40강을 참고해 개인정보처리방침 URL을 만들고 웹앱 하단에 고지합니다.'
    ]
  },
  desktop: {
    title: '데스크톱 앱 (macOS / Windows 설치 프로그램)',
    buildCmd: 'Electron Builder / Forge → .dmg (Mac), .exe (Windows)',
    platforms: 'GitHub Releases (직접 배포), Mac App Store, Microsoft Store',
    cost: 'GitHub Releases는 무료 (단, 경고창 제거용 애플 연 $99 / MS 인증서 별도)',
    steps: [
      '아이콘 이미지, 앱 이름, 버전 번호(1.0.0)를 설정 파일에 넣습니다.',
      '운영체제에 맞는 설치 파일(.dmg 또는 .exe)로 빌드합니다.',
      '정식 배포 시 개발자 인증서로 코드 서명(및 macOS 공증)을 진행한 뒤 배포합니다.'
    ]
  },
  mobile: {
    title: '모바일 앱 (iOS / Android)',
    buildCmd: 'Xcode Archive (.ipa) / Android Studio (.aab) / Expo EAS Build',
    platforms: 'Apple App Store (TestFlight 포함), Google Play Store',
    cost: 'Apple 연 $99 / Google Play 최초 1회 $25',
    steps: [
      '개인정보처리방침 페이지(웹 URL, 40강 참고)와 앱 스크린샷 이미지를 미리 준비합니다.',
      'TestFlight(아이폰)나 내부 테스트(안드로이드)로 내 폰에 먼저 설치해 검증합니다.',
      '스토어 심사를 제출하고 피드백이 오면 수정 후 정식 출시합니다.'
    ]
  }
};

export function DeployPathFinder() {
  const [selected, setSelected] = useState<DeployCategory>('static');
  const guide = DEPLOY_GUIDES[selected];

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title">
          <Rocket size={20} color="#be123c" />
          <span>내 앱 종류별 빌드 · 배포 경로 안내</span>
        </div>
        <span className="widget-badge">실전 가이드</span>
      </div>

      <div className="tab-row">
        <button
          type="button"
          className={`tab-btn ${selected === 'static' ? 'is-active' : ''}`}
          onClick={() => setSelected('static')}
        >
          정적 웹앱 (HTML/React)
        </button>
        <button
          type="button"
          className={`tab-btn ${selected === 'fullstack' ? 'is-active' : ''}`}
          onClick={() => setSelected('fullstack')}
        >
          풀스택 (로그인/DB)
        </button>
        <button
          type="button"
          className={`tab-btn ${selected === 'desktop' ? 'is-active' : ''}`}
          onClick={() => setSelected('desktop')}
        >
          데스크톱 앱 (.dmg/.exe)
        </button>
        <button
          type="button"
          className={`tab-btn ${selected === 'mobile' ? 'is-active' : ''}`}
          onClick={() => setSelected('mobile')}
        >
          모바일 앱 (iOS/Android)
        </button>
      </div>

      <div className="recommender-result" style={{ background: '#fff1f2', borderColor: '#fecdd3' }}>
        <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '10px' }}>
          {guide.title}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px', fontSize: '14px' }}>
          <div><strong>대표 빌드 과정:</strong> <code>{guide.buildCmd}</code></div>
          <div><strong>추천 배포 서비스:</strong> {guide.platforms}</div>
          <div><strong>예상 비용:</strong> {guide.cost}</div>
        </div>
        <ol style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', color: '#1e293b' }}>
          {guide.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
