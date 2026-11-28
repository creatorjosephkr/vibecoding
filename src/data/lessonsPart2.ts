import { Lesson } from '../types/curriculum';

export const LESSONS_PART_2: Lesson[] = [
  {
    id: '05-glossary',
    number: '05',
    partId: 'part-2',
    title: '바이브 코딩 관련 용어 알아보기',
    summary:
      'AI와 대화하거나 오류 메시지를 읽을 때 자꾸 튀어나오는 필수 개발·AI 용어를 일상 비유와 함께 정리했습니다.',
    readingTime: '8분',
    difficulty: '입문',
    goals: [
      'AI가 자주 말하는 "컨텍스트, 의존성, 로컬호스트, API, API 키, 커밋, 빌드" 등의 뜻을 감으로 이해합니다.',
      '아래 검색 가능한 용어 사전에서 모르는 단어를 언제든 찾아볼 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 용어를 조금만 알아도 AI 소통이 쉬워지는 이유' },
      {
        type: 'paragraph',
        text: '바이브 코딩에서는 영어 코드를 직접 외울 필요가 없지만, AI가 "로컬호스트에서 확인해 보세요", "의존성 패키지를 설치할게요", "환경 변수(.env)에 API 키를 넣으세요"라고 말할 때 무슨 뜻인지 알아들을 수는 있어야 합니다. 핵심 단어들만 익혀두면 AI와의 대화가 막힘없이 이어집니다.'
      },
      { type: 'heading', level: 2, text: '2. 인터랙티브 바이브 코딩 필수 용어 사전' },
      { type: 'interactive', widgetId: 'glossary' },
      {
        type: 'callout',
        variant: 'tip',
        title: '한 번에 외우려 하지 마세요',
        text: '이 페이지는 책처럼 한 번 읽고 치우는 곳이 아니라 사전입니다. 공부하다가 낯선 단어가 나올 때마다 위쪽 검색창(Cmd/Ctrl + K)이나 이 용어 사전에서 바로 찾아보세요.'
      }
    ]
  },
  {
    id: '06-app-types',
    number: '06',
    partId: 'part-2',
    title: '앱 형태 이해하기 (웹앱, 데스크톱앱, 네이티브 앱 등)',
    summary:
      '내가 만들고 싶은 아이디어가 웹사이트(웹앱), PC 설치형 데스크톱 앱, 스마트폰 네이티브 앱 중 어떤 형태에 맞는지 구분해 봅니다.',
    readingTime: '7분',
    difficulty: '기초',
    goals: [
      '웹앱, PWA, 데스크톱 앱, 네이티브 앱, 크로스플랫폼 앱의 차이를 설명할 수 있습니다.',
      '초보자가 첫 프로젝트로 어떤 형태를 선택해야 시행착오를 줄일 수 있는지 압니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 앱의 5가지 주요 형태' },
      {
        type: 'table',
        headers: ['형태', '어디서 실행되나요?', '장점', '단점 / 주의점'],
        rows: [
          ['웹앱 (Web App)', '크롬·사파리 등 브라우저', '설치 없이 URL 링크만으로 즉시 공유·업데이트 가능, 초보자 난이도 최하', '인터넷 연결이 기본 필요, 기기 깊은 기능 접근 제한'],
          ['PWA (프로그레시브 웹앱)', '브라우저 + 홈 화면 설치', '웹앱인데 스마트폰 홈 화면에 아이콘 추가 가능', 'iOS 등 일부 기기에서 푸시·백그라운드 기능 제약'],
          ['데스크톱 앱 (Desktop)', 'macOS(.dmg), Windows(.exe)', '내 컴퓨터 파일 읽기·쓰기, 오프라인 동작, 단축키 지원', 'OS별 빌드·코드 서명(인증서)과 설치 과정 필요'],
          ['네이티브 앱 (Native)', 'iPhone(iOS) / Android', '최고 속도, 카메라·GPS·블루투스 등 기기 성능 100% 활용', 'iOS(Swift)·Android(Kotlin) 따로 만들어야 하며 스토어 심사 필수'],
          ['크로스플랫폼 앱', 'iOS & Android 동시', '코드 하나로 아이폰·안드로이드 앱을 동시에 제작 (Flutter, React Native)', '세밀한 기기 제어 시 네이티브 지식 일부 필요']
        ]
      },
      { type: 'heading', level: 2, text: '2. 내 아이디어에 맞는 앱 형태 고르기' },
      { type: 'interactive', widgetId: 'app-type-chooser' },
      {
        type: 'callout',
        variant: 'info',
        title: '초보자에게 가장 추천하는 첫 번째 형태는 "웹앱"입니다',
        text: '웹앱은 맥·윈도우·아이폰·안드로이드 어디서나 링크 하나로 바로 열어볼 수 있고, 앱스토어 심사 대기 없이 고친 내용을 1분 만에 반영할 수 있습니다. 심지어 나중에 Electron이나 웹뷰로 감싸 데스크톱·모바일 앱으로 확장하기도 쉽습니다.'
      }
    ]
  },
  {
    id: '07-frontend-backend',
    number: '07',
    partId: 'part-2',
    title: '백엔드, 프론트엔드 이해하기',
    summary:
      '앱 개발에서 가장 많이 듣는 프론트엔드·백엔드·API·데이터베이스의 역할을 식당 비유로 단번에 이해합니다.',
    readingTime: '6분',
    difficulty: '입문',
    goals: [
      '프론트엔드와 백엔드가 각각 어떤 일을 맡는지 식당 구조로 설명할 수 있습니다.',
      'API와 데이터베이스가 왜 필요한지 이해합니다.',
      '내 앱에 백엔드가 꼭 필요한지 아닌지 판단할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 식당으로 이해하는 웹·앱의 구조' },
      {
        type: 'diagram',
        caption: '사용자의 클릭이 데이터로 처리되어 돌아오는 흐름',
        nodes: [
          { title: '사용자 (손님)', sub: '화면에서 버튼 클릭' },
          { title: '프론트엔드 (홀)', sub: '눈에 보이는 화면·메뉴판' },
          { title: 'API (웨이터)', sub: '주문 전달 & 음식 서빙' },
          { title: '백엔드 (주방)', sub: '로그인 검증·계산·조리' },
          { title: '데이터베이스 (창고)', sub: '회원·게시글 영구 보관' }
        ]
      },
      { type: 'heading', level: 2, text: '2. 프론트엔드 vs 백엔드 상세 비교' },
      {
        type: 'comparison',
        left: {
          badge: '앞단 (눈에 보이는 영역)',
          title: '프론트엔드 (Frontend)',
          highlight: true,
          items: [
            '사용자의 브라우저나 스마트폰 화면 안에서 직접 실행됨',
            '버튼 배치, 색상, 폰트, 입력창, 화면 전환 애니메이션 담당',
            '대표 기술: HTML, CSS, JavaScript, TypeScript, React, SwiftUI',
            '주의: 프론트엔드 코드는 사용자 브라우저로 전달되므로 비밀 키를 적으면 안 됨'
          ]
        },
        right: {
          badge: '뒷단 (보이지 않는 서버 영역)',
          title: '백엔드 (Backend)',
          items: [
            '클라우드 컴퓨터(서버) 안에서 24시간 조용히 돌아감',
            '비밀번호 확인, 결제 승인, AI API 비밀 키 보관, 다른 사용자와 데이터 공유 담당',
            '대표 기술: Node.js, Python(FastAPI/Django), Supabase, Firebase',
            '주의: 보안이 중요한 모든 판단은 반드시 백엔드에서 최종 확인해야 함'
          ]
        }
      },
      { type: 'heading', level: 2, text: '3. 내 앱에도 백엔드가 꼭 필요할까요?' },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            tag: '백엔드 없이 가능 (프론트엔드 단독)',
            title: '혼자 쓰는 도구 · 안내 페이지 · 계산기',
            description:
              '포트폴리오 사이트, 미니 게임, 혼자 쓰는 뽀모도로 타이머나 메모장(브라우저 localStorage 저장)은 백엔드 서버 없이 GitHub Pages로 무료 공개할 수 있습니다.'
          },
          {
            tag: '백엔드(또는 BaaS) 필요',
            title: '회원가입 · 커뮤니티 · 결제 · 유료 AI 호출',
            description:
              '여러 사람이 로그인해 글을 공유하거나, 스마트폰과 PC에서 같은 데이터를 이어보거나, 내 유료 AI API 키를 안전하게 숨겨서 호출해야 할 때는 백엔드가 필요합니다.'
          }
        ]
      }
    ]
  },
  {
    id: '08-api-key-guide',
    number: '08',
    partId: 'part-2',
    title: 'API Key(API 키) 완벽 이해하기 (개념 · 발급 · 무료/유료 · 보안)',
    summary:
      '내 앱 안에서 Gemini, 나노 바나나, K-EXAONE이나 공공데이터를 직접 불러오려면 꼭 필요한 "API Key"의 뜻과 무료·유료 차이, 안전한 보관법을 쉽게 배웁니다.',
    readingTime: '8분',
    difficulty: '입문',
    goals: [
      'API와 API Key의 관계를 쉬운 비유로 설명할 수 있습니다.',
      '무료 API Key와 유료 API Key의 차이(호출 제한·지원 기능·과금 방식)를 구분합니다.',
      'API Key를 브라우저 코드에 직접 적으면 왜 위험한지 알고 .env + 백엔드 구조로 안전하게 지킵니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. API Key란 무엇인가요?' },
      {
        type: 'paragraph',
        text: '7강에서 API가 "주문을 전달하고 음식을 가져오는 웨이터"라고 배웠습니다. 그렇다면 API Key는 내 앱이 외부 서비스(구글 Gemini, LG K-EXAONE, 공공데이터포털 등)에 "나 정식으로 허락받은 사용자야!"라고 신원을 증명하는 비밀 출입증이자, 사용한 만큼 횟수·요금을 계산하는 카드 번호입니다.'
      },
      {
        type: 'callout',
        variant: 'info',
        title: '한 줄 비유: 나만 쓰는 식당 VIP 출입증 겸 법인카드',
        text: 'AIza... 나 sk-... 처럼 길고 알 수 없는 영문·숫자 문자열이 바로 API Key입니다. 이 키를 남에게 들키면 내 카드를 길바닥에 떨어뜨린 것과 같아서, 다른 사람이 내 이름으로 AI를 마음껏 쓰고 요금은 내가 내게 됩니다.'
      },
      { type: 'heading', level: 2, text: '2. 무료 API Key vs 유료 API Key 차이' },
      {
        type: 'table',
        headers: ['구분', '무료 API Key (Free Tier)', '유료 API Key (Pay-as-you-go)'],
        rows: [
          ['결제 카드 등록', '불필요 (구글/국내 플랫폼 계정 로그인만으로 바로 발급)', '결제 카드 또는 선불 크레딧 등록 필요'],
          ['사용 한도 (Rate Limit)', '분당·일일 호출 횟수 제한이 엄격함 (예: 1분에 몇 번)', '훨씬 넉넉한 호출 한도와 빠른 응답 속도 제공'],
          ['사용 가능 기능', '기본 텍스트 대화·가벼운 테스트·공공데이터 조회에 적합', '이미지(나노 바나나 대량)·영상 생성·실시간 스트리밍 등 고급 모델 전체'],
          ['추천 용도', '혼자 테스트하고 배우는 입문 실습 단계', '친구·고객에게 실제로 공개하는 앱 운영 단계 (반드시 월 한도 설정!)']
        ]
      },
      { type: 'heading', level: 2, text: '3. 초보자가 자주 쓰는 대표 API Key 발급처 4곳' },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            tag: 'Google AI (제미나이 · 나노 바나나 · 영상)',
            title: 'Google AI Studio (aistudio.google.com)',
            description:
              '구글 계정만 있으면 무료 티어 API Key를 1분 만에 발급받을 수 있습니다. 키 하나로 Gemini 텍스트, 나노 바나나 이미지 생성, 영상 생성까지 모두 연결할 수 있습니다. (24강 실전 참고)'
          },
          {
            tag: '국내 대표 AI',
            title: 'EXAONE API Platform · FriendliAI',
            description:
              'LG AI연구원의 한국어 특화 모델 K-EXAONE API Key를 발급받을 수 있습니다. 표준 OpenAI 호환 방식을 지원해 챗봇 앱에 붙이기 쉽습니다. (25강 실전 참고)'
          },
          {
            tag: '무료 공공 정보',
            title: '공공데이터포털 (data.go.kr)',
            description:
              '날씨, 미세먼지, 교통, 관광, 사업자 정보 등 국가 공공 데이터를 무료 인증키(Service Key) 신청으로 받아올 수 있습니다.'
          },
          {
            tag: '글로벌 AI 플랫폼',
            title: 'OpenAI · Anthropic Console',
            description:
              'ChatGPT(GPT)나 Claude API를 내 앱에 직접 넣을 때 사용하며, 보통 소액($5~$10) 선불 크레딧을 충전해 테스트합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '4. 절대 규칙: API Key는 ".env"와 "백엔드"에 숨기세요' },
      {
        type: 'diagram',
        caption: '초보자도 꼭 지켜야 하는 안전한 API Key 호출 구조',
        nodes: [
          { title: '1. 브라우저 화면 (React)', sub: '사용자가 질문 입력 (API Key 없음!)' },
          { title: '2. 내 백엔드 서버 (Node/Python)', sub: '.env 파일에서 몰래 API Key 꺼냄' },
          { title: '3. 외부 AI 서버 (Gemini/EXAONE)', sub: '비밀 키 확인 후 답변 생성' }
        ]
      },
      {
        type: 'callout',
        variant: 'warning',
        title: '왜 React나 index.html 코드에 API Key를 직접 적으면 안 되나요?',
        text: '웹 브라우저(프론트엔드)에서 실행되는 코드는 누구나 F12 개발자 도구를 열면 100% 그대로 읽을 수 있습니다. 또한 API Key가 적힌 파일을 GitHub Public 저장소에 올리면 자동화 봇이 몇 분 만에 키를 훔쳐 갑니다. 항상 내 컴퓨터/서버의 ".env" 파일에 넣고 ".gitignore"에 ".env"를 적어 유출을 막으세요.'
      },
      {
        type: 'code',
        label: '.env 파일 및 .gitignore 보관 예시',
        code: `# [1] 프로젝트 폴더의 .env 파일 (내 컴퓨터에만 보관)
GEMINI_API_KEY="AIzaSy...여기에_발급받은_키"
EXAONE_API_KEY="exa_...여기에_발급받은_키"

# [2] .gitignore 파일 안에 반드시 아래 한 줄 추가!
.env
.env.*`
      },
      { type: 'heading', level: 2, text: '5. MCP와 API Key는 어떤 관계인가요?' },
      {
        type: 'paragraph',
        text: 'Part 5에서 배울 MCP(Model Context Protocol)는 안티그래비티나 클로드 같은 AI 에이전트가 외부 도구를 쓰기 위한 연결 다리이고, API Key는 그 다리 너머의 유료·인증 서비스(예: 공공데이터, OpenDART, 유료 클라우드) 문을 열기 위해 mcp_config.json의 env나 headers 칸에 끼워 넣는 "열쇠"입니다. 개념만 구분해 두면 Part 3 실전과 Part 5 MCP 모두 훨씬 쉽게 이해됩니다!'
      }
    ]
  },
  {
    id: '09-markdown',
    number: '09',
    partId: 'part-2',
    title: '마크다운(Markdown) 이해하기',
    summary:
      'GitHub 문서(README.md), AI 프롬프트 구조화, 안티그래비티 규칙 파일에 빠짐없이 쓰이는 마크다운 문법을 익히고 직접 써봅니다.',
    readingTime: '7분',
    difficulty: '입문',
    goals: [
      '마크다운(.md)이 왜 AI 시대의 공용 글쓰기 문법인지 이해합니다.',
      '제목, 굵게, 목록, 체크박스, 링크, 코드 블록 문법을 읽고 쓸 수 있습니다.',
      '실시간 에디터에서 마크다운을 입력하며 변환 결과를 확인합니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 마크다운(Markdown)을 꼭 배워야 하는 이유' },
      {
        type: 'paragraph',
        text: '마크다운은 특수기호 몇 개(#, *, -, `)만으로 제목, 목록, 표, 코드 상자를 깔끔하게 꾸미는 가벼운 문서 작성법입니다. ChatGPT나 Gemini 답변도 마크다운으로 나오고, GitHub 프로젝트의 안내문(README.md)이나 안티그래비티에게 규칙을 알려주는 파일(SKILL.md, rules)도 모두 마크다운 파일입니다.'
      },
      { type: 'heading', level: 2, text: '2. 자주 쓰는 마크다운 문법 8가지' },
      {
        type: 'table',
        headers: ['효과', '입력하는 문법', '설명'],
        rows: [
          ['제목 (크기 1~3)', '# 큰 제목 / ## 중간 / ### 작은', '# 개수와 한 칸 띄어쓰기로 크기 조절'],
          ['굵게 / 기울임', '**굵은 글씨** / *기울임*', '중요한 단어를 강조할 때 사용'],
          ['순서 없는 목록', '- 첫 번째 항목', '- 또는 * 뒤에 한 칸 띄우기'],
          ['할 일 체크박스', '- [ ] 미완료 / - [x] 완료', '체크리스트 작성 시 유용'],
          ['링크 연결', '[구글](https://google.com)', '대괄호에 글자, 소괄호에 주소'],
          ['인용문', '> 참고할 메모 내용', '강조 박스처럼 문장을 구분'],
          ['인라인 코드', '`npm run dev`', '문장 속 짧은 명령어나 파일명 강조'],
          ['코드 블록', '```html ... ```', '백틱(`) 3개로 여러 줄 코드 감싸기']
        ]
      },
      { type: 'heading', level: 2, text: '3. 직접 써보는 마크다운 실시간 연습장' },
      { type: 'interactive', widgetId: 'markdown-playground' }
    ]
  },
  {
    id: '10-tech-stack',
    number: '10',
    partId: 'part-2',
    title: '앱 제작에 필요한 기술과 도구 (Swift, Electron, Node.js, Python 등)',
    summary:
      '개발 이야기를 들으면 자주 등장하는 HTML, React, Node.js, Python, Swift, Electron이 각각 언제 쓰이는 도구인지 정리합니다.',
    readingTime: '9분',
    difficulty: '기초',
    goals: [
      '주요 프로그래밍 언어와 실행 도구들이 각각 어떤 종류의 앱에 쓰이는지 구분합니다.',
      'AI가 "Node.js를 설치해야 해요"라고 말할 때 왜 필요한지 당황하지 않고 이해합니다.',
      '만들고 싶은 앱 종류에 따라 어떤 기술 조합을 요청해야 할지 고를 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 웹 화면을 만드는 기본 재료' },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: '뼈대 · 옷 · 동작',
            title: 'HTML · CSS · JavaScript',
            description:
              '모든 웹사이트의 3대 기본 재료입니다. HTML은 글과 버튼의 뼈대, CSS는 색상과 배치 디자인, JavaScript는 클릭 시 동작하는 생명을 불어넣습니다.'
          },
          {
            tag: '실수 방지 확장판',
            title: 'TypeScript (TS)',
            description:
              'JavaScript에 "이 값은 숫자, 이 값은 글자" 같은 안전 규칙을 더한 언어입니다. AI가 코드를 짤 때 오타나 버그를 미리 잡아줘서 요즘 가장 많이 쓰입니다.'
          },
          {
            tag: '조립식 화면 도구',
            title: 'React · Vite · Next.js',
            description:
              '복잡한 웹앱을 버튼·카드 같은 부품(컴포넌트) 단위로 빠르게 조립하게 해주는 도구입니다. 지금 보고 계신 이 사이트도 Vite + React + TypeScript로 만들어졌습니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '2. 바이브 코딩에서 가장 자주 만나는 핵심 엔진과 언어' },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            tag: '웹앱 개발의 필수 기반',
            title: 'Node.js & npm',
            description:
              '원래 브라우저 안에서만 돌던 JavaScript를 내 컴퓨터와 서버에서 실행하게 해주는 엔진입니다. React·Vite 프로젝트를 만들 때 쓰는 "npm install", "npm run dev" 명령어가 바로 Node.js에 딸려오는 패키지 관리자(npm)입니다.'
          },
          {
            tag: 'AI · 데이터 · 자동화 최강자',
            title: 'Python (파이썬)',
            description:
              '사람의 말과 비슷해 읽기 쉽고, AI 모델 연동·엑셀/파일 자동화·데이터 분석·백엔드 서버(FastAPI) 제작에 압도적으로 많이 쓰이는 언어입니다.'
          },
          {
            tag: 'Apple 생태계 공식 언어',
            title: 'Swift (SwiftUI)',
            description:
              '아이폰(iOS), 아이패드, 맥(macOS) 전용 네이티브 앱을 만들 때 쓰는 Apple의 공식 언어입니다. Mac 컴퓨터의 Xcode 프로그램 안에서 주로 개발합니다. (안드로이드 공식 언어는 Kotlin입니다.)'
          },
          {
            tag: '웹 기술로 데스크톱 앱 만들기',
            title: 'Electron & Tauri',
            description:
              'HTML/CSS/React로 만든 웹 화면을 macOS(.dmg)나 Windows(.exe) 설치형 프로그램으로 포장해 주는 도구입니다. VS Code, Slack, Discord, 심지어 Google Antigravity App도 Electron 기반입니다!'
          },
          {
            tag: '모바일 앱 한 번에 만들기',
            title: 'Flutter · React Native',
            description:
              '하나의 코드로 아이폰과 안드로이드 앱을 동시에 만들고 싶을 때 선택하는 크로스플랫폼 프레임워크입니다.'
          },
          {
            tag: '초보자의 서버 구원투수',
            title: 'Supabase · Firebase',
            description:
              '로그인, 회원가입, 데이터베이스, 파일 업로드를 직접 백엔드 코드로 처음부터 짜지 않고, 미리 준비된 서비스를 연결해 바로 쓰는 도구(BaaS)입니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 목적별 추천 기술 조합 치트시트' },
      {
        type: 'table',
        headers: ['만들고 싶은 것', 'AI에게 추천 요청할 기술 조합', '준비할 대표 도구'],
        rows: [
          ['간단한 게임·소개 페이지', '단일 HTML/CSS/JS', '웹 브라우저만 있으면 OK'],
          ['세련된 웹앱·대시보드', 'Vite + React + TypeScript', 'Node.js 설치 필요'],
          ['로그인·DB가 있는 서비스', 'React/Next.js + Supabase 또는 Firebase', 'Node.js + 무료 클라우드 계정'],
          ['PC 파일 정리·자동화 프로그램', 'Python 또는 Electron(React 기반)', 'Python 또는 Node.js'],
          ['아이폰 전용 네이티브 앱', 'Swift + SwiftUI', 'Mac 컴퓨터 + Xcode 필수'],
          ['아이폰+안드로이드 동시 출시 앱', 'React Native(Expo) 또는 Flutter', 'Node.js / Flutter SDK']
        ]
      }
    ]
  },
  {
    id: '11-dev-tools-install',
    number: '11',
    partId: 'part-2',
    title: '필수 개발 도구 설치 가이드 (Node.js, Python, Git 등)',
    summary:
      '본격적인 안티그래비티 실습에 들어가기 전, 내 컴퓨터에 꼭 깔아두어야 할 Node.js·Python·Git·Chrome 등 기본 개발 도구를 공식 사이트 화면과 함께 차근차근 설치합니다.',
    readingTime: '10분',
    difficulty: '입문',
    goals: [
      '바이브 코딩에서 왜 Node.js, Python, Git이 기본 준비물인지 이해합니다.',
      '공식 사이트에서 내 운영체제(Windows / macOS)에 맞는 LTS·안정 버전을 내려받아 설치합니다.',
      '설치 직후 터미널에서 정상 설치 여부를 한 번에 확인할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '0. 무엇을 미리 설치해야 할까요? (필수 vs 선택)' },
      {
        type: 'paragraph',
        text: 'ChatGPT로 단일 HTML 파일을 만들 때는 아무것도 깔 필요가 없지만, Antigravity에서 React 웹앱·데스크톱 앱·MCP 서버까지 제대로 만들고 실행하려면 내 컴퓨터에 기본 엔진 몇 가지가 필요합니다. 딱 10분만 투자해 아래 순서대로 설치해 두면 이후 모든 실습이 막힘없이 진행됩니다.'
      },
      {
        type: 'table',
        headers: ['도구 이름', '구분', '무슨 역할을 하나요?', '어디서 받나요?'],
        rows: [
          ['Node.js (LTS)', '필수', 'React·Vite 웹앱, Electron, 많은 MCP 서버를 실행하는 엔진 (npm 포함)', 'nodejs.org/ko/download'],
          ['Python (3.x)', '필수/권장', '데이터·AI·자동화 스크립트 및 Python 기반 MCP 서버 실행', 'python.org/downloads'],
          ['Git', '필수', '내 코드 변경 이력 저장 및 GitHub 업로드·배포 연결', 'git-scm.com/downloads'],
          ['Google Chrome', '필수/권장', '개발자 도구(F12) 확인 및 Antigravity 브라우저 검증 연동', 'google.com/chrome'],
          ['VS Code', '선택', '안티그래비티 외에 가볍게 코드나 설정 파일을 열어볼 때 유용한 편집기', 'code.visualstudio.com'],
          ['Xcode / Android Studio / Expo Go', '필요 시 선택', '네이티브 모바일 앱(22강) 또는 스마트폰 QR 테스트(23강) 시에만 설치', '각 스토어 및 공식 사이트']
        ]
      },
      { type: 'heading', level: 2, text: '1. Node.js (LTS) 설치하기' },
      {
        type: 'image',
        src: './images/install-nodejs.png',
        alt: 'Node.js 공식 한국어 다운로드 페이지 화면',
        caption: 'Node.js 공식 다운로드 페이지 — 초보자는 반드시 파란색 "LTS" 표시 버전의 설치 프로그램(.msi / .pkg)을 받으세요.',
        url: 'https://nodejs.org/ko/download'
      },
      {
        type: 'steps',
        items: [
          {
            title: 'nodejs.org/ko/download 접속 후 LTS 버전 확인하기',
            description:
              '버전 선택 칸에 "LTS(장기 지원 안정 버전)"가 선택되어 있는지 확인합니다. 최신 실험 버전(Current)보다 LTS가 패키지 호환성이 가장 안정적입니다.'
          },
          {
            title: '화면 아래 "미리 빌드된 Node.js 다운로드" 버튼 누르기',
            description:
              '터미널 명령어(nvm) 대신 아래쪽 초록색 설치 프로그램 버튼을 누르면 훨씬 쉽습니다. Windows는 ".msi" 설치 파일, macOS는 ".pkg" 설치 파일을 받아 실행한 뒤 계속 Next / 계속을 눌러 설치를 마칩니다.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Node.js를 깔면 npm과 npx도 같이 설치됩니다!',
        text: '앞으로 강의에서 자주 나오는 "npm install", "npm run dev", "npx ..." 명령어는 모두 Node.js 안에 기본 포함되어 있으므로 따로 설치할 필요가 없습니다.'
      },
      { type: 'heading', level: 2, text: '2. Python 설치하기' },
      {
        type: 'image',
        src: './images/install-python.png',
        alt: 'Python 공식 다운로드 페이지 화면',
        caption: 'Python 공식 다운로드 페이지 — 노란색 "Download Python" 버튼을 누르면 내 OS에 맞는 설치 파일이 받아집니다.',
        url: 'https://www.python.org/downloads/'
      },
      {
        type: 'steps',
        items: [
          {
            title: 'python.org/downloads 접속 후 노란색 Download Python 클릭',
            description:
              '접속한 컴퓨터가 Windows인지 macOS인지 자동으로 감지해 최신 안정 버전 설치 파일을 내려받아 줍니다.'
          },
          {
            title: '설치 마법사 실행하기',
            description:
              '다운로드한 설치 파일을 열어 기본 설정대로 설치를 진행합니다.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Windows 사용자 필독: "Add python.exe to PATH" 꼭 체크하세요!',
        text: 'Windows에서 Python 설치 창이 처음 떴을 때, 맨 아래쪽에 있는 "Add python.exe to PATH" 체크박스를 반드시 체크한 뒤 "Install Now"를 누르세요! 이 칸을 빠뜨리면 설치 후에도 터미널에서 python 명령어가 인식되지 않습니다.'
      },
      { type: 'heading', level: 2, text: '3. Git 설치하기' },
      {
        type: 'image',
        src: './images/install-git.png',
        alt: 'Git 공식 다운로드 페이지 화면',
        caption: 'Git 공식 다운로드 페이지 — Windows 또는 macOS 탭을 눌러 안내에 따라 설치합니다.',
        url: 'https://git-scm.com/downloads'
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Windows: Git for Windows 설치 파일 실행',
            description:
              'git-scm.com/downloads 에서 Windows 탭 → 64-bit Git for Windows Setup을 받아 실행합니다. 중간에 영문 옵션 화면이 여러 번 나오지만 초보자는 모두 기본값 그대로 Next만 눌러 설치하면 됩니다.'
          },
          {
            title: 'macOS: 터미널에서 한 줄 또는 Homebrew로 설치',
            description:
              '맥에서는 터미널에 "git --version"을 입력했을 때 이미 버전이 나오면 바로 쓸 수 있고, 설치 팝업이 뜨면 "설치"를 누르거나 "xcode-select --install" 명령어로 간단히 설치됩니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '4. 함께 준비하면 좋은 기본 · 선택 도구 (Chrome, VS Code 등)' },
      {
        type: 'image',
        src: './images/install-vscode.png',
        alt: 'Visual Studio Code 공식 홈페이지 화면',
        caption: 'Visual Studio Code 공식 사이트 — 안티그래비티와 함께 코드나 설정 파일을 가볍게 열어볼 때 유용합니다.',
        url: 'https://code.visualstudio.com/'
      },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            tag: '기본 브라우저 (권장)',
            title: 'Google Chrome',
            description:
              'Antigravity 로그인, 브라우저 자동화 테스트, F12 개발자 도구(Console·PWA 확인)에 가장 호환성이 좋습니다.'
          },
          {
            tag: '선택 에디터',
            title: 'Visual Studio Code (VS Code)',
            description:
              '안티그래비티 IDE가 VS Code 기반이지만, 가볍게 .env·JSON·HTML 파일을 열어보고 싶을 때 깔아두면 편리합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '5. 정상 설치 여부 한 번에 확인하기' },
      {
        type: 'paragraph',
        text: '설치를 마쳤다면 Windows는 PowerShell(또는 명령 프롬프트), macOS는 터미널 앱을 열어 아래 명령어를 한 줄씩 입력해 보세요. 숫자 버전(예: v22.x.x, 3.x.x, 2.x.x)이 출력되면 모든 준비가 끝났습니다!'
      },
      {
        type: 'code',
        label: '설치 확인 명령어 (터미널에 한 줄씩 입력)',
        code: `node -v
npm -v
python --version   # macOS에서 안 나오면 python3 --version 입력
git --version`
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '방금 설치했는데 "명령어를 찾을 수 없다"고 나오나요?',
        text: '설치 전부터 이미 열려 있던 터미널이나 안티그래비티 앱은 새로 설치된 도구를 아직 모를 수 있습니다. 터미널과 안티그래비티를 완전히 종료(Quit)했다가 다시 실행하면 대부분 바로 인식됩니다.'
      }
    ]
  }
];
