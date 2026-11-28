import { useState } from 'react';
import { Cpu } from 'lucide-react';

type PlanType = 'free' | 'pro-trial' | 'pro-paid' | 'ultra';
type TaskType = 'daily' | 'complex' | 'quick' | 'visual';

interface Recommendation {
  model: string;
  thinking: string;
  reason: string;
}

const PLAN_LABELS: { id: PlanType; label: string }[] = [
  { id: 'free', label: 'Free / Google AI Plus' },
  { id: 'pro-trial', label: 'Google AI Pro (무료 체험)' },
  { id: 'pro-paid', label: 'Google AI Pro (유료)' },
  { id: 'ultra', label: 'Google AI Ultra / Enterprise' }
];

const TASK_LABELS: { id: TaskType; label: string }[] = [
  { id: 'daily', label: '새 기능 구현 · 일반 앱 제작' },
  { id: 'complex', label: '복잡한 구조 설계 · 어려운 버그' },
  { id: 'quick', label: '문구 수정 · 간단한 코드 정리' },
  { id: 'visual', label: 'UI 시안 · 설명 이미지 생성' }
];

function getRecommendation(plan: PlanType, task: TaskType): Recommendation {
  if (task === 'visual') {
    return {
      model: '기본 대화 모델 + Nano Banana 2 (자동 호출)',
      thinking: 'Medium',
      reason:
        'UI 목업, 아이콘, 구조 그림이 필요할 때는 "이 화면 시안 이미지로 그려줘"라고 말하면 안티그래비티가 내장 이미지 모델 Nano Banana 2를 자동으로 호출해 줍니다.'
    };
  }

  if (plan === 'free' || plan === 'pro-trial') {
    return {
      model: 'Gemini 4 Hydrogen',
      thinking: task === 'complex' ? 'High 또는 Extra' : task === 'quick' ? 'Low' : 'Medium',
      reason:
        plan === 'free'
          ? '무료·Plus 요금제에서는 빠르고 효율적인 Gemini 4 Hydrogen을 사용할 수 있습니다. 어려운 문제일수록 Thinking Level을 High나 Extra로 올려보세요.'
          : '일반 Pro 무료 체험 상태에서는 기본 모델이 Gemini 4 Hydrogen으로 제공됩니다. Orchestrator나 Neon, Claude 5.5 모델이 필요하다면 유료 구독 전환이 필요합니다.'
    };
  }

  if (task === 'daily') {
    return {
      model: 'Orchestrator (추천 기본값)',
      thinking: '자동 조절 (플래너 Neon + 실행기 Hydrogen)',
      reason:
        '플래너 모델이 꼼꼼히 계획을 세우고 빠른 실행기 모델이 파일을 고친 뒤 결과를 검수합니다. 품질과 속도, 할당량 효율의 균형이 가장 뛰어납니다.'
    };
  }

  if (task === 'complex') {
    return {
      model: 'Gemini 4 Neon (또는 Claude Opus 5.5 thinking)',
      thinking: 'High 또는 Extra',
      reason:
        '최대 512K 컨텍스트와 최고 수준의 추론력을 갖춘 Gemini 4 Neon(High/Extra)이 복잡한 에러 추적과 다중 파일 설계에 가장 안정적입니다.'
    };
  }

  return {
    model: 'Gemini 4 Hydrogen',
    thinking: 'Low 또는 Medium',
    reason:
      '버튼 색상 변경, 오타 수정, 문서 정리처럼 단순한 작업은 가장 가볍고 빠른 Gemini 4 Hydrogen을 쓰면 대기 시간과 Pro 할당량을 크게 아낄 수 있습니다.'
  };
}

export function ModelRecommender() {
  const [plan, setPlan] = useState<PlanType>('pro-paid');
  const [task, setTask] = useState<TaskType>('daily');

  const rec = getRecommendation(plan, task);

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title">
          <Cpu size={20} color="#6d28d9" />
          <span>내 상황에 딱 맞는 안티그래비티 모델 추천기</span>
        </div>
        <span className="widget-badge">인터랙티브 도구</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
            1. 현재 이용 중인 요금제를 선택하세요
          </div>
          <div className="tab-row" style={{ marginBottom: 0 }}>
            {PLAN_LABELS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`tab-btn ${plan === item.id ? 'is-active' : ''}`}
                onClick={() => setPlan(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
            2. 지금 하려는 작업은 무엇인가요?
          </div>
          <div className="tab-row" style={{ marginBottom: 0 }}>
            {TASK_LABELS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`tab-btn ${task === item.id ? 'is-active' : ''}`}
                onClick={() => setTask(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="recommender-result">
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#1d4ed8', marginBottom: '4px' }}>
            추천 선택 조합
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
            {rec.model}
          </div>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
            추천 Thinking Level: {rec.thinking}
          </div>
          <p style={{ fontSize: '14px', color: '#1e293b', lineHeight: 1.65 }}>{rec.reason}</p>
        </div>
      </div>
    </div>
  );
}
