import { Lesson, PartInfo } from '../types/curriculum';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';
import { LESSONS_PART_3 } from './lessonsPart3';
import { LESSONS_PART_3_PROJECTS } from './lessonsPart3Projects';
import { LESSONS_PART_4 } from './lessonsPart4';
import { LESSONS_PART_5 } from './lessonsPart5';
import { LESSONS_PART_6 } from './lessonsPart6';

export const PARTS: PartInfo[] = [
  {
    id: 'part-1',
    badge: 'Part 1',
    colorIndex: 1,
    title: '바이브 코딩 첫걸음',
    description: '바이브 코딩의 원리를 이해하고 ChatGPT 미니 게임 제작부터 크리에이터 요셉의 실전 앱 16선 쇼케이스까지 둘러봅니다.'
  },
  {
    id: 'part-2',
    badge: 'Part 2',
    colorIndex: 2,
    title: '앱 개발 기초 지식 & 기술',
    description: '필수 용어, 앱 형태, 프론트/백엔드, API Key 보안, 마크다운, 기술 도구, Node.js·Python·Git 설치를 먼저 배웁니다.'
  },
  {
    id: 'part-3',
    badge: 'Part 3',
    colorIndex: 3,
    title: '구글 안티그래비티 마스터',
    description: '안티그래비티 설치·요금제·모델·가상환경 구축부터 웹·데스크톱·모바일·AI API(Gemini·K-EXAONE)·모션그래픽 실전 제작까지 익힙니다.'
  },
  {
    id: 'part-4',
    badge: 'Part 4',
    colorIndex: 4,
    title: '깃허브(GitHub) 입문과 공개',
    description: 'GitHub 가입부터 저장소 관리, 무료 GitHub Pages 웹사이트 개설까지 차근차근 진행합니다.'
  },
  {
    id: 'part-5',
    badge: 'Part 5',
    colorIndex: 5,
    title: 'MCP 활용 마스터',
    description: 'MCP 개념부터 카카오 PlayMCP·공공데이터 등 국내 무료 MCP, 안티그래비티 연결법, 실무 앱 제작 4가지 예시를 배웁니다.'
  },
  {
    id: 'part-6',
    badge: 'Part 6',
    colorIndex: 6,
    title: '세상에 배포 & 실전 가이드',
    description: '애플·MS 개발자 인증서, 빌드 후 배포 방법, 디버깅·보안 수칙, 개인정보처리방침 고지까지 마무리합니다.'
  }
];

export const ALL_LESSONS: Lesson[] = [
  ...LESSONS_PART_1,
  ...LESSONS_PART_2,
  ...LESSONS_PART_3,
  ...LESSONS_PART_3_PROJECTS,
  ...LESSONS_PART_4,
  ...LESSONS_PART_5,
  ...LESSONS_PART_6
];

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export function getPartById(id: string): PartInfo | undefined {
  return PARTS.find((part) => part.id === id);
}
