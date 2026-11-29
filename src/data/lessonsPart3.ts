import { Lesson } from '../types/curriculum';

export const LESSONS_PART_3: Lesson[] = [
  {
    id: '16-antigravity-install',
    number: '16',
    partId: 'part-3',
    title: '안티그래비티(Antigravity) 소개 및 설치하기',
    summary:
      '구글의 AI 에이전트 기반 개발 플랫폼 Antigravity가 무엇인지 알아보고, macOS·Windows·Linux에 직접 설치합니다.',
    readingTime: '7분',
    difficulty: '입문',
    isEssential: true,
    goals: [
      'Antigravity App, Antigravity IDE, CLI 등 구성 요소를 구분해 이해합니다.',
      '내 운영체제(macOS / Windows / Linux)에 맞는 설치 파일을 받아 설치할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 구글 안티그래비티(Google Antigravity)란?' },
      {
        type: 'paragraph',
        text: 'Google Antigravity는 단순히 코드 몇 줄을 추천해 주는 도구가 아니라, AI 에이전트가 스스로 작업 계획을 세우고, 프로젝트 폴더의 여러 파일을 읽고 수정하며, 터미널 명령어를 실행하고, 브라우저 화면까지 띄워 검증해 주는 "에이전트 중심(Agent-first)" 개발 플랫폼입니다.'
      },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: '이 과정 사용 · 입문자 추천',
            title: 'Antigravity App (2.0)',
            description:
              '깔끔한 채팅 캔버스와 프로젝트 관리, 예약 작업, 산출물(Artifact) 검토 화면을 갖춘 독립 데스크톱 앱입니다. 코드를 직접 많이 안 보고 대화로 앱을 만들기 가장 좋습니다.'
          },
          {
            tag: '에디터 통합',
            title: 'Antigravity IDE',
            description:
              'VS Code 기반의 AI 전용 코드 편집기입니다. AI 채팅과 동시에 오른쪽 편집기에서 코드가 바뀌는 모습을 직접 보며 수정할 수 있습니다.'
          },
          {
            tag: '확장 & CLI',
            title: 'IDE 확장 & CLI (agy)',
            description:
              '기존 VS Code, JetBrains, Xcode에 확장으로 붙이거나, 터미널에서 agy 명령어로 빠르게 에이전트를 호출할 수도 있습니다.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '이 교육 과정은 입문 과정이므로 "Antigravity App"을 설치하고 사용합니다',
        text: '안티그래비티에는 개발자용 코드 에디터(Antigravity IDE)와 터미널 도구(CLI)도 있지만, 이 교육 과정은 바이브 코딩 입문 과정이므로 복잡한 코드 창 대신 대화 중심으로 쉽게 앱을 만들 수 있는 "Antigravity App"을 설치해 사용합니다. 다운로드 페이지에서도 반드시 "Antigravity App"을 선택해 설치해 주세요.'
      },
      { type: 'heading', level: 2, text: '2. 운영체제별 Antigravity App 설치 방법' },
      {
        type: 'image',
        src: './images/install-antigravity-app.png',
        alt: 'Google Antigravity 공식 다운로드 페이지 — Antigravity App 설치 선택 화면',
        caption: 'Google Antigravity 공식 다운로드 페이지 — 입문 과정에서는 "Antigravity App"을 선택해 내 운영체제(macOS · Windows · Linux)에 맞는 파일을 내려받으세요.',
        url: 'https://antigravity.google/download'
      },
      {
        type: 'steps',
        items: [
          {
            title: '공식 다운로드 페이지 접속 및 Antigravity App 선택하기',
            description:
              '웹 브라우저에서 antigravity.google/download 로 이동한 뒤, 상단 탭에서 내 운영체제(macOS / Windows / Linux)를 고르고 "Antigravity App" 영역의 다운로드 버튼을 누릅니다. (아래쪽에 있는 Antigravity CLI나 IDE와 헷갈리지 마세요!)'
          },
          {
            title: 'macOS 설치 (macOS 13 Ventura 이상)',
            description:
              'M1/M2/M3/M4 등 최신 맥은 "Apple Silicon"용 Antigravity.dmg를, 구형 인텔 맥은 "Intel"용을 내려받습니다. dmg 파일을 연 뒤 Antigravity 아이콘을 Applications(응용 프로그램) 폴더로 드래그하면 설치가 끝납니다.',
            tip: '기존 버전을 업그레이드할 때 "Keep Both(둘 다 유지)" 대신 "Replace(대치)"를 선택하세요.'
          },
          {
            title: 'Windows 설치 (Windows 10 / 11 64-bit)',
            description:
              '일반 PC는 "x64(.exe)", ARM 기반 노트북은 "ARM64(.exe)" 설치 프로그램을 다운로드해 실행한 뒤 안내 마법사를 따라 Next를 눌러 설치합니다.'
          },
          {
            title: 'Linux 설치 (Ubuntu 20+, Debian 10+ 등)',
            description:
              'x64 또는 ARM64용 Antigravity.tar.gz 압축 파일을 받아 "tar -xzf Antigravity.tar.gz" 명령어로 풀고 ./Antigravity 를 실행합니다.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'info',
        title: '설치 전 준비물 체크',
        text: 'Antigravity 로그인과 웹 미리보기를 위해 최신 웹 브라우저(Google Chrome 권장)와 개인 Google 계정(@gmail.com)을 미리 준비해 두세요.'
      }
    ]
  },
  {
    id: '17-google-ai-pro',
    number: '17',
    partId: 'part-3',
    title: 'Google AI Pro 요금제 가입 방법',
    summary:
      '안티그래비티에서 고성능 모델과 넉넉한 사용량을 쓰기 위한 Google AI Pro 요금제 구조, 가입 절차, 무료 체험 시 주의사항을 알아봅니다.',
    readingTime: '7분',
    difficulty: '입문',
    goals: [
      'Free, Google AI Pro, Google AI Ultra 요금제의 차이를 이해합니다.',
      'Google One에서 Google AI Pro 요금제를 정상적으로 구독할 수 있습니다.',
      '무료 체험(Trial)과 유료 구독(Paid)의 모델·할당량 차이를 헷갈리지 않고 구분합니다.'
    ],
    blocks: [
      {
        type: 'image',
        src: './images/part3-15-free-then-pro.jpg',
        alt: '1단계 무료 계정으로 먼저 충분히 연습한 뒤, 2단계 익숙해졌을 때 유료 Google AI Pro 요금제 가입을 권장하는 2컷 웹툰 안내 일러스트',
        caption: '입문자 권장 순서: 처음부터 유료 요금제에 가입하지 말고 무료 계정으로 충분히 연습한 뒤 필요할 때 유료 가입을 권장합니다.'
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '처음부터 유료 요금제에 가입하지 않아도 괜찮아요!',
        text: '입문자 단계에서는 무료 계정(Free)만으로도 안티그래비티 설치부터 기본 웹앱 제작까지 충분히 연습할 수 있습니다. 먼저 무료 계정으로 손에 익힌 뒤, 더 높은 성능의 모델이나 넉넉한 사용량이 필요해졌을 때 유료 요금제(Google AI Pro) 가입을 권장합니다.'
      },
      {
        type: 'paragraph',
        text: '참고로 유료 구독을 결정하셨다면, 정가로 바로 결제하기 전에 인터넷에 "Google AI Pro 할인" 또는 "프로모션"을 검색해 보세요. 시기나 제휴 조건에 따라 할인 혜택을 제공하는 다양한 프로모션이 운영되기도 합니다. 다만 비공식 계정 공유 방식보다는 본인 개인 Google 계정에 안전하게 적용되는 정식 할인·프로모션인지 꼼꼼히 확인한 뒤 이용하시는 것을 권장합니다.'
      },
      { type: 'heading', level: 2, text: '1. 요금제별 안티그래비티 혜택 비교' },
      {
        type: 'table',
        headers: ['요금제', '추천 대상', '사용 가능 주요 모델', '사용량(Quota) 갱신 방식'],
        rows: [
          ['Free / Google AI Plus', '가볍게 시작하는 입문자', 'Gemini 4 Hydrogen 중심', '주간(Weekly) 단위 제한 및 갱신'],
          ['Google AI Pro (유료)', '꾸준히 앱을 만드는 일반 사용자', 'Gemini 4 Neon, Carbon, Hydrogen, Orchestrator, Claude Sonnet/Opus 5.5(유료 구독 시)', '5시간마다 기본 할당량 갱신 + 주간 상한'],
          ['Google AI Ultra', '하루 종일 대규모 프로젝트를 돌리는 헤비 유저', '모든 최신 Gemini 및 파트너 모델 전체', '가장 높은 5시간·주간 할당량 제공'],
          ['Gemini Enterprise', '회사·팀 단위 조직 사용자', 'Gemini 4 Neon/Carbon/Hydrogen, Claude 5.5 등(조직 정책 따름)', 'Google Cloud 프로젝트 라이선스 또는 종량제']
        ]
      },
      { type: 'heading', level: 2, text: '2. Google AI Pro 가입 절차' },
      {
        type: 'steps',
        items: [
          {
            title: '개인 Google 계정 확인',
            description:
              '반드시 @gmail.com 으로 끝나는 개인 Google 계정으로 로그인하세요. 회사나 학교에서 받은 Google Workspace 계정은 개인용 Google AI Pro 혜택이 안티그래비티에 자동 포함되지 않을 수 있습니다.'
          },
          {
            title: 'Google AI 요금제 페이지 이동',
            description:
              '브라우저에서 one.google.com/about/google-ai-plans/ 에 접속해 "Google AI Pro" 플랜을 선택합니다.'
          },
          {
            title: '결제 수단 등록 및 구독 완료',
            description:
              '구글 계정에 연결된 카드 또는 결제 수단으로 구독을 완료합니다. (Google Drive 2TB 저장공간 및 Gemini 웹 고급 기능도 함께 포함됩니다.)'
          },
          {
            title: '안티그래비티에 반영 확인',
            description:
              '이미 안티그래비티에 로그인해 둔 상태였다면, 설정에서 로그아웃 후 다시 Google 계정으로 로그인하면 Pro 등급과 모델 목록이 즉시 동기화됩니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 초보자가 꼭 알아야 할 주의사항 2가지' },
      {
        type: 'callout',
        variant: 'warning',
        title: '주의 1: 무료 체험(Trial)과 유료(Paid) Pro의 차이!',
        text: '프로모션이나 1개월 무료 체험(Google AI Pro Trial) 상태일 때는 유료 결제 상태와 달리 기본 모델이 Gemini 4 Hydrogen으로 제한되고 할당량이 더 적을 수 있으며, Claude 5.5 같은 파트너 모델이 잠겨 있을 수 있습니다. 정식 유료 구독으로 전환하려면 Google One 지원(one.google.com/support)을 통해 체험을 종료하고 유료 결제로 전환할 수 있습니다.'
      },
      {
        type: 'callout',
        variant: 'info',
        title: '주의 2: 초과 사용(AI Credit Overages) 설정 확인',
        text: '할당량을 다 썼을 때 추가 크레딧을 자동으로 쓸지 말지는 안티그래비티 설정의 "AI Credit Overages"에서 정할 수 있습니다. 예산 초과가 걱정되는 초보자는 "Never(자동 사용 안 함, 할당량 초기화까지 대기)"로 두는 것이 안전합니다.'
      }
    ]
  },
  {
    id: '18-antigravity-setup',
    number: '18',
    partId: 'part-3',
    title: '안티그래비티 계정 등록 및 기본 설정',
    summary:
      '첫 실행 시 로그인, 작업 유형 선택, 그리고 초보자가 안전하게 바이브 코딩을 할 수 있는 핵심 권한 설정 방법을 익힙니다.',
    readingTime: '7분',
    difficulty: '입문',
    isEssential: true,
    goals: [
      '개인 Google 계정으로 Antigravity 로그인 및 초기 온보딩을 마칠 수 있습니다.',
      '명령어 실행 정책과 샌드박스 등 안전 설정을 초보자에게 알맞게 맞출 수 있습니다.',
      '@ 멘션과 / 슬래시 명령어 기본 사용법을 익힙니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 첫 로그인 및 초기 화면 설정' },
      {
        type: 'steps',
        items: [
          {
            title: 'Google 계정으로 로그인하기',
            description:
              'Antigravity App을 처음 실행하고 "Sign in(로그인)" 버튼을 누르면 웹 브라우저가 열립니다. 사용할 개인 Google 계정(무료 계정 또는 Google AI Pro 구독 계정)으로 로그인 후 브라우저의 허용 버튼을 누르면 자동으로 앱으로 돌아옵니다.'
          },
          {
            title: '작업 성향(Role) 선택하기',
            description:
              '첫 실행 시 "어떤 작업을 주로 하시나요?" 화면이 나옵니다. 앱 개발과 웹 제작을 배울 예정이라면 "Software Engineering"을 선택하거나 Skip을 누르세요. (나중에 Settings > General > Interface Layout에서 언제든 바꿀 수 있습니다.)'
          },
          {
            title: '약관 및 데이터 사용 안내 확인',
            description:
              'Terms & Data Use 안내를 확인하고 동의하면 채팅을 시작할 수 있는 Home 화면이 열립니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '2. 초보자를 위한 필수 안전·기본 설정 (Settings)' },
      {
        type: 'paragraph',
        text: '왼쪽 사이드바 아래의 Settings(설정) 메뉴를 열면 에이전트의 권한과 화면 스타일을 정할 수 있습니다. 처음 시작할 때는 아래 기준을 추천합니다.'
      },
      {
        type: 'table',
        headers: ['설정 항목', '의미', '초보자 추천 값'],
        rows: [
          ['Appearance (화면 테마)', '앱 전체 색상 모드 및 대화창 너비', '밝은 테마(Light) 선택'],
          ['Model Selection', '대화에 사용할 기본 AI 모델', 'Pro 이상은 Orchestrator, 무료는 Gemini 4 Hydrogen'],
          ['Tool Execution Policy', 'AI가 터미널 명령어를 실행할 때 허락을 구하는 방식', 'request-review (실행 전 물어보기) 또는 proceed-in-sandbox'],
          ['Terminal Sandbox', '명령어를 격리된 안전 구역 안에서만 실행할지 여부', '켜기 (프로젝트 폴더 밖 시스템 파일 보호)'],
          ['Non-Workspace File Access', '현재 프로젝트 폴더 바깥의 파일 읽기/쓰기 권한', 'ask 또는 deny (실수로 다른 폴더 건드림 방지)'],
          ['Notifications', '에이전트가 긴 작업을 끝냈을 때 알림 보내기', '켜기 (작업 완료 시 바로 확인 가능)']
        ]
      },
      { type: 'heading', level: 2, text: '3. 꼭 알아두면 10배 편해지는 3가지 입력 기능' },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: '@ 멘션',
            title: '특정 파일 콕 집어 말하기',
            description:
              '채팅창에 @를 입력하면 프로젝트 안의 파일·폴더 목록이 뜹니다. "@App.tsx 파일의 버튼 색을 파란색으로 바꿔줘"처럼 정확히 지정할 수 있습니다.'
          },
          {
            tag: '/ 슬래시 명령어',
            title: '특수 모드 바로 켜기',
            description:
              '/를 입력하면 /plan(먼저 계획 세우기), /browser(브라우저로 화면 확인), /compact(대화 요약 정리) 같은 전문 도구를 부를 수 있습니다.'
          },
          {
            tag: '이미지 드래그 & 드롭',
            title: '스크린샷으로 설명하기',
            description:
              '화면이 깨지거나 원하는 디자인 이미지가 있을 때, 캡처한 그림을 채팅창에 그대로 끌어다 놓고 "이 레이아웃처럼 만들어줘"라고 말할 수 있습니다.'
          }
        ]
      }
    ]
  },
  {
    id: '19-antigravity-models',
    number: '19',
    partId: 'part-3',
    title: '안티그래비티에서 지원하는 모델에 대한 설명',
    summary:
      'Gemini 4 Neon, Carbon, Hydrogen과 Orchestrator, 그리고 Claude 5.5 등 안티그래비티가 지원하는 모델들의 특징과 고르는 법을 완벽히 정리합니다.',
    readingTime: '8분',
    difficulty: '기초',
    goals: [
      'Orchestrator가 왜 추천 기본값인지(플래너 + 실행기 협업 방식) 이해합니다.',
      'Gemini 4 Neon, Carbon, Hydrogen 및 파트너 모델의 성격과 차이를 구분합니다.',
      'Thinking Level(Low/Medium/High/Extra)을 상황에 맞게 조절할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 안티그래비티 주요 모델 라인업' },
      {
        type: 'paragraph',
        text: '안티그래비티 프롬프트 입력창 아래의 모델 선택 메뉴를 열면 여러 모델을 고를 수 있습니다. 각 모델은 "머리 깊이(추론력)"와 "속도·할당량 효율"의 균형이 서로 다릅니다.'
      },
      {
        type: 'table',
        headers: ['모델 이름', '지원 요금제', '특징 및 추천 용도'],
        rows: [
          ['Orchestrator (추천)', 'Pro(유료)·Ultra·Enterprise', '똑똑한 플래너(예: Gemini 4 Neon)가 설계·검수를 맡고, 빠른 실행기(Gemini 4 Hydrogen)가 코드 수정·테스트를 처리하는 협업 모드'],
          ['Gemini 4 Neon', 'Pro(유료)·Ultra·Enterprise', '최대 512K 컨텍스트를 지원하는 주력 최상위 모델. 복잡한 구조 설계, 어려운 버그 추적에 강함 (Low/Medium/High/Extra 지원)'],
          ['Gemini 4 Carbon', 'Pro(유료)·Ultra·Enterprise', '공유 Gemini 할당량 내에서 쓸 수 있는 고성능 추론 모델. 심층 분석·코딩에 적합'],
          ['Gemini 4 Hydrogen', '모든 요금제 (Free·체험 포함)', '무료 및 체험 계정의 기본 모델. 매우 빠르고 가벼워 일상적인 기능 추가, UI 다듬기, 간단한 수정에 최고'],
          ['Claude Sonnet 5.5 / Opus 5.5 (thinking)', 'Pro(유료 비체험)·Ultra·Enterprise', 'Anthropic의 파트너 추론 모델. UI/코드 스타일 선호나 대안적 해결책이 필요할 때 선택'],
          ['Nano Banana 2', '내장 이미지 모델 (자동 호출)', '사용자가 따로 고르지 않아도 UI 목업, 앱 아이콘, 구조 다이어그램이 필요할 때 에이전트가 자동으로 사용']
        ]
      },
      { type: 'heading', level: 2, text: '2. "Orchestrator"는 어떻게 작동하나요?' },
      {
        type: 'diagram',
        caption: '한 번의 요청 안에서 두 모델이 바통을 주고받는 Orchestrator 구조',
        nodes: [
          { title: '1. 플래너 모델 (Neon 등)', sub: '프로젝트 파악 & 계획 수립' },
          { title: '2. 실행기 모델 (Hydrogen 등)', sub: '파일 생성·수정·빌드·테스트' },
          { title: '3. 오류 시 재계획 복귀', sub: '막히면 플래너가 원인 수정' },
          { title: '4. 플래너 최종 검수', sub: '계획대로 완성됐는지 확인' }
        ]
      },
      {
        type: 'callout',
        variant: 'info',
        title: '왜 Orchestrator를 기본으로 추천할까요?',
        text: '모든 단순 타이핑까지 가장 무거운 모델로 처리하면 느리고 할당량도 빨리 닳습니다. 반대로 가벼운 모델만 쓰면 큰 구조에서 길을 잃기 쉽습니다. Orchestrator는 설계와 검수만 최고급 모델이 맡고 손발 작업은 빠른 모델이 처리해 품질과 속도를 모두 챙깁니다.'
      },
      { type: 'heading', level: 2, text: '3. 생각하는 깊이(Thinking Level) 고르기' },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            tag: 'Low / Medium (기본)',
            title: '빠른 일상 작업용',
            description:
              '버튼 색 변경, 문구 수정, 간단한 기능 추가는 기본값인 Medium이나 Low로도 충분하며 응답이 훨씬 빠릅니다.'
          },
          {
            tag: 'High / Extra (Neon·Hydrogen 지원)',
            title: '복잡한 설계·난이도 높은 디버깅',
            description:
              '원인을 알 수 없는 버그를 잡거나 앱 전체 구조를 새로 설계할 때 High나 Extra를 선택하면 AI가 더 깊게 고민한 뒤 답합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '4. 나에게 맞는 모델 추천기' },
      { type: 'interactive', widgetId: 'model-recommender' }
    ]
  },
  {
    id: '20-virtual-environment',
    number: '20',
    partId: 'part-3',
    title: '가상환경(Virtual Environment) 이해와 구축하기',
    summary:
      '여러 프로젝트를 만들다 보면 패키지 버전이 서로 충돌할 수 있습니다. 프로젝트마다 독립된 작업 공간을 만들어 주는 가상환경의 원리와 구축 방법을 배웁니다.',
    readingTime: '8분',
    difficulty: '기초',
    goals: [
      '가상환경이 왜 필요한지(프로젝트별 패키지 충돌 방지) 쉬운 비유로 이해합니다.',
      'Python(.venv), Node.js(node_modules), 안티그래비티 샌드박스의 차이를 구분합니다.',
      '직접 터미널 명령어 또는 안티그래비티에게 요청해 가상환경을 만들고 관리할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 가상환경이란? — 프로젝트마다 따로 쓰는 "독립된 작업 주방"' },
      {
        type: 'paragraph',
        text: '가상환경(Virtual Environment)은 하나의 컴퓨터 안에 프로젝트별로 완전히 분리된 실행 환경과 패키지 보관함을 따로 만들어 주는 기능입니다. 예를 들어 A 프로젝트는 구버전 도구(1.0)가 필요하고 B 프로젝트는 최신 도구(2.0)가 필요할 때, 컴퓨터 전체에 한 번만 설치하면 서로 충돌해 오류가 납니다. 가상환경을 쓰면 각 프로젝트 폴더 안에 자기만의 도구를 담아 안전하게 따로 돌릴 수 있습니다.'
      },
      {
        type: 'image',
        src: './images/part3-18-virtual-env.jpg',
        alt: '전역 설치 시 패키지 버전 A(v1.0)와 B(v2.0)가 충돌하지만 .venv 가상환경으로 방을 나누면 안전하게 동작함을 보여주는 2컷 비교 웹툰',
        caption: '한눈에 이해하는 가상환경: 공용 창고(충돌 위험) vs 프로젝트별 .venv 독립 방'
      },
      {
        type: 'comparison',
        left: {
          badge: '가상환경 없이 전역(Global) 설치',
          title: '모든 프로젝트가 한 창고 공유',
          items: [
            '새 프로젝트를 위해 패키지 버전을 올리면 예전 프로젝트가 갑자기 고장 날 수 있음',
            '컴퓨터가 점점 지저분해지고 무슨 패키지가 꼭 필요한지 파악하기 어려움',
            '다른 컴퓨터나 배포 서버로 옮길 때 똑같은 환경을 재현하기 힘듦'
          ]
        },
        right: {
          badge: '가상환경(.venv 등) 사용',
          title: '프로젝트마다 독립된 보관함 사용',
          highlight: true,
          items: [
            '프로젝트 A와 프로젝트 B가 서로 다른 패키지 버전을 써도 전혀 충돌하지 않음',
            '이 폴더를 지우면 관련 패키지도 깔끔하게 함께 정리됨',
            '설계도(requirements.txt / package.json)로 어디서든 똑같은 환경 복원 가능'
          ]
        }
      },
      { type: 'heading', level: 2, text: '2. 언어·도구별 가상환경 개념 정리' },
      {
        type: 'table',
        headers: ['대상', '가상환경 / 격리 방식', '초보자가 알아둘 핵심'],
        rows: [
          ['Python (파이썬)', '.venv (또는 uv / conda)', 'Python은 기본적으로 패키지를 컴퓨터 전체에 설치하려 하므로, 프로젝트마다 ".venv" 가상환경을 만드는 것이 필수 습관입니다!'],
          ['Node.js / React', '폴더 안 node_modules/ + package.json', 'npm install을 실행하면 자동으로 현재 프로젝트 폴더 안 node_modules에 격리 설치됩니다. (Node 자체 버전 전환이 필요할 때만 nvm 사용)'],
          ['Antigravity 샌드박스', 'Terminal Sandbox (실행 보안 격리)', '에이전트가 명령어를 돌릴 때 프로젝트 폴더 바깥의 내 PC 중요 파일을 건드리지 못하게 막아주는 안전 울타리입니다.']
        ]
      },
      { type: 'heading', level: 2, text: '3. Python 가상환경(.venv) 구축하기 4단계' },
      {
        type: 'callout',
        variant: 'tip',
        title: '어렵게 느껴진다면 이 단계는 일단 넘어가도 괜찮아요!',
        text: '터미널 명령어가 낯설고 어렵다면 지금 당장 외우거나 직접 따라 하지 않고 바로 다음 강의(21강)로 넘어가셔도 전혀 문제없습니다. HTML·React·웹앱 실습은 가상환경을 따로 만들지 않아도 자동으로 폴더 안에 격리되어 작동하며, 나중에 Python 프로젝트를 만들 때가 오면 안티그래비티에게 말로 부탁하거나(아래 4번) 그때 이 페이지를 다시 펼쳐 보시면 됩니다.'
      },
      {
        type: 'steps',
        items: [
          {
            title: '1단계: 프로젝트 폴더 안에 가상환경(.venv) 생성하기',
            description:
              '작업할 프로젝트 폴더에서 터미널을 열고 "python -m venv .venv" (macOS는 python3 -m venv .venv)를 입력하면 ".venv"라는 숨김 폴더가 생깁니다.'
          },
          {
            title: '2단계: 가상환경 켜기 (활성화 · Activate)',
            description:
              '만들기만 하면 아직 켜지지 않습니다. 활성화 명령어를 실행했을 때 터미널 줄 맨 앞에 "(.venv)" 표시가 붙어야 가상환경 안으로 들어온 것입니다!'
          },
          {
            title: '3단계: 가상환경 안에서 패키지 설치하기 (pip install)',
            description:
              '앞에 (.venv)가 떠 있는 상태에서 "pip install requests"처럼 필요한 도구를 설치하면 이 프로젝트 전용 .venv 폴더 안에만 조용히 설치됩니다.'
          },
          {
            title: '4단계: 작업 끝나고 나오기 (deactivate)',
            description:
              '작업을 마치고 기본 터미널 상태로 빠져나오고 싶을 때는 "deactivate"만 입력하면 됩니다.'
          }
        ]
      },
      {
        type: 'code',
        label: '운영체제별 Python 가상환경(.venv) 명령어 모음',
        code: `# [macOS / Linux]
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip

# [Windows PowerShell]
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1

# (만약 Windows에서 "스크립트를 실행할 수 없습니다" 오류가 나면 아래 1줄 실행 후 다시 시도)
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned

# [작업 종료 시 공통]
deactivate`
      },
      { type: 'heading', level: 2, text: '4. 안티그래비티에서는 말로 시켜도 됩니다!' },
      {
        type: 'code',
        label: '안티그래비티 가상환경 자동 구축 프롬프트',
        code: `이 프로젝트 폴더에 Python .venv 가상환경을 생성하고 활성화한 뒤, 필요한 패키지들을 설치해줘.
설치가 끝나면 패키지 목록을 requirements.txt로 저장해주고, .gitignore 파일에 .venv/ 가 포함되도록 설정해줘.`
      },
      { type: 'heading', level: 2, text: '5. [보충] 초보자가 꼭 챙겨야 할 가상환경 관리 노하우' },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: '목록 기록 & 복원',
            title: 'requirements.txt 활용',
            description:
              '"pip freeze > requirements.txt"로 현재 설치된 도구 목록을 저장해 두면, 다른 PC에서도 "pip install -r requirements.txt" 한 줄로 똑같은 환경을 만듭니다.'
          },
          {
            tag: 'GitHub 업로드 주의',
            title: '.gitignore에 .venv/ 넣기',
            description:
              'node_modules/와 마찬가지로 .venv/ 폴더는 수천 개의 파일이 들어 있어 무겁습니다. GitHub에는 .venv 대신 가벼운 requirements.txt만 올리세요.'
          },
          {
            tag: '더 빠른 대안',
            title: '차세대 도구 uv 알아두기',
            description:
              '최근에는 pip보다 10배 이상 빠르게 가상환경과 패키지를 설치해 주는 "uv" 도구도 많이 쓰입니다. MCP 서버 실행 명령어에서 자주 보이는 "uvx"가 바로 uv의 도구입니다.'
          }
        ]
      },
      {
        type: 'checklist',
        title: '가상환경 문제 해결 체크리스트',
        items: [
          '패키지를 분명 깔았는데 "ModuleNotFoundError"가 뜬다면 터미널 맨 앞에 (.venv)가 켜져 있는지 확인했나요?',
          'Windows PowerShell에서 활성화가 막힌다면 Set-ExecutionPolicy -Scope CurrentUser RemoteSigned를 적용했나요?',
          '프로젝트 폴더 이름을 바꾸거나 이동했다면 기존 .venv 폴더를 지우고 python -m venv .venv로 새로 만드세요 (1분이면 복구됩니다).'
        ]
      }
    ]
  },
  {
    id: '21-antigravity-first-app',
    number: '21',
    partId: 'part-3',
    title: '간단한 앱 만들기.1: 뽀모도로 타이머 만들기',
    summary:
      '안티그래비티 프로젝트를 열고 첫 프롬프트를 입력해 실제로 작동하는 "나만의 뽀모도로 집중 타이머 앱"을 완성해 봅니다.',
    readingTime: '12분',
    difficulty: '기초',
    isEssential: true,
    goals: [
      '뽀모도로 기법의 유래(누가, 왜 만들었는지)와 25분 집중·5분 휴식 원리를 이해합니다.',
      '빈 폴더를 만들어 Antigravity 프로젝트로 열 수 있습니다.',
      '에이전트가 계획하고 파일을 만들고 로컬 서버를 띄우는 과정을 직접 지켜보고 승인합니다.',
      '만들어진 앱을 브라우저에서 확인한 뒤 추가 요청으로 개선할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 오늘 만들 앱: 집중 뽀모도로 타이머 & 할 일 목록' },
      {
        type: 'paragraph',
        text: 'ChatGPT로 단일 HTML 파일을 만들어 봤다면, 이번에는 Antigravity를 이용해 실제 프로젝트 폴더 안에 여러 파일로 구성된 깔끔한 웹앱을 만들어 봅시다. 25분 집중 / 5분 휴식 타이머와 오늘의 할 일을 함께 기록할 수 있는 실용적인 앱입니다.'
      },
      {
        type: 'image',
        src: './images/part3-20-pomodoro-app.jpg',
        alt: '1. 25분 집중 타이머를 직접 만들어 볼지 고민하는 입문자, 2. my-pomodoro 폴더를 열고 프롬프트를 입력하자 토마토 타이머가 뚝딱 만들어지는 장면, 3. 25:00 첫 뽀모도로 앱을 완성해 기뻐하는 3컷 웹툰',
        caption: '폴더를 하나 만들고 원하는 타이머와 할 일 기능을 말로 설명하면, 안티그래비티가 나만의 집중 뽀모도로 앱을 바로 실행해 줍니다.'
      },
      { type: 'heading', level: 2, text: '2. 뽀모도로 타이머란? (누가, 왜 만들었을까요?)' },
      {
        type: 'paragraph',
        text: '뽀모도로(Pomodoro)는 이탈리아어로 "토마토"를 뜻합니다. 1980년대 후반, 이탈리아의 대학생이었던 프란체스코 시릴로(Francesco Cirillo)는 시험 공부를 해야 할 때마다 집중력이 금방 흐트러지고 딴짓을 하게 되는 자신의 습관을 고치고 싶었습니다. 그래서 부엌에 있던 빨간 토마토 모양 주방 타이머를 책상 위로 가져와 "타이머가 울릴 때까지만 딱 한 가지 일에 집중해 보자!"라고 스스로와 작은 내기를 한 것에서 이 기법이 탄생했습니다.'
      },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: '만든 사람 & 이름 유래',
            title: '프란체스코 시릴로 & 토마토 타이머',
            description:
              '창시자 프란체스코 시릴로가 대학 시절 실제 사용한 토마토 모양 요리 타이머(이탈리아어로 Pomodoro)에서 이름을 그대로 따왔습니다.'
          },
          {
            tag: '왜 만들었을까요?',
            title: '막연한 부담과 딴짓 줄이기',
            description:
              '"오늘 4시간 공부하기" 같은 큰 목표는 시작 전부터 지치기 쉽습니다. 시간을 25분이라는 짧은 조각으로 쪼개 뇌의 거부감을 줄이고, 정해진 시간 동안만 방해 요소를 차단해 몰입을 돕기 위해 만들었습니다.'
          },
          {
            tag: '기본 작동 방식',
            title: '25분 집중 + 5분 휴식 사이클',
            description:
              '25분 동안 한 가지 할 일에만 집중하고 5분간 짧게 휴식하는 것을 1세트(1뽀모도로)라고 부릅니다. 4세트를 마치면 15~30분 정도 길게 쉬며 뇌의 피로를 풀어줍니다.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'info',
        title: '왜 첫 번째 안티그래비티 앱으로 뽀모도로 타이머를 만들까요?',
        text: '뽀모도로 타이머는 시간 카운트다운, 시작·일시정지·초기화 상태 전환, 할 일 추가·체크·저장처럼 웹앱 개발에서 가장 많이 쓰이는 핵심 구조가 알차게 담겨 있습니다. 게다가 완성하고 나면 내 공부나 바이브 코딩 작업할 때 매일 직접 켜 두고 쓸 수 있어 성취감이 매우 큽니다.'
      },
      {
        type: 'diagram',
        caption: '안티그래비티로 첫 프로젝트 앱을 완성하는 4단계 흐름',
        nodes: [
          { title: '1. 빈 폴더 열기', sub: 'my-pomodoro 폴더 연결' },
          { title: '2. 프롬프트 요청', sub: '기능·디자인 조건 전달' },
          { title: '3. 실행 승인', sub: '파일 생성·npm install 허용' },
          { title: '4. 확인 & 수정', sub: 'localhost 열람 후 대화 개선' }
        ]
      },
      { type: 'heading', level: 2, text: '3. 단계별 실습 가이드' },
      {
        type: 'steps',
        items: [
          {
            title: '빈 작업 폴더 만들기',
            description:
              '바탕화면이나 문서 폴더 안에 "my-pomodoro"라는 새 폴더를 하나 만듭니다. (폴더 이름에는 영문과 하이픈(-)을 쓰는 것이 가장 안전합니다.)'
          },
          {
            title: '안티그래비티에서 프로젝트 열기',
            description:
              'Antigravity App 왼쪽 사이드바의 Projects(프로젝트)에서 방금 만든 my-pomodoro 폴더를 열어 새 대화를 시작합니다.'
          },
          {
            title: '아래 프롬프트 그대로 붙여넣고 실행하기',
            description:
              '채팅창에 아래 설계 프롬프트를 입력하고 전송합니다. 모델은 Orchestrator 또는 Gemini 4 Hydrogen(무료/체험)으로 두세요.'
          },
          {
            title: '에이전트의 파일 생성 및 실행 승인하기',
            description:
              '에이전트가 프로젝트 뼈대를 만들고 필요한 패키지를 설치(npm install)하려고 할 때 승인 버튼이 뜨면 내용을 가볍게 확인하고 승인(Approve)을 눌러줍니다.'
          },
          {
            title: '브라우저에서 확인하고 개선 요청하기',
            description:
              '에이전트가 알려주는 http://localhost:... 주소를 브라우저로 열어 직접 타이머를 눌러봅니다. 마음에 들지 않는 부분이 있다면 바로 "타이머 끝날 때 부드러운 알림음도 나게 해줘"라고 이어서 시켜보세요!'
          }
        ]
      },
      { type: 'heading', level: 2, text: '4. 복사해서 쓰는 첫 앱 제작 프롬프트' },
      {
        type: 'code',
        label: '안티그래비티 첫 프로젝트 프롬프트',
        code: `이 폴더에 초보자도 사용하기 좋은 "뽀모도로 집중 타이머 & 할 일 웹앱"을 만들어줘.

요구사항:
1. 기술: Vite + React 기반으로 가볍고 빠르게 동작하게 구성해줘.
2. 디자인: 눈이 편안한 밝은 화이트/연한 하늘색 테마, 최소 글자 크기 12px 이상, 모바일에서도 깨지지 않는 깔끔한 카드 레이아웃.
3. 타이머 기능:
   - 기본 25분 집중 / 5분 휴식 모드 전환 버튼
   - 시작, 일시정지, 초기화 버튼과 원형 또는 막대 진행률 표시
4. 할 일 목록 기능:
   - 할 일을 입력하고 완료 체크 및 삭제 가능
   - 새로고침해도 유지되도록 localStorage에 저장
5. 완료 후:
   - 로컬 개발 서버를 실행해서 내가 브라우저에서 바로 볼 수 있는 주소를 알려줘.`
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '막혔을 때 이렇게 말해보세요! (43강 디버깅 가이드 미리 보기)',
        text: '혹시 실행 중 오류가 나더라도 당황하지 마세요. 안티그래비티는 터미널 에러를 스스로 읽고 고치기도 하지만, 화면이 하얗게 나오거나 이상하면 "브라우저 화면이 비어 보여. 개발자 도구 콘솔 확인해서 고쳐줘"라고 말하면 알아서 점검해 줍니다. 에러를 체계적으로 잡는 4단계 요령이 궁금하다면 Part 6의 43강(디버깅 노하우)을 언제든 미리 펼쳐 보세요.'
      }
    ]
  },
  {
    id: '22-scientific-calculator',
    number: '22',
    partId: 'part-3',
    title: '간단한 앱 만들기.2: 다용도 공학계산기 만들기',
    summary:
      '삼각함수·로그·제곱근 같은 공학 계산부터 길이·무게·온도 실시간 단위 변환, 계산 기록 저장까지 한 곳에 담은 다용도 공학계산기 앱을 안티그래비티로 만들어 봅니다.',
    readingTime: '12분',
    difficulty: '기초',
    isEssential: true,
    goals: [
      '버튼 입력·키보드 입력·예외 처리(0으로 나누기, 괄호 오류)가 있는 유틸리티 웹앱을 설계할 수 있습니다.',
      '공학 계산기, 단위 변환기, 계산 기록 탭을 단계별 대화를 통해 하나씩 확장하는 감각을 익힙니다.',
      '실제 일상과 공부·업무에서 바로 꺼내 쓸 수 있는 나만의 다용도 계산기를 완성합니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 오늘 만들 앱: 일반·공학·단위변환을 하나로 담은 다용도 공학계산기' },
      {
        type: 'paragraph',
        text: '21강에서 시간 관리 앱(뽀모도로 타이머)을 만들어 봤다면, 이번에는 버튼 클릭·수식 계산·상태 전환이 깔끔하게 맞물려 돌아가는 "다용도 공학계산기"를 만들어 봅시다. 기본 사칙연산은 물론 sin·cos·tan·log·√·π 같은 공학 함수, cm↔inch·℃↔℉ 단위 변환, 그리고 방금 계산한 식을 다시 불러오는 기록 기능까지 한 번에 담아 보겠습니다.'
      },
      {
        type: 'image',
        src: './images/part3-21-scientific-calculator.jpg',
        alt: '1. 복잡한 공학 함수와 단위 변환 기호를 보며 고민하는 입문자, 2. AI 로봇과 함께 공학·단위변환·계산기록 탭이 있는 계산기를 만드는 장면, 3. 나만의 다용도 공학계산기를 완성해 환호하는 3컷 웹툰',
        caption: '처음에는 일반 계산기 뼈대로 가볍게 시작해, 대화를 이어가며 공학 함수·단위 변환·계산 기록 탭을 차례대로 붙이는 것이 바이브 코딩의 핵심입니다.'
      },
      {
        type: 'diagram',
        caption: '가벼운 뼈대에서 다용도 공학계산기로 확장하는 4단계 제작 흐름',
        nodes: [
          { title: '1. 폴더 연결', sub: 'my-calculator 폴더 열기' },
          { title: '2. 공학 계산기', sub: '사칙연산 + 삼각/로그 함수' },
          { title: '3. 단위·기록 확장', sub: '단위 변환 + 계산 히스토리' },
          { title: '4. 키보드·검증', sub: '단축키 입력 및 오류 테스트' }
        ]
      },
      { type: 'heading', level: 2, text: '2. 핵심 기능 구성 한눈에 보기' },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: '탭 1 · 공학 계산기',
            title: '삼각함수 · 지수 · 괄호 연산',
            description:
              'sin, cos, tan, log, ln, √, xʸ, %, π, e, 괄호 `( )`와 각도 단위(DEG / RAD) 전환까지 깔끔한 그리드 버튼으로 제공합니다.'
          },
          {
            tag: '탭 2 · 실시간 단위 변환',
            title: '길이 · 무게 · 온도 · 데이터',
            description:
              'cm↔inch, kg↔lb, ℃↔℉, MB↔GB처럼 자주 헷갈리는 단위를 입력하자마자 실시간으로 바꿔주는 변환기 탭을 함께 넣습니다.'
          },
          {
            tag: '탭 3 · 기록 & 편의성',
            title: '계산 히스토리 · 키보드 입력',
            description:
              '방금 계산한 식과 결과를 localStorage에 자동 저장하고, 과거 기록을 클릭하면 다시 입력창으로 불러와 이어서 계산합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 단계별 실습 가이드' },
      {
        type: 'steps',
        items: [
          {
            title: '1단계: 새 프로젝트 폴더 열기 ("my-calculator")',
            description:
              '문서나 바탕화면 폴더 안에 "my-calculator" 폴더를 새로 만들고, Antigravity App 왼쪽 사이드바의 Projects에서 열어 새 대화를 시작합니다.'
          },
          {
            title: '2단계: 아래 프롬프트로 공학계산기 & 탭 뼈대 만들기',
            description:
              '모델을 Orchestrator 또는 Gemini 4 Hydrogen(무료/체험)으로 두고 아래 프롬프트를 입력합니다. 에이전트가 Vite + React + TypeScript 파일과 수식 계산 로직을 만들어 줍니다.'
          },
          {
            title: '3단계: 실행 승인 후 직접 어려운 수식 눌러보기',
            description:
              '브라우저에서 localhost 주소가 열리면 `2 + 3 * 4`, `(10 + 5) / 3`, `sin(30)`(DEG 모드에서 0.5인지 확인!) 등을 직접 눌러보며 정확도를 확인합니다.'
          },
          {
            title: '4단계: 내 취향대로 대화로 기능 키우기',
            description:
              '기본 동작이 완벽하다면 "계산 결과를 누르면 클립보드에 자동 복사되게 해줘", "큰 숫자는 세 자리마다 쉼표(1,000)를 찍어줘", "다크/라이트 전환 버튼도 넣어줘"처럼 나만의 계산기로 다듬어 봅니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '4. 복사해서 쓰는 다용도 공학계산기 프롬프트' },
      {
        type: 'code',
        label: '실습.2 다용도 공학계산기 & 단위 변환기 제작 프롬프트',
        code: `이 폴더에 입문자도 보기 편하고 실용적인 "다용도 공학계산기 웹앱"을 Vite + React + TypeScript로 만들어줘.

디자인 조건:
- 눈이 편안한 밝은 화이트/연한 슬레이트 테마, 선명한 버튼 대비, 최소 글자 크기 12px 이상
- PC와 스마트폰(390px 너비) 모두에서 버튼이 찌그러지지 않는 깔끔한 반응형 레이아웃

기능 요구사항:
1. 상단 모드 전환 탭 (2~3개 탭):
   - [공학 계산기] 탭: 기본 사칙연산(+, -, ×, ÷), 괄호 ( ), 백스페이스(⌫), 전체 지우기(AC), %, +/- 부호 반전과 함께 공학 함수(sin, cos, tan, log, ln, √, x², xʸ, π, e, 1/x) 지원
   - 상단에 DEG / RAD 각도 모드 토글 버튼을 두고, DEG 모드에서 sin(30)을 계산하면 정확히 0.5가 나오게 처리해줘.
   - [단위 변환기] 탭: 길이(mm, cm, m, km, inch, ft), 무게(g, kg, oz, lb), 온도(℃, ℉, K), 데이터 용량(KB, MB, GB, TB)을 선택해 숫자를 입력하면 즉시 변환 결과 표시
   - [계산 기록(히스토리)] 패널 또는 탭: 최근 계산식과 결과를 localStorage에 저장하고, 기록을 클릭하면 입력창으로 다시 불러오기 + 기록 전체 삭제 버튼 제공

2. 안전성과 사용성:
   - 0으로 나누기나 잘못된 괄호 수식을 입력하면 앱이 멈추지 않고 "수식을 확인해 주세요" 같은 친절한 한국어 안내 표시
   - PC 키보드 숫자(0~9), 연산자(+, -, *, /), Enter(=), Backspace, Escape(AC) 입력도 지원
   - 보안상 위험한 eval() 대신 안전한 수식 파서나 검증된 계산 함수를 직접 구현해줘.`
      },
      {
        type: 'callout',
        variant: 'mission',
        title: '대화로 한 단계 더 키워보는 업그레이드 아이디어',
        text: '기본 계산기가 완성되었다면 같은 대화창에서 다음 기능 중 하나를 골라 추가로 부탁해 보세요! ① "수식 결과 옆에 원 클릭 복사 버튼과 세 자리 쉼표 표기 추가해줘" ② "단위 변환기 탭에 평(㎡ ↔ 평) 환산과 환율/퍼센트 할인율 계산도 넣어줘" ③ "직전 계산 결과를 다음 식에 바로 이어 쓰는 Ans 버튼을 추가해줘"'
      },
      {
        type: 'checklist',
        title: '공학계산기 완성 후 필수 테스트 4가지',
        items: [
          '연산 우선순위가 맞나요? (예: 2 + 3 × 4 입력 시 20이 아니라 14가 나오는지 확인)',
          'DEG(도) 모드에서 sin(30)을 계산했을 때 0.5가 정확히 출력되나요?',
          '10 ÷ 0 같은 잘못된 식을 넣었을 때 화면이 하얗게 깨지지 않고 안내 문구가 뜨나요?',
          '단위 변환기(예: 100cm → 1m)와 계산 기록이 새로고침 후에도 localStorage에 잘 남아있나요?'
        ]
      }
    ]
  }
];
