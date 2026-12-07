import Link from 'next/link';
import { courses } from '@/lib/courses';

const studyPlan = [
  { date: '오늘 15:00~19:00', hours: '4시간', plan: '미시경제학2 메인 8~12강 (비중 70~80%) 정독 + 주관식 3문제 손으로 쓰기' },
  { date: '오늘 19:00~20:00', hours: '휴식', plan: '저녁 식사 및 휴식' },
  { date: '오늘 20:00~22:30', hours: '2.5시간', plan: '미시경제학2 중간 범위 1~7강 (비중 20~30%) 전체 1회독' },
  { date: '오늘 22:30~24:00', hours: '1.5시간', plan: '미시경제학2 실전 복수정답 17문제 채점 + 함정 선지 교정 (미시 총 8시간 완료)' },
  { date: '오늘 밤 / 내일 아침', hours: '1시간', plan: '경영학원론 약어 22개 + 비유 5단원 + 실전 4지선다 20문제 1바퀴 완료' },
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
          1. <strong>내일(12/8 화) 09:20~10:10 경영학원론(상경관 211호)</strong>: <strong>단추 없는 옷</strong> 착용, 이어폰·충전기 반입 금지<br />
          2. <strong>10분 이동 → 10:20 입실 완료 미시경제학2(사범관 208호, 상경 415 아님)</strong>: 아이패드·노트북 아예 집에 두고 가기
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

      {/* Study timetable */}
      <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#111111', margin: '0 0 14px' }}>
        12/7 오늘 실전 타임테이블 (미시 8시간 + 경영학원론 1시간)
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
