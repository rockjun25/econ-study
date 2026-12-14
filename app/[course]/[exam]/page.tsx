'use client';

import { useState, useEffect, use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCourse, getExamContent } from '@/lib/courses';
import type { Topic, GlossaryItem, MultiChoiceQuestion } from '@/lib/types';
import EconDiagram from '@/components/EconDiagrams';

interface Props {
  params: Promise<{ course: string; exam: string }>;
}

type TabKey = 'glossary' | 'concepts' | 'quiz' | 'practice';

export default function ExamPage({ params }: Props) {
  const { course: courseId, exam: examType } = use(params);
  const course = getCourse(courseId);
  if (!course) notFound();

  const examKey = examType as 'midterm' | 'final';
  const examContent = getExamContent(courseId, examKey);
  if (!examContent) notFound();

  const hasGlossary = Boolean(examContent.glossary && examContent.glossary.length > 0);
  const hasQuiz = Boolean(examContent.multiChoiceQuiz && examContent.multiChoiceQuiz.length > 0);
  const hasNumberedStudy = Boolean(
    examContent.multiChoiceQuiz && examContent.multiChoiceQuiz.some((q) => q.conceptDetail)
  );

  const [activeTab, setActiveTab] = useState<TabKey>(hasNumberedStudy ? 'quiz' : 'concepts');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [expandedQs, setExpandedQs] = useState<Set<string>>(new Set());
  const [showNotices, setShowNotices] = useState<boolean>(false);
  const [doneTopics, setDoneTopics] = useState<string[]>([]);

  const storageKey = `econ-study-done-${courseId}-${examKey}`;
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) setDoneTopics(JSON.parse(saved));
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [storageKey]);

  const toggleDoneTopic = (topicId: string) => {
    setDoneTopics((prev) => {
      const next = prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const examLabel = examKey === 'midterm' ? '중간고사' : '기말고사';
  const currentTopicIndex = selectedTopic
    ? Math.max(0, examContent.topics.findIndex((t) => t.id === selectedTopic))
    : 0;
  const currentTopic = examContent.topics[currentTopicIndex];
  const prevTopic = currentTopicIndex > 0 ? examContent.topics[currentTopicIndex - 1] : null;
  const nextTopic =
    currentTopicIndex < examContent.topics.length - 1
      ? examContent.topics[currentTopicIndex + 1]
      : null;

  const doneCount = examContent.topics.filter((t) => doneTopics.includes(t.id)).length;
  const progressPct = examContent.topics.length
    ? Math.round((doneCount / examContent.topics.length) * 100)
    : 0;

  const toggleQ = (id: string) => {
    setExpandedQs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isSingleChoiceQuiz = Boolean(
    examContent.multiChoiceQuiz &&
      examContent.multiChoiceQuiz.length > 0 &&
      examContent.multiChoiceQuiz.every((q) => q.answers.length === 1)
  );

  const tabs: { key: TabKey; label: string; show: boolean }[] = [
    {
      key: 'quiz',
      label: hasNumberedStudy
        ? `번호별 문제 · 개념 · 해설 (${examContent.multiChoiceQuiz?.length ?? 0})`
        : `${isSingleChoiceQuiz ? '실전 4지선다' : '실전 복수정답'} (${examContent.multiChoiceQuiz?.length ?? 0})`,
      show: hasQuiz,
    },
    { key: 'glossary', label: `약어 사전 (${examContent.glossary?.length ?? 0})`, show: hasGlossary },
    { key: 'concepts', label: hasNumberedStudy ? '계산 공식 요약' : '예상문제 + 개념설명', show: true },
    { key: 'practice', label: '주관식 · 연습문제만 보기', show: true },
  ];

  const needsTopicSidebar = activeTab === 'concepts' || activeTab === 'practice';

  return (
    <div style={{ width: '100%' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', fontSize: '14px', color: '#787774' }}>
        <Link href="/" style={{ color: '#787774', textDecoration: 'none' }}>
          통합 일정
        </Link>
        <span style={{ color: '#D8D8D8' }}>/</span>
        <Link href={`/${courseId}`} style={{ color: '#787774', textDecoration: 'none' }}>
          {course.nameShort}
        </Link>
        <span style={{ color: '#D8D8D8' }}>/</span>
        <span style={{ color: '#111111', fontWeight: 600 }}>{examLabel}</span>
      </div>

      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.03em', color: '#111111', margin: '0 0 10px' }}>
              {course.name} {examLabel}
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', fontSize: '14.5px', color: '#555555' }}>
              {examContent.examDate && (
                <span style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', padding: '5px 12px', borderRadius: '6px', fontWeight: 600, color: '#111111' }}>
                  일시: {examContent.examDate}
                </span>
              )}
              {examContent.location && (
                <span style={{ background: '#FDEBEC', border: '1px solid #F5C2C5', padding: '5px 12px', borderRadius: '6px', fontWeight: 600, color: '#9F2F2D' }}>
                  장소: {examContent.location}
                </span>
              )}
            </div>
            <p style={{ color: '#666664', fontSize: '15px', margin: '12px 0 0' }}>
              범위: {examContent.range}
              {examContent.examType && ` · ${examContent.examType}`}
            </p>
          </div>
          <div
            style={{
              padding: '10px 20px',
              background: course.color,
              borderRadius: '10px',
              textAlign: 'center',
              flexShrink: 0,
            }}
          >
            <div style={{ fontSize: '24px', fontWeight: 700, color: course.accent, letterSpacing: '-0.02em' }}>
              {examContent.weight}%
            </div>
            <div style={{ fontSize: '11px', color: course.accent, opacity: 0.8, fontWeight: 600 }}>
              성적 비중
            </div>
          </div>
        </div>

        {/* Collapsible exam notices */}
        {examContent.notices && examContent.notices.length > 0 && (
          <div style={{ marginTop: '14px', background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: '8px', overflow: 'hidden' }}>
            <button
              onClick={() => setShowNotices((v) => !v)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 14px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 600,
                color: '#9F2F2D',
              }}
            >
              <span>시험 당일 필수 유의사항 ({examContent.notices.length}가지)</span>
              <span>{showNotices ? '접기' : '펼치기'}</span>
            </button>
            {showNotices && (
              <ul style={{ margin: 0, padding: '0 18px 14px 32px', fontSize: '13px', color: '#444444', lineHeight: 1.7 }}>
                {examContent.notices.map((n, idx) => (
                  <li key={idx}>{n}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Main Tab switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '26px', background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: '10px', padding: '5px', width: 'fit-content' }}>
        {tabs.filter((t) => t.show).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '9px 20px',
              borderRadius: '7px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14.5px',
              fontWeight: activeTab === tab.key ? 600 : 500,
              background: activeTab === tab.key ? '#111111' : 'transparent',
              color: activeTab === tab.key ? '#FFFFFF' : '#666664',
              transition: 'all 150ms',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Glossary Tab */}
      {activeTab === 'glossary' && examContent.glossary && (
        <GlossaryTab items={examContent.glossary} accentColor={course.color} accentText={course.accent} />
      )}

      {/* Interactive Multi-Choice Quiz Tab */}
      {activeTab === 'quiz' && examContent.multiChoiceQuiz && (
        <MultiChoiceQuizTab
          questions={examContent.multiChoiceQuiz}
          accentColor={course.color}
          accentText={course.accent}
          examTypeLabel={examContent.examType}
        />
      )}

      {/* Concepts / Practice with Topic Sidebar */}
      {needsTopicSidebar && (
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '32px', alignItems: 'start' }}>
          <div style={{ background: '#FFFFFF', border: '1px solid #EAEAEA', borderRadius: '10px', overflow: 'hidden', position: 'sticky', top: '24px' }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid #EAEAEA' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12.5px', fontWeight: 600, color: '#666664', marginBottom: '8px' }}>
                <span>단원 목록</span>
                <span style={{ color: course.accent }}>{doneCount}/{examContent.topics.length} ({progressPct}%)</span>
              </div>
              <div style={{ height: '6px', background: '#F0F0F0', borderRadius: '9999px', overflow: 'hidden' }}>
                <div style={{ width: `${progressPct}%`, height: '100%', background: course.accent, transition: 'width 200ms' }} />
              </div>
            </div>
            <div style={{ maxHeight: 'calc(100vh - 180px)', overflowY: 'auto' }}>
              {examContent.topics.map((topic) => {
                const isActive = currentTopic?.id === topic.id;
                const isDone = doneTopics.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    onClick={() => {
                      setSelectedTopic(topic.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px 14px',
                      background: isActive ? course.color : 'transparent',
                      border: 'none',
                      borderBottom: '1px solid #EAEAEA',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? course.accent : isDone ? '#999999' : '#222222',
                      transition: 'background 150ms',
                      lineHeight: 1.45,
                    }}
                  >
                    <span style={{ fontSize: '13px', marginTop: '1px', flexShrink: 0 }}>
                      {isDone ? '✓' : '○'}
                    </span>
                    <span>
                      <span style={{ textDecoration: isDone && !isActive ? 'line-through' : 'none' }}>
                        {topic.title}
                      </span>
                      {topic.lectureRef && (
                        <span style={{ display: 'block', fontSize: '11.5px', color: isActive ? course.accent : '#999999', fontWeight: 400, marginTop: '2px' }}>
                          {topic.lectureRef}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            {currentTopic && activeTab === 'concepts' && (
              <>
                <ConceptsTab topic={currentTopic} accentColor={course.color} accentText={course.accent} />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    marginTop: '20px',
                    padding: '14px 18px',
                    background: '#FFFFFF',
                    border: '1px solid #EAEAEA',
                    borderRadius: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    onClick={() => {
                      if (prevTopic) {
                        setSelectedTopic(prevTopic.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    disabled={!prevTopic}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '6px',
                      border: '1px solid #EAEAEA',
                      background: prevTopic ? '#FFFFFF' : '#F7F6F3',
                      color: prevTopic ? '#111111' : '#BBBBBB',
                      fontSize: '13px',
                      fontWeight: 500,
                      cursor: prevTopic ? 'pointer' : 'not-allowed',
                    }}
                  >
                    ← 이전 단원
                  </button>

                  <button
                    onClick={() => toggleDoneTopic(currentTopic.id)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      border: 'none',
                      background: doneTopics.includes(currentTopic.id) ? '#346538' : course.color,
                      color: doneTopics.includes(currentTopic.id) ? '#FFFFFF' : course.accent,
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {doneTopics.includes(currentTopic.id) ? '✓ 학습 완료됨 (취소)' : '이 단원 완료 체크'}
                  </button>

                  <button
                    onClick={() => {
                      if (nextTopic) {
                        setSelectedTopic(nextTopic.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    disabled={!nextTopic}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '6px',
                      border: 'none',
                      background: nextTopic ? '#111111' : '#E5E5E5',
                      color: nextTopic ? '#FFFFFF' : '#999999',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: nextTopic ? 'pointer' : 'not-allowed',
                    }}
                  >
                    다음 단원 →
                  </button>
                </div>
              </>
            )}
            {currentTopic && activeTab === 'practice' && (
              <PracticeTab topic={currentTopic} expandedQs={expandedQs} onToggle={toggleQ} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function GlossaryTab({ items, accentColor, accentText }: { items: GlossaryItem[]; accentColor: string; accentText: string }) {
  return (
    <div className="animate-fade-up">
      <div style={{ marginBottom: '16px', fontSize: '15px', color: '#555555' }}>
        공부 시작 전 영어 약어와 기호를 일상 한국어 뜻으로 먼저 익히세요. (와이드 2열 보기)
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(600px, 1fr))', gap: '12px' }}>
        {items.map((item) => (
          <div
            key={item.term}
            style={{
              background: '#FFFFFF',
              border: '1px solid #EAEAEA',
              borderRadius: '10px',
              display: 'grid',
              gridTemplateColumns: '125px 1fr',
              gap: '16px',
              padding: '16px 20px',
              alignItems: 'start',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '14px',
                fontWeight: 700,
                background: accentColor,
                color: accentText,
                padding: '6px 10px',
                borderRadius: '6px',
                textAlign: 'center',
              }}
            >
              {item.term}
            </span>
            <div>
              <div style={{ fontSize: '12.5px', color: '#787774', fontWeight: 600, marginBottom: '4px' }}>
                {item.fullName}
              </div>
              <div style={{ fontSize: '15px', color: '#1F1F1F', lineHeight: 1.65 }}>
                {item.easyMeaning}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MultiChoiceQuizTab({
  questions,
  accentColor,
  accentText,
  examTypeLabel,
}: {
  questions: MultiChoiceQuestion[];
  accentColor: string;
  accentText: string;
  examTypeLabel?: string;
}) {
  const hasConceptDetails = questions.some((q) => q.conceptDetail);
  const [studyMode, setStudyMode] = useState<boolean>(hasConceptDetails);
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const isSingleChoice = questions.every((q) => q.answers.length === 1);
  const pointsPerQ = isSingleChoice ? 2 : 5;

  const toggleOption = (qId: string, optKey: string) => {
    if (studyMode || checked[qId]) return;
    setSelected((prev) => {
      if (isSingleChoice) {
        return { ...prev, [qId]: [optKey] };
      }
      const current = prev[qId] || [];
      const next = current.includes(optKey)
        ? current.filter((k) => k !== optKey)
        : [...current, optKey].sort();
      return { ...prev, [qId]: next };
    });
  };

  const checkOne = (qId: string) => {
    setChecked((prev) => ({ ...prev, [qId]: true }));
  };

  const resetAll = () => {
    setSelected({});
    setChecked({});
  };

  const isCorrect = (q: MultiChoiceQuestion) => {
    const picked = (selected[q.id] || []).slice().sort().join(',');
    const ans = q.answers.slice().sort().join(',');
    return picked === ans;
  };

  const checkedCount = questions.filter((q) => checked[q.id]).length;
  const correctCount = questions.filter((q) => checked[q.id] && isCorrect(q)).length;

  const scrollToQuestion = (id: string) => {
    const el = document.getElementById(`quiz-card-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#FFFFFF',
          border: '1px solid #EAEAEA',
          borderRadius: '10px',
          padding: '14px 20px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ fontSize: '14px', color: '#444444' }}>
          {hasConceptDetails ? (
            <>
              <strong>{examTypeLabel || '번호별 예상문제'}</strong> — 각 번호마다 문제 샘플 아래에 <strong>개념 설명 + 문제 해설</strong>이 바로 이어집니다.
            </>
          ) : isSingleChoice ? (
            <>실제 시험과 동일한 <strong>{examTypeLabel || '4지선다 단수 객관식 (문항당 2점, 총 40점 만점)'}</strong>입니다.</>
          ) : (
            <>실제 시험과 동일하게 <strong>정답을 모두 정확히 골라야 5점</strong>이며 부분점수는 없습니다.</>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {hasConceptDetails && (
            <div style={{ display: 'flex', background: '#F3F3F1', borderRadius: '8px', padding: '3px', gap: '3px' }}>
              <button
                onClick={() => setStudyMode(true)}
                style={{
                  padding: '6px 13px',
                  borderRadius: '6px',
                  border: 'none',
                  background: studyMode ? '#111111' : 'transparent',
                  color: studyMode ? '#FFFFFF' : '#555555',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                해설 바로 보기
              </button>
              <button
                onClick={() => setStudyMode(false)}
                style={{
                  padding: '6px 13px',
                  borderRadius: '6px',
                  border: 'none',
                  background: !studyMode ? '#111111' : 'transparent',
                  color: !studyMode ? '#FFFFFF' : '#555555',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                셀프 테스트
              </button>
            </div>
          )}

          {!studyMode && (
            <>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#111111' }}>
                채점: {correctCount} / {checkedCount}
                {!hasConceptDetails ? ` (${correctCount * pointsPerQ}점)` : ''}
              </span>
              <button
                onClick={resetAll}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: '1px solid #EAEAEA',
                  background: '#F7F6F3',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  color: '#555555',
                }}
              >
                전체 초기화
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Content Layout */}
      <div
        style={
          hasConceptDetails
            ? { display: 'grid', gridTemplateColumns: '260px 1fr', gap: '28px', alignItems: 'start' }
            : { display: 'block' }
        }
      >
        {/* Quick Jump Sidebar for Numbered Study */}
        {hasConceptDetails && (
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #EAEAEA',
              borderRadius: '10px',
              overflow: 'hidden',
              position: 'sticky',
              top: '20px',
            }}
          >
            <div style={{ padding: '12px 14px', borderBottom: '1px solid #EAEAEA', fontSize: '12.5px', fontWeight: 700, color: '#666664' }}>
              번호별 빠른 이동 ({questions.length}문항)
            </div>
            <div style={{ maxHeight: 'calc(100vh - 140px)', overflowY: 'auto' }}>
              {questions.map((q) => (
                <button
                  key={q.id}
                  onClick={() => scrollToQuestion(q.id)}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    padding: '9px 14px',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid #F3F3F1',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: '#333333',
                    lineHeight: 1.4,
                  }}
                >
                  {q.lecture}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Cards List */}
        <div
          style={
            hasConceptDetails
              ? { display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1060px' }
              : { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(600px, 1fr))', gap: '18px', alignItems: 'start' }
          }
        >
          {questions.map((q, idx) => {
            const picked = selected[q.id] || [];
            const isDone = Boolean(checked[q.id]);
            const ok = isDone && isCorrect(q);
            const showAnswer = studyMode || isDone;

            return (
              <div
                id={`quiz-card-${q.id}`}
                key={q.id}
                style={{
                  background: '#FFFFFF',
                  border: !studyMode && isDone ? (ok ? '1px solid #346538' : '1px solid #9F2F2D') : '1px solid #EAEAEA',
                  borderRadius: '12px',
                  padding: hasConceptDetails ? '26px 30px' : '20px 22px',
                  scrollMarginTop: '20px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      padding: '4px 11px',
                      borderRadius: '9999px',
                      background: accentColor,
                      color: accentText,
                    }}
                  >
                    {hasConceptDetails ? q.lecture : `Q${idx + 1} · ${q.lecture}`}
                  </span>

                  {studyMode && (
                    <span
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: '6px',
                        background: '#EDF3EC',
                        color: '#2B5B30',
                      }}
                    >
                      정답: {q.answers.map((a) => a.toUpperCase()).join(', ')}
                    </span>
                  )}

                  {!studyMode && isDone && (
                    <span
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 700,
                        color: ok ? '#346538' : '#9F2F2D',
                      }}
                    >
                      {ok
                        ? hasConceptDetails
                          ? '정답입니다!'
                          : `정답 (+${pointsPerQ}점)`
                        : `오답 (정답: ${q.answers.map((a) => a.toUpperCase()).join(', ')})`}
                    </span>
                  )}
                </div>

                <div style={{ fontSize: hasConceptDetails ? '17.5px' : '16px', fontWeight: 700, color: '#111111', marginBottom: '16px', lineHeight: 1.65 }}>
                  {q.question}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '18px' }}>
                  {q.options.map((opt) => {
                    const isPicked = picked.includes(opt.key);
                    const isAns = q.answers.includes(opt.key);
                    let bg = '#F9F9F8';
                    let border = '#EAEAEA';
                    if (showAnswer && isAns) {
                      bg = '#EDF3EC';
                      border = '#346538';
                    } else if (!studyMode && !isDone && isPicked) {
                      bg = accentColor;
                      border = accentText;
                    } else if (!studyMode && isDone && isPicked && !isAns) {
                      bg = '#FDEBEC';
                      border = '#9F2F2D';
                    }

                    return (
                      <button
                        key={opt.key}
                        onClick={() => toggleOption(q.id, opt.key)}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          width: '100%',
                          textAlign: 'left',
                          padding: '12px 15px',
                          borderRadius: '8px',
                          border: `1px solid ${border}`,
                          background: bg,
                          cursor: studyMode || isDone ? 'default' : 'pointer',
                          fontSize: '15px',
                          color: '#222222',
                          lineHeight: 1.6,
                        }}
                      >
                        <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', minWidth: '20px', color: showAnswer && isAns ? '#2B5B30' : '#444444' }}>
                          {opt.key}.
                        </span>
                        <span style={{ flex: 1, fontWeight: showAnswer && isAns ? 600 : 400 }}>{opt.text}</span>
                        {showAnswer && isAns && (
                          <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#2B5B30', flexShrink: 0, marginTop: '2px' }}>
                            정답
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {!studyMode && !isDone && (
                  <button
                    onClick={() => checkOne(q.id)}
                    disabled={picked.length === 0}
                    style={{
                      padding: '9px 18px',
                      borderRadius: '7px',
                      border: 'none',
                      background: picked.length === 0 ? '#E5E5E5' : '#111111',
                      color: picked.length === 0 ? '#999999' : '#FFFFFF',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      cursor: picked.length === 0 ? 'not-allowed' : 'pointer',
                    }}
                  >
                    채점하고 해설 보기
                  </button>
                )}

                {showAnswer && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '6px' }}>
                    {q.conceptDetail && (
                      <div
                        style={{
                          background: '#FFFDF5',
                          border: '1px solid #EFE3B8',
                          borderRadius: '10px',
                          padding: '18px 22px',
                        }}
                      >
                        <div style={{ fontSize: '13px', fontWeight: 700, color: '#8A5A00', marginBottom: '8px' }}>
                          개념 설명 (이 번호에서 꼭 알아야 할 핵심 원리)
                        </div>
                        <div style={{ fontSize: '15px', color: '#3B2F14', lineHeight: 1.85, whiteSpace: 'pre-line' }}>
                          {q.conceptDetail}
                        </div>
                      </div>
                    )}

                    {q.solutionDetail ? (
                      <div
                        style={{
                          background: '#F6F9F6',
                          border: '1px solid #D6E4D7',
                          borderRadius: '10px',
                          padding: '18px 22px',
                        }}
                      >
                        <div style={{ fontSize: '13px', fontWeight: 700, color: '#2B5B30', marginBottom: '8px' }}>
                          문제 해설 (정답 풀이 및 오답 선지 분석)
                        </div>
                        <div style={{ fontSize: '15px', color: '#253526', lineHeight: 1.85, whiteSpace: 'pre-line' }}>
                          {q.solutionDetail}
                        </div>
                      </div>
                    ) : (
                      <div style={{ background: '#F7F6F3', borderRadius: '8px', padding: '12px 14px', fontSize: '13.5px', color: '#333333', lineHeight: 1.65 }}>
                        <div style={{ fontWeight: 700, marginBottom: '4px', color: '#111111' }}>함정 선지 1줄 해설</div>
                        {q.trapNotes.map((note, ni) => (
                          <div key={ni}>• {note}</div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ConceptsTab({ topic, accentColor, accentText }: { topic: Topic; accentColor: string; accentText: string }) {
  const [showAnswers, setShowAnswers] = useState<boolean>(true);
  const hasPractice = topic.practiceQuestions && topic.practiceQuestions.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', maxWidth: '1120px' }}>
      <h2 style={{ fontSize: '23px', fontWeight: 700, letterSpacing: '-0.02em', color: '#111111', margin: 0 }}>
        {topic.title}
      </h2>

      {/* Top Section: Practice / Sample Questions & Model Answers FIRST */}
      {hasPractice && (
        <div
          style={{
            background: '#FFFFFF',
            border: `1.5px solid ${accentText}`,
            borderRadius: '12px',
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
          className="animate-fade-up"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  background: accentColor,
                  color: accentText,
                  marginBottom: '6px',
                }}
              >
                먼저 확인 · 이 단원 출제 예상문제 ({topic.practiceQuestions.length}문제)
              </span>
              <div style={{ fontSize: '14px', color: '#666664' }}>
                시험에 나올 문제와 모범 답안을 먼저 본 뒤, 바로 아래 개념 설명과 그래프로 원리를 이해하세요.
              </div>
            </div>
            <button
              onClick={() => setShowAnswers((v) => !v)}
              style={{
                padding: '6px 13px',
                borderRadius: '7px',
                border: '1px solid #DDDDDD',
                background: showAnswers ? '#111111' : '#FFFFFF',
                color: showAnswers ? '#FFFFFF' : '#333333',
                fontSize: '12.5px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {showAnswers ? '모범답안 가리기' : '모범답안 펼치기'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {topic.practiceQuestions.map((q, qi) => (
              <div
                key={qi}
                style={{
                  background: '#FAF9F6',
                  border: '1px solid #EAEAEA',
                  borderRadius: '10px',
                  padding: '18px 22px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: showAnswers ? '12px' : 0 }}>
                  <span
                    style={{
                      flexShrink: 0,
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: accentColor,
                      color: accentText,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 700,
                      marginTop: '2px',
                    }}
                  >
                    {qi + 1}
                  </span>
                  <div style={{ fontSize: '15.5px', fontWeight: 700, color: '#111111', lineHeight: 1.65 }}>
                    {q.question}
                  </div>
                </div>
                {showAnswers && (
                  <div
                    style={{
                      marginLeft: '34px',
                      background: '#FFFFFF',
                      border: '1px solid #E5E7E5',
                      borderLeft: `3.5px solid ${accentText}`,
                      borderRadius: '8px',
                      padding: '14px 18px',
                    }}
                  >
                    <div style={{ fontSize: '12px', fontWeight: 700, color: accentText, marginBottom: '6px' }}>
                      만점 모범 답안
                    </div>
                    <div style={{ fontSize: '14.5px', color: '#222222', lineHeight: 1.85, whiteSpace: 'pre-line' }}>
                      {q.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Divider Heading for Concept Explanations Below */}
      {hasPractice && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
          <span style={{ fontSize: '15px', fontWeight: 700, color: '#111111' }}>
            위 문제를 이해하기 위한 상세 개념 설명 · 비유 · 그래프
          </span>
          <div style={{ flex: 1, height: '1px', background: '#E2E2DF' }} />
        </div>
      )}

      {topic.concepts.map((concept, i) => (
        <div
          key={i}
          style={{
            background: '#FFFFFF',
            border: '1px solid #EAEAEA',
            borderRadius: '12px',
            padding: '30px 34px',
            animationDelay: `${i * 60}ms`,
          }}
          className="animate-fade-up"
        >
          <h3
            style={{
              fontSize: '19px',
              fontWeight: 700,
              color: '#111111',
              margin: '0 0 14px',
              letterSpacing: '-0.01em',
            }}
          >
            {concept.title}
          </h3>

          {concept.analogy && (
            <div
              style={{
                background: '#FBF3DB',
                border: '1px solid #F0DFA8',
                borderRadius: '10px',
                padding: '16px 20px',
                marginBottom: '18px',
              }}
            >
              <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#956400', marginBottom: '6px' }}>
                쉬운 비유 (이게 뭔지)
              </div>
              <div style={{ fontSize: '15.5px', color: '#5A3E00', lineHeight: 1.8 }}>
                {concept.analogy}
              </div>
            </div>
          )}

          {concept.diagramId && <EconDiagram id={concept.diagramId} />}

          <p
            style={{
              fontSize: '16px',
              color: '#333333',
              margin: '0 0 20px',
              lineHeight: 1.85,
              whiteSpace: 'pre-line',
            }}
          >
            {concept.explanation}
          </p>
          <div
            style={{
              background: accentColor,
              borderRadius: '10px',
              padding: '18px 22px',
            }}
          >
            <div
              style={{
                fontSize: '12.5px',
                fontWeight: 700,
                letterSpacing: '0.04em',
                color: accentText,
                marginBottom: '10px',
              }}
            >
              고정 풀이 레시피 및 핵심 공식
            </div>
            <ul style={{ margin: 0, padding: '0 0 0 20px', display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {concept.keyPoints.map((point, j) => (
                <li key={j} style={{ fontSize: '15.5px', color: accentText, lineHeight: 1.7 }}>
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
    shortAnswer: '주관식',
  };

  const diffColor = {
    basic: { bg: '#EDF3EC', text: '#346538' },
    intermediate: { bg: '#FBF3DB', text: '#956400' },
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.02em', color: '#111111', margin: 0 }}>
          {topic.title} 주관식 · 연습문제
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
          이 단원의 주관식 문제는 상단 &apos;실전 복수정답&apos; 탭에서 먼저 연습하세요.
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
                            padding: '2px 7px',
                            borderRadius: '9999px',
                            background: '#F7F6F3',
                            color: '#787774',
                          }}
                        >
                          {typeLabel[q.type]}
                        </span>
                        {q.isLikely && (
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 600,
                              padding: '2px 7px',
                              borderRadius: '9999px',
                              background: '#FDEBEC',
                              color: '#9F2F2D',
                            }}
                          >
                            출제 유력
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
                        color: '#787774',
                        margin: '14px 0 8px',
                      }}
                    >
                      만점 답안 골격
                    </div>
                    <p style={{ fontSize: '14px', color: '#333333', margin: 0, lineHeight: 1.75, whiteSpace: 'pre-line' }}>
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
