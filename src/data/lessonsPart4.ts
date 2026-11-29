import { Lesson } from '../types/curriculum';

export const LESSONS_PART_4: Lesson[] = [
  {
    id: '32-github-intro-signup',
    number: '32',
    partId: 'part-4',
    title: '깃허브(GitHub) 알아보기 및 가입하기',
    summary:
      '코드를 안전하게 보관하는 타임머신 "Git"과 전 세계 개발자의 클라우드 저장소 "GitHub"의 차이를 알고 계정을 만듭니다.',
    readingTime: '6분',
    difficulty: '입문',
    isEssential: true,
    goals: [
      'Git(내 컴퓨터 도구)과 GitHub(웹사이트 서비스)의 차이를 구별합니다.',
      'GitHub 계정을 만들고 2단계 인증(2FA)까지 안전하게 설정할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. Git과 GitHub는 같은 걸까요?' },
      {
        type: 'comparison',
        left: {
          badge: '내 컴퓨터 속 프로그램',
          title: 'Git (깃)',
          items: [
            '내 컴퓨터의 프로젝트 폴더 안에서 변경 기록을 남기는 버전 관리 도구',
            '게임의 "세이브 포인트"처럼 언제든 직전 정상 상태로 되돌릴 수 있음',
            '인터넷 연결이 없어도 내 컴퓨터 안에서 혼자 작동함'
          ]
        },
        right: {
          badge: '인터넷 클라우드 웹사이트',
          title: 'GitHub (깃허브)',
          highlight: true,
          items: [
            'Git으로 저장한 프로젝트를 인터넷 클라우드에 백업해 두는 웹사이트(github.com)',
            '컴퓨터가 고장 나도 코드가 안전하고, 다른 사람과 함께 수정 가능',
            '무료 웹페이지 공개(GitHub Pages) 및 자동 배포 서비스와 바로 연결됨'
          ]
        }
      },
      { type: 'heading', level: 2, text: '2. GitHub 회원가입 4단계' },
      {
        type: 'diagram',
        caption: 'GitHub 계정 생성부터 2단계 보안 설정까지 한눈에 보기',
        nodes: [
          { title: '1. Sign up', sub: '이메일·비밀번호 입력' },
          { title: '2. Username', sub: '영문 아이디(주소용) 결정' },
          { title: '3. 이메일 인증', sub: '인증 코드 확인' },
          { title: '4. 2FA 보안', sub: '인증 앱 연결 완료' }
        ]
      },
      {
        type: 'steps',
        items: [
          {
            title: 'github.com 접속 및 Sign up 클릭',
            description:
              '브라우저에서 github.com 에 들어가 오른쪽 위 "Sign up"을 누릅니다. 자주 확인하는 이메일 주소를 입력하고 비밀번호를 정합니다.'
          },
          {
            title: '사용자 이름(Username) 신중히 정하기',
            description:
              '영어 소문자와 숫자, 하이픈(-)으로 닉네임을 정합니다. 나중에 무료 웹사이트 주소가 "내아이디.github.io" 형태로 만들어지므로 깔끔하고 기억하기 쉬운 영문 이름을 추천합니다.'
          },
          {
            title: '이메일 인증 코드 입력 및 설문 건너뛰기',
            description:
              '메일함으로 온 인증 숫자를 입력합니다. 개인 맞춤 설정 설문이 나오면 가볍게 선택하거나 맨 아래 Skip을 눌러 대시보드로 이동합니다.'
          },
          {
            title: '2단계 인증(2FA) 설정하기',
            description:
              'GitHub는 보안을 위해 2단계 인증을 권장·요구합니다. 스마트폰에 Google Authenticator 같은 인증 앱이나 GitHub 모바일 앱을 연결해 두면 계정을 안전하게 지킬 수 있습니다.'
          }
        ]
      },
      {
        type: 'callout',
        variant: 'tip',
        title: '내 컴퓨터에 Git 설치 여부 확인하기',
        text: 'macOS나 최신 Windows에는 이미 Git이 있거나 Antigravity 터미널에서 "git --version"을 입력해 확인할 수 있습니다. 만약 없다면 안티그래비티에게 "내 컴퓨터에 Git 설치하고 GitHub 계정 연결하는 법 안내해줘"라고 물으면 OS에 맞게 도와줍니다.'
      }
    ]
  },
  {
    id: '33-github-repo-manage',
    number: '33',
    partId: 'part-4',
    title: '깃허브 저장소(Repository) 만들고 관리하기',
    summary:
      '프로젝트를 담는 보관함(Repository)을 만들고, Commit · Push · Pull 흐름으로 코드를 안전하게 관리하는 법을 배웁니다.',
    readingTime: '8분',
    difficulty: '기초',
    isEssential: true,
    goals: [
      'GitHub에서 새 저장소(Public / Private)를 생성할 수 있습니다.',
      'Add → Commit → Push의 3단계 저장 흐름을 이해합니다.',
      '.gitignore로 올려서는 안 되는 파일을 막을 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. 새 저장소(Repository) 만들기' },
      {
        type: 'steps',
        items: [
          {
            title: '"New" 또는 "+" 아이콘 → New repository 클릭',
            description:
              'GitHub 로그인 후 왼쪽 상단 초록색 "New" 버튼을 누릅니다.'
          },
          {
            title: '저장소 이름(Repository name) 입력',
            description:
              '띄어쓰기 없이 영문 소문자와 하이픈으로 이름을 짓습니다. (예: my-pomodoro-app)'
          },
          {
            title: 'Public(공개) vs Private(비공개) 선택',
            description:
              '다른 사람에게 보여주거나 무료 GitHub Pages로 웹페이지를 열 계획이면 Public을, 혼자 보관하고 싶은 프로젝트면 Private을 고릅니다.'
          },
          {
            title: 'Create repository 누르기',
            description:
              '안내 페이지가 뜨면 내 컴퓨터 프로젝트 폴더와 연결할 준비가 끝납니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '2. 코드 저장 & 업로드 4단계 흐름' },
      {
        type: 'image',
        src: './images/part4-29-git-flow.jpg',
        alt: '1. git add 저장할 파일 담기, 2. git commit 내 PC에 세이브 포인트 만들기, 3. git push GitHub 클라우드에 업로드하기를 보여주는 3컷 웹툰',
        caption: 'Git 기본 저장 흐름: git add(담기) → git commit(내 PC 세이브) → git push(GitHub 업로드)'
      },
      {
        type: 'diagram',
        caption: '내 컴퓨터에서 GitHub 클라우드까지 코드가 올라가는 과정',
        nodes: [
          { title: '1. 작업 (Edit)', sub: '앱 기능 수정·추가' },
          { title: '2. 담기 (git add)', sub: '저장할 파일 장바구니 담기' },
          { title: '3. 세이브 (git commit)', sub: '메모와 함께 내 PC에 기록' },
          { title: '4. 업로드 (git push)', sub: 'GitHub 클라우드에 전송' }
        ]
      },
      { type: 'heading', level: 2, text: '3. 터미널 명령어 vs 안티그래비티에게 말로 시키기' },
      {
        type: 'code',
        label: '자주 쓰는 Git 기본 명령어 (참고용)',
        code: `# 1) 현재 변경된 파일 상태 확인
git status

# 2) 변경된 모든 파일을 다음 저장 목록에 담기
git add .

# 3) 설명 메모와 함께 세이브 포인트(커밋) 만들기
git commit -m "뽀모도로 타이머 완료 및 디자인 수정"

# 4) GitHub 클라우드로 업로드하기
git push origin main`
      },
      {
        type: 'callout',
        variant: 'info',
        title: '안티그래비티에서는 말로 시켜도 됩니다!',
        text: '명령어가 헷갈린다면 안티그래비티 채팅창에 "지금까지 작업한 내용 커밋하고 내 깃허브 저장소에 푸시해줘"라고 요청해 보세요. 에이전트가 변경된 파일을 점검한 뒤 필요한 명령어를 제안해 줍니다.'
      },
      {
        type: 'callout',
        variant: 'warning',
        title: '절대 GitHub에 올리면 안 되는 것 2가지 (.gitignore)',
        text: '1) API 키·비밀번호가 든 ".env" 파일, 2) 수천 개의 외부 패키지 파일이 들어 있어 용량만 큰 "node_modules/" 폴더는 올리면 안 됩니다. 프로젝트 폴더 안 ".gitignore" 파일에 이 두 이름을 적어두면 Git이 알아서 제외해 줍니다.'
      }
    ]
  },
  {
    id: '34-github-pages',
    number: '34',
    partId: 'part-4',
    title: '깃허브에 웹페이지 만들고 접속 설정하기',
    summary:
      '내가 만든 HTML 페이지나 React 웹앱을 GitHub Pages를 통해 전 세계 누구나 접속할 수 있는 무료 HTTPS 웹사이트로 공개합니다.',
    readingTime: '8분',
    difficulty: '기초',
    isEssential: true,
    goals: [
      'GitHub Pages가 무료로 웹사이트를 호스팅해 주는 원리를 이해합니다.',
      '저장소 Settings → Pages 설정으로 내 웹사이트 주소를 발급받을 수 있습니다.',
      '가장 흔한 404 화면 오류와 경로 깨짐을 해결할 수 있습니다.'
    ],
    blocks: [
      { type: 'heading', level: 2, text: '1. GitHub Pages란?' },
      {
        type: 'paragraph',
        text: 'GitHub Pages는 GitHub 저장소에 올려둔 HTML, CSS, JavaScript 파일을 별도의 서버 비용 없이 무료로 웹페이지로 띄워주는 기능입니다. 설정만 켜면 "https://내아이디.github.io/저장소이름/" 형태의 정식 보안(HTTPS) 주소가 자동으로 만들어집니다.'
      },
      {
        type: 'diagram',
        caption: '내 컴퓨터 파일이 무료 HTTPS 웹사이트로 공개되는 흐름',
        nodes: [
          { title: '1. index.html 준비', sub: 'Public 저장소에 Push' },
          { title: '2. Settings → Pages', sub: '배포 소스(Branch/Actions) 선택' },
          { title: '3. 자동 빌드', sub: '1~2분 대기(초록 체크)' },
          { title: '4. 무료 주소 완성', sub: '내아이디.github.io 접속!' }
        ]
      },
      { type: 'heading', level: 2, text: '2. 깃허브 웹페이지 공개 5단계' },
      {
        type: 'steps',
        items: [
          {
            title: 'Public 저장소에 첫 페이지 파일 올리기',
            description:
              '가장 중요한 파일 이름은 반드시 소문자 "index.html"이어야 합니다. 2강 게임이나 22강(앱 제작 실전.1)에서 만든 웹페이지 파일을 index.html로 저장소에 Push하거나, React/Vite 프로젝트라면 빌드 결과(dist 폴더)를 배포하도록 설정합니다.'
          },
          {
            title: '저장소 상단 Settings → 왼쪽 메뉴 Pages 이동',
            description:
              'GitHub 웹사이트에서 해당 저장소 페이지로 들어가 위쪽 탭의 Settings(설정)를 누른 뒤, 왼쪽 사이드바의 Pages 메뉴를 클릭합니다.'
          },
          {
            title: 'Build and deployment 소스 설정하기',
            description:
              'Source 항목에서 단순 HTML 파일이 최상위 폴더에 있다면 "Deploy from a branch"를 고르고, Branch를 "main", 폴더를 "/ (root)"로 선택한 뒤 Save를 누릅니다. (React/Vite 앱은 GitHub Actions 워크플로우로 자동 빌드·배포하는 것이 편합니다.)'
          },
          {
            title: '1~2분 대기 후 발급된 주소로 접속하기',
            description:
              '상단 Actions 탭에서 초록색 체크 표시가 뜨고 나면 Settings > Pages 맨 위에 "Your site is live at https://..." 링크가 나타납니다. 친구에게 이 주소를 보내 스마트폰에서도 열어보세요!'
          },
          {
            title: '(선택) 커스텀 도메인 연결 및 HTTPS 강제 적용',
            description:
              '개인 도메인(예: myvibecoding.com)을 구매했다면 Custom domain 칸에 입력하고 도메인 업체 DNS 설정(A 레코드 / CNAME)을 연결합니다. 아래 "Enforce HTTPS" 체크박스를 켜두면 보안 자물쇠(https://)가 유지됩니다.'
          }
        ]
      },
      { type: 'heading', level: 2, text: '3. 화면이 안 뜰 때 (404 / 빈 화면) 체크리스트' },
      {
        type: 'checklist',
        title: '접속이 안 된다면 이 4가지를 순서대로 확인하세요',
        items: [
          '파일 이름이 Index.html이나 game.html이 아니라 정확히 소문자 "index.html"인지 확인하기',
          '저장소가 Private이 아닌 Public(공개)으로 되어 있는지 확인하기 (무료 계정은 Public 저장소만 Pages 무료 제공)',
          'Push한 직후에는 반영까지 1~3분 정도 걸리므로 새로고침(Cmd+Shift+R / Ctrl+Shift+R) 해보기',
          'Vite/React 앱인데 빈 흰 화면이 뜬다면 vite.config.ts에 base: "./" 또는 저장소 이름이 제대로 설정되었는지 안티그래비티에게 점검 요청하기'
        ]
      }
    ]
  }
];
