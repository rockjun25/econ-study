import Link from 'next/link';
import { courses } from '@/lib/courses';

const studyPlan = [
  { date: '11월 30일(월)', hours: '3시간', plan: '미시경제학2 후반부(7~12강) 약어 해독 + 비유/풀이 레시피 + 1차 문제풀이' },
  { date: '12월 1일(화)', hours: '3시간', plan: '경영학원론(1.5시간) + 미시경제학2 복수정답 함정 및 주관식 템플릿(1.5시간)' },
  { date: '12월 2일(수)', hours: '3시간', plan: '계량경제학(1.5시간) + 정책평가방법론(1.5시간) (회귀/인과추론 시너지)' },
  { date: '12월 3일(목)', hours: '3시간', plan: '금융경제학(1.5시간) + 한국경제론(1.5시간)' },
  { date: '12월 4일(금)', hours: '3시간', plan: '환경경제학(1.5시간) + 12/8 연타 과목(경영학원론/미시2) 최종 리허설(1.5시간)' },
];

export default function Home() {
  return (
    <div className="animate-fade-up" style={{ maxWidth: '960px' }}>
      <div style={{ marginBottom: '32px' }}>
        <div
          style={{
            display: 'inline-block',
            padding: '4px 10px',
            borderRadius: '9999px',
            background: '#111111',
            color: '#FFFFFF',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.05em',
            marginBottom: '12px',
          }}
        >
          2026년 2학기 기말고사 대시보드
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.03em', margin: '0 0 8px', color: '#111111' }}>
          과목별 초압축 기말고사 스터디
        </h1>
        <p style={{ fontSize: '14px', color: '#787774', margin: 0 }}>
          11/30~12/4 하루 3시간(총 15시간) 투자로 전 과목 B0~B+ 방어선을 노립니다. 왼쪽 과목 탭을 눌러 바로 학습하세요.
        </p>
      </div>

      {/* Urgent alert */}
      <div
        style={{
          background: '#FDEBEC',
          border: '1px solid #F5C2C5',
          borderRadius: '10px',
          padding: '16px 20px',
          marginBottom: '28px',
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 700, color: '#9F2F2D', marginBottom: '4px' }}>
          핵심 주의 일정
        </div>
        <div style={{ fontSize: '13px', color: '#7A201E', lineHeight: 1.6 }}>
          1. <strong>12월 1일(화) 23:59</strong>: 경영학원론 팀별 과제 PPT 및 1~2쪽 요약문서(10pt, 줄간격 160%) Canvas 메시지함 제출 마감<br />
          2. <strong>12월 8일(화) 연타 이동</strong>: 09:20~10:10 경영학원론(상경관 211호) 종료 직후 <strong>10분 안에 사범관 208호</strong>로 이동해 10:20까지 미시경제학2 입실 완료 필요
        </div>
      </div>

      {/* Course cards grid */}
      <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#111111', margin: '0 0 14px' }}>
        과목별 기말고사 현황
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: '14px',
          marginBottom: '36px',
        }}
      >
        {courses.map((course) => {
          const finalExam = course.exams.final;
          const isReady = Boolean(finalExam.glossary?.length);
          return (
            <Link
              key={course.id}
              href={`/${course.id}/final`}
              className="exam-card"
              style={{ padding: '20px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '3px 8px',
                    borderRadius: '6px',
                    background: course.color,
                    color: course.accent,
                  }}
                >
                  {course.name}
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: isReady ? '#346538' : '#ABABAB',
                  }}
                >
                  {isReady ? '초압축 완료' : '자료 대기'}
                </span>
              </div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#111111', marginBottom: '4px' }}>
                {finalExam.examDate || '시험 일정 공지 대기'}
              </div>
              <div style={{ fontSize: '12px', color: '#787774', marginBottom: '8px' }}>
                {finalExam.location ? `장소: ${finalExam.location}` : `${course.professor || ''} 교수`}
              </div>
              <div style={{ fontSize: '12px', color: '#555555', lineHeight: 1.5 }}>
                범위: {finalExam.range}
              </div>
            </Link>
          );
        })}
      </div>

      {/* 15-hour study timetable */}
      <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#111111', margin: '0 0 14px' }}>
        11/30~12/4 초압축 공부 배치표 (5일 × 3시간)
      </h2>
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid #EAEAEA',
          borderRadius: '10px',
          overflow: 'hidden',
        }}
      >
        {studyPlan.map((row, i) => (
          <div
            key={row.date}
            style={{
              display: 'grid',
              gridTemplateColumns: '130px 70px 1fr',
              gap: '12px',
              padding: '14px 18px',
              borderBottom: i === studyPlan.length - 1 ? 'none' : '1px solid #F0F0F0',
              fontSize: '13px',
              alignItems: 'center',
            }}
          >
            <span style={{ fontWeight: 600, color: '#111111' }}>{row.date}</span>
            <span style={{ fontWeight: 600, color: '#1F6C9F' }}>{row.hours}</span>
            <span style={{ color: '#444444' }}>{row.plan}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
