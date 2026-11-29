import { Lesson } from '../types/curriculum';

export const LESSONS_PART_3_PROJECTS: Lesson[] = [
  {
    id: '23-practice-webpage',
    number: '23',
    partId: 'part-3',
    title: '앱 제작 실전.1: 나만의 웹페이지 만들기',
    summary:
      '복잡한 빌드 도구 없이 순수 HTML과 CSS만으로 나를 소개하는 디지털 명함 & 링크트리 웹페이지를 안티그래비티로 완성합니다.',
    readingTime: '10분',
    difficulty: '입문',
    isEssential: true,
    goals: [
      '별도의 패키지 설치 없이 바로 열리는 정적 웹페이지 구조를 이해합니다.',
      '안티그래비티에게 프로필·SNS 링크·문의 버튼이 담긴 웹페이지를 제작 요청할 수 있습니다.',
      '만든 index.html 파일을 이후 GitHub Pages(35강)로 바로 공개할 준비를 마칩니다.'
    ],
    blocks: [
      {
        type: 'image',
        src: './images/part3-22-digital-namecard.jpg',
        alt: '1. 블로그·유튜브·메일 링크를 명함 한 장에 담고 싶어 하는 입문자, 2. AI 로봇과 함께 index.html 디지털 명함을 10분 만에 조립하는 장면, 3. 주소와 QR 하나로 공유하는 디지털 명함을 완성해 기뻐하는 3컷 웹툰',
        caption: '여러 곳에 흩어진 내 블로그, 유튜브, 포트폴리오와 연락처를 주소 하나에 모은 "나만의 디지털 명함"을 지금 바로 10분 만에 만들어 보세요!'
      },
      { type: 'heading', level: 2, text: '1. 실전 프로젝트 주제: 나만의 디지털 명함 & 링크 모음 페이지' },
      {
        type: 'paragraph',
        text: '첫 번째 실전 프로젝트는 인스타그램이나 명함에 주소 하나만 적어 공유할 수 있는 "나만의 링크트리(Link-in-Bio) & 자기소개 웹페이지"입니다. 서버나 Node.js 설치 없이 index.html과 style.css만으로 만들어서 어떤 컴퓨터에서나 1초 만에 열리고, 깃허브에 올리기도 가장 쉽습니다.'
      },
      {
        type: 'links',
        items: [
          {
            badge: '완성 샘플 디지털 명함',
            title: '크리에이터 요셉 디지털 명함 (실제 완성 예시)',
            description: 'https://creatorjosephkr.github.io/digital-namecard/',
            url: 'https://creatorjosephkr.github.io/digital-namecard/',
            buttonLabel: '샘플 디지털 명함 바로 열기',
            highlight: true
          }
        ]
      },
      {
        type: 'imageGrid',
        items: [
          {
            badge: '넓은 화면 (데스크톱 · 1280px)',
            src: './images/part3-22-namecard-desktop.png',
            alt: '크리에이터 요셉 디지털 명함 PC 넓은 화면 스크린샷',
            caption: '넓은 PC 화면에서 2열 링크 카드와 이메일 복사 영역이 깔끔하게 정돈된 모습 (클릭하면 크게 보기)',
            url: 'https://creatorjosephkr.github.io/digital-namecard/'
          },
          {
            badge: '좁은 화면 (모바일 · 390px)',
            src: './images/part3-22-namecard-mobile.png',
            alt: '크리에이터 요셉 디지털 명함 스마트폰 좁은 화면 스크린샷',
            caption: '스마트폰으로 명함 QR·주소를 열었을 때 1열 카드로 보기 좋게 바뀐 모바일 화면 (클릭하면 크게 보기)',
            url: 'https://creatorjosephkr.github.io/digital-namecard/'
          }
        ]
      },
      {
        type: 'cards',
        columns: 3,
        items: [
          {
            tag: '추천 기술',
            title: '순수 HTML + CSS (+ 가벼운 JS)',
            description: '패키지 설치(npm install)가 필요 없어 오류가 거의 없고 로딩이 매우 빠릅니다.'
          },
          {
            tag: '핵심 구성',
            title: '프로필 · 소개 · 링크 카드',
            description: '원형 프로필 영역, 한 줄 소개, 블로그·유튜브·이메일 연결 버튼으로 구성합니다.'
          },
          {
            tag: '공개 방법',
            title: 'GitHub Pages 무료 호스팅',
            description: 'Part 4(35강)에서 배울 GitHub Pages에 올리면 평생 무료 주소로 쓸 수 있습니다.'
          }
        ]
      },
      {
        type: 'diagram',
        caption: '나만의 디지털 명함 웹페이지 제작·공개 흐름',
        nodes: [
          { title: '1. 기획 요청', sub: '프로필·링크 목록 정리' },
          { title: '2. 파일 생성', sub: 'index.html · style.css 작성' },
          { title: '3. 반응형 점검', sub: 'PC·모바일 화면 확인' },
          { title: '4. 무료 공개', sub: '35강 GitHub Pages 게시' }
        ]
      },
      { type: 'heading', level: 2, text: '2. 안티그래비티로 5단계 따라하기' },
      {
        type: 'steps',
        items: [
          {
            title: '새 폴더 만들기 ("my-profile-page")',
            description:
              '문서 폴더 등에 영문 이름의 빈 폴더 "my-profile-page"를 만들고 Antigravity에서 Projects로 엽니다.'
          },
          {
            title: '아래 프롬프트 붙여넣기',
            description:
              '원하는 닉네임, 직업/관심사, 넣고 싶은 링크 3~4개만 내 정보로 바꿔 안티그래비티 채팅창에 전송합니다.'
          },
          {
            title: '생성된 index.html 열어 확인하기',
            description:
              '에이전트가 index.html과 style.css를 만들면, 에이전트에게 "로컬 브라우저로 띄워줘"라고 하거나 폴더 안 index.html 파일을 더블클릭해 열어봅니다.'
          },
          {
            title: '마음에 들 때까지 대화로 다듬기',
            description:
              '"배경색을 따뜻한 베이지 톤으로 바꿔줘", "이메일 버튼 누르면 주소가 클립보드에 복사되면서 알림창이 뜨게 해줘"처럼 1~2번 수정 요청을 해봅니다.'
          },
          {
            title: '모바일 화면 크기 확인하기',
            description:
              '브라우저 창 폭을 좁혀 스마트폰에서도 버튼과 글자가 잘리지 않고 깔끔하게 세로 정렬되는지 확인합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 쓰는 안티그래비티 프롬프트' },
      {
        type: 'code',
        label: '실전.1 나만의 웹페이지 제작 프롬프트',
        code: `이 폴더에 별도 설치 없이 바로 열리는 순수 HTML + CSS + JavaScript 기반의 "나만의 디지털 명함 & 링크 모음 웹페이지(index.html)"를 만들어줘.

포함할 내용:
- 이름/닉네임: [예: 홍길동 / 바이브 크리에이터]
- 한 줄 소개: [예: AI와 함께 작은 웹 도구를 만드는 직장인입니다]
- 주요 링크 카드 4개: [블로그, 유튜브, 포트폴리오, 이메일]
- 연락하기 섹션: 내 이메일 주소를 한 번 클릭하면 클립보드에 복사되고 "이메일 주소가 복사되었습니다!" 안내가 뜨게 해줘.

디자인 조건:
- 밝고 깔끔한 라이트 테마(화이트 카드 + 부드러운 블루 포인트)
- 최소 글자 크기 14px 이상, 모바일(390px)과 PC(1200px) 모두에서 가운데 정렬된 반응형 레이아웃
- 외부 이미지 파일이 없어도 예쁘게 보이도록 깔끔한 아바타 이니셜 원형 배지를 만들어줘.`
      },
      {
        type: 'checklist',
        title: '완성 후 점검 체크리스트',
        items: [
          '파일 이름이 소문자 index.html로 저장되어 있나요?',
          '각 링크 버튼을 눌렀을 때 새 탭으로 정상 이동하나요?',
          '이메일 복사 버튼을 누르면 복사와 안내 문구가 잘 뜨나요?',
          '스마트폰 화면 너비(390px)로 줄였을 때 글자가 겹치거나 가로 스크롤이 생기지 않나요?'
        ]
      }
    ]
  },
  {
    id: '24-practice-instagram-portfolio',
    number: '24',
    partId: 'part-3',
    title: '앱 제작 실전.2: 인스타그램 포트폴리오 만들기',
    summary:
      '내 인스타그램 주소와 단 한 줄의 프롬프트만으로 사진·브랜드 스토리·움직임이 살아 있는 다이나믹한 개인 포트폴리오 웹페이지를 만들어 봅니다.',
    readingTime: '10분',
    difficulty: '입문',
    isEssential: true,
    goals: [
      '실제 인스타그램 계정을 바탕으로 완성된 라이브 포트폴리오 웹페이지 사례를 직접 비교해 봅니다.',
      '단 한 줄의 핵심 프롬프트로 내 콘텐츠 분위기에 맞는 다이나믹한 포트폴리오를 생성할 수 있습니다.',
      '완성한 포트폴리오를 Part 4(35강 GitHub Pages)로 무료 공개하고 SNS 프로필 링크에 연결할 수 있습니다.'
    ],
    blocks: [
      {
        type: 'image',
        src: './images/part3-23-instagram-portfolio.jpg',
        alt: '1. 스마트폰 속 인스타그램 피드를 보며 포트폴리오로 바꿀 수 있을지 궁금해하는 입문자, 2. 주소와 프롬프트 한 줄을 입력하자 AI 로봇이 생동감 있는 레이아웃을 조립하는 장면, 3. 다이나믹한 포트폴리오 웹사이트를 완성해 환호하는 3컷 웹툰',
        caption: '이미 내 인스타그램에 쌓아 둔 사진과 이야기만 있으면 충분합니다. 주소와 한 줄 프롬프트로 나만의 다이나믹한 포트폴리오 웹사이트를 만들어 보세요!'
      },
      { type: 'heading', level: 2, text: '1. 원본 인스타그램 vs 바이브 코딩으로 완성된 포트폴리오 비교하기' },
      {
        type: 'paragraph',
        text: '23강에서 정적 명함 웹페이지를 만들어 봤다면, 이번에는 실제 운영 중인 인스타그램 계정의 감성과 사진을 그대로 녹여낸 "다이나믹 포트폴리오 웹페이지"를 만들어 봅시다. 아래 두 링크를 차례로 열어보면 평범한 SNS 피드가 어떻게 인터랙티브한 포트폴리오 사이트로 변신하는지 한눈에 확인할 수 있습니다.'
      },
      {
        type: 'links',
        items: [
          {
            badge: '원본 콘텐츠',
            title: '크리에이터 요셉 인스타그램',
            description: 'https://www.instagram.com/creatorjoseph/',
            url: 'https://www.instagram.com/creatorjoseph/',
            buttonLabel: '인스타그램 원본 보기'
          },
          {
            badge: '바이브 코딩 완성 결과물',
            title: '크리에이터 요셉 다이내믹 포트폴리오',
            description: 'https://creatorjosephkr.github.io/portfolio/',
            url: 'https://creatorjosephkr.github.io/portfolio/',
            buttonLabel: '완성된 포트폴리오 바로 열기',
            highlight: true
          }
        ]
      },
      {
        type: 'imageGrid',
        items: [
          {
            badge: '넓은 화면 (데스크톱 · 1280px)',
            src: './images/part3-23-portfolio-desktop.png',
            alt: '크리에이터 요셉 인스타그램 포트폴리오 PC 넓은 화면 스크린샷',
            caption: '넓은 PC 화면에서 벤토 그리드와 아카이브 카드가 시원하게 펼쳐지는 모습 (클릭하면 크게 보기)',
            url: 'https://creatorjosephkr.github.io/portfolio/'
          },
          {
            badge: '좁은 화면 (모바일 · 390px)',
            src: './images/part3-23-portfolio-mobile.png',
            alt: '크리에이터 요셉 인스타그램 포트폴리오 스마트폰 좁은 화면 스크린샷',
            caption: '스마트폰 좁은 화면에 맞춰 세로로 알맞게 정렬된 반응형 레이아웃 (클릭하면 크게 보기)',
            url: 'https://creatorjosephkr.github.io/portfolio/'
          }
        ]
      },
      {
        type: 'diagram',
        caption: '인스타그램 계정 하나로 포트폴리오 웹사이트를 완성하는 4단계 흐름',
        nodes: [
          { title: '1. 인스타 주소 준비', sub: '내 인스타그램 URL 복사' },
          { title: '2. 한 줄 프롬프트', sub: '주소 + 다이나믹 포트폴리오 요청' },
          { title: '3. 모션·카드 다듬기', sub: '스크롤 효과·갤러리·연락처 보완' },
          { title: '4. GitHub Pages 공개', sub: '35강 방법으로 인스타 프로필 등록' }
        ]
      },
      { type: 'heading', level: 2, text: '2. 실제로 사용한 핵심 프롬프트 & 따라하기' },
      {
        type: 'paragraph',
        text: '거창하고 긴 명세서 없이 아래처럼 내 인스타그램 주소와 원하는 결과물을 한 줄로 직관적으로 적어 주는 것만으로도 놀라운 첫 뼈대가 만들어집니다.'
      },
      {
        type: 'code',
        label: '실전.2 핵심 프롬프트 양식 (괄호 부분만 내 주소로 바꿔 쓰세요)',
        code: `[인스타그램주소] 나의 인스타그램을 이용해서 다이나믹한 포트폴리오 웹페이지를 만들어 줘.`
      },
      {
        type: 'code',
        label: '실제 예시 프롬프트 (크리에이터 요셉 사례)',
        code: `https://www.instagram.com/creatorjoseph/ 나의 인스타그램을 이용해서 다이나믹한 포트폴리오 웹페이지를 만들어 줘.`
      },
      {
        type: 'steps',
        items: [
          {
            title: '1단계: 빈 프로젝트 폴더 만들고 안티그래비티에서 열기',
            description:
              '문서 폴더 등에 "my-instagram-portfolio" 폴더를 만들고 Antigravity에서 엽니다. 별도 백엔드 없이 index.html(또는 Vite + React) 구조로 가볍게 시작하면 GitHub Pages로 바로 공개하기 좋습니다.'
          },
          {
            title: '2단계: 내 인스타그램 주소와 함께 한 줄 프롬프트 입력하기',
            description:
              '위 프롬프트의 `[인스타그램주소]` 자리에 내 인스타그램 링크(예: https://www.instagram.com/내아이디/)를 넣고 전송합니다. AI가 브랜드 분위기, 대표 카테고리, 동적인 카드 전환과 스크롤 모션을 설계해 페이지를 만들어 줍니다.'
          },
          {
            title: '3단계: 대화로 내 작업물 사진·링크·모션 디테일 채우기',
            description:
              '첫 화면이 열리면 "대표 사진 6장을 클릭하면 크게 열리는 갤러리로 만들어줘", "스크롤할 때 섹션이 부드럽게 떠오르게 해줘", "맨 아래에 협업 문의 이메일과 인스타그램 바로가기 버튼을 추가해줘"처럼 대화로 살을 붙입니다.'
          },
          {
            title: '4단계: GitHub Pages로 올리고 내 인스타 프로필 링크에 달기',
            description:
              '완성된 페이지를 Part 4(35강 GitHub Pages)에 따라 공개한 뒤, 발급된 `https://내아이디.github.io/portfolio/` 주소를 내 인스타그램 "프로필 편집 → 링크"에 등록하면 완성입니다!'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '꿀팁: 인스타그램 로그인 화면 때문에 AI가 게시물을 다 못 읽는다면?',
        text: '인스타그램은 비로그인 접속이나 잦은 요청을 막는 경우가 있어 AI가 주소만으로 모든 사진과 글귀를 100% 읽어오지 못할 수도 있습니다. 이때는 당황하지 말고 ① 내 인스타그램 프로필 화면 캡처 이미지, ② 프로필 소개글(바이오) 복사본, ③ 대표 사진 파일 몇 장을 폴더에 넣거나 안티그래비티 채팅창에 그대로 드래그해 올린 뒤 위 프롬프트를 함께 보내 보세요. 훨씬 정확하고 풍성한 포트폴리오를 만들어 줍니다!'
      },
      {
        type: 'callout',
        variant: 'mission',
        title: '오늘의 실습 미션 — 내 SNS를 살아 움직이는 포트폴리오로 바꾸기',
        text: '먼저 https://creatorjosephkr.github.io/portfolio/ 를 열어 화면 구성과 움직임을 살펴본 뒤, 내 인스타그램(또는 블로그·유튜브·포트폴리오) 주소로 나만의 다이나믹 포트폴리오 첫 버전을 생성해 보세요. 화면을 캡처해 피드백을 주면서 컬러와 타이포그래피를 2~3번 다듬으면 그대로 현업 소개 페이지로 활용할 수 있습니다.'
      },
      {
        type: 'checklist',
        title: '인스타그램 포트폴리오 완성 점검표',
        items: [
          '완성된 포트폴리오 샘플(creatorjosephkr.github.io/portfolio)의 동적 구성과 카드 배치를 살펴보았나요?',
          '내 인스타그램 주소(또는 프로필 캡처·대표 사진)를 넣고 다이나믹한 포트폴리오 페이지를 생성했나요?',
          '원본 인스타그램으로 돌아가는 링크, 연락처, 대표 프로젝트/사진 모달 등 방문자가 누를 버튼이 잘 동작하나요?',
          '모바일(390px) 화면에서도 이미지와 텍스트가 답답하지 않고 자연스럽게 움직이나요?'
        ]
      }
    ]
  },
  {
    id: '25-practice-webapp',
    number: '25',
    partId: 'part-3',
    title: '앱 제작 실전.3: 웹앱 (Web App) 만들기',
    summary:
      '단순 읽기 페이지를 넘어 사용자가 데이터를 입력·필터링·저장할 수 있는 진짜 웹 애플리케이션(스마트 가계부)을 만듭니다.',
    readingTime: '12분',
    difficulty: '기초',
    isEssential: true,
    goals: [
      '정적 웹페이지와 상태가 변하는 웹앱(Web App)의 차이를 이해합니다.',
      'React + TypeScript + localStorage 조합으로 새로고침해도 유지되는 가계부 웹앱을 제작합니다.',
      '실사용 중 원하는 통계나 내보내기 기능을 추가로 붙이는 감각을 익힙니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 웹페이지 vs 웹앱, 무엇이 다를까요?' },
      {
        type: 'comparison',
        left: {
          badge: '실전.1 형태',
          title: '정적 웹페이지 (읽기 중심)',
          items: [
            '주로 정보를 보여주고 링크를 눌러 이동하는 목적',
            '방문자마다 화면에 새로운 데이터를 입력해 저장할 일이 적음',
            'HTML + CSS만으로도 충분히 제작 가능'
          ]
        },
        right: {
          badge: '실전.3 형태',
          title: '웹앱 (상호작용·데이터 관리)',
          highlight: true,
          items: [
            '사용자가 입력창에 값을 넣고, 버튼을 눌러 계산·필터·삭제를 수행',
            '입력한 기록이 브라우저(localStorage)나 데이터베이스에 계속 남아있음',
            'React 같은 프레임워크를 쓰면 복잡한 화면 상태 변화를 깔끔하게 처리 가능'
          ]
        }
      },
      { type: 'heading', level: 2, text: '2. 실전 프로젝트 주제: 나만의 스마트 월간 가계부 웹앱' },
      {
        type: 'diagram',
        caption: '데이터가 저장되는 가계부 웹앱 동작 구조',
        nodes: [
          { title: '1. 지출 입력', sub: '금액·분류·메모 작성' },
          { title: '2. 상태 계산', sub: 'React가 합계·필터 즉시 갱신' },
          { title: '3. 자동 저장', sub: '브라우저 localStorage 보관' },
          { title: '4. 유지 확인', sub: '새로고침해도 내역 그대로!' }
        ]
      },
      {
        type: 'steps',
        items: [
          {
            title: '프로젝트 폴더 열기 ("my-budget-webapp")',
            description:
              '새 폴더 "my-budget-webapp"를 만들어 Antigravity에서 엽니다. (Node.js가 설치되어 있어야 합니다.)'
          },
          {
            title: '가계부 웹앱 프롬프트 실행하기',
            description:
              '아래 프롬프트를 입력하면 에이전트가 Vite + React + TypeScript 프로젝트를 세팅하고 필요한 패키지를 설치합니다.'
          },
          {
            title: '개발 서버 실행 승인 및 localhost 접속',
            description:
              '에이전트가 "npm install"과 "npm run dev" 실행 승인을 요청하면 확인 후 승인하고, 안내된 http://localhost:5173 주소를 엽니다.'
          },
          {
            title: '실제로 지출 3건 입력하고 새로고침 테스트하기',
            description:
              '식비·교통·쇼핑 내역을 몇 개 입력한 뒤 브라우저 새로고침(F5 / Cmd+R)을 눌러 데이터가 사라지지 않고 그대로 유지되는지 꼭 확인합니다.'
          },
          {
            title: '후속 프롬프트로 기능 업그레이드하기',
            description:
              '"이번 달 목표 예산 초과 시 빨간색 경고 배지를 띄워줘" 또는 "엑셀에서 열 수 있게 CSV 파일 다운로드 버튼 추가해줘"를 요청해 보세요.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 쓰는 안티그래비티 프롬프트' },
      {
        type: 'code',
        label: '실전.3 가계부 웹앱 제작 프롬프트',
        code: `이 폴더에 Vite + React + TypeScript로 동작하는 "나만의 월간 가계부 웹앱"을 만들어줘.

핵심 기능:
1. 상단 요약 카드: 이번 달 목표 예산 설정, 총 지출 금액, 남은 예산과 진행률 막대 바 표시
2. 지출 입력 폼: 날짜, 항목명, 금액(원), 카테고리(식비/교통/쇼핑/고정비/기타) 입력 후 추가
3. 내역 목록 & 필터: 카테고리별 필터 버튼, 월 선택, 항목 삭제 기능
4. 데이터 저장: 브라우저 localStorage에 자동 저장되어 새로고침해도 기록이 유지되게 해줘.
5. 카테고리별 지출 합계를 한눈에 보는 간단한 가로 막대 차트도 넣어줘.

디자인 및 검증:
- 밝은 화이트/그레이 배경 테마, 최소 글자 크기 12px 이상
- 금액은 1,000단위 쉼표(원) 표시
- 완성 후 개발 서버를 실행해 접속 주소를 알려줘.`
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '백엔드 없이도 충분히 쓸 수 있을까요?',
        text: '혼자 쓰는 가계부는 localStorage만으로도 아주 빠르고 무료로 배포(Vercel / GitHub Pages)할 수 있습니다. 만약 집 PC와 스마트폰에서 데이터를 동기화하고 싶다면 9강·12강에서 배운 Supabase나 Firebase를 연결해 달라고 요청하면 됩니다.'
      }
    ]
  },
  {
    id: '26-practice-pwa',
    number: '26',
    partId: 'part-3',
    title: '앱 제작 실전.4: PWA (프로그레시브 웹앱) 만들기',
    summary:
      '앱스토어 심사나 $99 개발자 비용 없이, 내 스마트폰 홈 화면에 앱 아이콘처럼 설치해 오프라인에서도 실행하는 PWA를 만들어 봅니다.',
    readingTime: '11분',
    difficulty: '기초',
    goals: [
      'PWA가 일반 웹앱에 어떤 3가지 요소(매니페스트, 아이콘, 서비스 워커)를 더해 만들어지는지 이해합니다.',
      '안티그래비티로 설치 가능한 "일일 물 마시기 & 습관 트래커 PWA"를 완성합니다.',
      '아이폰(Safari)과 안드로이드(Chrome)에서 실제로 홈 화면에 설치하는 법을 익힙니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. PWA(Progressive Web App)를 만드는 3가지 핵심 부품' },
      {
        type: 'table',
        headers: ['필수 요소', '역할', '사람으로 비유하면'],
        rows: [
          ['웹 매니페스트 (manifest.webmanifest)', '앱 이름, 시작 주소, 배경색, 전체화면 모드(standalone) 정의', '앱의 신분증 & 명찰'],
          ['앱 아이콘 (192×192, 512×512 PNG)', '스마트폰 홈 화면과 실행 스플래시 화면에 표시될 아이콘', '앱의 얼굴 이미지'],
          ['서비스 워커 (Service Worker)', '화면 파일들을 기기에 저장(캐시)해 인터넷이 끊겨도 열리게 함', '오프라인용 비상 배낭']
        ]
      },
      { type: 'heading', level: 2, text: '2. 실전 프로젝트 주제: 물 마시기 & 일일 습관 트래커 PWA' },
      {
        type: 'steps',
        items: [
          {
            title: '프로젝트 폴더 열기 ("my-habit-pwa")',
            description:
              '새 폴더 "my-habit-pwa"를 만들고 Antigravity에서 엽니다.'
          },
          {
            title: 'PWA 설정이 포함된 프롬프트 실행하기',
            description:
              '아래 프롬프트를 보내면 에이전트가 Vite + React 프로젝트에 "vite-plugin-pwa" 설정과 SVG/PNG 아이콘, 매니페스트, 서비스 워커까지 자동으로 구성합니다.'
          },
          {
            title: '빌드 후 Preview 모드로 PWA 동작 확인하기',
            description:
              'PWA 서비스 워커는 보통 "npm run build" 후 "npm run preview" 상태에서 가장 정확히 동작합니다. 에이전트에게 "프로덕션 빌드 후 프리뷰 서버로 띄워줘"라고 요청하세요.'
          },
          {
            title: '브라우저 개발자 도구에서 설치 가능 여부 점검',
            description:
              '크롬 주소창 오른쪽에 "앱 설치(모니터+화살표)" 아이콘이 뜨거나, F12 > Application > Manifest 메뉴에서 에러가 없으면 성공입니다!'
          },
          {
            title: 'HTTPS로 배포 후 내 스마트폰 홈 화면에 설치하기',
            description:
              'Vercel이나 GitHub Pages(35강)에 올린 뒤 폰으로 접속합니다. 안드로이드 Chrome은 "앱 설치", 아이폰 Safari는 하단 공유 버튼 → "홈 화면에 추가"를 누르면 진짜 앱처럼 주소창 없이 열립니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 쓰는 안티그래비티 프롬프트' },
      {
        type: 'code',
        label: '실전.4 PWA 습관 트래커 제작 프롬프트',
        code: `이 폴더에 스마트폰 홈 화면에 설치할 수 있는 PWA(Progressive Web App) 형태의 "물 마시기 & 일일 습관 트래커" 웹앱을 만들어줘.

기술 및 PWA 필수 조건:
1. Vite + React + TypeScript + vite-plugin-pwa를 사용해줘.
2. manifest 설정(앱 이름: 오늘습관, display: standalone, 밝은 테마 색상 #ffffff / #2563eb)과 192x192, 512x512 앱 아이콘 이미지를 실제로 생성해서 연결해줘.
3. 오프라인에서도 마지막 상태가 열리도록 Service Worker 캐싱을 설정해줘.

앱 기능:
- 물 마시기 버튼(+250ml)을 누르면 오늘 목표(2,000ml) 대비 달성률이 올라가고 컵 그림이 채워지게 해줘.
- 내가 정한 데일리 습관 3~5개를 체크하고 오늘 달성률을 볼 수 있게 해줘.
- 날짜별로 기록을 localStorage에 저장하고, 상단에 모바일 설치 안내 배너("홈 화면에 앱처럼 추가하는 방법")도 닫기 버튼과 함께 넣어줘.

디자인:
- 밝은 화이트/민트/블루 라이트 테마, 모든 글자 12px 이상, 스마트폰 한 손 조작에 편한 큰 터치 버튼.`
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'PWA가 설치 버튼이 안 뜰 때 가장 흔한 이유',
        text: 'PWA는 보안상 반드시 "localhost" 또는 "https://" 주소에서만 작동합니다. 일반 http://IP주소 로 접속하면 설치 기능이 막히므로, 스마트폰에서 테스트할 때는 꼭 GitHub Pages나 Vercel 같은 HTTPS 주소로 배포한 뒤 열어보세요.'
      }
    ]
  },
  {
    id: '27-practice-desktop',
    number: '27',
    partId: 'part-3',
    title: '앱 제작 실전.5: 데스크톱 앱 (Desktop) 만들기',
    summary:
      '웹 기술(React)에 Electron을 결합해 macOS와 Windows에서 독립 창으로 열리고 내 컴퓨터 폴더에 직접 파일을 저장하는 데스크톱 앱을 만듭니다.',
    readingTime: '12분',
    difficulty: '실전',
    goals: [
      'Electron 데스크톱 앱이 Main(컴퓨터 제어)과 Renderer(화면)로 나뉘는 구조를 이해합니다.',
      '안티그래비티로 내 컴퓨터 폴더에 실제 .md 파일을 저장하고 불러오는 메모장 앱을 만듭니다.',
      '개발 실행부터 .dmg / .exe 설치 파일 패키징 흐름까지 파악합니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 웹앱과 다른 데스크톱 앱만의 강력한 무기' },
      {
        type: 'paragraph',
        text: '웹앱은 보안 때문에 내 컴퓨터의 "문서" 폴더 파일을 마음대로 읽고 덮어쓸 수 없습니다. 반면 Electron으로 만든 데스크톱 앱은 내 PC의 파일 시스템에 직접 접근할 수 있어, 브라우저가 닫혀도 내 하드디스크에 직접 문서가 저장되는 진짜 PC 프로그램을 만들 수 있습니다.'
      },
      {
        type: 'diagram',
        caption: '초보자도 알아두면 좋은 Electron 앱의 3단 구조',
        nodes: [
          { title: 'Renderer (React 화면)', sub: '버튼·목록·메모 편집창' },
          { title: 'Preload (안전 다리)', sub: '허용된 기능만 안전하게 연결' },
          { title: 'Main (Node.js 엔진)', sub: '실제 PC 폴더에 .md 파일 저장' }
        ]
      },
      { type: 'heading', level: 2, text: '2. 실전 프로젝트 주제: 내 폴더에 바로 저장되는 마크다운 메모장' },
      {
        type: 'steps',
        items: [
          {
            title: '프로젝트 폴더 열기 ("my-desktop-notes")',
            description:
              '새 폴더 "my-desktop-notes"를 만들어 Antigravity에서 엽니다.'
          },
          {
            title: 'Electron + React 메모장 프롬프트 입력',
            description:
              '아래 프롬프트를 실행하면 에이전트가 Electron, Vite, React 구조와 안전한 Preload 통신(IPC)까지 자동으로 연결해 줍니다.'
          },
          {
            title: '데스크톱 앱 창 직접 띄워보기',
            description:
              '에이전트가 실행한 개발 명령어(예: npm run dev)가 성공하면 크롬 브라우저가 아니라 Mac/Windows의 독립된 프로그램 창이 새로 뜹니다!'
          },
          {
            title: '실제 파일 저장 확인하기',
            description:
              '앱에서 "새 메모"를 적고 저장 버튼을 누른 뒤, 내 컴퓨터의 문서/VibeNotes 폴더(또는 지정한 폴더)에 실제 .md 파일이 생겼는지 Finder/탐색기에서 확인해 보세요.'
          },
          {
            title: '(심화) 설치 파일(.dmg / .exe)로 굽기 맛보기',
            description:
              '앱이 만족스럽게 작동하면 "electron-builder 설정을 추가해서 내 OS용 설치 파일로 빌드하는 방법 알려줘"라고 요청해 볼 수 있습니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 쓰는 안티그래비티 프롬프트' },
      {
        type: 'code',
        label: '실전.5 Electron 데스크톱 메모장 제작 프롬프트',
        code: `이 폴더에 Electron + Vite + React + TypeScript 기반의 "내 컴퓨터 폴더 저장 마크다운 메모장" 데스크톱 앱을 만들어줘.

기능 요구사항:
1. 왼쪽 사이드바: 사용자가 선택한 로컬 폴더(기본값: 문서/VibeNotes 자동 생성) 안의 .md 파일 목록 표시 및 "폴더 변경", "새 메모" 버튼 제공
2. 가운데/오른쪽 영역: 제목과 본문을 적는 깔끔한 에디터 + 마크다운 미리보기 전환 토글
3. 실제 파일 저장: "저장(Cmd/Ctrl+S)"을 누르면 브라우저 저장소가 아니라 실제 내 컴퓨터 폴더에 .md 파일로 생성·수정되고, 삭제 버튼도 동작하게 해줘.
4. 보안 구조: contextIsolation을 켜고 preload.ts(contextBridge)를 통해 안전하게 파일 읽기/쓰기만 노출해줘.

디자인 및 실행:
- 밝은 화이트/슬레이트 라이트 테마, 최소 글자 크기 12px 이상
- package.json에 "npm run dev"로 앱 창을 바로 띄울 수 있는 스크립트를 넣고 실행 확인까지 해줘.`
      },
      {
        type: 'callout',
        variant: 'info',
        title: '다른 사람에게 배포할 때는 인증서가 필요해요',
        text: '내 컴퓨터에서 직접 실행해 쓰는 것은 무료지만, 다른 사람에게 .dmg(Mac)나 .exe(Windows) 파일을 나눠줄 때 보안 경고창을 없애려면 41강에서 배울 Apple Developer / Microsoft 코드 서명 인증서가 필요합니다.'
      }
    ]
  },
  {
    id: '28-practice-native',
    number: '28',
    partId: 'part-3',
    title: '앱 제작 실전.6: 네이티브 앱 (Native) 만들기',
    summary:
      '애플의 SwiftUI(iOS)와 구글의 Kotlin(Android)으로 스마트폰 제조사의 공식 디자인과 속도를 그대로 살린 네이티브 앱을 만드는 방법을 익힙니다.',
    readingTime: '11분',
    difficulty: '실전',
    goals: [
      '네이티브 앱 개발 시 웹 브라우저 대신 Xcode(Mac) 또는 Android Studio가 왜 필요한지 이해합니다.',
      '안티그래비티로 코드를 작성·수정하고 Xcode/Android Studio 시뮬레이터에서 바로 실행하는 협업 루틴을 익힙니다.',
      'iOS SwiftUI 기반의 "오늘의 기분 & 3줄 감사 일기" 네이티브 앱을 만들어 봅니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 네이티브 앱 개발 준비물 (iOS vs Android)' },
      {
        type: 'table',
        headers: ['구분', '아이폰(iOS) 네이티브', '안드로이드(Android) 네이티브'],
        rows: [
          ['필수 컴퓨터', 'Mac 컴퓨터 필수 (macOS)', 'Windows · Mac · Linux 모두 가능'],
          ['공식 개발 프로그램', 'Xcode (Mac App Store 무료 설치)', 'Android Studio (무료 설치)'],
          ['사용 언어 & UI', 'Swift + SwiftUI', 'Kotlin + Jetpack Compose'],
          ['실행 테스트 방법', 'Xcode 내장 iPhone 시뮬레이터 (Cmd + R)', 'Android 에뮬레이터 또는 USB 폰 연결']
        ]
      },
      { type: 'heading', level: 2, text: '2. 안티그래비티 + Xcode(또는 Android Studio) 협업 흐름' },
      {
        type: 'diagram',
        caption: '네이티브 앱은 "코드 작성(Antigravity)"과 "화면 실행(Xcode/Android Studio)"을 나란히 두고 진행합니다',
        nodes: [
          { title: '1. 빈 앱 프로젝트 생성', sub: 'Xcode에서 SwiftUI App 생성' },
          { title: '2. 폴더를 Antigravity로 열기', sub: '동일한 프로젝트 폴더 지정' },
          { title: '3. 프롬프트로 화면·기능 작성', sub: 'Antigravity가 .swift 파일 수정' },
          { title: '4. Xcode에서 Cmd + R 실행', sub: 'iPhone 시뮬레이터 즉시 확인' }
        ]
      },
      { type: 'heading', level: 2, text: '3. 실전 프로젝트 주제: 오늘의 기분 & 3줄 감사 일기 앱' },
      {
        type: 'steps',
        items: [
          {
            title: '공식 IDE로 기본 뼈대 프로젝트 먼저 만들기',
            description:
              'Mac 사용자라면 Xcode를 열어 "Create New Project → iOS App(Interface: SwiftUI)"로 MoodDiary 프로젝트를 만듭니다. (윈도우 사용자라면 Android Studio에서 Empty Activity(Kotlin Compose)로 생성하세요.)'
          },
          {
            title: '방금 만든 프로젝트 폴더를 Antigravity에서 열기',
            description:
              '안티그래비티 Projects에서 Xcode/Android Studio가 만들어준 프로젝트 폴더를 열어줍니다. (안티그래비티 IDE 확장으로 Xcode/Android Studio와 함께 쓸 수도 있습니다.)'
          },
          {
            title: '아래 프롬프트로 화면과 저장 기능 구현하기',
            description:
              '기분 이모지 선택, 3줄 감사 일기 입력, 기기 내부 저장(SwiftData/UserDefaults)을 한 번에 작성해 달라고 요청합니다.'
          },
          {
            title: 'Xcode에서 재생 버튼(Cmd + R) 눌러 시뮬레이터 확인',
            description:
              '시뮬레이터 아이폰 화면에 앱이 뜹니다. 만약 빨간 빌드 에러가 나면 에러 문장을 복사해 안티그래비티에 붙여넣으면 바로 수정해 줍니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '4. 복사해서 쓰는 안티그래비티 프롬프트 (iOS SwiftUI 기준)' },
      {
        type: 'code',
        label: '실전.6 네이티브 감사 일기 앱 프롬프트 (Android는 SwiftUI를 Kotlin Compose로 바꿔 요청)',
        code: `이 Xcode iOS(SwiftUI) 프로젝트에 밝고 따뜻한 디자인의 "오늘의 기분 & 3줄 감사 일기" 네이티브 앱을 구현해줘.

요구사항:
1. 홈 화면: 오늘 날짜, 기분 이모지 5개(😊 😌 🤩 😴 🌧️) 중 선택 버튼, 감사한 일 3줄 입력 칸과 "오늘 기록 저장" 버튼
2. 기록 탭(TabView): 지난 날짜별 감사 일기 목록을 카드 형태로 보여주고, 기분별 필터링 및 스와이프 삭제 지원
3. 데이터 저장: 앱을 껐다 켜도 기록이 남도록 SwiftData 또는 AppStorage/파일 저장(Codable JSON)으로 안전하게 저장해줘.
4. 디자인: iOS 기본 라이트 모드에 맞춘 화이트/연한 크림·블루 카드 UI, 최소 폰트 크기 12pt 이상(Caption 이상)으로 읽기 쉽게 구성해줘.

주의:
- 기존 프로젝트의 빌드 설정과 Info.plist를 깨뜨리지 말고, 어떤 파일을 수정했는지 요약해줘.`
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Mac이 없는 Windows 사용자는 어떻게 하나요?',
        text: 'Windows PC에서는 iOS Xcode를 실행할 수 없으므로, Android Studio로 안드로이드 네이티브(Kotlin)를 실습하거나 바로 다음 강의인 "실전.7 크로스플랫폼 앱(Expo)"으로 넘어가시면 윈도우에서도 내 아이폰으로 앱을 실행해 볼 수 있습니다!'
      }
    ]
  },
  {
    id: '29-practice-crossplatform',
    number: '29',
    partId: 'part-3',
    title: '앱 제작 실전.7: 크로스플랫폼 앱 만들기',
    summary:
      '코드 한 번 작성으로 아이폰(iOS)과 안드로이드(Android)에서 동시에 돌아가는 "나만의 카페·맛집 스탬프북" 앱을 React Native(Expo)로 만들고 내 폰에서 QR코드로 바로 실행합니다.',
    readingTime: '12분',
    difficulty: '실전',
    goals: [
      'React Native(Expo)와 Flutter가 어떻게 한 코드로 iOS·Android를 동시에 지원하는지 이해합니다.',
      'Mac이 없어도 Expo Go 앱과 QR코드만으로 내 스마트폰 화면에 만든 앱을 즉시 띄워 봅니다.',
      '네이티브 스토어 빌드(EAS Build)로 이어지는 전체 흐름을 파악합니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 왜 초보자에게 크로스플랫폼(특히 Expo)이 인기일까요?' },
      {
        type: 'table',
        headers: ['대표 도구', '사용 언어', '초보자 장점', '추천 상황'],
        rows: [
          ['React Native + Expo (추천)', 'TypeScript / JavaScript (React 문법)', '앞에서 배운 React 지식 그대로 재사용 + 스마트폰 Expo Go 앱으로 QR 스캔 10초 만에 실행', '웹개발 경험을 모바일로 바로 확장하고 싶을 때'],
          ['Flutter', 'Dart', '구글 제작 프레임워크, 화려한 UI와 빠른 성능, 위젯 구성이 일관됨', '애니메이션이 많은 깔끔한 모바일 앱에 집중할 때']
        ]
      },
      { type: 'heading', level: 2, text: '2. 실전 프로젝트 주제: 나만의 카페·맛집 스탬프북 앱' },
      {
        type: 'steps',
        items: [
          {
            title: '내 스마트폰에 "Expo Go" 무료 앱 미리 설치하기',
            description:
              '아이폰 App Store 또는 안드로이드 Play Store에서 "Expo Go"를 검색해 설치해 둡니다. (PC와 스마트폰은 같은 와이파이에 연결하는 것이 좋습니다.)'
          },
          {
            title: '빈 폴더 열기 ("my-cafe-app")',
            description:
              '컴퓨터에 "my-cafe-app" 폴더를 만들고 Antigravity에서 엽니다.'
          },
          {
            title: '아래 Expo 프롬프트 실행 및 서버 시작',
            description:
              '에이전트가 Expo 프로젝트를 만들고 "npx expo start"를 실행하면 터미널에 커다란 QR코드가 나타납니다.'
          },
          {
            title: '내 스마트폰으로 QR코드 찍어 즉시 실행하기!',
            description:
              '안드로이드는 Expo Go 앱 안의 스캐너로, 아이폰은 기본 카메라 앱으로 QR코드를 비추면 방금 AI가 만든 모바일 앱이 내 스마트폰에서 진짜 앱처럼 열립니다!'
          },
          {
            title: '실시간 반영(Fast Refresh) 체험하기',
            description:
              '안티그래비티에게 "상단 제목 색상을 따뜻한 커피 브라운으로 바꿔줘"라고 시키면 스마트폰 화면이 1초 만에 자동으로 바뀝니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 쓰는 안티그래비티 프롬프트' },
      {
        type: 'code',
        label: '실전.7 크로스플랫폼 카페 스탬프북 프롬프트',
        code: `이 폴더에 React Native + Expo(TypeScript) 기반으로 아이폰과 안드로이드에서 동시에 동작하는 "나만의 카페·맛집 스탬프북" 모바일 앱을 만들어줘.

핵심 기능:
1. 방문 리스트 화면: 내가 다녀온 카페/맛집 이름, 지역, 별점(1~5점), 한 줄 메모, 방문 날짜를 카드로 표시
2. 스탬프/새 장소 추가 모달: 새 장소 등록 및 "재방문 +1 스탬프" 찍기 버튼
3. 검색 & 필터: 상단 검색창과 "재방문 의사 있음" 필터 토글
4. 기기 저장: AsyncStorage를 사용해 앱을 껐다 켜도 기록이 유지되게 해줘.

디자인 및 실행 조건:
- 밝은 크림 화이트 배경, 따뜻한 브라운/블루 포인트, 최소 글자 크기 12px 이상
- 모바일 노치/상태바 영역이 겹치지 않도록 SafeAreaView 적용
- 완성 후 내가 스마트폰 Expo Go 앱으로 QR코드를 스캔해 테스트할 수 있도록 실행 명령어(npx expo start)를 안내해줘.`
      },
      {
        type: 'callout',
        variant: 'info',
        title: '앱스토어 정식 파일로 만들고 싶을 때는?',
        text: 'Expo Go로 테스트를 마친 뒤 실제로 App Store나 Google Play에 올릴 설치 파일(.ipa / .aab)이 필요해지면, Mac이 없어도 클라우드에서 대신 빌드해 주는 "EAS Build" 서비스를 사용할 수 있습니다. 이어지는 30~31강 AI API 실전과 32강 모션그래픽, 그리고 Part 4·5·6에서 GitHub·MCP·배포까지 마무리해 봅시다!'
      }
    ]
  },
  {
    id: '30-practice-gemini-api',
    number: '30',
    partId: 'part-3',
    title: '앱 제작 실전.8: Google AI Studio API Key로 제미나이·나노바나나·영상 생성 앱 만들기',
    summary:
      'Google AI Studio에서 발급받은 API Key 1개로 텍스트(Gemini)·이미지(나노 바나나)·영상(Gemini Omni)까지 생성하는 나만의 AI 스튜디오 웹앱을 만듭니다.',
    readingTime: '12분',
    difficulty: '실전',
    goals: [
      'Google AI Studio(aistudio.google.com)에서 API Key를 발급받고 무료·유료 요금 차이를 이해합니다.',
      '최신 공식 @google/genai SDK를 이용해 Gemini, 나노 바나나, 영상 생성 모델을 호출하는 구조를 익힙니다.',
      '.env와 백엔드 서버를 통해 API Key를 노출하지 않고 안전하게 AI 앱을 구현합니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. Google AI Studio API Key 발급 3단계' },
      {
        type: 'steps',
        items: [
          {
            title: 'aistudio.google.com 접속 후 Google 계정 로그인',
            description:
              'Google AI Studio 홈페이지에 개인 Google 계정으로 로그인합니다.'
          },
          {
            title: 'Get API key → Create API key 클릭',
            description:
              '왼쪽 메뉴의 "Get API key"에서 새 키를 생성합니다. 처음에는 카드 연결 없이 무료 티어(Free Tier)로 테스트가 가능하며, 더 높은 한도나 영상·대량 이미지 생성이 필요할 때 Google Cloud 결제를 연결(Pay-as-you-go)하면 됩니다.'
          },
          {
            title: '프로젝트 폴더의 .env 파일에 보관하기',
            description:
              '발급된 키를 복사해 내 프로젝트 폴더의 .env 파일에 GEMINI_API_KEY="발급받은_키" 형태로 저장합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '2. API Key 하나로 부르는 최신 Google AI 모델 3총사' },
      {
        type: 'table',
        headers: ['기능', '추천 모델명', '특징 및 무료/유료 참고'],
        rows: [
          ['텍스트 대화 · 기획 · 요약', 'gemini-4-hydrogen', '빠르고 균형 잡힌 최신 Gemini 모델 (무료 티어 테스트에 가장 좋음)'],
          ['이미지 생성 · 편집 (나노 바나나)', 'gemini-nano-banana-2.1 (또는 gemini-3-pro-image)', '고품질 이미지 생성 및 "배경을 노을로 바꿔줘" 같은 대화형 이미지 편집 지원'],
          ['짧은 영상 생성 · 편집', 'gemini-omni-1.2-flash', '3~15초 길이의 텍스트-투-비디오, 첫 프레임 기반 영상 생성·확장 지원 (고비용 작업이므로 유료 한도 확인 권장)']
        ]
      },
      { type: 'heading', level: 2, text: '3. 안전한 AI API 웹앱 구조' },
      {
        type: 'diagram',
        caption: '브라우저에 API Key를 숨기기 위해 반드시 작은 백엔드(프록시)를 거칩니다',
        nodes: [
          { title: '1. React 화면', sub: '프롬프트 입력 & 결과 이미지/영상 표시' },
          { title: '2. Node.js 백엔드 (.env)', sub: 'GEMINI_API_KEY 보관 & 요청 전달' },
          { title: '3. Google Gemini API', sub: '@google/genai SDK (interactions.create)' }
        ]
      },
      { type: 'heading', level: 2, text: '4. 복사해서 쓰는 안티그래비티 실전 프롬프트' },
      {
        type: 'code',
        label: '실전.8 나만의 AI 콘텐츠 스튜디오 (제미나이 + 나노바나나 + 영상) 프롬프트',
        code: `이 폴더에 Google AI Studio API Key를 사용하는 "나만의 AI 콘텐츠 스튜디오" 풀스택 웹앱을 만들어줘.

기술 및 보안 조건:
1. 프론트엔드: Vite + React + TypeScript (밝은 화이트 테마, 최소 글자 크기 12px 이상)
2. 백엔드: Node.js + Express (API Key 보호를 위해 반드시 백엔드에서 .env의 process.env.GEMINI_API_KEY를 읽어 호출할 것. 프론트엔드에 키를 절대 노출하지 마!)
3. SDK: 반드시 최신 공식 "@google/genai" 패키지(client.interactions.create)를 사용해줘. 구버전 "@google/generative-ai"는 쓰지 마.
4. .env.example 파일과 .gitignore(.env 포함)를 함께 만들어줘.

핵심 기능 (상단 3개 탭):
- 탭 1 [제미나이 글쓰기]: 모델 "gemini-4-hydrogen"으로 블로그 글·기획안 생성
- 탭 2 [나노 바나나 이미지]: 모델 "gemini-nano-banana-2.1"로 이미지 생성 후 화면에 바로 표시 및 다운로드 버튼 제공
- 탭 3 [영상 만들기]: 모델 "gemini-omni-1.2-flash"로 5초~10초 짧은 영상 생성 요청 및 완료된 영상 플레이어 재생 (무료/할당량 제한 시 친절한 한국어 안내 메시지 표시)

완료 후 백엔드와 프론트엔드 실행 방법 및 .env에 내 API Key 넣는 법을 알려줘.`
      },
      {
        type: 'code',
        label: '참고: 최신 @google/genai 공식 SDK 호출 예시 (TypeScript)',
        code: `import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({}); // 자동으로 process.env.GEMINI_API_KEY 사용

// 1) Gemini 텍스트 생성
const textRes = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: '초보자를 위한 바이브 코딩 3줄 요약해줘.'
});
console.log(textRes.output_text);

// 2) 나노 바나나 이미지 생성
const imgRes = await ai.interactions.create({
  model: 'gemini-nano-banana-2.1',
  input: '밝고 따뜻한 햇살이 드는 작업실 일러스트'
});
// imgRes.output_image?.data (base64) 로 이미지 표시 가능`
      },
      {
        type: 'callout',
        variant: 'warning',
        title: '유료 API Key 사용 시 비용 주의사항',
        text: '특히 이미지와 영상 생성은 텍스트보다 사용량 단가가 높습니다. Google Cloud 결제 계정을 연결했다면 반드시 "예산 및 알림(Budgets & alerts)"에서 월 상한선 알림을 걸어두고, 테스트할 때는 짧은 문장과 작은 횟수로 먼저 확인하세요.'
      }
    ]
  },
  {
    id: '31-practice-kexaone-chatbot',
    number: '31',
    partId: 'part-3',
    title: '앱 제작 실전.9: K-EXAONE(국내 AI) API Key로 한국어 챗봇 만들기',
    summary:
      'LG AI연구원의 한국어 특화 모델 K-EXAONE API Key를 발급받고, OpenAI 호환 규격을 이용해 깔끔한 한국어 AI 튜터 챗봇 웹앱을 만듭니다.',
    readingTime: '11분',
    difficulty: '실전',
    goals: [
      'K-EXAONE이 왜 한국어 문맥과 국내 환경 챗봇에 유리한지 이해합니다.',
      'OpenAI 호환 API 규격(base_url + api_key + model만 바꿔 끼우기)의 편리함을 익힙니다.',
      '안티그래비티로 .env 기반의 안전한 K-EXAONE 한국어 챗봇 웹앱을 완성합니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. K-EXAONE과 OpenAI 호환 규격이 좋은 이유' },
      {
        type: 'paragraph',
        text: 'LG AI연구원의 K-EXAONE(케이 엑사원)은 한국어 뉘앙스와 국내 문화·문서 이해에 강점을 가진 대표적인 국내 파운데이션 모델입니다. 특히 공식 EXAONE API Platform(docs.exaone.ai)과 파트너 플랫폼(FriendliAI 등)에서 "OpenAI 호환 API 규격"을 지원하므로, 표준 openai 라이브러리에서 주소(base_url)와 API Key만 바꾸면 챗봇을 아주 쉽게 붙일 수 있습니다.'
      },
      { type: 'heading', level: 2, text: '2. K-EXAONE API Key 발급 및 준비 4단계' },
      {
        type: 'steps',
        items: [
          {
            title: 'EXAONE API Platform(docs.exaone.ai) 또는 FriendliAI 접속',
            description:
              '공식 API 포털이나 파트너 플랫폼에 접속해 이메일 인증으로 회원가입 및 로그인을 완료합니다.'
          },
          {
            title: 'My Profile / API Key 메뉴에서 키 발급하기',
            description:
              '"API Key 생성하기" 버튼을 눌러 키를 발급받고 즉시 안전한 메모에 복사해 둡니다. (플랫폼 정책에 따라 무료 체험 크레딧과 키 유효기간이 정해져 있으니 함께 확인하세요.)'
          },
          {
            title: '엔드포인트(base_url)와 모델명 확인하기',
            description:
              '플랫폼 문서에 적힌 최신 Base URL(예: https://api.exaone.ai/v1 또는 FriendliAI 엔드포인트)과 모델명(예: k-exaone_v2.5 등)을 확인해 .env 파일에 적어둡니다.'
          },
          {
            title: '안티그래비티에서 챗봇 프로젝트 생성하기',
            description:
              '빈 폴더 "my-kexaone-chatbot"을 열고 아래 프롬프트를 입력해 챗봇 UI와 안전한 백엔드 서버를 한 번에 생성합니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 복사해서 쓰는 안티그래비티 실전 프롬프트' },
      {
        type: 'code',
        label: '실전.9 K-EXAONE 한국어 AI 튜터 챗봇 프롬프트',
        code: `이 폴더에 K-EXAONE(또는 OpenAI 호환 국내 AI) API Key를 사용하는 "나만의 한국어 AI 튜터 챗봇" 웹앱을 만들어줘.

보안 및 설정 구조:
1. 프론트엔드: Vite + React + TypeScript (밝은 화이트/블루 메신저 스타일 채팅 화면, 최소 글자 크기 12px 이상)
2. 백엔드: Node.js + Express + 공식 "openai" SDK 사용
   - .env에서 EXAONE_API_KEY, EXAONE_BASE_URL, EXAONE_MODEL 값을 읽어 OpenAI 클라이언트를 초기화할 것
   - 절대 프론트엔드 코드에 API Key를 노출하지 마.
3. .env.example 파일과 .gitignore(.env 포함)도 함께 만들어줘.

챗봇 기능:
- 왼쪽/상단에서 대화 모드(페르소나) 선택 가능: "친절한 코딩 선생님", "비즈니스 이메일 다듬기", "한국어 맞춤법/문서 요약가"
- 대화 내역이 이어지도록 최근 대화 히스토리를 함께 전달해 문맥 유지
- 답변 중에는 "생각 중..." 로딩 표시를 보여주고, 코드 블록이나 마크다운이 깔끔하게 표시되게 해줘.
- API Key 미설정 또는 한도 초과 에러 시 초보자가 이해할 수 있는 한국어 안내 문구를 띄워줘.`
      },
      {
        type: 'code',
        label: '참고: .env 설정 예시 (사용하는 플랫폼 안내에 맞게 값만 채우세요)',
        code: `EXAONE_API_KEY="발급받은_K_EXAONE_API_KEY"
EXAONE_BASE_URL="https://api.exaone.ai/v1"
EXAONE_MODEL="k-exaone_v2.5"`
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '보너스 팁: OpenAI 호환 구조의 강력한 장점!',
        text: '이처럼 .env의 API_KEY, BASE_URL, MODEL 이름만 외부로 빼두면, 나중에 K-EXAONE 외에 다른 국내 AI나 OpenAI 호환 API를 써보고 싶을 때도 코드를 한 줄도 고치지 않고 .env 값 3개만 바꿔서 바로 갈아탈 수 있습니다.'
      }
    ]
  },
  {
    id: '32-practice-motion-graphics',
    number: '32',
    partId: 'part-3',
    title: '앱 제작 실전.10: 모션그래픽(Motion Graphics) 만들기',
    summary:
      '비싼 영상 편집 프로그램 없이 안티그래비티와 코드(HTML5 Canvas · Web Audio · Remotion)로 음성 연동 텍스트 모션그래픽과 회사 로고 인트로 영상을 직접 만들고 녹화해 봅니다.',
    readingTime: '14분',
    difficulty: '실전',
    goals: [
      '코드를 이용해 브라우저 안에서 실시간으로 움직이는 모션그래픽을 만들고 영상 파일(.webm)로 저장하는 원리를 이해합니다.',
      '예시 1(음성·텍스트 연동 인터랙티브 키네틱 타이포그래피)과 예시 2(회사 이름·로고 리빌 인트로)를 직접 체험하고 안티그래비티로 따라 만들 수 있습니다.',
      '직접 녹음한 내 목소리나 나만의 브랜드 이름으로 오리지널 모션그래픽 과제를 완성합니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 모션그래픽도 바이브 코딩으로 만들 수 있나요?' },
      {
        type: 'paragraph',
        text: '유튜브 오프닝이나 브랜드 홍보 영상에 나오는 멋진 글자 애니메이션(키네틱 타이포그래피)과 로고 인트로는 원래 애프터이펙트(After Effects) 같은 전문 툴에서 키프레임을 하나씩 찍어 만들었습니다. 하지만 바이브 코딩을 쓰면 "이 음성에 맞춰 글자가 리듬감 있게 튀어나오게 해줘", "우리 회사 로고가 빛줄기와 함께 등장하는 5초 인트로를 만들어줘"처럼 말로 지시해 웹 브라우저에서 즉시 재생·수정·영상 녹화까지 끝낼 수 있습니다.'
      },
      {
        type: 'image',
        src: './images/part3-27-1-motion-graphics.jpg',
        alt: '1. 복잡한 모션그래픽 타임라인을 보고 놀라는 입문자, 2. AI 로봇이 음성과 로고만 주면 코드로 뚝딱 만들어 준다고 안내하는 장면, 3. 멋진 영상 인트로를 완성해 기뻐하는 3컷 웹툰',
        caption: '복잡한 키프레임 그래프를 외우지 않아도 괜찮습니다. 내 음성과 대본, 회사 로고만 준비하면 안티그래비티가 살아 움직이는 모션그래픽을 코드로 만들어 줍니다!'
      },
      {
        type: 'comparison',
        left: {
          badge: '기존 영상 편집 툴 방식',
          title: '키프레임 수작업 (After Effects 등)',
          items: [
            '수십 개의 레이어와 그래프 곡선을 마우스로 일일이 조정해야 함',
            '문구나 색상을 바꿀 때마다 다시 렌더링하는 시간이 오래 걸림',
            '초보자가 단축키와 이펙트 이름을 익히는 진입 장벽이 높음'
          ]
        },
        right: {
          badge: '바이브 코딩 방식',
          title: '코드 기반 모션그래픽 (Canvas · Web Audio)',
          highlight: true,
          items: [
            '원하는 분위기와 움직임을 한국어 프롬프트로 설명하면 즉시 생성',
            '글자·음성·로고·브랜드 색상을 바꾸면 1초 만에 새로운 버전 완성',
            '마우스 클릭 파티클, 오디오 볼륨 반응 같은 인터랙션까지 자유롭게 결합'
          ]
        }
      },
      {
        type: 'diagram',
        caption: '안티그래비티로 모션그래픽을 완성하고 영상으로 저장하는 4단계 흐름',
        nodes: [
          { title: '1. 재료 준비', sub: '음성(.mp3) + 대본 또는 로고' },
          { title: '2. 프롬프트 제작', sub: 'Canvas + 오디오 반응 코드 생성' },
          { title: '3. 대화로 다듬기', sub: '색감·속도·파티클·폰트 조정' },
          { title: '4. 영상 내보내기', sub: '.webm 녹화 저장 (필요시 MP4)' }
        ]
      },
      { type: 'heading', level: 2, text: '2. 예시 1 체험 & 따라 만들기: 다이나믹 음성 연동 텍스트 모션그래픽' },
      {
        type: 'paragraph',
        text: '첫 번째 실전 예시는 사용자가 직접 녹음하거나 생성한 음성 파일(.mp3/.wav)과 대본 텍스트를 넣으면, 단어들이 좌우·위아래에서 빠르게 날아와 꽂히고, 핵심 단어가 크게 확대되며, 다음 문장이 이전 문장을 화면 밖으로 시원하게 밀어내는 역동적인 키네틱 타이포그래피 앱입니다. 아래 스튜디오에서 [예시 음성으로 재생] 버튼을 눌러 16.5초 한국어 예시 음성에 딱 맞춰 움직이는 모습을 바로 체험해 보세요!'
      },
      { type: 'interactive', widgetId: 'motion-graphics-studio' },
      {
        type: 'steps',
        items: [
          {
            title: '1단계: 예시 음성 파일과 대본 준비하기',
            description:
              '위 체험 상자의 [예시 음성(.mp3) 다운] 버튼을 눌러 "motion-sample-narration.mp3" 파일을 받아 두거나, 스마트폰 음성 메모(또는 6강의 소리담 같은 TTS 앱)로 10~20초 분량의 짧은 나레이션을 녹음해 프로젝트 폴더에 넣어둡니다.'
          },
          {
            title: '2단계: 새 폴더를 열고 안티그래비티에 첫 제작 요청하기',
            description:
              '컴퓨터에 "my-voice-motion" 폴더를 만들고 안티그래비티에서 연 뒤, 아래 예시 1 프롬프트를 그대로 붙여넣어 16:9 캔버스와 음성 분석·키네틱 엔진을 한 번에 생성합니다.'
          },
          {
            title: '3단계: 대화로 역동적인 연출과 인터랙션 키우기',
            description:
              '기본 버전이 실행되면 "단어마다 좌우·위아래에서 시간차로 마구 날아오게 해줘", "새 문장이 들어올 때 이전 문장을 화면 밖으로 밀어내면서 충격파와 카메라 흔들림을 넣어줘", "강조 단어는 1.3배 크게 키우고 목소리 저음(Bass)에 맞춰 쿵쿵 튀어 오르게 해줘"처럼 2강에서 배운 방식으로 하나씩 다듬습니다.'
          },
          {
            title: '4단계: .webm 영상 파일로 바로 녹화해 저장하기',
            description:
              '브라우저 기본 기능인 canvas.captureStream()과 MediaRecorder를 붙이면 별도 편집기 없이도 버튼 한 번으로 음성이 포함된 모션그래픽 영상(.webm)을 다운로드할 수 있습니다.'
          }
        ]
      },
      {
        type: 'code',
        label: '예시 1 복사 프롬프트 · 다이나믹 음성 & 텍스트 연동 키네틱 타이포그래피 앱',
        code: `이 폴더에 "음성 연동 다이나믹 텍스트 모션그래픽 스튜디오" 웹앱을 Vite + React + TypeScript로 만들어줘.

핵심 기능:
1. 16:9 고해상도(960x540 이상) HTML5 Canvas 무대를 중앙에 배치해줘.
2. 사용자가 직접 음성 파일(.mp3, .wav, .m4a)을 업로드할 수 있고, 기본 예시 음성 파일도 바로 재생할 수 있게 해줘.
3. 대본 텍스트 입력창을 만들어줘.
   - "초 | 문장" 형식(예: 0.00 | 코드를 외우지 않아도 괜찮아요.)이면 정확한 시간에 맞춰 표시하고,
   - 줄바꿈으로 문장만 적으면 전체 음성 길이에 맞춰 자동으로 타이밍을 균등 배분해줘.
4. 역동적인 키네틱 타이포그래피 연출 (Web Audio API AnalyserNode 연동):
   - 한 문장의 단어들이 좌측·우측·위·아래·줌 슬램 등 다양한 방향에서 시간차로 마구 날아와 꽂히게 해줘.
   - 다음 문장이 등장할 때 이전 문장이 화면 밖으로 튕겨 밀려나가는(Push-out) 전환과 미세한 카메라 흔들림(Screen Shake), 충격파 링, 파티클 폭발을 넣어줘.
   - 핵심 강조 단어는 1.3배 크게 확대해 포인트 배지로 강조하고, 목소리 저음(Bass)에 맞춰 탄력 있게 커졌다 작아지게 해줘.
   - 배경에 속도선(Speed lines), 거대한 워터마크 텍스트, 하단 오디오 반응 이퀄라이저를 넣고 캔버스 클릭 시 파티클이 터지게 해줘.
5. 디자인 프리셋 3종("네온 키네틱 팝", "선셋 매거진", "클린 스튜디오") 전환 버튼을 넣어줘.
6. MediaRecorder API로 캔버스 화면과 음성을 함께 녹화해 .webm 영상 파일로 다운로드하는 버튼을 추가해줘.

기본 예시 대본:
0.00 | 코드를 외우지 않아도 괜찮아요.
2.39 | 내 목소리와 아이디어를 입력하면,
4.72 | 글자가 음악처럼 살아 움직입니다!
7.23 | 클릭 한 번으로 스타일을 바꾸고,
9.64 | 나만의 브랜드 로고까지 멋지게 완성!
12.36 | 지금 바로 바이브 코딩 모션그래픽을 시작해 보세요.`
      },
      { type: 'heading', level: 2, text: '3. 예시 2 샘플 체험 & 따라 만들기: 회사 이름과 로고 인트로 모션그래픽' },
      {
        type: 'paragraph',
        text: '두 번째 예시는 발표 자료, 유튜브 채널, 회사 홍보 영상 맨 앞에 넣기 좋은 5초 브랜드 로고 리빌(Logo Reveal) 모션그래픽입니다. 아래 샘플 스튜디오에서 3가지 브랜드 샘플(CREATOR JOSEPH · SORISOOP STUDIO · VIBE CODING LAB)이 실제로 어떻게 움직이는지 먼저 감상하고, 내 회사 이름과 슬로건·로고 이미지도 직접 넣어 테스트해 보세요!'
      },
      { type: 'interactive', widgetId: 'motion-logo-studio' },
      {
        type: 'steps',
        items: [
          {
            title: '1단계: 회사 이름, 슬로건, 로고 파일 준비하기',
            description:
              '화면에 띄울 회사/채널 이름(영문 또는 한글), 짧은 한 줄 슬로건, 포인트 색상을 정합니다. 투명 배경 로고(PNG/SVG)가 있다면 준비하고, 없다면 기본 심볼을 코드로 그려달라고 요청합니다.'
          },
          {
            title: '2단계: 5초 타임라인 시나리오를 프롬프트에 적어주기',
            description:
              '모션그래픽은 "몇 초에 무엇이 나오는지" 시간표를 적어줄수록 완성도가 확 올라갑니다. 예를 들어 [0~0.9초: 빛 입자 회전 집결 → 0.9~1.4초: 충격파와 함께 로고 등장 → 1.2~2.5초: 회사명 한 글자씩 순차 등장 + 빛줄기 스윕 → 2.5~5초: 슬로건 공개 및 여운]처럼 구간을 나누어 지시합니다.'
          },
          {
            title: '3단계: 효과음(Web Audio)과 영상 저장 기능 연결하기',
            description:
              '로고가 등장하는 0.9초 시점에 부드러운 상승음과 맑은 화음 효과음이 울리게 하면 프로 방송국 인트로 같은 느낌이 살아납니다. 마지막으로 5초 자동 녹화(.webm 저장) 버튼을 눌러 영상 파일로 보관합니다.'
          }
        ]
      },
      {
        type: 'code',
        label: '예시 2 복사 프롬프트 · 회사 이름 & 로고 리빌 모션그래픽 앱',
        code: `이 폴더에 "브랜드 로고 인트로 모션그래픽 제작기" 웹앱을 Vite + React + TypeScript로 만들어줘.

입력 및 커스터마이징:
1. 원클릭으로 비교할 수 있는 3가지 샘플 브랜드 프리셋 버튼 + 회사/브랜드 이름, 한 줄 슬로건, 포인트 컬러(5종) 입력창
2. 내 로고 이미지(PNG/SVG) 업로드 버튼 + 업로드하지 않아도 쓸 수 있는 깔끔한 기본 SVG 심볼 4종
3. 3가지 인트로 연출 스타일 선택:
   - 스타일 A "라이트 스윕 글로우": 어두운 스튜디오 배경 위 빛 입자가 모여 로고가 탄성 있게 등장 → 대각선 빛줄기(Light Sweep)가 글자와 로고를 스치며 반짝임
   - 스타일 B "기하학 조립 팝": 밝은 화이트 배경에서 회전하는 점선 링과 도형이 중앙으로 모여 로고를 완성하고 탄성 있게 펼쳐짐
   - 스타일 C "시네마틱 셔터 라인": 중앙 가로 빛선이 좌우로 열리며 로고와 브랜드명이 위아래로 우아하게 등장

5초 애니메이션 타임라인:
- 0.0~0.9초: 빛 입자(코멧)가 회전하며 중앙으로 모여들고 충격파 링 발생
- 0.7~1.4초: 로고 심볼이 이징(easeOutBack) 효과와 파티클 폭발과 함께 등장
- 1.1~2.5초: 회사 이름이 한 글자씩 시간차로 팝업되며 자간이 안정적으로 정렬
- 2.1~3.3초: 슬로건이 부드럽게 페이드 업되고 대각선 광택 빛줄기가 가로지름
- 3.3~5.2초: 여운 유지 후 자동 반복(또는 녹화 종료)

추가 기능:
- 외부 파일 없이 Web Audio API로 로고 등장 타이밍에 맞는 부드러운 인트로 효과음(ON/OFF 가능) 재생
- "5초 영상(.webm) 녹화 저장" 버튼을 누르면 0초부터 5초까지 자동 재생·녹화 후 파일 다운로드`
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '심화 팁: 유튜브·인스타 릴스용 고화질 MP4가 필요하다면?',
        text: '브라우저에서 저장한 .webm 영상은 크롬·유튜브에 바로 올릴 수 있으며, 스마트폰이나 편집기용 .mp4 파일이 필요하면 무료 도구 FFmpeg(ffmpeg -i input.webm -c:v libx264 -c:a aac output.mp4)로 1초 만에 변환할 수 있습니다. 더 나아가 React 코드로 4K 60fps MP4 영상을 렌더링하고 싶다면 안티그래비티에게 "Remotion 프로젝트로 이 모션그래픽을 옮겨줘"라고 요청해 보세요!'
      },
      { type: 'heading', level: 2, text: '4. 모션그래픽 제작 시 안티그래비티 모델별 특성 & 추천 모델' },
      {
        type: 'paragraph',
        text: '모션그래픽은 단순한 기능 구현을 넘어 "세련된 색감·타이포그래피 감각"과 "초 단위 애니메이션 물리 계산(이징·파티클·오디오 싱크)"이 동시에 필요합니다. 19강에서 배운 안티그래비티 지원 모델 중 모션그래픽 작업에 어떤 모델이 잘 맞는지 비교해 보고 상황에 맞게 골라 보세요.'
      },
      {
        type: 'table',
        headers: ['모델 이름', '지원 요금제', '모션그래픽 제작 시 특성 & 추천 활용'],
        rows: [
          [
            'Claude Opus 5.5 (thinking) ★연출 1순위',
            'Pro(유료 비체험)·Ultra·Enterprise',
            '타이포그래피 균형, 감각적인 색감, 섬세한 이징(Easing)·파티클·키네틱 연출 완성도가 매우 뛰어나 모션그래픽 제작 시 가장 많이 추천되는 모델입니다. 첫 뼈대와 핵심 연출을 한 번에 멋지게 뽑아낼 때 최고입니다.'
          ],
          [
            'Claude Sonnet 5.5 (thinking)',
            'Pro(유료 비체험)·Ultra·Enterprise',
            'Opus의 세련된 디자인 감각을 유지하면서도 응답이 더 빠르고 할당량 부담이 적습니다. 새로운 연출 프리셋을 추가하거나 장면 디테일을 여러 번 다듬을 때 균형이 좋습니다.'
          ],
          [
            'Gemini 4 Neon (Medium / High)',
            'Pro(유료)·Ultra·Enterprise',
            'Web Audio 주파수 분석, MediaRecorder 영상 녹화, Remotion 다중 씬 구성처럼 로직이 복잡하거나 파일이 길어질 때 512K 대형 컨텍스트로 오류 없이 구조를 잡아주는 데 강합니다.'
          ],
          [
            'Orchestrator (자동 협업)',
            'Pro(유료)·Ultra·Enterprise',
            '플래너 모델이 전체 타임라인과 Canvas 구조를 설계하고 빠른 실행기가 코드 수정·빌드·테스트를 나눠 맡아, 할당량을 아끼면서도 안정적으로 모션그래픽 앱을 완성할 수 있습니다.'
          ],
          [
            'Gemini 4 Hydrogen',
            '모든 요금제 (Free·체험 포함)',
            '무료 계정의 기본 모델입니다. 0원으로 모션그래픽을 처음 따라 해 보거나, 이미 완성된 연출에서 글자 크기·색상·재생 속도·문구만 빠르게 여러 번 바꿀 때 가장 효율적입니다.'
          ]
        ]
      },
      {
        type: 'callout',
        variant: 'info',
        title: '실전 추천 조합: 디자인은 Claude Opus 5.5, 로직·미세 수정은 Gemini 4!',
        text: '유료 Pro 이상 요금제를 쓰고 있다면 ① 처음 모션그래픽의 디자인 톤과 역동적인 애니메이션 연출을 뽑아낼 때는 "Claude Opus 5.5 (thinking)"로 시작하고, ② 오디오 싱크·영상 녹화 오류 등 복잡한 기능 구현은 "Gemini 4 Neon" 또는 "Orchestrator", ③ 문구·색상·속도 같은 가벼운 반복 수정은 "Gemini 4 Hydrogen"으로 전환하면 연출 퀄리티와 할당량 효율을 모두 잡을 수 있습니다. (무료 계정은 Hydrogen으로 단계를 잘게 나누어 요청해 보세요!)'
      },
      { type: 'heading', level: 2, text: '5. 실전 과제: 나만의 모션그래픽 완성하기!' },
      {
        type: 'callout',
        variant: 'mission',
        title: 'Part 3 마무리 실전 과제 — 나만의 모션그래픽 1편 이상 만들기',
        text: '위 두 가지 예시 중 마음에 드는 주제를 골라(또는 둘 다 도전해서!) 안티그래비티로 나만의 모션그래픽을 직접 만들고 영상 파일(.webm 또는 .mp4)로 저장해 보세요. ① [음성·텍스트형] 내 목소리로 10~15초 자기소개나 좋아하는 문장을 녹음해 나만의 색감·폰트·배경 효과를 입히기 ② [브랜드 로고형] 내 이름, 유튜브 채널, 동아리, 가게나 회사 로고로 5초 오프닝 인트로 만들기 — 대화를 3번 이상 이어가며 속도·색상·효과음을 내 취향대로 다듬어 보는 것이 핵심입니다!'
      },
      {
        type: 'checklist',
        title: '나만의 모션그래픽 과제 완료 체크리스트',
        items: [
          '예시 1(음성·텍스트)과 예시 2(회사 이름·로고)를 위 스튜디오에서 먼저 재생해 보고 동작 원리를 이해했나요?',
          '안티그래비티에서 새 폴더를 열어 나만의 주제(내 목소리·대본 또는 내 브랜드·로고)로 프로젝트를 생성했나요?',
          '처음 나온 결과물에서 끝내지 않고, 색감·글자 크기·속도·파티클 효과를 2~3회 이상 대화로 개선해 보았나요?',
          '완성된 모션그래픽을 영상 파일(.webm 또는 .mp4)로 내 컴퓨터에 저장하고 직접 재생해 확인했나요?'
        ]
      }
    ]
  }
];
