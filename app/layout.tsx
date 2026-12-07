import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import BackButton from '@/components/BackButton';

export const metadata: Metadata = {
  title: '경제학 스터디 대시보드',
  description: '2026년 2학기 경제학 과목 학습 대시보드',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <div style={{ display: 'flex', minHeight: '100vh', background: '#F7F6F3' }}>
          <Sidebar />
          <BackButton />
          <main
            style={{
              flex: 1,
              marginLeft: '264px',
              padding: '44px 56px 72px',
              maxWidth: 'calc(100vw - 264px)',
            }}
          >
            <div style={{ maxWidth: '1680px', margin: '0 auto' }}>
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
