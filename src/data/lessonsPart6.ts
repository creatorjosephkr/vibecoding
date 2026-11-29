import { Lesson } from '../types/curriculum';

export const LESSONS_PART_6: Lesson[] = [
  {
    id: '40-developer-certificates',
    number: '40',
    partId: 'part-6',
    title: '개발자 등록 및 인증서 발급 방법 알아보기 (애플, 마이크로소프트)',
    summary:
      '웹사이트를 넘어 맥·윈도우 설치 파일이나 앱스토어에 내 앱을 출시할 때 왜 개발자 계정과 코드 서명 인증서가 필요한지, 애플과 MS의 절차를 알아봅니다.',
    readingTime: '9분',
    difficulty: '실전',
    goals: [
      '코드 서명(Code Signing)과 공증(Notarization)이 왜 필요한지 이해합니다.',
      'Apple Developer Program 등록 절차와 인증서 종류를 파악합니다.',
      'Microsoft Partner Center 및 Windows 코드 서명 방식을 비교할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 왜 개발자 등록과 인증서가 필요할까요?' },
      {
        type: 'paragraph',
        text: '웹앱은 링크로 바로 열지만, 컴퓨터나 스마트폰에 직접 설치하는 앱(.dmg, .exe, iOS 앱)은 운영체제가 보안 검문을 합니다. 인증서로 디지털 서명("이 앱은 신원이 확인된 개발자가 만들었고 중간에 변조되지 않았음")을 하지 않으면 macOS Gatekeeper나 Windows SmartScreen이 "확인되지 않은 개발자" 경고를 띄워 실행을 막아버립니다.'
      },
      { type: 'heading', level: 2, text: '2. 애플 (Apple Developer Program) 등록 및 인증서' },
      {
        type: 'steps',
        items: [
          {
            title: '등록 조건 및 비용 확인',
            description:
              '개인(Individual) 또는 법인(Organization)으로 가입할 수 있으며 연간 $99(USD)의 멤버십 비용이 발생합니다. 개인 Apple ID에 2단계 인증이 켜져 있어야 합니다. (법인 등록 시에는 D-U-N-S 번호가 추가로 필요합니다.)'
          },
          {
            title: '가입 신청 및 본인 확인',
            description:
              'developer.apple.com 또는 아이폰·맥용 "Apple Developer" 앱에서 가입을 신청하고 신분증 확인 및 연회비 결제를 완료합니다.'
          },
          {
            title: '인증서(Certificate) 발급 방식 이해하기',
            description:
              '초보자는 Xcode의 "Automatically manage signing(자동 서명 관리)"을 켜두면 개발·테스트용 인증서를 자동으로 받아줍니다. 실제 배포 시에는 목적에 따라 두 가지가 쓰입니다: App Store 출시용 "Apple Distribution", 웹사이트에서 직접 .dmg를 내려받게 할 때 쓰는 "Developer ID Application".'
          },
          {
            title: 'macOS 공증(Notarization) 통과하기',
            description:
              '맥용 앱을 웹에서 직접 배포할 때는 Developer ID로 서명한 뒤 애플 서버의 자동 악성코드 검사인 공증(Notarization)까지 통과해야 다른 사람 맥에서 경고 없이 깨끗하게 열립니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 마이크로소프트 (Windows) 등록 및 코드 서명' },
      {
        type: 'steps',
        items: [
          {
            title: '경로 A: Microsoft Store에 출시하기 (초보자 유리)',
            description:
              'Microsoft Partner Center에 개발자 계정을 등록(개인 개발자 일회성 소액 등록비)하고 Store 심사를 통해 배포하면, Microsoft가 직접 앱 서명을 대행해 주므로 별도의 비싼 외부 인증서를 사지 않아도 SmartScreen 경고 없이 설치됩니다.'
          },
          {
            title: '경로 B: 웹사이트에서 .exe/.msi 직접 배포하기',
            description:
              'Store를 거치지 않고 내 홈페이지나 GitHub Releases에서 직접 .exe 파일을 내려받게 하려면 코드 서명 인증서(Code Signing Certificate)로 서명해야 Windows Defender SmartScreen의 "Windows의 PC 보호" 경고 창을 줄일 수 있습니다.'
          },
          {
            title: 'Trusted Signing 등 인증서 발급',
            description:
              'Microsoft의 Azure Trusted Signing 서비스나 공인 인증기관(DigiCert, Sectigo 등)을 통해 신원 검증(KYC)을 거친 뒤 인증서를 발급받아 빌드 도구(SignTool, Electron Builder 등)에 연결합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '4. 애플 vs 마이크로소프트 한눈에 비교' },
      {
        type: 'table',
        headers: ['항목', 'Apple (macOS / iOS)', 'Microsoft (Windows)'],
        rows: [
          ['개발자 계정 비용', '연간 $99 (매년 갱신)', 'Microsoft Store 개인 등록 일회성 소액 비용 (직접 서명 인증서는 별도 유료)'],
          ['무료 테스트 가능 여부', '내 기기에서 7일 임시 테스트는 무료 계정 가능', '내 PC에서 실행·테스트는 무료 (경고창 무시 실행)'],
          ['Store 외 직접 배포', 'Developer ID 인증서 + 애플 공증(Notarization) 필수', 'Trusted Signing / 공인 코드 서명 인증서 권장'],
          ['초보자 추천 경로', '웹앱으로 먼저 검증 후 필요 시 Xcode 자동 서명 활용', 'GitHub Releases 또는 Microsoft Store 배포 활용']
        ]
      }
    ]
  },
  {
    id: '41-build-and-deploy',
    number: '41',
    partId: 'part-6',
    title: '빌드(Build) 후 배포(Deploy) 방법 총정리',
    summary:
      '개발하던 코드를 "빌드"해서 최종 완제품으로 포장한 뒤, 정적 웹·풀스택·데스크톱·모바일 앱 형태로 세상에 공개하는 방법을 정리합니다.',
    readingTime: '8분',
    difficulty: '기초',
    goals: [
      '빌드(Build)가 개발 코드(src/)를 배포용 완제품(dist/)으로 바꾸는 과정임을 이해합니다.',
      '웹앱, 풀스택 앱, 데스크톱 앱, 모바일 앱 각각의 대표 배포 플랫폼과 순서를 파악합니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 빌드(Build)란 정확히 무엇인가요?' },
      {
        type: 'paragraph',
        text: '우리가 개발할 때 쓰는 React, TypeScript, 여러 개로 나뉜 CSS 파일들은 사람이 읽고 고치기에는 좋지만, 일반 웹 브라우저가 그대로 이해하지는 못합니다. "npm run build" 같은 빌드 명령어를 실행하면 이 파일들을 브라우저가 빠르게 읽을 수 있는 순수 HTML·CSS·JS 묶음(보통 dist/ 또는 build/ 폴더)으로 압축·변환해 줍니다.'
      },
      {
        type: 'image',
        src: './images/part6-37-build-deploy.jpg',
        alt: '1. 내 PC에서 개발(src/), 2. npm run build로 완제품(dist/) 포장, 3. 전 세계 링크 공개(Deploy) 3컷 웹툰',
        caption: '개발에서 공개까지 3단계: 코드 작성(src/) → npm run build 포장(dist/) → 웹사이트 배포(Deploy)'
      },
      {
        type: 'diagram',
        caption: '개발에서 세상에 공개(배포)되기까지의 4단계',
        nodes: [
          { title: '1. 개발 (Dev)', sub: 'npm run dev로 내 PC 확인' },
          { title: '2. 빌드 (Build)', sub: 'npm run build → dist/ 생성' },
          { title: '3. 저장 (Push)', sub: 'GitHub 저장소에 업로드' },
          { title: '4. 배포 (Deploy)', sub: 'Vercel·Pages 등에 자동 공개' }
        ]
      },
      { type: 'heading', level: 2, text: '2. 내 앱 종류별 최적의 배포 경로 찾기' },
      { type: 'interactive', widgetId: 'deploy-path-finder' },
      {
        type: 'callout',
        variant: 'tip',
        title: '요즘 웹 배포는 GitHub 연결이 대세입니다 (자동 배포 CI/CD)',
        text: 'Vercel, Netlify, Cloudflare Pages에 내 GitHub 저장소를 한 번만 연결해 두면, 앞으로 내가 코드를 수정해서 GitHub에 Push할 때마다 자동으로 빌드(npm run build)하고 1분 안에 실제 웹사이트를 새 버전으로 바꿔 줍니다.'
      }
    ]
  },
  {
    id: '42-debugging-guide',
    number: '42',
    partId: 'part-6',
    title: '[보충] 에러가 났을 때 당황하지 않는 디버깅 노하우',
    summary:
      '화면이 하얗게 나오거나 빨간 글씨 오류가 떴을 때, 초보자가 스스로 원인을 파악해 AI에게 정확히 수리를 맡기는 4단계 요령입니다.',
    readingTime: '6분',
    difficulty: '입문',
    isSupplement: true,
    isEssential: true,
    goals: [
      '에러 메시지를 두려워하지 않고 AI에게 줄 가장 정확한 힌트로 활용합니다.',
      '브라우저 개발자 도구(Console)를 열어 빨간 오류 문장을 복사할 수 있습니다.',
      '문제가 너무 꼬였을 때 Git을 이용해 직전 정상 상태로 되돌릴 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 에러는 실패가 아니라 "AI에게 주는 정확한 힌트"입니다' },
      {
        type: 'paragraph',
        text: '전문 개발자도 하루에 수십 번씩 에러를 만납니다. 초보자가 가장 자주 하는 실수는 "안 돼요, 고쳐주세요"라고만 말하는 것입니다. 에러 메시지 안에는 정확히 "어느 파일 몇 번째 줄이 왜 멈췄는지"가 적혀 있으므로, 그 문장을 그대로 복사해 AI에게 건네주면 대부분 1~2번 만에 해결됩니다.'
      },
      {
        type: 'image',
        src: './images/part6-38-debugging.jpg',
        alt: '1. 빨간 에러 발생, 2. F12 Console에서 복사, 3. AI가 원인 분석, 4. 해결 완료를 보여주는 4컷 디버깅 웹툰',
        caption: '당황하지 않는 디버깅 4컷: 에러가 뜨면 F12 콘솔에서 빨간 문장을 복사해 AI에게 건네세요!'
      },
      { type: 'heading', level: 2, text: '2. 초보자 4단계 디버깅 루틴' },
      {
        type: 'steps',
        items: [
          {
            title: '1단계: 브라우저 개발자 도구 Console 열어보기',
            description:
              '화면이 멈추거나 빈 화면이 뜬다면 웹 브라우저에서 F12(윈도우) 또는 Cmd + Option + I(맥)를 누른 뒤 상단의 "Console" 탭을 클릭해 빨간색 에러 문장을 찾습니다.'
          },
          {
            title: '2단계: 에러 전문 + 직전에 한 행동 함께 전달하기',
            description:
              '빨간 글씨를 그대로 복사해 "저장 버튼을 눌렀을 때 아래 오류가 났어"처럼 직전에 무엇을 클릭했는지와 함께 안티그래비티에 붙여넣습니다.'
          },
          {
            title: '3단계: 디자인 깨짐은 스크린샷 찍어 보여주기',
            description:
              '에러는 없는데 버튼이 겹치거나 글자가 잘린다면, 말로 길게 설명하기보다 화면을 캡처해 채팅창에 붙여넣고 "이 버튼이 오른쪽 밖으로 튀어나가. 여백 맞춰줘"라고 시키는 것이 훨씬 빠릅니다.'
          },
          {
            title: '4단계: 너무 꼬였으면 Git으로 되돌리기',
            description:
              '수정을 반복하다가 앱이 완전히 망가졌을 때는 직전 커밋이 있다면 "방금 바꾼 내용 취소하고 마지막 커밋 상태로 되돌려줘"라고 말하면 1초 만에 원래대로 복구됩니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 쓰는 에러 수리 요청 템플릿' },
      {
        type: 'code',
        label: '에러 해결 요청 프롬프트 예시',
        code: `방금 [어떤 버튼을 눌렀는지 / 어떤 작업을 했는지] 실행했는데 아래와 같은 문제가 생겼어.

1. 현재 증상: [예: 화면이 하얗게 변함 / 저장이 안 됨]
2. 에러 메시지:
[여기에 터미널이나 브라우저 Console의 빨간 에러 문장을 그대로 붙여넣기]

원인을 쉬운 말로 먼저 설명해주고, 다른 정상 기능이 망가지지 않게 수정해줘.`
      }
    ]
  },
  {
    id: '43-security-cost-license',
    number: '43',
    partId: 'part-6',
    title: '[보충] 보안 · API 키 · 비용 · 저작권 기초 가이드',
    summary:
      '바이브 코딩으로 만든 앱을 안전하게 공개하기 위해 반드시 피해야 할 API 키 유출, 요금 폭탄 예방법, 오픈소스·폰트 저작권 기본 수칙을 정리합니다.',
    readingTime: '7분',
    difficulty: '기초',
    isSupplement: true,
    isEssential: true,
    goals: [
      'API 키를 코드나 공개 GitHub에 직접 올리면 안 되는 이유와 안전한 보관법을 압니다.',
      '클라우드·AI 과금 폭탄을 막는 한도 알림 설정을 이해합니다.',
      '폰트, 이미지, 오픈소스 코드의 기본 저작권 예의를 지킬 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 절대 규칙: API 키와 비밀번호는 코드에 직접 쓰지 마세요' },
      {
        type: 'callout',
        variant: 'warning',
        title: 'GitHub Public 저장소에 API 키를 올리면 몇 분 만에 도용될 수 있습니다!',
        text: '전 세계 자동화 봇들이 공개된 GitHub 저장소를 실시간으로 훑으며 OpenAI, Gemini, AWS 키를 찾아냅니다. 비밀 키는 반드시 내 컴퓨터의 ".env" 파일(그리고 .gitignore에 추가)이나 배포 플랫폼(Vercel 등)의 "Environment Variables(환경 변수)" 설정에 보관하고, 프론트엔드 브라우저 코드에는 절대 넣지 마세요.'
      },
      { type: 'heading', level: 2, text: '2. 요금 폭탄을 막는 3가지 안전장치' },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: '예산 알림',
            title: '월별 최대 한도 설정',
            description:
              '유료 API(Gemini API, OpenAI API 등)나 클라우드를 쓸 때는 대시보드에서 반드시 월 사용 상한(Budget Cap / Spending Limit)과 이메일 알림을 걸어두세요.'
          },
          {
            tag: '안티그래비티 설정',
            title: 'Credit Overages 확인',
            description:
              '16강에서 배운 것처럼 안티그래비티의 AI Credit Overages 설정을 "Never"로 두면 할당량이 찼을 때 자동으로 유료 크레딧이 결제되는 것을 막을 수 있습니다.'
          },
          {
            tag: '로그인·요청 제한',
            title: '무단 사용 방어',
            description:
              '내 백엔드가 유료 AI를 대신 호출해 주는 서비스라면, 아무나 무한 클릭해 내 요금을 쓰지 못하도록 로그인 기능이나 분당 요청 횟수 제한(Rate Limit)을 두세요.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 저작권 및 개인정보 기본 에티켓' },
      {
        type: 'checklist',
        title: '세상에 내 앱을 공개하기 전 마지막 안전 점검표',
        items: [
          '웹폰트(예: Pretendard, Google Fonts)와 아이콘(예: Lucide)은 상업적 이용이 허용된 무료 라이선스인지 확인했나요?',
          '다른 사이트의 사진이나 캐릭터 이미지를 무단 복사하지 않고 직접 만들었거나 무료 저작권 이미지를 썼나요?',
          '사용자 이름·이메일 같은 개인정보를 저장한다면 꼭 필요한 최소 정보만 받고, 보안 규칙(HTTPS, DB 접근 권한) 설정과 44강에서 배울 개인정보처리방침 고지를 준비했나요?',
          'GitHub에 올리기 전 .env 파일이나 테스트용 개인 정보가 포함되지 않았는지 마지막으로 확인했나요?'
        ]
      }
    ]
  },
  {
    id: '44-privacy-policy',
    number: '44',
    partId: 'part-6',
    title: '앱·웹 배포 필수! 개인정보처리방침 작성 및 고지 방법',
    summary:
      '우리나라 「개인정보 보호법」 제30조와 앱스토어·플레이스토어 심사에서 필수로 요구하는 개인정보처리방침을 초보자도 5분 만에 작성하고 무료 URL로 고지하는 방법을 배웁니다.',
    readingTime: '9분',
    difficulty: '기초',
    isEssential: true,
    goals: [
      '우리나라 「개인정보 보호법」 제30조와 애플·구글 스토어가 개인정보처리방침을 필수로 요구하는 이유를 이해합니다.',
      '반드시 포함해야 할 법적 필수 기재사항 7가지와 외부 서비스 위탁(Firebase·Supabase·AdMob·PG사) 표기법을 압니다.',
      '안티그래비티로 내 앱에 맞춘 privacy.html을 생성하고 GitHub Pages 또는 Notion 무료 URL로 고지할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 왜 우리나라에서는 개인정보처리방침이 필수일까요?' },
      {
        type: 'paragraph',
        text: '취미나 사이드 프로젝트로 만든 작은 웹·앱이라도 이메일, 닉네임, 문의 내용, 방문자 분석 로그, 광고 식별자 같은 개인정보를 하나라도 수집·처리하면 우리나라 「개인정보 보호법」 제30조에 따라 "개인정보처리방침"을 정해 사용자가 언제든 볼 수 있도록 공개(고지)해야 합니다. 고지 의무를 어기면 개인 개발자나 소규모 서비스라도 시정 명령이나 과태료 대상이 될 수 있으며, 애플 App Store와 구글 Play Store 역시 심사 단계에서 공개된 개인정보처리방침 웹 URL 제출을 필수로 요구합니다.'
      },
      {
        type: 'comparison',
        left: {
          badge: '반드시 작성',
          title: '개인정보처리방침이 꼭 필요한 경우',
          highlight: true,
          items: [
            '이메일·구글·카카오 로그인 등 회원가입 기능이 있는 앱',
            '문의하기·설문 폼으로 이름, 연락처, 이메일을 받는 웹페이지',
            'Supabase, Firebase 등 DB에 사용자 데이터를 저장하는 서비스',
            'Google Analytics(방문자 분석)나 AdMob 광고 SDK를 넣은 앱'
          ]
        },
        right: {
          badge: '예외 및 스토어 주의',
          title: '개인정보를 전혀 안 받는 단순 앱이라면?',
          items: [
            '서버로 아무 정보도 보내지 않고 브라우저 안에서만 도는 단순 계산기·미니 게임은 수집 항목이 없음',
            '단, Apple App Store·Google Play에 정식 출시할 때는 여전히 공개 웹 URL 입력란이 필수',
            '이 경우에도 "본 앱은 사용자의 개인정보를 수집·저장하지 않습니다"라고 안내하는 페이지(URL)를 만들어 연결해야 심사 통과'
          ]
        }
      },
      { type: 'heading', level: 2, text: '2. 법적 필수 기재사항 7가지 (+ 외부 서비스 위탁)' },
      {
        type: 'table',
        headers: ['필수 항목', '쉽게 이해하기', '초보 개발자 작성 예시'],
        rows: [
          ['1. 처리 목적', '정보를 왜 받는지 적습니다.', '회원 식별, 서비스 제공, 문의 답변 및 공지사항 전달'],
          ['2. 수집 항목', '무슨 정보를 받는지 빠짐없이 적습니다.', '이메일 주소, 닉네임, 서비스 이용 기록 (미수집 시 "수집 항목 없음" 명시)'],
          ['3. 보유 및 이용 기간', '언제까지 보관하고 언제 지우는지 적습니다.', '회원 탈퇴 요청 시 지체 없이 파기 (관계 법령 보존 기간이 있으면 해당 기간 표기)'],
          ['4. 제3자 제공 · 처리 위탁', '외부 서버·결제·광고 도구를 쓰면 공개합니다.', 'Supabase(데이터 저장), Firebase(인증/분석), Google AdMob(광고), PG사(결제 처리)'],
          ['5. 파기 절차 및 방법', '정보를 어떻게 완전히 삭제하는지 적습니다.', '전자 파일은 복구 불가능한 기술적 방법으로 영구 삭제, 종이 문서는 분쇄·소각'],
          ['6. 이용자 권리 및 행사 방법', '사용자가 열람·수정·삭제를 요청하는 법입니다.', '이용자는 언제든 앱 내 설정 또는 아래 보호책임자 이메일로 열람·정정·삭제를 요청 가능'],
          ['7. 보호책임자 및 안전 조치', '담당자 연락처와 보안 노력을 적습니다.', '개인정보 보호책임자: [이름 또는 서비스명] ([이메일 주소]) / HTTPS 암호화 전송, 비밀번호 암호화']
        ]
      },
      {
        type: 'callout',
        variant: 'warning',
        title: '앱스토어·플레이스토어 심사 거절 단골 주의!',
        text: '애플 App Store Connect의 "앱 개인정보(App Privacy)" 설문이나 구글 Play Console의 "데이터 보안(Data safety)" 작성 내용이 실제 공개한 개인정보처리방침 문서와 다르면 심사가 거절됩니다. 특히 AdMob 광고나 Firebase 분석 도구를 붙였다면 내 코드가 직접 묻지 않더라도 기기 식별자 등이 수집되므로 반드시 방침과 스토어 설문 양쪽에 똑같이 반영해야 합니다.'
      },
      { type: 'heading', level: 2, text: '3. 초보자가 5분 만에 무료로 작성하고 고지하는 4단계' },
      {
        type: 'steps',
        items: [
          {
            title: '1단계: 개인정보 포털(privacy.go.kr) 최신 작성지침 확인하기',
            description:
              '개인정보보호위원회가 운영하는 공식 사이트 privacy.go.kr에 접속해 [자료실] > [지침서/가이드라인]에서 최신 「개인정보 처리방침 작성지침」을 확인합니다.',
            tip: '예전 privacy.go.kr의 구형 간편 자동생성기 메뉴는 개편·축소되었으므로, 공식 작성지침 항목을 기준으로 내 앱에 맞게 정리하는 것이 가장 정확합니다.'
          },
          {
            title: '2단계: 안티그래비티로 내 앱 맞춤형 privacy.html 초안 만들기',
            description:
              '아래 복사 프롬프트에 내 앱 이름, 실제로 수집하는 항목(없으면 미수집), 사용하는 외부 서비스(Firebase·Supabase·AdMob 등), 연락용 이메일을 채워 넣어 privacy.html 파일을 생성합니다.'
          },
          {
            title: '3단계: GitHub Pages 또는 Notion으로 무료 공개 URL 발행하기',
            description:
              '만든 privacy.html을 GitHub 저장소에 함께 올리면 "https://아이디.github.io/저장소/privacy.html" 무료 웹 주소가 바로 생깁니다. 별도 웹사이트가 없다면 Notion 페이지를 만든 뒤 우측 상단 [공유] > [웹에 게시]로 공개 링크를 만들어도 됩니다. (로그인 없이 누구나 열려야 합니다!)'
          },
          {
            title: '4단계: 웹 하단(Footer)·앱 설정 메뉴와 스토어 콘솔에 링크 걸기',
            description:
              '국내 법령에서는 사용자가 쉽게 찾을 수 있도록 첫 화면 하단(Footer) 등에 개인정보처리방침 링크를 눈에 띄게(굵은 글씨 권장) 표시하도록 안내합니다. 모바일 앱이라면 앱 내 [설정] 메뉴와 스토어 콘솔 URL 입력칸에도 같은 주소를 넣어 주세요.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '4. 복사해서 쓰는 안티그래비티 개인정보처리방침 제작 프롬프트' },
      {
        type: 'code',
        label: 'privacy.html + 하단 링크 자동 생성 프롬프트',
        code: `우리나라 「개인정보 보호법」 제30조 기준에 맞춰서 내 웹/앱용 개인정보처리방침 페이지(privacy.html)를 만들어 줘.

- 서비스(앱) 이름: [예: 오늘의 할일 메모]
- 운영자(개인 또는 팀명): [예: 크리에이터 요셉]
- 개인정보 보호책임자 연락처 이메일: [예: contact@example.com]
- 시행일자: [예: 2026년 11월 28일]
- 실제 수집하는 개인정보: [예: 이메일, 닉네임 / 또는 "개인정보를 일체 수집·저장하지 않음"]
- 사용 중인 외부 서비스(있다면 작성): [예: Supabase 인증/DB, Google Analytics, Google AdMob / 또는 없음]

요청 사항:
1. 밝은 배경의 깔끔한 읽기 전용 HTML 페이지(privacy.html)로 만들고 모바일에서도 글자가 잘 보이게 반응형으로 작성해 줘.
2. 처리 목적, 수집 항목, 보유·이용 기간, 제3자 제공 및 처리 위탁(있는 경우), 파기 방법, 정보주체 권리 행사 방법, 보호책임자 연락처를 번호를 붙여 쉬운 한국어로 정리해 줘.
3. 메인 화면 하단(Footer)에 다른 링크보다 눈에 띄도록 굵은 글씨(font-weight: 700)로 "개인정보처리방침" 링크를 추가해 연결해 줘.`
      },
      {
        type: 'checklist',
        title: '배포 전 개인정보처리방침 최종 점검표',
        items: [
          '공개 URL을 시크릿 창에서 열었을 때 로그인 없이 바로 잘 보이나요?',
          '웹사이트 첫 화면 하단(Footer)이나 앱 설정 메뉴에서 굵은 글씨 등으로 쉽게 찾을 수 있나요?',
          'Firebase·Supabase·Google Analytics·AdMob 등 외부 도구 사용 여부가 방침에 빠짐없이 적혀 있나요?',
          '애플 App Privacy / 구글 Data safety 설문 내용과 개인정보처리방침 문서 내용이 100% 일치하나요?',
          '시행일자와 실제로 연락을 받을 수 있는 보호책임자 이메일이 정확히 입력되어 있나요?'
        ]
      },
      {
        type: 'callout',
        variant: 'info',
        title: '참고: 입문자 안내 및 법률 검토 유의사항',
        text: '이 강의는 취미·입문자 단계에서 개인정보처리방침의 개념과 기본 구조를 익히기 위한 안내입니다. 실제 수익화·대규모 회원을 운영하거나 민감정보(건강·금융·위치 등), 유료 결제, 만 14세 미만 아동 대상 서비스(법정대리인 동의 필수)를 출시할 때는 반드시 개인정보 포털(privacy.go.kr)의 최신 지침을 확인하거나 전문가의 법률 검토를 거치세요.'
      },
      {
        type: 'callout',
        variant: 'mission',
        title: '축하합니다! 모든 바이브 코딩 입문 과정(총 44강)을 완주했습니다',
        text: '이제 여러분은 아이디어를 프롬프트로 바꾸고, Antigravity로 앱을 만들고, GitHub에 저장해 세상에 배포하며 보안과 개인정보처리방침 고지까지 챙기는 전체 흐름을 모두 알게 되었습니다. 가장 작은 아이디어 하나를 골라 오늘 바로 첫 번째 프로젝트를 시작해 보세요!'
      }
    ]
  }
];
