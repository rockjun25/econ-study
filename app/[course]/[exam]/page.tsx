'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { getCourse, getExamContent } from '@/lib/courses';
import type { Topic } from '@/lib/types';

interface Props {
  params: Promise<{ course: string; exam: string }>;
}

export default function ExamPage({ params }: Props) {
  const { course: courseId, exam: examType } = use(params);
  const [activeTab, setActiveTab] = useState<'concepts' | 'practice'>('concepts');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [expandedQs, setExpandedQs] = useState<Set<string>>(new Set());

  const course = getCourse(courseId);
  if (!course) notFound();

  const examKey = examType as 'midterm' | 'final';
  const examContent = getExamContent(courseId, examKey);
  if (!examContent) notFound();

  const examLabel = examKey === 'midterm' ? '중간고사' : '기말고사';
  const currentTopic = selectedTopic
    ? examContent.topics.find((t) => t.id === selectedTopic)
    : examContent.topics[0];

  const toggleQ = (id: string) => {
    setExpandedQs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', fontSize: '13px', color: '#787774' }}>
        <a href={`/${courseId}`} style={{ color: '#787774', textDecoration: 'none' }}>
          {course.nameShort}
        </a>
        <span style={{ color: '#EAEAEA' }}>/</span>
        <span style={{ color: '#111111', fontWeight: 500 }}>{examLabel}</span>
      </div>

      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 700, letterSpacing: '-0.03em', color: '#111111', margin: '0 0 6px' }}>
              {course.name} — {examLabel}
            </h1>
            <p style={{ color: '#787774', fontSize: '13px', margin: 0 }}>
              {examContent.range}
              {examContent.examType && ` · ${examContent.examType}`}
            </p>
          </div>
          <div
            style={{
              padding: '8px 16px',
              background: course.color,
              borderRadius: '8px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '20px', fontWeight: 700, color: course.accent, letterSpacing: '-0.02em' }}>
              {examContent.weight}%
            </div>
            <div style={{ fontSize: '10px', color: course.accent, opacity: 0.7, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              배점
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '24px', alignItems: 'start' }}>
        {/* Topic list */}
        <div style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: '8px', overflow: 'hidden' }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid #EAEAEA', fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#787774' }}>
            주제
          </div>
          {examContent.topics.map((topic) => {
            const isActive = (currentTopic?.id === topic.id);
            return (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic.id)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 14px',
                  background: isActive ? course.color : 'transparent',
                  border: 'none',
                  borderBottom: '1px solid #EAEAEA',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? course.accent : '#444444',
                  transition: 'background 150ms',
                  lineHeight: 1.4,
                }}
              >
                {topic.title}
                {topic.lectureRef && (
                  <span style={{ display: 'block', fontSize: '11px', color: isActive ? course.accent : '#ABABAB', fontWeight: 400, marginTop: '2px' }}>
                    {topic.lectureRef}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Content area */}
        <div>
          {/* Tab switcher */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '20px', background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: '8px', padding: '4px', width: 'fit-content' }}>
            {(['concepts', 'practice'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '6px 16px',
                  borderRadius: '5px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 500,
                  background: activeTab === tab ? '#111111' : 'transparent',
                  color: activeTab === tab ? '#FFFFFF' : '#787774',
                  transition: 'all 150ms',
                }}
              >
                {tab === 'concepts' ? '핵심 개념' : '연습문제'}
              </button>
            ))}
          </div>

          {currentTopic && (
            <>
              {activeTab === 'concepts' && (
                <ConceptsTab topic={currentTopic} accentColor={course.color} accentText={course.accent} />
              )}
              {activeTab === 'practice' && (
                <PracticeTab topic={currentTopic} expandedQs={expandedQs} onToggle={toggleQ} />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ConceptsTab({ topic, accentColor, accentText }: { topic: Topic; accentColor: string; accentText: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h2 style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.02em', color: '#111111', margin: 0 }}>
        {topic.title}
      </h2>
      {topic.concepts.map((concept, i) => (
        <div
          key={i}
          style={{
            background: '#FFFFFF',
            border: '1px solid #EAEAEA',
            borderRadius: '10px',
            padding: '24px',
            animationDelay: `${i * 80}ms`,
          }}
          className="animate-fade-up"
        >
          <h3
            style={{
              fontSize: '15px',
              fontWeight: 600,
              color: '#111111',
              margin: '0 0 12px',
              letterSpacing: '-0.01em',
            }}
          >
            {concept.title}
          </h3>
          <p
            style={{
              fontSize: '14px',
              color: '#444444',
              margin: '0 0 16px',
              lineHeight: 1.7,
            }}
          >
            {concept.explanation}
          </p>
          <div
            style={{
              background: accentColor,
              borderRadius: '6px',
              padding: '14px 16px',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: accentText,
                marginBottom: '8px',
              }}
            >
              핵심 포인트
            </div>
            <ul style={{ margin: 0, padding: '0 0 0 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {concept.keyPoints.map((point, j) => (
                <li key={j} style={{ fontSize: '13px', color: accentText, lineHeight: 1.5 }}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

function PracticeTab({
  topic,
  expandedQs,
  onToggle,
}: {
  topic: Topic;
  expandedQs: Set<string>;
  onToggle: (id: string) => void;
}) {
  const typeLabel = {
    concept: '개념',
    calculation: '계산',
    shortAnswer: '단답',
  };

  const diffColor = {
    basic: { bg: '#EDF3EC', text: '#346538' },
    intermediate: { bg: '#FBF3DB', text: '#956400' },
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.02em', color: '#111111', margin: 0 }}>
          {topic.title} 연습문제
        </h2>
        <span style={{ fontSize: '13px', color: '#787774' }}>
          {topic.practiceQuestions.length}문제
        </span>
      </div>

      {topic.practiceQuestions.length === 0 ? (
        <div
          style={{
            background: '#FFFFFF',
            border: '1px solid #EAEAEA',
            borderRadius: '10px',
            padding: '40px',
            textAlign: 'center',
            color: '#ABABAB',
            fontSize: '14px',
          }}
        >
          아직 준비 중입니다.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {topic.practiceQuestions.map((q, i) => {
            const qId = `${topic.id}-q${i}`;
            const isExpanded = expandedQs.has(qId);
            const diff = diffColor[q.difficulty];

            return (
              <div
                key={i}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #EAEAEA',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
                className="animate-fade-up"
              >
                <button
                  onClick={() => onToggle(qId)}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <span
                      style={{
                        flexShrink: 0,
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#F7F6F3',
                        border: '1px solid #EAEAEA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: '#787774',
                        marginTop: '1px',
                      }}
                    >
                      {i + 1}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: '6px', marginBottom: '8px', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            padding: '2px 7px',
                            borderRadius: '9999px',
                            background: diff.bg,
                            color: diff.text,
                          }}
                        >
                          {q.difficulty === 'basic' ? '기본' : '심화'}
                        </span>
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            padding: '2px 7px',
                            borderRadius: '9999px',
                            background: '#F7F6F3',
                            color: '#787774',
                          }}
                        >
                          {typeLabel[q.type]}
                        </span>
                        {q.isLectureExercise && (
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 600,
                              letterSpacing: '0.05em',
                              textTransform: 'uppercase',
                              padding: '2px 7px',
                              borderRadius: '9999px',
                              background: '#EDE9FE',
                              color: '#5B21B6',
                            }}
                          >
                            강의 수록
                          </span>
                        )}
                        {q.isLikely && (
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 600,
                              letterSpacing: '0.05em',
                              textTransform: 'uppercase',
                              padding: '2px 7px',
                              borderRadius: '9999px',
                              background: '#FDEBEC',
                              color: '#9F2F2D',
                            }}
                          >
                            출제 예상
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: '14px', color: '#222222', margin: 0, lineHeight: 1.6, fontWeight: 500 }}>
                        {q.question}
                      </p>
                    </div>
                    <span style={{ color: '#ABABAB', fontSize: '16px', flexShrink: 0 }}>
                      {isExpanded ? '−' : '+'}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div
                    style={{
                      padding: '0 20px 18px 54px',
                      borderTop: '1px solid #F3F3F3',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: '#787774',
                        margin: '14px 0 8px',
                      }}
                    >
                      모범 답안
                    </div>
                    <p style={{ fontSize: '14px', color: '#333333', margin: 0, lineHeight: 1.7 }}>
                      {q.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
