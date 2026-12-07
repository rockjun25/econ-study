'use client';

export default function EconDiagram({ id }: { id: string }) {
  return (
    <div
      style={{
        background: '#FAF9F6',
        border: '1px solid #EAEAEA',
        borderRadius: '10px',
        padding: '18px 20px',
        marginBottom: '18px',
      }}
    >
      <div
        style={{
          fontSize: '12px',
          fontWeight: 700,
          color: '#1F6C9F',
          marginBottom: '12px',
        }}
      >
        시험지 그대로 따라 그리기 (핵심 그래프)
      </div>
      <div style={{ overflowX: 'auto' }}>
        {id === 'edgeworth' && <EdgeworthDiagram />}
        {id === 'dwl' && <DwlDiagram />}
        {id === 'swf' && <SwfDiagram />}
        {id === 'hicks' && <HicksDiagram />}
        {id === 'lorenz' && <LorenzDiagram />}
      </div>
    </div>
  );
}

function EdgeworthDiagram() {
  return (
    <svg viewBox="0 0 560 320" style={{ width: '100%', maxWidth: '620px', height: 'auto', display: 'block' }}>
      {/* Box */}
      <rect x="70" y="40" width="380" height="220" fill="#FFFFFF" stroke="#222222" strokeWidth="2" />
      {/* Origins */}
      <text x="52" y="275" fontSize="14" fontWeight="700" fill="#1F6C9F">O_A</text>
      <text x="456" y="36" fontSize="14" fontWeight="700" fill="#9F2F2D">O_B</text>
      {/* Axis labels */}
      <text x="235" y="286" fontSize="13" fill="#1F6C9F" fontWeight="600">A의 X재 →</text>
      <text x="235" y="28" fontSize="13" fill="#9F2F2D" fontWeight="600">← B의 X재</text>
      <text x="12" y="155" fontSize="13" fill="#1F6C9F" fontWeight="600">A의 Y재 ↑</text>
      <text x="462" y="155" fontSize="13" fill="#9F2F2D" fontWeight="600">↓ B의 Y재</text>

      {/* Contract curve */}
      <path d="M 70 260 C 170 210, 310 120, 450 40" fill="none" stroke="#9F2F2D" strokeWidth="3" />
      <text x="315" y="102" fontSize="13" fontWeight="700" fill="#9F2F2D">계약곡선 (MRS_A = MRS_B)</text>

      {/* A's indifference curves (convex to O_A) */}
      <path d="M 110 85 Q 150 185, 290 225" fill="none" stroke="#1F6C9F" strokeWidth="2" />
      <path d="M 175 60 Q 225 145, 360 190" fill="none" stroke="#1F6C9F" strokeWidth="2" />
      <text x="294" y="232" fontSize="12" fill="#1F6C9F" fontWeight="600">U_A1</text>
      <text x="364" y="196" fontSize="12" fill="#1F6C9F" fontWeight="600">U_A2</text>

      {/* B's indifference curves (convex to O_B) */}
      <path d="M 150 230 Q 260 195, 320 90" fill="none" stroke="#346538" strokeWidth="2" strokeDasharray="5 3" />
      <path d="M 220 245 Q 320 190, 395 75" fill="none" stroke="#346538" strokeWidth="2" strokeDasharray="5 3" />
      <text x="122" y="238" fontSize="12" fill="#346538" fontWeight="600">U_B2</text>
      <text x="195" y="253" fontSize="12" fill="#346538" fontWeight="600">U_B1</text>

      {/* Tangency points on contract curve */}
      <circle cx="195" cy="187" r="5" fill="#9F2F2D" />
      <circle cx="290" cy="133" r="5" fill="#9F2F2D" />
      <text x="198" y="206" fontSize="12" fontWeight="700" fill="#111111">E1 (파레토 효율)</text>
      <text x="295" y="150" fontSize="12" fontWeight="700" fill="#111111">E2 (파레토 효율)</text>

      {/* Caption */}
      <text x="70" y="310" fontSize="12" fill="#555555">
        * 그리는 순서: ① 사각형(O_A, O_B) → ② 대각선 곡선(계약곡선) → ③ A·B 무차별곡선 접점(E1, E2) 표시 → ④ MRS_A = MRS_B 적기
      </text>
    </svg>
  );
}

function DwlDiagram() {
  return (
    <svg viewBox="0 0 580 330" style={{ width: '100%', maxWidth: '640px', height: 'auto', display: 'block' }}>
      {/* Axes */}
      <line x1="70" y1="30" x2="70" y2="270" stroke="#222222" strokeWidth="2" />
      <line x1="70" y1="270" x2="500" y2="270" stroke="#222222" strokeWidth="2" />
      <text x="48" y="38" fontSize="14" fontWeight="700" fill="#111111">P</text>
      <text x="506" y="275" fontSize="14" fontWeight="700" fill="#111111">Q</text>

      {/* DWL Triangle (between Qm=200 and Qc=310, between Demand and MC) */}
      {/* Demand: (70, 50) to (450, 270) -> at x=200: y=125; at x=310: y=189 */}
      {/* MC: horizontal y=189 */}
      <polygon points="200,125 310,189 200,189" fill="#FDEBEC" stroke="#9F2F2D" strokeWidth="1.5" />
      <text x="213" y="173" fontSize="13" fontWeight="700" fill="#9F2F2D">DWL</text>
      <text x="210" y="185" fontSize="10" fill="#9F2F2D">(사중손실)</text>

      {/* Monopoly profit rectangle */}
      <rect x="70" y="125" width="130" height="64" fill="#E1F3FE" opacity="0.7" />
      <text x="95" y="162" fontSize="12" fontWeight="700" fill="#1F6C9F">독점 초과이윤</text>

      {/* Consumer Surplus (monopoly) */}
      <polygon points="70,50 200,125 70,125" fill="#EDF3EC" opacity="0.85" />
      <text x="84" y="112" fontSize="12" fontWeight="700" fill="#346538">소비자잉여(CS)</text>

      {/* Demand curve D */}
      <line x1="70" y1="50" x2="450" y2="270" stroke="#1F6C9F" strokeWidth="2.5" />
      <text x="442" y="255" fontSize="13" fontWeight="700" fill="#1F6C9F">D (수요 = AR)</text>

      {/* MR curve */}
      <line x1="70" y1="50" x2="260" y2="270" stroke="#956400" strokeWidth="2" strokeDasharray="6 3" />
      <text x="262" y="258" fontSize="13" fontWeight="700" fill="#956400">MR</text>

      {/* MC curve */}
      <line x1="70" y1="189" x2="460" y2="189" stroke="#222222" strokeWidth="2.5" />
      <text x="464" y="193" fontSize="13" fontWeight="700" fill="#222222">MC</text>

      {/* Dashed guides */}
      <line x1="200" y1="125" x2="200" y2="270" stroke="#787774" strokeDasharray="4 3" />
      <line x1="310" y1="189" x2="310" y2="270" stroke="#787774" strokeDasharray="4 3" />
      <line x1="70" y1="125" x2="200" y2="125" stroke="#787774" strokeDasharray="4 3" />

      {/* Points & Labels */}
      <circle cx="200" cy="189" r="4.5" fill="#956400" />
      <circle cx="200" cy="125" r="4.5" fill="#1F6C9F" />
      <circle cx="310" cy="189" r="4.5" fill="#346538" />

      <text x="36" y="130" fontSize="13" fontWeight="700" fill="#1F6C9F">Pm</text>
      <text x="36" y="193" fontSize="13" fontWeight="700" fill="#222222">Pc</text>
      <text x="190" y="288" fontSize="13" fontWeight="700" fill="#1F6C9F">Qm</text>
      <text x="302" y="288" fontSize="13" fontWeight="700" fill="#346538">Qc</text>

      <text x="70" y="316" fontSize="12" fill="#555555">
        * 핵심: 완전경쟁(P=MC → Qc, Pc) 대비 독점(MR=MC → Qm, Pm)은 물량 축소·가격 상승으로 빨간 삼각형 DWL 발생!
      </text>
    </svg>
  );
}

function SwfDiagram() {
  const panels = [
    {
      title: '1. 공리주의 (벤담)',
      formula: 'W = U1 + U2',
      shape: '우하향 직선',
      color: '#1F6C9F',
      paths: (
        <>
          <line x1="35" y1="55" x2="125" y2="145" stroke="#1F6C9F" strokeWidth="2.5" />
          <line x1="55" y1="35" x2="145" y2="125" stroke="#1F6C9F" strokeWidth="2.5" />
        </>
      ),
    },
    {
      title: '2. 롤스 (Rawlsian)',
      formula: 'W = Min(U1, U2)',
      shape: '45도선 위 L자형',
      color: '#346538',
      paths: (
        <>
          <line x1="25" y1="150" x2="145" y2="30" stroke="#CCCCCC" strokeDasharray="4 3" />
          <polyline points="65,40 65,110 140,110" fill="none" stroke="#346538" strokeWidth="2.5" />
          <polyline points="95,35 95,80 145,80" fill="none" stroke="#346538" strokeWidth="2.5" />
        </>
      ),
    },
    {
      title: '3. 내쉬형 (Nash)',
      formula: 'W = U1 × U2',
      shape: '원점에 볼록한 곡선',
      color: '#956400',
      paths: (
        <>
          <path d="M 40 45 Q 60 125, 140 138" fill="none" stroke="#956400" strokeWidth="2.5" />
          <path d="M 65 35 Q 85 100, 148 112" fill="none" stroke="#956400" strokeWidth="2.5" />
        </>
      ),
    },
    {
      title: '4. 엘리트우대 (Elitist)',
      formula: 'W = Max(U1, U2)',
      shape: '45도선 위 역L자형',
      color: '#9F2F2D',
      paths: (
        <>
          <line x1="25" y1="150" x2="145" y2="30" stroke="#CCCCCC" strokeDasharray="4 3" />
          <polyline points="25,95 80,95 80,150" fill="none" stroke="#9F2F2D" strokeWidth="2.5" />
          <polyline points="25,65 110,65 110,150" fill="none" stroke="#9F2F2D" strokeWidth="2.5" />
        </>
      ),
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '12px' }}>
      {panels.map((p) => (
        <div
          key={p.title}
          style={{
            background: '#FFFFFF',
            border: '1px solid #EAEAEA',
            borderRadius: '8px',
            padding: '12px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '13px', fontWeight: 700, color: p.color, marginBottom: '2px' }}>{p.title}</div>
          <div style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: '#555555', marginBottom: '6px' }}>{p.formula}</div>
          <svg viewBox="0 0 170 170" style={{ width: '100%', maxWidth: '165px', height: 'auto', margin: '0 auto', display: 'block' }}>
            <line x1="25" y1="20" x2="25" y2="150" stroke="#333333" strokeWidth="1.5" />
            <line x1="25" y1="150" x2="155" y2="150" stroke="#333333" strokeWidth="1.5" />
            <text x="8" y="28" fontSize="11" fontWeight="700" fill="#333333">U2</text>
            <text x="148" y="164" fontSize="11" fontWeight="700" fill="#333333">U1</text>
            {p.paths}
          </svg>
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#222222', marginTop: '4px' }}>{p.shape}</div>
        </div>
      ))}
    </div>
  );
}

function HicksDiagram() {
  return (
    <svg viewBox="0 0 560 300" style={{ width: '100%', maxWidth: '600px', height: 'auto', display: 'block' }}>
      <line x1="70" y1="30" x2="70" y2="250" stroke="#222222" strokeWidth="2" />
      <line x1="70" y1="250" x2="480" y2="250" stroke="#222222" strokeWidth="2" />
      <text x="48" y="38" fontSize="14" fontWeight="700" fill="#111111">Px</text>
      <text x="486" y="255" fontSize="14" fontWeight="700" fill="#111111">X</text>

      {/* Price levels */}
      <line x1="70" y1="100" x2="420" y2="100" stroke="#CCCCCC" strokeDasharray="4 3" />
      <line x1="70" y1="180" x2="420" y2="180" stroke="#CCCCCC" strokeDasharray="4 3" />
      <text x="38" y="105" fontSize="13" fontWeight="700" fill="#222222">P0</text>
      <text x="38" y="185" fontSize="13" fontWeight="700" fill="#9F2F2D">P1</text>

      {/* Marshallian Demand (flatter, passes through (220,100) and (360,180)) */}
      <line x1="130" y1="48" x2="430" y2="220" stroke="#1F6C9F" strokeWidth="2.5" />
      <text x="385" y="236" fontSize="12.5" fontWeight="700" fill="#1F6C9F">마샬수요 (완만: 대체+소득)</text>

      {/* Hicksian Demand at U0 (steeper, passes through (220,100) and (290,180)) */}
      <line x1="175" y1="48" x2="325" y2="220" stroke="#9F2F2D" strokeWidth="2.5" />
      <text x="240" y="238" fontSize="12.5" fontWeight="700" fill="#9F2F2D">힉스수요 U0 (가파름: 대체만)</text>

      {/* Hicksian Demand at U1 (steeper, passes through (360,180)) */}
      <line x1="285" y1="94" x2="395" y2="220" stroke="#346538" strokeWidth="2" strokeDasharray="5 3" />
      <text x="295" y="88" fontSize="12" fontWeight="700" fill="#346538">힉스수요 U1 (EV 기준)</text>

      <circle cx="220" cy="100" r="4.5" fill="#111111" />
      <circle cx="360" cy="180" r="4.5" fill="#1F6C9F" />

      <text x="70" y="285" fontSize="12.5" fontWeight="600" fill="#333333">
        * 정상재 가격 하락(P0 → P1) 시 크기 순서: EV (U1 왼쪽 면적) &gt; 마샬 소비자잉여 &gt; CV (U0 왼쪽 면적)
      </text>
    </svg>
  );
}

function LorenzDiagram() {
  return (
    <svg viewBox="0 0 520 300" style={{ width: '100%', maxWidth: '540px', height: 'auto', display: 'block' }}>
      {/* Square */}
      <rect x="80" y="30" width="210" height="210" fill="#FFFFFF" stroke="#222222" strokeWidth="2" />
      {/* 45 degree line */}
      <line x1="80" y1="240" x2="290" y2="30" stroke="#1F6C9F" strokeWidth="2.5" />
      {/* Area a */}
      <path d="M 80 240 L 290 30 Q 250 205, 80 240 Z" fill="#FDEBEC" opacity="0.85" />
      {/* Area b */}
      <path d="M 80 240 Q 250 205, 290 30 L 290 240 Z" fill="#E1F3FE" opacity="0.65" />
      {/* Lorenz curve */}
      <path d="M 80 240 Q 250 205, 290 30" fill="none" stroke="#9F2F2D" strokeWidth="3" />

      {/* Labels inside */}
      <text x="172" y="160" fontSize="16" fontWeight="700" fill="#9F2F2D">a</text>
      <text x="235" y="210" fontSize="16" fontWeight="700" fill="#1F6C9F">b</text>
      <text x="115" y="105" fontSize="12" fontWeight="700" fill="#1F6C9F">45° 완전평등선</text>
      <text x="195" y="185" fontSize="12" fontWeight="700" fill="#9F2F2D">로렌츠 곡선</text>

      {/* Axis labels */}
      <text x="135" y="265" fontSize="13" fontWeight="600" fill="#222222">누적 인구 비율 (0~100%)</text>
      <text x="10" y="140" fontSize="13" fontWeight="600" fill="#222222">누적 소득</text>

      {/* Formula box on right */}
      <rect x="320" y="65" width="180" height="130" rx="8" fill="#FFFFFF" stroke="#EAEAEA" strokeWidth="1.5" />
      <text x="340" y="95" fontSize="14" fontWeight="700" fill="#111111">지니계수 공식</text>
      <text x="340" y="125" fontSize="16" fontWeight="700" fill="#9F2F2D">G = a / (a + b)</text>
      <text x="340" y="152" fontSize="12.5" fill="#346538">• G = 0 : 완전 평등</text>
      <text x="340" y="174" fontSize="12.5" fill="#9F2F2D">• G = 1 : 완전 불평등</text>
    </svg>
  );
}
