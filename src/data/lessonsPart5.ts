import { Lesson } from '../types/curriculum';

export const LESSONS_PART_5: Lesson[] = [
  {
    id: '35-mcp-definition',
    number: '35',
    partId: 'part-5',
    title: 'MCP(Model Context Protocol) 정의와 원리',
    summary:
      'AI가 내 컴퓨터 파일, 데이터베이스, 카카오·공공데이터 같은 외부 서비스와 표준 방식으로 안전하게 연결되는 "AI 시대의 USB-C" MCP를 이해합니다.',
    readingTime: '6분',
    difficulty: '입문',
    goals: [
      'MCP(Model Context Protocol)가 왜 필요한지 쉬운 비유로 설명할 수 있습니다.',
      '기존의 수동 복사·붙여넣기 방식과 MCP 연결 방식의 차이를 비교합니다.',
      'MCP 서버가 제공하는 3가지 핵심 요소(Tools, Resources, Prompts)를 압니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. MCP란? — AI와 외부 도구를 잇는 "USB-C 공용 단자"' },
      {
        type: 'paragraph',
        text: 'MCP(Model Context Protocol)는 AI 모델(안티그래비티, 클로드 등)이 외부의 데이터베이스, 로컬 폴더, 지도, 결제 문서, 사내 메신저 등과 표준화된 한 가지 규격으로 데이터를 주고받게 해주는 개방형 연결 규칙입니다.'
      },
      {
        type: 'image',
        src: './images/part5-31-mcp-hub.jpg',
        alt: 'Antigravity AI가 MCP(USB-C 공용 단자) 허브 하나를 통해 카카오·지도, 공공데이터, DB·파일, GitHub에 모두 연결되는 개념도 웹툰',
        caption: 'AI 시대의 USB-C: Antigravity와 카카오·공공데이터·DB·GitHub를 한 규격으로 잇는 MCP 허브'
      },
      {
        type: 'callout',
        variant: 'info',
        title: '쉬운 비유: 예전 충전기 vs USB-C 표준',
        text: '예전에는 휴대폰·카메라·노트북마다 충전기 케이블이 전부 달랐지만 지금은 USB-C 케이블 하나로 다 연결됩니다. 마찬가지로 예전엔 DB, 노션, 카카오맵마다 AI 연결 코드를 따로 짜야 했지만, 이제는 "MCP 서버"라는 표준 규격만 꽂으면 어떤 AI 에이전트에서도 바로 도구처럼 꺼내 쓸 수 있습니다.'
      },
      { type: 'heading', level: 2, text: '2. MCP가 없을 때 vs 있을 때' },
      {
        type: 'comparison',
        left: {
          badge: '기존 방식',
          title: '사람이 직접 복사·붙여넣기',
          items: [
            'DB 테이블 구조나 에러 로그를 사람이 직접 드래그해서 채팅창에 복사',
            '외부 API 문서가 바뀌어도 AI는 옛날 지식으로 코드 작성(환각 발생)',
            '조회된 결과를 바탕으로 다음 작업을 하려면 사람이 중간 다리 역할을 반복'
          ]
        },
        right: {
          badge: 'MCP 연결 후',
          title: 'AI가 실시간 자료를 직접 읽고 실행',
          highlight: true,
          items: [
            '안티그래비티가 연결된 DB·공공데이터·문서 MCP를 직접 조회해 정확한 코드 작성',
            '최신 공식 문서나 실제 테이블 컬럼명을 보고 바로 쿼리 생성',
            '이슈 등록, 테스트 실행, 결과 요약까지 한 번의 대화 안에서 처리'
          ]
        }
      },
      { type: 'heading', level: 2, text: '3. MCP 동작 구조 한눈에 보기' },
      {
        type: 'diagram',
        caption: '사용자의 요청이 MCP를 거쳐 외부 서비스까지 전달되는 흐름',
        nodes: [
          { title: '사용자 질문', sub: '"이번 주 일정과 DB 확인해줘"' },
          { title: 'MCP 호스트 (Antigravity)', sub: '어떤 도구가 필요한지 판단' },
          { title: 'MCP 표준 다리', sub: '정해진 JSON 규칙으로 통신' },
          { title: 'MCP 서버', sub: '카카오·DB·공공데이터 실행' }
        ]
      },
      { type: 'heading', level: 2, text: '4. MCP 서버가 제공하는 3가지 능력' },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: 'Tools (도구)',
            title: 'AI가 실행하는 행동',
            description:
              'DB 검색하기, 지도 장소 찾기, 테스트 브라우저 클릭하기처럼 AI가 직접 호출해 결과를 받아오는 실행 기능입니다.'
          },
          {
            tag: 'Resources (자료)',
            title: 'AI가 읽는 참고 데이터',
            description:
              '파일 내용, 테이블 스키마, 로그 문서처럼 AI가 배경 지식으로 읽어 들일 수 있는 데이터입니다.'
          },
          {
            tag: 'Prompts & MCP Apps',
            title: '작업 템플릿 & 대화형 화면',
            description:
              '자주 쓰는 작업 지시 양식을 제공하거나, Antigravity App 안에서는 결과를 버튼·그래프 UI(MCP Apps)로 띄워주기도 합니다.'
          }
        ]
      }
    ]
  },
  {
    id: '36-korean-free-mcp',
    number: '36',
    partId: 'part-5',
    title: '국내 무료 MCP 종류 및 제공처',
    summary:
      '카카오 PlayMCP, 공공데이터포털·OpenDART·법제처 오픈소스 MCP, 토스페이먼츠 공식 MCP까지 국내에서 무료로 써볼 수 있는 주요 MCP 생태계를 정리합니다.',
    readingTime: '8분',
    difficulty: '기초',
    goals: [
      '카카오 PlayMCP 등 국내 대표 무료 MCP 플랫폼의 특징을 압니다.',
      '공공데이터·금융(OpenDART)·법률·결제 등 한국형 MCP 종류와 제공처를 구분합니다.',
      '외부 API 기반 MCP 사용 시 이용약관 및 API 키 확인 수칙을 익힙니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 국내 대표 무료 MCP 플랫폼 & 제공처 4가지' },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            tag: '카카오 · 원격 MCP 플랫폼',
            title: '카카오 PlayMCP (playmcp.kakao.com)',
            description:
              '카카오가 공개한 개방형 MCP 실험 플랫폼입니다. 카카오톡(나와의 채팅), 톡캘린더, 카카오맵, 선물하기, 멜론뿐 아니라 국가법령정보, 한국관광공사 Tour, 아파트 정보, 학교 급식/시간표, 다이소·택배 추적 등 다양한 한국형 무료 원격 MCP를 찾아 연결해 볼 수 있습니다.'
          },
          {
            tag: '공공 · 법률 · 금융 오픈소스',
            title: '공공데이터포털 · OpenDART · 법제처 MCP',
            description:
              '국내 개발자 커뮤니티와 오픈소스 진영이 공공 API를 MCP로 감싸 무료로 공개한 서버들입니다. 조달청 나라장터 입찰, 국가통계포털(KOSIS)/한국은행(ECOS) 경제지표, 법제처 국가법령정보, 금융감독원 OpenDART 기업 공시·재무제표 조회 서버 등이 대표적입니다.'
          },
          {
            tag: '국내 기업 공식 개발자 MCP',
            title: '토스페이먼츠(Toss Payments) MCP 등',
            description:
              '국내 IT 기업들도 개발자가 AI 코딩 도구에서 자사 서비스를 정확히 연동할 수 있도록 공식 MCP를 제공하고 있습니다. 대표적으로 토스페이먼츠는 최신 결제 위젯 연동 문서와 가이드를 AI에게 정확히 알려주는 결제 연동용 MCP 서버를 운영합니다.'
          },
          {
            tag: '국내 MCP 모음집 (GitHub)',
            title: 'Awesome MCP Korea & 글로벌 무료 MCP',
            description:
              'GitHub의 "darjeeling/awesome-mcp-korea" 저장소에서 법률·커머스·금융·부동산 관련 한국형 오픈소스 MCP 목록을 한눈에 볼 수 있으며, 글로벌 무료 MCP인 GitHub, Supabase, Context7(최신 라이브러리 문서), Playwright(브라우저 테스트)도 함께 많이 씁니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '2. 한눈에 보는 국내 무료 MCP 주요 목록' },
      {
        type: 'table',
        headers: ['분류', 'MCP 이름 / 예시', '제공처 · 형태', '활용 아이디어'],
        rows: [
          ['생활·지도·일정', '카카오맵 · 톡캘린더 · 카카오 PlayMCP 도구함', '카카오 PlayMCP (무료 원격 MCP)', '주변 맛집 검색 후 캘린더에 주말 일정 자동 등록'],
          ['관광·지역', '한국관광공사 Tour · 학교 급식/시간표 MCP', 'PlayMCP 커뮤니티 / 오픈소스', '여행 일정 플래너, 우리 동네·학교 생활 도우미'],
          ['법률·행정', '법제처 국가법령정보 · 조달청 나라장터 MCP', '공공 API 기반 오픈소스', '최신 법령 조문 검색, 입찰 공고 모니터링 도구'],
          ['금융·통계', 'OpenDART 전자공시 · KOSIS/ECOS 통계 MCP', '금융감독원/통계 API 기반 오픈소스', '국내 상장사 재무 분석 대시보드, 기준금리 시각화'],
          ['결제·개발', '토스페이먼츠 MCP · GitHub · Context7', '기업 공식 MCP / 오픈소스', '오류 없는 최신 결제 연동 및 웹앱 자동 개발']
        ]
      },
      {
        type: 'callout',
        variant: 'warning',
        title: '이용 전 꼭 확인하세요: API 키 발급 & 플랫폼 이용약관',
        text: '1) 공공데이터포털(data.go.kr)이나 OpenDART 기반 오픈소스 MCP는 프로그램 자체는 무료지만, 내 컴퓨터에서 돌릴 때 각 사이트에서 무료 "인증키(API Key)"를 발급받아 넣어야 하는 경우가 많습니다. (API Key 개념과 보안 수칙은 10강 참고!) 2) 네이버 검색 API 등 일부 국내 서비스는 약관상 검색 결과를 생성형 AI 입력·학습에 쓰는 것을 제한하고 있으므로, 외부 MCP를 연결하거나 서비스에 넣기 전 반드시 제공처의 최신 API 약관을 확인하세요.'
      }
    ]
  },
  {
    id: '37-mcp-how-to-use',
    number: '37',
    partId: 'part-5',
    title: 'MCP 사용하는 방법 (안티그래비티 연결 및 설정)',
    summary:
      '원격 MCP(URL 연결)와 로컬 MCP(PC 실행)의 차이를 알고, Google Antigravity App·IDE·CLI에 실제로 MCP 서버를 등록하고 호출하는 방법을 배웁니다.',
    readingTime: '8분',
    difficulty: '기초',
    goals: [
      '원격 MCP(Streamable HTTP)와 로컬 MCP(stdio)의 차이를 구분합니다.',
      'Antigravity App의 Customizations 화면 또는 mcp_config.json으로 MCP를 연결할 수 있습니다.',
      '연결이 안 될 때 확인하는 기본 점검 포인트를 익힙니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. MCP 연결 방식 2가지' },
      {
        type: 'comparison',
        left: {
          badge: '초보자 가장 간편',
          title: '원격 MCP (Remote · serverUrl)',
          highlight: true,
          items: [
            '카카오 PlayMCP나 클라우드 서비스가 제공하는 인터넷 주소(URL)만 입력해 바로 연결',
            '내 컴퓨터에 별도 프로그램을 깔지 않아도 되어 시작이 가장 쉬움',
            '참고: Antigravity는 최신 "Streamable HTTP" 방식(serverUrl 필드)을 지원합니다'
          ]
        },
        right: {
          badge: '내 PC 파일·DB 연동',
          title: '로컬 MCP (Local · stdio)',
          items: [
            '내 컴퓨터 안에서 Node.js(npx)나 Python(uvx)으로 MCP 서버를 직접 실행해 연결',
            '내 컴퓨터의 폴더, 로컬 SQLite DB, 비공개 오픈소스 MCP를 쓸 때 사용',
            'command, args, env(API 키 등) 항목을 설정 파일에 적어줌'
          ]
        }
      },
      { type: 'heading', level: 2, text: '2. 안티그래비티에서 MCP 연결하는 3가지 방법' },
      {
        type: 'diagram',
        caption: '안티그래비티에 MCP 서버를 등록하고 호출하는 전체 흐름',
        nodes: [
          { title: '1. 방식 선택', sub: '원격 URL vs 로컬 실행' },
          { title: '2. 서버 등록', sub: '앱 메뉴 또는 mcp_config.json' },
          { title: '3. 인증·권한 확인', sub: '로그인 또는 API Key 입력' },
          { title: '4. 채팅 호출', sub: '자연어로 외부 도구 바로 실행' }
        ]
      },
      {
        type: 'steps',
        items: [
          {
            title: '방법 1: Antigravity App 화면에서 클릭으로 추가하기 (가장 쉬움)',
            description:
              '왼쪽 사이드바에서 Customizations → Installed → MCP Servers로 이동한 뒤 "Add MCP Server (+)" 버튼을 눌러 목록에서 원하는 MCP를 검색해 Add를 클릭합니다. 관리 메뉴(⋮)에서 재시작(Restart)·비활성화(Disable)·삭제도 바로 가능합니다.'
          },
          {
            title: '방법 2: Antigravity IDE / CLI에서 스토어·명령어로 열기',
            description:
              'Antigravity IDE는 에이전트 패널 상단 "..." → MCP Servers에서 내장 스토어를 열 수 있고, Antigravity CLI에서는 프롬프트 창에 "/mcp"를 입력해 연결 상태를 한눈에 보고 새로고침할 수 있습니다.'
          },
          {
            title: '방법 3: 설정 파일(mcp_config.json)에 직접 붙여넣기',
            description:
              'PlayMCP나 GitHub에서 찾은 커스텀 MCP를 붙일 때는 설정 파일을 엽니다. 모든 프로젝트에서 공통으로 쓰려면 "~/.gemini/config/mcp_config.json"에, 현재 프로젝트에서만 쓰려면 "<프로젝트폴더>/.agents/mcp_config.json"에 아래 형식으로 추가합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 참고하는 mcp_config.json 예시' },
      {
        type: 'code',
        label: 'mcp_config.json 구조 (원격 MCP + 로컬 MCP 함께 예시)',
        code: `{
  "mcpServers": {
    "my-remote-mcp": {
      "serverUrl": "https://api.example.com/mcp/",
      "headers": {
        "Authorization": "Bearer YOUR_API_TOKEN"
      },
      "timeoutSeconds": 600
    },
    "my-local-sqlite": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sqlite", "./data/app.db"],
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}`
      },
      {
        type: 'checklist',
        title: 'MCP 연결이 안 될 때 확인하는 4가지',
        items: [
          '로컬 MCP(npx/uvx)를 쓸 때 내 컴퓨터에 Node.js 또는 Python이 정상 설치되어 있나요?',
          '원격 MCP 주소가 구형 SSE 전용 주소가 아닌 Streamable HTTP(serverUrl) 주소인가요?',
          '인증이 필요한 MCP라면 headers 토큰이나 env 속 API 키에 오타·공백이 없나요?',
          '설정 파일을 고친 뒤 Customizations > MCP Servers에서 Restart(재시작)를 눌렀나요?'
        ]
      }
    ]
  },
  {
    id: '38-mcp-app-dev-basics',
    number: '38',
    partId: 'part-5',
    title: 'MCP를 활용한 앱 개발 기초',
    summary:
      '남이 만든 MCP를 개발 도우미로 붙여 코딩 정확도를 높이는 방법과, 나만의 미니 MCP 서버를 직접 만들어 안티그래비티에 연결하는 기초를 익힙니다.',
    readingTime: '9분',
    difficulty: '기초',
    goals: [
      '앱 개발에서 MCP를 활용하는 두 가지 관점(개발 보조 도구 vs 나만의 MCP 서버 제작)을 구분합니다.',
      '최신 문서 MCP와 DB MCP가 왜 AI의 코딩 실수(환각)를 크게 줄여주는지 이해합니다.',
      '간단한 로컬 MCP 서버를 안티그래비티로 직접 만들어 연결해 봅니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 앱 개발에서 MCP를 쓰는 2가지 방식' },
      {
        type: 'cards',
        columns: 2,
        items: [
          {
            tag: '방식 A · 개발 중 도우미 (Build-time)',
            title: '최신 문서·DB·테스트 MCP를 연결해 개발하기',
            description:
              '내가 앱을 만드는 동안 안티그래비티가 Context7(최신 문서), Supabase(실제 DB 구조), Playwright(브라우저 검증) MCP를 참고하며 코딩합니다. 덕분에 AI가 옛날 문법이나 없는 컬럼 이름을 지어내는 실수가 확 줄어듭니다.'
          },
          {
            tag: '방식 B · 나만의 커스텀 MCP 만들기',
            title: '우리 회사·내 작업 전용 MCP 도구 직접 제작하기',
            description:
              'Node.js(TypeScript)나 Python(FastMCP)을 이용하면 초보자도 50줄 안팎의 코드로 나만의 MCP 서버를 만들 수 있습니다. 예를 들어 내 폴더의 학습 노트 검색, 사내 엑셀 단가표 조회 도구를 만들어 안티그래비티에 꽂아 쓸 수 있습니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '2. 실습: 나만의 "학습 메모 검색 MCP 서버" 만들어 연결하기' },
      {
        type: 'steps',
        items: [
          {
            title: '빈 폴더 만들기 ("my-notes-mcp")',
            description:
              '문서 폴더에 "my-notes-mcp" 폴더를 만들고 Antigravity에서 엽니다.'
          },
          {
            title: '아래 프롬프트로 미니 MCP 서버 생성 요청하기',
            description:
              '에이전트가 공식 MCP SDK(@modelcontextprotocol/sdk)를 설치하고, 메모를 저장·검색하는 2개의 Tool을 가진 가벼운 서버를 만들어 줍니다.'
          },
          {
            title: '프로젝트 .agents/mcp_config.json에 연결하기',
            description:
              '에이전트에게 ".agents/mcp_config.json 파일도 만들어서 방금 만든 MCP 서버가 이 프로젝트에 자동 연결되게 설정해줘"라고 시킵니다.'
          },
          {
            title: '실제로 호출해 보기',
            description:
              '새 대화를 열어 "방금 연결한 메모 MCP 도구 써서 내 학습 메모 1개 저장하고 다시 검색해줘"라고 말하면 AI가 직접 내 도구를 실행합니다!'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 쓰는 미니 MCP 서버 제작 프롬프트' },
      {
        type: 'code',
        label: '나만의 첫 MCP 서버 제작 프롬프트',
        code: `이 폴더에 Node.js + TypeScript(@modelcontextprotocol/sdk)를 이용해 초보자용 "나만의 학습 메모 MCP 서버"를 만들어줘.

기능 (Tools 2개):
1. save_note(title, content): 현재 폴더 안 notes.json 파일에 제목, 내용, 날짜를 저장
2. search_notes(keyword): notes.json에서 키워드가 들어간 메모 목록을 찾아 반환

추가 요청:
- stdio 방식으로 동작하게 만들고, npm run build 후 실행 가능한 진입점을 정리해줘.
- 이 프로젝트에서 바로 테스트할 수 있도록 .agents/mcp_config.json 설정 예시도 함께 만들어줘.`
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'MCP 도구 권한 안전 수칙 (읽기 vs 쓰기)',
        text: '외부 데이터를 "조회(Read)"하는 MCP 도구는 비교적 안전하지만, 실제로 파일을 삭제하거나, 메시지를 발송하거나, DB 데이터를 바꾸는 "쓰기(Write)" 도구를 연결할 때는 반드시 안티그래비티 설정의 Tool Execution Policy를 "request-review(실행 전 확인)"로 두어 사람이 한 번 검토하고 승인하는 습관을 들이세요.'
      }
    ]
  },
  {
    id: '39-mcp-app-dev-practice',
    number: '39',
    partId: 'part-5',
    title: 'MCP를 활용한 앱 제작 실무 (4가지 예시)',
    summary:
      '실제 서비스 개발에서 MCP 조합이 어떻게 시간을 단축하고 완성도를 높이는지, 4가지 실무 시나리오와 바로 쓰는 프롬프트를 통해 익힙니다.',
    readingTime: '10분',
    difficulty: '실전',
    goals: [
      'DB·최신 문서·국내 공공/금융·지도·결제 MCP를 조합한 4가지 실무 제작 패턴을 파악합니다.',
      '각 실무 예시의 프롬프트 구조를 내 아이디어에 맞게 응용할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '실무 예시 1. DB 스키마 + 최신 문서 MCP로 만드는 "고객·예약 관리(CRM) 웹앱"' },
      {
        type: 'paragraph',
        text: '실무에서 가장 효과가 큰 조합입니다. Supabase(또는 PostgreSQL) MCP로 실제 데이터베이스 테이블 구조를 읽게 하고, 최신 라이브러리 문서 MCP(Context7 등)를 함께 연결하면 컬럼 이름 오타나 구버전 문법 에러 없이 한 번에 동작하는 관리 화면을 뽑아낼 수 있습니다.'
      },
      {
        type: 'code',
        label: '실무 예시 1 프롬프트 (연결 MCP: Supabase MCP + 문서 MCP)',
        code: `연결된 Supabase MCP를 먼저 조회해서 현재 데이터베이스의 customers 테이블과 reservations 테이블 컬럼 구조를 정확히 파악해줘.
그다음 최신 React 문서를 참고해 아래 기능이 포함된 밝은 테마의 "고객 예약 관리 대시보드"를 만들어줘:
1. 오늘 예약 건수 / 신규 고객 수 요약 카드
2. 고객 이름·연락처 검색 및 예약 상태(대기/확정/취소) 필터링 테이블
3. 새 예약 등록 모달과 상태 변경 버튼
모든 타입 정의는 실제 DB 컬럼명과 100% 일치시켜줘.`
      },
      { type: 'heading', level: 2, text: '실무 예시 2. OpenDART + 경제통계 MCP로 만드는 "상장사·거시경제 리서치 대시보드"' },
      {
        type: 'paragraph',
        text: '국내 금융·통계 오픈소스 MCP(OpenDART 전자공시 MCP, 한국은행 ECOS / 국가통계포털 KOSIS MCP)를 안티그래비티에 연결하면, AI가 실제 공시 요약과 기준금리·물가 데이터를 검증한 뒤 나만의 투자·리서치 웹앱용 초기 데이터와 비교 차트를 정확히 구성해 줍니다.'
      },
      {
        type: 'code',
        label: '실무 예시 2 프롬프트 (연결 MCP: OpenDART MCP + ECOS/KOSIS 통계 MCP)',
        code: `연결된 OpenDART MCP와 경제통계 MCP를 이용해 관심 기업 3곳(예: 삼성전자, 네이버, 카카오)의 최근 주요 재무 지표와 기준금리 추이를 먼저 조회해줘.
조회한 실제 수치를 바탕으로 초보자도 읽기 쉬운 "기업·경제 한눈에 보기 웹 대시보드"를 React로 만들어줘:
1. 기업별 매출·영업이익 비교 막대 차트
2. 최근 주요 공시 요약 카드 3개 (출처·기준일 표기 필수)
3. 기준금리 변화와 기업 실적 비교 메모장 (localStorage 저장)
밝은 화이트 배경에 글자 크기는 최소 12px 이상으로 유지해줘.`
      },
      { type: 'heading', level: 2, text: '실무 예시 3. 카카오 PlayMCP로 만드는 "우리 동네 주말 나들이·일정 플래너"' },
      {
        type: 'paragraph',
        text: '카카오 PlayMCP의 카카오맵·한국관광공사 Tour·톡캘린더 같은 생활 밀착형 MCP를 연결하면, 실제 지역 장소 정보와 관광 코스를 조회해 맞춤형 주말 여행 일정 웹페이지를 만들고 내 캘린더 일정 연동 흐름까지 자연스럽게 이어갈 수 있습니다.'
      },
      {
        type: 'code',
        label: '실무 예시 3 프롬프트 (연결 MCP: PlayMCP 카카오맵 · Tour MCP)',
        code: `연결된 카카오맵 및 관광정보 MCP를 호출해서 "서울 성수동 반나절 산책 코스(카페 2곳, 전시/볼거리 1곳, 저녁 식사 1곳)" 후보를 실제로 검색해줘.
검색된 실제 장소 이름과 특징을 바탕으로 친구에게 링크로 바로 공유할 수 있는 단일 HTML "주말 나들이 일정표 웹페이지"를 만들어줘:
- 시간대별 타임라인 카드 (오전/오후/저녁)
- 각 장소별 한 줄 추천 이유와 방문 체크박스
- "일정 텍스트 한 번에 복사하기" 버튼 포함.`
      },
      { type: 'heading', level: 2, text: '실무 예시 4. 토스페이먼츠 MCP + 브라우저 MCP로 만드는 "결제 연동 & 자동 QA 테스트 스토어"' },
      {
        type: 'paragraph',
        text: '결제 기능은 버전이 조금만 달라져도 에러가 나기 쉽습니다. 토스페이먼츠 공식 MCP로 최신 결제 위젯 연동 가이드를 정확히 적용하고, 브라우저/Playwright MCP로 실제 장바구니 담기부터 테스트 결제 창 호출 직전까지 화면 깨짐이 없는지 자동 점검할 수 있습니다.'
      },
      {
        type: 'code',
        label: '실무 예시 4 프롬프트 (연결 MCP: 토스페이먼츠 MCP + 브라우저 테스트 MCP)',
        code: `토스페이먼츠 MCP에서 최신 결제위젯 연동 가이드를 먼저 확인한 뒤, 이 프로젝트에 디지털 전자책(PDF 3종)을 판매하는 테스트용 미니 스토어 화면을 만들어줘.
1. 반드시 토스페이먼츠 공식 테스트 클라이언트 키만 사용하고, 실결제가 일어나지 않도록 테스트 모드로 구성해줘.
2. 상품 선택 → 주문자 정보 입력 → 결제하기 버튼 클릭 시 결제위젯이 정상 렌더링되게 해줘.
3. 구현이 끝나면 브라우저 도구로 데스크톱(1280px)과 모바일(390px) 화면을 열어 버튼 잘림이나 콘솔 에러가 없는지 검증한 뒤 결과를 보고해줘.`
      },
      {
        type: 'checklist',
        title: 'MCP 실무 프로젝트 진행 시 마지막 체크리스트',
        items: [
          'MCP가 대신 조회해 준 외부 API 키나 결제 비밀 키는 프론트엔드 코드가 아닌 .env / 백엔드 환경 변수에 안전하게 보관했나요?',
          '외부 서비스(공공데이터, 카카오, 결제 등)의 무료 호출 한도와 이용약관을 확인했나요?',
          '초기 개발과 테스트 단계에서는 반드시 실결제·실운영 DB가 아닌 테스트 키·샌드박스 환경에서 검증했나요?'
        ]
      }
    ]
  }
];
