export type InteractiveWidgetId =
  | 'html-game'
  | 'model-recommender'
  | 'glossary'
  | 'app-type-chooser'
  | 'markdown-playground'
  | 'deploy-path-finder'
  | 'creator-apps-showcase'
  | 'motion-graphics-studio'
  | 'motion-logo-studio';

export type ContentBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | {
      type: 'callout';
      variant: 'tip' | 'warning' | 'info' | 'mission';
      title: string;
      text: string;
    }
  | {
      type: 'comparison';
      left: { badge: string; title: string; items: string[]; highlight?: boolean };
      right: { badge: string; title: string; items: string[]; highlight?: boolean };
    }
  | {
      type: 'steps';
      items: { title: string; description: string; tip?: string }[];
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'code';
      label: string;
      code: string;
    }
  | {
      type: 'cards';
      columns?: 2 | 3;
      items: { tag?: string; title: string; description: string }[];
    }
  | {
      type: 'diagram';
      caption: string;
      nodes: { title: string; sub: string }[];
    }
  | {
      type: 'checklist';
      title: string;
      items: string[];
    }
  | {
      type: 'interactive';
      widgetId: InteractiveWidgetId;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption: string;
      url?: string;
    }
  | {
      type: 'imageGrid';
      items: {
        badge?: string;
        src: string;
        alt: string;
        caption: string;
        url?: string;
      }[];
    }
  | {
      type: 'links';
      items: {
        badge?: string;
        title: string;
        description: string;
        url: string;
        buttonLabel: string;
        highlight?: boolean;
      }[];
    };

export interface Lesson {
  id: string;
  number: string;
  partId: string;
  title: string;
  summary: string;
  readingTime: string;
  difficulty: '입문' | '기초' | '실전';
  isSupplement?: boolean;
  isEssential?: boolean;
  goals: string[];
  blocks: ContentBlock[];
}

export interface PartInfo {
  id: string;
  badge: string;
  colorIndex: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  description: string;
}

export interface GlossaryItem {
  term: string;
  english: string;
  category: 'AI·프롬프트' | '개발 기초' | '웹·앱 구조' | '버전·배포';
  definition: string;
  analogy: string;
}
