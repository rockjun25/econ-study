import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCourse } from '@/lib/courses';

interface Props {
  params: Promise<{ course: string }>;
}

export default async function CoursePage({ params }: Props) {
  const { course: courseId } = await params;
  const course = getCourse(courseId);
  if (!course) notFound();

  const { midterm, final } = course.exams;

  return (
    <div className="animate-fade-up">
      {/* Page header */}
      <div style={{ marginBottom: '40px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            background: course.color,
            color: course.accent,
            borderRadius: '9999px',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          {course.code}
        </div>
        <h1
          style={{
            fontSize: '28px',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: '#111111',
            margin: '0 0 8px',
            lineHeight: 1.2,
          }}
        >
          {course.name}
        </h1>
        <p style={{ color: '#787774', fontSize: '14px', margin: 0 }}>
          {course.professor} 교수 &middot; 3학점
          {course.gradeNote && (
            <>
              {' '}
              &middot;{' '}
              <span style={{ color: '#9F2F2D', fontWeight: 500 }}>
                {course.gradeNote}
              </span>
            </>
          )}
        </p>
      </div>

      {/* Exam cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: midterm ? '1fr 1fr' : '1fr',
          gap: '16px',
        }}
      >
        {midterm && (
          <ExamCard
            courseId={courseId}
            examType="midterm"
            label="중간고사"
            week={midterm.week}
            weight={midterm.weight}
            range={midterm.range}
            examTypeLabel={midterm.examType}
            topicCount={midterm.topics.length}
            accentColor={course.color}
            accentText={course.accent}
            delay={0}
          />
        )}
        <ExamCard
          courseId={courseId}
          examType="final"
          label={midterm ? '기말고사' : '기말고사 (중간 없음)'}
          week={final.week}
          weight={final.weight}
          range={final.range}
          examTypeLabel={final.examType}
          topicCount={final.topics.length}
          accentColor={course.color}
          accentText={course.accent}
          delay={80}
        />
      </div>

      {/* No lecture notes notice for some courses */}
      <div
        style={{
          marginTop: '32px',
          padding: '16px 20px',
          background: '#FFFFFF',
          border: '1px solid #EAEAEA',
          borderRadius: '8px',
          fontSize: '13px',
          color: '#787774',
        }}
      >
        <strong style={{ color: '#111111' }}>강의 자료 업데이트 방법</strong>
        <br />
        wade-vault에 강의 파일을 추가하면 James에게 &ldquo;{course.name} 강의 자료 업데이트&rdquo;라고 말해주세요.
        자동으로 핵심 개념 해설과 예상문제를 생성해서 반영합니다.
      </div>
    </div>
  );
}

function ExamCard({
  courseId,
  examType,
  label,
  week,
  weight,
  range,
  examTypeLabel,
  topicCount,
  accentColor,
  accentText,
  delay,
}: {
  courseId: string;
  examType: string;
  label: string;
  week: number;
  weight: number;
  range: string;
  examTypeLabel?: string;
  topicCount: number;
  accentColor: string;
  accentText: string;
  delay: number;
}) {
  return (
    <Link
      href={`/${courseId}/${examType}`}
      style={{ textDecoration: 'none' }}
    >
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid #EAEAEA',
          borderRadius: '12px',
          padding: '28px',
          cursor: 'pointer',
          transition: 'box-shadow 200ms, transform 200ms',
          animationDelay: `${delay}ms`,
        }}
        className="animate-fade-up"
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
          el.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.boxShadow = 'none';
          el.style.transform = 'none';
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: accentText,
              background: accentColor,
              padding: '3px 8px',
              borderRadius: '4px',
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontSize: '22px',
              fontWeight: 700,
              color: '#111111',
              letterSpacing: '-0.02em',
            }}
          >
            {weight}%
          </span>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '13px', color: '#787774', marginBottom: '4px' }}>
            {week}주차 &middot; {topicCount}개 주제
          </div>
          <div style={{ fontSize: '14px', fontWeight: 500, color: '#111111' }}>
            {range}
          </div>
          {examTypeLabel && (
            <div style={{ fontSize: '12px', color: '#ABABAB', marginTop: '4px' }}>
              {examTypeLabel}
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '12px',
            fontWeight: 500,
            color: accentText,
          }}
        >
          공부 시작하기
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
