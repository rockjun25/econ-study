import Link from 'next/link';
import { courses } from '@/lib/courses';

const studyPlan = [
  { date: '12/8(화) 오후', hours: '완료', plan: '경영학원론(09:20) · 미시경제학2(10:20) 시험 종료! 잠깐 휴식 후 금융경제학 착수' },
  { date: '12/8(화) 저녁', hours: '2시간', plan: '금융경제학 01~11번 (개념 11문제) 해설 바로 보기 모드로 1회독 정독' },
  { date: '12/9(수) 오후', hours: '2.5시간', plan: '금융경제학 12~22번 (채권·고든·경매·바젤·모기지) 정독 + 계산 손으로 1번씩 풀기' },
  { date: '12/9(수) 저녁', hours: '2시간', plan: '금융경제학 23~26번 (2점 배점 주인-대리인 계산 4문제) 완벽 마스터 + 전체 셀프 테스트' },
  { date: '12/10(목) 18:00', hours: '실전', plan: '금융경제학 기말고사 (상경관 504호, 26문제 30점 만점, 1시간)' },
];

export default function Home() {
  return (
    <div className="animate-fade-up" style={{ width: '100%' }}>
      <div style={{ marginBottom: '36px' }}>
        <div
          style={{
            display: 'inline-block',
            padding: '5px 12px',
            borderRadius: '9999px',
            background: '#111111',
            color: '#FFFFFF',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.05em',
            marginBottom: '14px',
          }}
        >
          2026년 2학기 기말고사 대시보드
        </div>
        <h1 style={{ fontSize: '34px', fontWeight: 700, letterSpacing: '-0.03em', margin: '0 0 10px', color: '#111111' }}>
          과목별 초압축 기말고사 스터디
        </h1>
        <p style={{ fontSize: '16px', color: '#666664', margin: 0 }}>
          왼쪽 과목 탭을 눌러 바로 학습하세요. 2560×1440 데스크탑 화면에 맞춰 넓은 레이아웃과 큰 글씨로 정리했습니다.
        </p>
      </div>

      {/* Urgent alert */}
      <div
        style={{
          background: '#FDEBEC',
          border: '1px solid #F5C2C5',
          borderRadius: '12px',
          padding: '20px 24px',
          marginBottom: '32px',
        }}
      >
        <div style={{ fontSize: '14px', fontWeight: 700, color: '#9F2F2D', marginBottom: '6px' }}>
          다음 시험: 12/10(목) 18:00~19:00 금융경제학 (상경관 504호)
        </div>
        <div style={{ fontSize: '15px', color: '#7A201E', lineHeight: 1.75 }}>
          1. <strong>총 26문제 (1점 22문제 + 2점 계산 4문제 = 30점)</strong>: 번호별 출제 주제가 모두 공개되어 있어, 01~26번 문제 샘플 + 하단 개념설명·해설만 정독하면 바로 고득점 가능합니다.<br />
          2. <strong>시험 규정</strong>: 모든 전자기기 사용 금지(부정행위 시 F), 문제지와 답안지 모두 이름 작성 후 한꺼번에 제출.
        </div>
      </div>

      {/* Course cards grid */}
      <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#111111', margin: '0 0 16px' }}>
        과목별 기말고사 현황
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '18px',
          marginBottom: '42px',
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
              style={{ padding: '24px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: course.color,
                    color: course.accent,
                  }}
                >
                  {course.name}
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: isReady ? '#346538' : '#ABABAB',
                  }}
                >
                  {isReady ? '초압축 완료' : '자료 대기'}
                </span>
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#111111', marginBottom: '6px' }}>
                {finalExam.examDate || '시험 일정 공지 대기'}
              </div>
              <div style={{ fontSize: '13.5px', color: '#787774', marginBottom: '8px' }}>
                {finalExam.location ? `장소: ${finalExam.location}` : `${course.professor || ''} 교수`}
              </div>
              <div style={{ fontSize: '13.5px', color: '#555555', lineHeight: 1.6 }}>
                범위: {finalExam.range}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Study timetable */}
      <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#111111', margin: '0 0 16px' }}>
        12/8 ~ 12/10 금융경제학 집중 타임테이블
      </h2>
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid #EAEAEA',
          borderRadius: '12px',
          overflow: 'hidden',
        }}
      >
        {studyPlan.map((row, i) => (
          <div
            key={row.date}
            style={{
              display: 'grid',
              gridTemplateColumns: '190px 90px 1fr',
              gap: '16px',
              padding: '16px 22px',
              borderBottom: i === studyPlan.length - 1 ? 'none' : '1px solid #F0F0F0',
              fontSize: '15px',
              alignItems: 'center',
            }}
          >
            <span style={{ fontWeight: 600, color: '#111111' }}>{row.date}</span>
            <span style={{ fontWeight: 700, color: '#1F6C9F' }}>{row.hours}</span>
            <span style={{ color: '#333333', lineHeight: 1.6 }}>{row.plan}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
