'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { courses } from '@/lib/courses';

export default function Sidebar({
  open = true,
  onToggle,
}: {
  open?: boolean;
  onToggle?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        width: '264px',
        background: '#FFFFFF',
        borderRight: '1px solid #EAEAEA',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 20,
        transform: open ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 200ms ease',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '24px 20px 16px',
          borderBottom: '1px solid #EAEAEA',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#787774',
                marginBottom: '4px',
              }}
            >
              2026년 2학기 기말고사
            </div>
            <div
              style={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#111111',
                letterSpacing: '-0.01em',
              }}
            >
              경제학 스터디
            </div>
          </Link>
          {onToggle && (
            <button
              onClick={onToggle}
              title="사이드바 접기"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '30px',
                height: '30px',
                borderRadius: '6px',
                border: '1px solid #EAEAEA',
                background: '#FFFFFF',
                cursor: 'pointer',
                color: '#555555',
                flexShrink: 0,
                marginTop: '2px',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M8.5 2.5L4 7l4.5 4.5M12 2.5L7.5 7 12 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Course List */}
      <nav style={{ flex: 1, padding: '8px 8px', overflowY: 'auto' }}>
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '9px 12px',
            borderRadius: '6px',
            textDecoration: 'none',
            color: pathname === '/' ? '#111111' : '#555555',
            background: pathname === '/' ? '#F7F6F3' : 'transparent',
            fontWeight: pathname === '/' ? 600 : 400,
            fontSize: '14px',
            marginBottom: '8px',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: pathname === '/' ? '#111111' : '#D0D0D0',
              flexShrink: 0,
            }}
          />
          <span>통합 시험 일정</span>
        </Link>

        <div
          style={{
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#ABABAB',
            padding: '8px 12px 6px',
          }}
        >
          과목별 기말고사
        </div>
        {courses.map((course) => {
          const isActive =
            pathname === `/${course.id}` ||
            pathname.startsWith(`/${course.id}/`);
          const isReady = Boolean(course.exams.final.glossary?.length);

          return (
            <Link
              key={course.id}
              href={`/${course.id}/final`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                padding: '8px 12px',
                borderRadius: '6px',
                textDecoration: 'none',
                color: isActive ? '#111111' : '#555555',
                background: isActive ? '#F7F6F3' : 'transparent',
                fontWeight: isActive ? 600 : 400,
                fontSize: '15px',
                marginBottom: '4px',
                transition: 'background 150ms, color 150ms',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '2px',
                    background: isActive ? course.accent : course.color,
                    flexShrink: 0,
                    border: isActive ? 'none' : `1px solid ${course.accent}44`,
                  }}
                />
                <span style={{ lineHeight: 1.3 }}>{course.nameShort}</span>
              </span>
              {isReady && (
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    padding: '1px 6px',
                    borderRadius: '9999px',
                    background: course.color,
                    color: course.accent,
                  }}
                >
                  완료
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        style={{
          padding: '16px 20px',
          borderTop: '1px solid #EAEAEA',
          fontSize: '11px',
          color: '#ABABAB',
        }}
      >
        11/30~12/4 하루 3시간 15시간 작전
      </div>
    </aside>
  );
}
