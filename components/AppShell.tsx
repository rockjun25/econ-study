'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import BackButton from '@/components/BackButton';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F7F6F3' }}>
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen((v) => !v)} />
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          title="사이드바 펼치기"
          style={{
            position: 'fixed',
            top: '16px',
            left: '16px',
            zIndex: 30,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 13px',
            borderRadius: '8px',
            border: '1px solid #E2E2DF',
            background: '#FFFFFF',
            color: '#111111',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
          }}
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
            <path d="M2.5 4h11M2.5 8h11M2.5 12h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span>과목 메뉴</span>
        </button>
      )}
      <BackButton />
      <main
        style={{
          flex: 1,
          marginLeft: sidebarOpen ? '264px' : '0px',
          padding: sidebarOpen ? '44px 56px 72px' : '64px 56px 72px',
          maxWidth: sidebarOpen ? 'calc(100vw - 264px)' : '100vw',
          transition: 'margin-left 200ms ease, max-width 200ms ease',
        }}
      >
        <div style={{ maxWidth: '1680px', margin: '0 auto' }}>
          {children}
        </div>
      </main>
    </div>
  );
}
