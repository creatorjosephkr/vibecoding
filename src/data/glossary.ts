import { GlossaryItem } from '../types/curriculum';

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: '바이브 코딩',
    english: 'Vibe Coding',
    category: 'AI·프롬프트',
    definition: '프로그래밍 문법을 직접 타이핑하는 대신 자연어(한국어/영어)로 원하는 기능과 느낌을 설명해 AI가 코드를 작성하게 하는 개발 방식.',
    analogy: '요리 레시피를 직접 외워 요리하는 대신, 총괄 셰프에게 맛과 분위기를 주문하고 시식하며 다듬는 것과 같아요.'
  },
  {
    term: '프롬프트',
    english: 'Prompt',
    category: 'AI·프롬프트',
    definition: 'AI에게 원하는 작업, 조건, 디자인 스타일 등을 전달하는 요청 문장.',
    analogy: '인테리어 디자이너에게 건네는 "화이트 톤에 수납이 많은 원룸으로 꾸며주세요" 같은 작업 지시서예요.'
  },
  {
    term: 'LLM',
    english: 'Large Language Model',
    category: 'AI·프롬프트',
    definition: '방대한 글과 코드를 학습해 문장을 이해하고 코드·글을 생성하는 거대 언어 모델 (Gemini, Claude, GPT 등).',
    analogy: '수십만 권의 책과 개발 문서를 모두 읽고 대화를 나누는 똑똑한 두뇌 엔진이에요.'
  },
  {
    term: '에이전트',
    english: 'AI Agent',
    category: 'AI·프롬프트',
    definition: '단순히 답변만 하는 것을 넘어, 스스로 계획을 세우고 파일을 만들고 명령어를 실행하고 결과까지 확인하는 AI.',
    analogy: '질문에 답만 해주는 상담원이 아니라, 직접 폴더를 열고 서류를 작성해 제출까지 해주는 비서예요.'
  },
  {
    term: '컨텍스트 창',
    english: 'Context Window',
    category: 'AI·프롬프트',
    definition: 'AI가 한 번에 기억하고 읽을 수 있는 대화 내용과 파일의 최대 분량.',
    analogy: 'AI의 작업 책상 크기예요. 책상이 넓을수록 더 많은 참고 자료를 동시에 펼쳐 놓고 작업할 수 있어요.'
  },
  {
    term: '토큰',
    english: 'Token',
    category: 'AI·프롬프트',
    definition: 'AI가 글자와 코드를 쪼개어 계산하는 기본 단위. 사용량과 요금제 한도 계산의 기준이 됩니다.',
    analogy: '택시 미터기의 이동 거리 단위처럼, AI와 대화를 주고받을 때 소모되는 계산 단위예요.'
  },
  {
    term: '환각',
    english: 'Hallucination',
    category: 'AI·프롬프트',
    definition: 'AI가 실제로 존재하지 않는 기능이나 잘못된 정보를 마치 사실인 것처럼 자신 있게 지어내는 현상.',
    analogy: '모르는 길을 물어봤을 때 모른다고 하지 않고 그럴듯하게 없는 골목을 안내하는 실수와 같아요.'
  },
  {
    term: 'MCP',
    english: 'Model Context Protocol',
    category: 'AI·프롬프트',
    definition: 'AI 에이전트가 구글 드라이브, 깃허브, 피그마, 데이터베이스 같은 외부 도구와 표준 방식으로 연결되는 규격.',
    analogy: '스마트폰과 다양한 기기를 하나로 연결하는 USB-C 단자 같은 공용 연결 규칙이에요.'
  },
  {
    term: 'IDE',
    english: 'Integrated Development Environment',
    category: '개발 기초',
    definition: '코드 편집기, 파일 탐색기, 실행 터미널 등을 한 화면에 모아 둔 통합 개발 환경 (VS Code, Antigravity IDE, Xcode 등).',
    analogy: '그림 도구, 팔레트, 캔버스가 한 번에 갖춰진 화가의 작업실이에요.'
  },
  {
    term: '터미널',
    english: 'Terminal / CLI',
    category: '개발 기초',
    definition: '마우스 클릭 대신 글자 명령어(예: npm run dev)를 입력해 컴퓨터에 작업을 시키는 창.',
    analogy: '리모컨 버튼을 누르는 대신 컴퓨터에게 직접 문자 메시지로 명령을 보내는 직통 창구예요.'
  },
  {
    term: '로컬호스트',
    english: 'localhost',
    category: '개발 기초',
    definition: '인터넷에 공개하기 전에 내 컴퓨터 안에서만 임시로 띄워 확인하는 개발용 주소 (예: http://localhost:5173).',
    analogy: '손님을 받기 전 내 집 거실에서 먼저 시험 운행해 보는 비공개 시연장이에요.'
  },
  {
    term: '패키지 / 라이브러리',
    english: 'Package / Library',
    category: '개발 기초',
    definition: '다른 개발자들이 미리 만들어 공개해 둔 유용한 기능 묶음 (아이콘, 달력, 차트 등).',
    analogy: '가구 짤 때 나사와 경첩을 직접 깎지 않고 철물점에서 사 와 조립하는 부품과 같아요.'
  },
  {
    term: '프레임워크',
    english: 'Framework',
    category: '개발 기초',
    definition: '앱을 빠르게 만들 수 있도록 기본 뼈대와 규칙을 정해 놓은 개발 틀 (React, Next.js, Flutter 등).',
    analogy: '집을 지을 때 벽돌부터 혼자 쌓지 않고 미리 설계된 조립식 골조 틀 위에서 시작하는 것과 같아요.'
  },
  {
    term: '의존성',
    english: 'Dependency',
    category: '개발 기초',
    definition: '내 프로젝트가 정상 작동하기 위해 필요로 하는 외부 패키지들의 목록 (package.json 등에 기록됨).',
    analogy: '요리를 완성하기 위해 꼭 구비해 두어야 하는 재료 목록표예요.'
  },
  {
    term: '환경 변수 (.env)',
    english: 'Environment Variable',
    category: '개발 기초',
    definition: 'API 키나 비밀번호처럼 코드에 직접 적으면 안 되는 민감한 설정값을 따로 보관하는 파일.',
    analogy: '대문 비밀번호를 문패에 써 붙이지 않고 지갑 속 비밀 메모에 따로 보관하는 것과 같아요.'
  },
  {
    term: '가상환경 (.venv)',
    english: 'Virtual Environment',
    category: '개발 기초',
    definition: '프로젝트마다 필요한 패키지 버전을 서로 충돌하지 않게 독립된 폴더 안에 격리해 설치하는 공간(주로 Python에서 사용).',
    analogy: '요리마다 도마와 양념통을 따로 써서 맛과 냄새가 섞이지 않게 나누어 두는 개인 조리대예요.'
  },
  {
    term: '콘솔 / 디버깅',
    english: 'Console / Debugging',
    category: '개발 기초',
    definition: '브라우저 개발자 도구(F12)의 Console 탭에서 빨간 에러 메시지를 확인하고, 원인을 찾아 고치는 작업.',
    analogy: '자동차 계기판 경고등(콘솔)을 보고 어느 부품에 문제가 생겼는지 찾아 수리하는 정비 과정이에요.'
  },
  {
    term: '프론트엔드',
    english: 'Frontend',
    category: '웹·앱 구조',
    definition: '사용자가 화면에서 직접 보고 클릭하는 버튼, 레이아웃, 애니메이션 등의 앞단 영역.',
    analogy: '식당에서 손님이 앉아 메뉴판을 보고 음식을 받아보는 홀 공간이에요.'
  },
  {
    term: '백엔드',
    english: 'Backend',
    category: '웹·앱 구조',
    definition: '사용자 눈에는 보이지 않지만 로그인 확인, 데이터 계산, 보안 처리를 담당하는 서버 뒷단 영역.',
    analogy: '손님 눈에는 안 보이지만 주문받은 음식을 실제로 조리하는 주방이에요.'
  },
  {
    term: 'API',
    english: 'Application Programming Interface',
    category: '웹·앱 구조',
    definition: '프론트엔드와 백엔드, 또는 내 앱과 외부 AI 서비스가 정해진 형식으로 데이터를 주고받는 통로.',
    analogy: '홀(프론트엔드)의 주문을 주방(백엔드)에 정확히 전달하고 음식을 가져오는 웨이터예요.'
  },
  {
    term: 'API 키',
    english: 'API Key',
    category: '웹·앱 구조',
    definition: '외부 AI나 데이터 서비스에 내 앱이 정당한 사용자인지 증명하고 사용량·요금을 기록하기 위해 발급받는 비밀 문자열 비밀번호.',
    analogy: '단골 식당 주방에 주문을 넣을 때 내 신분과 결제 한도를 확인시켜 주는 VIP 출입증 겸 후불 결제 카드예요.'
  },
  {
    term: '데이터베이스',
    english: 'Database (DB)',
    category: '웹·앱 구조',
    definition: '회원 정보, 글, 결제 내역 등을 잃어버리지 않고 체계적으로 저장하고 꺼내 쓰는 저장소.',
    analogy: '모든 식재료와 장부를 종류별로 정리해 둔 대형 냉장고와 서류 캐비닛이에요.'
  },
  {
    term: 'DOM',
    english: 'Document Object Model',
    category: '웹·앱 구조',
    definition: '웹 브라우저가 HTML 코드를 해석해 화면의 버튼·제목·박스 같은 요소로 조립해 둔 구조.',
    analogy: '설계도(HTML)를 보고 실제 무대 위에 세워진 소품 배치도예요.'
  },
  {
    term: '반응형 웹',
    english: 'Responsive Web',
    category: '웹·앱 구조',
    definition: 'PC 큰 화면, 태블릿, 스마트폰 작은 화면 크기에 맞춰 레이아웃이 자동으로 알맞게 변하는 웹 디자인.',
    analogy: '어떤 모양의 컵에 부어도 그 모양에 맞게 채워지는 물처럼 화면 크기에 맞춰 변하는 화면이에요.'
  },
  {
    term: '로컬 스토리지',
    english: 'localStorage',
    category: '웹·앱 구조',
    definition: '별도 서버나 DB 없이도 사용자가 입력한 할 일·가계부·학습 진도 같은 데이터를 내 웹 브라우저 안에 저장해 새로고침해도 유지하는 기능.',
    analogy: '도서관에 맡기지 않고 내 책상 서랍에 메모장을 넣어 두어 다음에 열어도 그대로 꺼내 보는 것과 같아요.'
  },
  {
    term: '웹 오디오 API',
    english: 'Web Audio API',
    category: '웹·앱 구조',
    definition: '외부 MP3 파일 없이 브라우저 자체에서 코드로 효과음과 배경음악(BGM)을 실시간 합성해 재생하는 웹 표준 기능.',
    analogy: '녹음된 음반을 틀지 않고 브라우저 안에 내장된 미니 전자 키보드로 바로 소리를 연주하는 기능이에요.'
  },
  {
    term: 'Git (깃)',
    english: 'Git',
    category: '버전·배포',
    definition: '내 컴퓨터에서 코드 변경 내역을 시점별로 기록하고, 필요할 때 과거로 되돌릴 수 있는 버전 관리 도구.',
    analogy: '게임을 하다가 보스전 직전에 저장해 두는 세이브 포인트 시스템이에요.'
  },
  {
    term: 'GitHub (깃허브)',
    english: 'GitHub',
    category: '버전·배포',
    definition: 'Git으로 기록한 프로젝트 폴더를 인터넷 클라우드에 백업하고 다른 사람과 공유·배포할 수 있는 웹사이트.',
    analogy: '내 컴퓨터에만 있던 세이브 파일을 안전하게 올려두는 구글 드라이브 + 개발자 SNS예요.'
  },
  {
    term: '저장소 (리포지토리)',
    english: 'Repository (Repo)',
    category: '버전·배포',
    definition: '하나의 프로젝트 파일들과 변경 이력이 모두 담겨 있는 Git/GitHub의 프로젝트 폴더.',
    analogy: '프로젝트 하나를 통째로 넣어두는 전용 보관함이에요.'
  },
  {
    term: '커밋',
    english: 'Commit',
    category: '버전·배포',
    definition: '작업한 변경 사항에 짧은 메모를 붙여 하나의 확정된 세이브 포인트로 저장하는 동작.',
    analogy: '"로그인 화면 완성" 같은 이름표를 붙여 세이브 버튼을 한 번 누르는 행동이에요.'
  },
  {
    term: '푸시 / 풀',
    english: 'Push / Pull',
    category: '버전·배포',
    definition: 'Push는 내 컴퓨터의 커밋을 GitHub에 올리는 것, Pull은 GitHub의 최신 내용을 내 컴퓨터로 내려받는 것.',
    analogy: 'Push는 클라우드에 업로드하기, Pull은 클라우드에서 최신 파일 다운로드하기예요.'
  },
  {
    term: '브랜치',
    english: 'Branch',
    category: '버전·배포',
    definition: '원본 코드(main)를 안전하게 둔 채 새 기능을 시험해 보기 위해 갈래를 나누어 작업하는 독립 공간.',
    analogy: '원본 문서는 그대로 두고 사본을 만들어 마음껏 디자인을 고쳐보는 실험실이에요.'
  },
  {
    term: '빌드',
    english: 'Build',
    category: '버전·배포',
    definition: '사람이 읽기 쉽게 작성한 개발용 코드를 브라우저나 OS가 빠르고 가볍게 실행할 수 있는 결과물로 포장하는 과정.',
    analogy: '부품과 반죽 상태의 재료를 손님에게 바로 내놓을 수 있는 완제품 도시락으로 포장하는 단계예요.'
  },
  {
    term: '배포',
    english: 'Deploy',
    category: '버전·배포',
    definition: '완성된 앱이나 웹사이트를 서버나 앱스토어에 올려 다른 사람들이 실제로 접속·설치할 수 있게 공개하는 일.',
    analogy: '인테리어와 조리 연습을 마친 가게의 문을 열고 손님을 맞이하는 그랜드 오픈이에요.'
  },
  {
    term: '시맨틱 버저닝',
    english: 'Semantic Versioning (SemVer)',
    category: '버전·배포',
    definition: '앱이나 라이브러리의 버전을 "Major.Minor.Patch"(예: 1.2.3) 세 자리 숫자로 표기해 변경 규모를 직관적으로 알리는 국제 표준 규칙.',
    analogy: '가게 간판 옆에 적어두는 개정 번호예요. 첫째 자리는 전면 리모델링, 둘째 자리는 신메뉴 추가, 셋째 자리는 작은 오타·고장 수리를 뜻해요.'
  },
  {
    term: '도메인 / 호스팅',
    english: 'Domain / Hosting',
    category: '버전·배포',
    definition: '호스팅은 웹사이트 파일을 24시간 띄워주는 인터넷 서버 공간이고, 도메인은 접속하기 쉬운 주소 이름(예: mysite.com)입니다.',
    analogy: '호스팅은 가게가 들어선 실제 건물 주소(땅)이고, 도메인은 사람들이 쉽게 찾아오는 간판 이름이에요.'
  },
  {
    term: '개인정보처리방침',
    english: 'Privacy Policy',
    category: '버전·배포',
    definition: '웹이나 앱이 사용자의 어떤 개인정보를 왜 수집하고, 얼마나 보관하며, 언제 어떻게 파기하는지 사용자에게 투명하게 알리는 법적 안내문입니다. 우리나라 「개인정보 보호법」 제30조 및 앱스토어·플레이스토어 심사에서 필수로 요구합니다.',
    analogy: '가게 입구에 붙여 두는 "손님 연락처는 예약 확인에만 쓰고 행사가 끝나면 즉시 파기합니다"라는 공개 약속 안내판이에요.'
  }
];
