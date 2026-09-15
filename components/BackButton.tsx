'use client';
import { useRouter } from 'next/navigation';
export default function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      style={{
        position: 'fixed',
        top: '16px',
        left: '256px',
        zIndex: 20,
        background: '#FFFFFF',
        border: '1px solid #EAEAEA',
        borderRadius: '6px',
        padding: '6px 12px',
        fontSize: '13px',
        color: '#555555',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
      }}
    >
      ← 뒤로
    </button>
  );
}
