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
    description: '필수 용어, 앱 형태, 프론트/백엔드, API Key 보안, 마크다운, 기술 도구, Node.js·Python·Git 설치, 앱 버전 관리를 먼저 배웁니다.'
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

// Redirects old pre-renumbering hash URLs and saved localStorage progress IDs seamlessly
export const LEGACY_LESSON_ID_MAP: Record<string, string> = {
  '05-1-creator-apps': '06-creator-apps',
  '06-glossary': '07-glossary',
  '07-app-types': '08-app-types',
  '08-frontend-backend': '09-frontend-backend',
  '09-api-key-guide': '10-api-key-guide',
  '10-markdown': '11-markdown',
  '11-tech-stack': '12-tech-stack',
  '12-computer-basics': '13-computer-basics',
  '13-dev-tools-install': '14-dev-tools-install',
  '14-antigravity-install': '16-antigravity-install',
  '15-antigravity-install': '16-antigravity-install',
  '15-google-ai-pro': '17-google-ai-pro',
  '16-google-ai-pro': '17-google-ai-pro',
  '16-antigravity-setup': '18-antigravity-setup',
  '17-antigravity-setup': '18-antigravity-setup',
  '17-antigravity-models': '19-antigravity-models',
  '18-antigravity-models': '19-antigravity-models',
  '18-virtual-environment': '20-virtual-environment',
  '19-virtual-environment': '20-virtual-environment',
  '19-antigravity-first-app': '21-antigravity-first-app',
  '20-antigravity-first-app': '21-antigravity-first-app',
  '20-practice-webpage': '23-practice-webpage',
  '21-practice-webpage': '23-practice-webpage',
  '22-practice-webpage': '23-practice-webpage',
  '21-scientific-calculator': '22-scientific-calculator',
  '21-practice-webapp': '25-practice-webapp',
  '22-practice-webapp': '25-practice-webapp',
  '24-practice-webapp': '25-practice-webapp',
  '23-practice-instagram-portfolio': '24-practice-instagram-portfolio',
  '22-practice-pwa': '26-practice-pwa',
  '23-practice-pwa': '26-practice-pwa',
  '24-practice-pwa': '26-practice-pwa',
  '25-practice-pwa': '26-practice-pwa',
  '23-practice-desktop': '27-practice-desktop',
  '24-practice-desktop': '27-practice-desktop',
  '25-practice-desktop': '27-practice-desktop',
  '26-practice-desktop': '27-practice-desktop',
  '24-practice-native': '28-practice-native',
  '25-practice-native': '28-practice-native',
  '26-practice-native': '28-practice-native',
  '27-practice-native': '28-practice-native',
  '25-practice-crossplatform': '29-practice-crossplatform',
  '26-practice-crossplatform': '29-practice-crossplatform',
  '27-practice-crossplatform': '29-practice-crossplatform',
  '28-practice-crossplatform': '29-practice-crossplatform',
  '26-practice-gemini-api': '30-practice-gemini-api',
  '27-practice-gemini-api': '30-practice-gemini-api',
  '28-practice-gemini-api': '30-practice-gemini-api',
  '29-practice-gemini-api': '30-practice-gemini-api',
  '27-practice-kexaone-chatbot': '31-practice-kexaone-chatbot',
  '28-practice-kexaone-chatbot': '31-practice-kexaone-chatbot',
  '29-practice-kexaone-chatbot': '31-practice-kexaone-chatbot',
  '30-practice-kexaone-chatbot': '31-practice-kexaone-chatbot',
  '27-1-practice-motion-graphics': '32-practice-motion-graphics',
  '29-practice-motion-graphics': '32-practice-motion-graphics',
  '30-practice-motion-graphics': '32-practice-motion-graphics',
  '31-practice-motion-graphics': '32-practice-motion-graphics',
  '28-github-intro-signup': '33-github-intro-signup',
  '30-github-intro-signup': '33-github-intro-signup',
  '31-github-intro-signup': '33-github-intro-signup',
  '32-github-intro-signup': '33-github-intro-signup',
  '29-github-repo-manage': '34-github-repo-manage',
  '31-github-repo-manage': '34-github-repo-manage',
  '32-github-repo-manage': '34-github-repo-manage',
  '33-github-repo-manage': '34-github-repo-manage',
  '30-github-pages': '35-github-pages',
  '32-github-pages': '35-github-pages',
  '33-github-pages': '35-github-pages',
  '34-github-pages': '35-github-pages',
  '31-mcp-definition': '36-mcp-definition',
  '33-mcp-definition': '36-mcp-definition',
  '34-mcp-definition': '36-mcp-definition',
  '35-mcp-definition': '36-mcp-definition',
  '32-korean-free-mcp': '37-korean-free-mcp',
  '34-korean-free-mcp': '37-korean-free-mcp',
  '35-korean-free-mcp': '37-korean-free-mcp',
  '36-korean-free-mcp': '37-korean-free-mcp',
  '33-mcp-how-to-use': '38-mcp-how-to-use',
  '35-mcp-how-to-use': '38-mcp-how-to-use',
  '36-mcp-how-to-use': '38-mcp-how-to-use',
  '37-mcp-how-to-use': '38-mcp-how-to-use',
  '34-mcp-app-dev-basics': '39-mcp-app-dev-basics',
  '36-mcp-app-dev-basics': '39-mcp-app-dev-basics',
  '37-mcp-app-dev-basics': '39-mcp-app-dev-basics',
  '38-mcp-app-dev-basics': '39-mcp-app-dev-basics',
  '35-mcp-app-dev-practice': '40-mcp-app-dev-practice',
  '37-mcp-app-dev-practice': '40-mcp-app-dev-practice',
  '38-mcp-app-dev-practice': '40-mcp-app-dev-practice',
  '39-mcp-app-dev-practice': '40-mcp-app-dev-practice',
  '36-developer-certificates': '41-developer-certificates',
  '38-developer-certificates': '41-developer-certificates',
  '39-developer-certificates': '41-developer-certificates',
  '40-developer-certificates': '41-developer-certificates',
  '37-build-and-deploy': '42-build-and-deploy',
  '39-build-and-deploy': '42-build-and-deploy',
  '40-build-and-deploy': '42-build-and-deploy',
  '41-build-and-deploy': '42-build-and-deploy',
  '38-debugging-guide': '43-debugging-guide',
  '40-debugging-guide': '43-debugging-guide',
  '41-debugging-guide': '43-debugging-guide',
  '42-debugging-guide': '43-debugging-guide',
  '39-security-cost-license': '44-security-cost-license',
  '41-security-cost-license': '44-security-cost-license',
  '42-security-cost-license': '44-security-cost-license',
  '43-security-cost-license': '44-security-cost-license',
  '40-privacy-policy': '45-privacy-policy',
  '42-privacy-policy': '45-privacy-policy',
  '43-privacy-policy': '45-privacy-policy',
  '44-privacy-policy': '45-privacy-policy'
};

export function resolveLessonId(id: string): string {
  return LEGACY_LESSON_ID_MAP[id] ?? id;
}

export function getLessonById(id: string): Lesson | undefined {
  const resolved = resolveLessonId(id);
  return ALL_LESSONS.find((lesson) => lesson.id === resolved);
}

export function getPartById(id: string): PartInfo | undefined {
  return PARTS.find((part) => part.id === id);
}
