'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { courses } from '@/lib/courses';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        width: '240px',
        background: '#FFFFFF',
        borderRight: '1px solid #EAEAEA',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 10,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '24px 20px 16px',
          borderBottom: '1px solid #EAEAEA',
        }}
      >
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
          2026년 2학기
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
      </div>

      {/* Course List */}
      <nav style={{ flex: 1, padding: '8px 8px', overflowY: 'auto' }}>
        <div
          style={{
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: '#ABABAB',
            padding: '12px 12px 6px',
          }}
        >
          과목
        </div>
        {courses.map((course) => {
          const isActive =
            pathname === `/${course.id}` ||
            pathname.startsWith(`/${course.id}/`);

          return (
            <Link
              key={course.id}
              href={`/${course.id}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 12px',
                borderRadius: '6px',
                textDecoration: 'none',
                color: isActive ? '#111111' : '#555555',
                background: isActive ? '#F7F6F3' : 'transparent',
                fontWeight: isActive ? 500 : 400,
                fontSize: '14px',
                marginBottom: '2px',
                transition: 'background 150ms, color 150ms',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '2px',
                  background: isActive ? course.accent : course.color,
                  flexShrink: 0,
                  border: isActive ? 'none' : `1px solid ${course.color}`,
                }}
              />
              <span style={{ lineHeight: 1.3 }}>{course.nameShort}</span>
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
        wade-vault 연동 학습 도구
      </div>
    </aside>
  );
}
