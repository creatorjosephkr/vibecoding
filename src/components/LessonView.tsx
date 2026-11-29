import { CheckCircle2, Circle, Clock, Target } from 'lucide-react';
import { ALL_LESSONS, getPartById } from '../data/curriculum';
import { Lesson } from '../types/curriculum';
import { ContentBlocks } from './ContentBlocks';

interface LessonViewProps {
  lesson: Lesson;
  isCompleted: boolean;
  essentialOnly: boolean;
  onToggleComplete: (id: string) => void;
  onSelectLesson: (id: string) => void;
  onSelectHome: () => void;
}

export function LessonView({
  lesson,
  isCompleted,
  essentialOnly,
  onToggleComplete,
  onSelectLesson,
  onSelectHome
}: LessonViewProps) {
  const part = getPartById(lesson.partId);
  const followEssentialTrack = essentialOnly && Boolean(lesson.isEssential);
  const navLessons = followEssentialTrack
    ? ALL_LESSONS.filter((l) => l.isEssential)
    : ALL_LESSONS;
  const currentIndex = navLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? navLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < navLessons.length - 1
      ? navLessons[currentIndex + 1]
      : null;

  return (
    <article className="lesson-article">
      <nav className="lesson-breadcrumb" aria-label="현재 위치">
        <button type="button" onClick={onSelectHome}>
          커리큘럼 홈
        </button>
        <span>/</span>
        <span>
          {part?.badge}: {part?.title}
        </span>
        <span>/</span>
        <span>{lesson.number}강</span>
      </nav>

      <header className="lesson-header">
        <div className="lesson-meta-row">
          {part && (
            <span className={`part-badge part-badge-${part.colorIndex}`}>
              {part.badge} · {part.title}
            </span>
          )}
          <span className={lesson.isEssential ? 'track-badge-essential' : 'track-badge-optional'}>
            {lesson.isEssential ? '입문자 필수 (0원 완주)' : '선택 심화'}
          </span>
          <span className="meta-pill">난이도: {lesson.difficulty}</span>
          <span className="meta-pill">
            <Clock size={13} />
            <span>예상 학습 {lesson.readingTime}</span>
          </span>
          {lesson.isSupplement && (
            <span className="meta-pill meta-pill-sup">AI 추천 보충 강의</span>
          )}
        </div>

        <h1 className="lesson-title">
          {lesson.number}. {lesson.title}
        </h1>
        <p className="lesson-summary">{lesson.summary}</p>
      </header>

      <section className="goals-card" aria-label="이 강의에서 배우는 것">
        <div className="goals-title">
          <Target size={17} />
          <span>이번 강의 핵심 목표</span>
        </div>
        <ul className="goals-list">
          {lesson.goals.map((goal, idx) => (
            <li key={idx}>{goal}</li>
          ))}
        </ul>
      </section>

      <ContentBlocks blocks={lesson.blocks} />

      <footer className="lesson-footer">
        <div className="complete-toggle-row">
          <div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>
              이 강의를 모두 읽고 이해했나요?
            </div>
            <div style={{ fontSize: '13px', color: '#475569' }}>
              완료 표시를 누르면 내 학습 진행률에 자동 저장됩니다.
            </div>
          </div>

          <button
            type="button"
            className={`complete-toggle-btn ${isCompleted ? 'is-done' : ''}`}
            onClick={() => onToggleComplete(lesson.id)}
          >
            {isCompleted ? <CheckCircle2 size={18} /> : <Circle size={18} />}
            <span>{isCompleted ? '학습 완료됨' : '학습 완료로 표시'}</span>
          </button>
        </div>

        <div className="prev-next-grid">
          {prevLesson ? (
            <button
              type="button"
              className="prev-next-card"
              onClick={() => onSelectLesson(prevLesson.id)}
            >
              <span className="prev-next-dir">
                {followEssentialTrack ? '← 이전 필수 강의' : '← 이전 강의'}
              </span>
              <span className="prev-next-title">
                {prevLesson.number}. {prevLesson.title}
              </span>
            </button>
          ) : (
            <button type="button" className="prev-next-card" onClick={onSelectHome}>
              <span className="prev-next-dir">← 처음으로</span>
              <span className="prev-next-title">전체 커리큘럼 홈으로 이동</span>
            </button>
          )}

          {nextLesson ? (
            <button
              type="button"
              className="prev-next-card is-next"
              onClick={() => onSelectLesson(nextLesson.id)}
            >
              <span className="prev-next-dir">
                {followEssentialTrack ? '다음 필수 강의 →' : '다음 강의 →'}
              </span>
              <span className="prev-next-title">
                {nextLesson.number}. {nextLesson.title}
              </span>
            </button>
          ) : (
            <button type="button" className="prev-next-card is-next" onClick={onSelectHome}>
              <span className="prev-next-dir">완주 완료 →</span>
              <span className="prev-next-title">전체 커리큘럼 로드맵 보기</span>
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
