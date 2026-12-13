'use client';

import { useState } from 'react';

interface StepMeta {
  label: string;
  desc: string;
}

const STEP_CONFIG: Record<string, { title: string; steps: StepMeta[] }> = {
  edgeworth: {
    title: '에지워스 박스 & 계약곡선 (4단계)',
    steps: [
      {
        label: '1단계: 빈 상자',
        desc: '가로 = 방 안의 피자 총 10조각, 세로 = 콜라 총 10캔. 왼쪽 아래(O_A)가 철수 0점, 오른쪽 위(O_B)가 180도 뒤집힌 영희 0점입니다. 상자 안에 점 하나 찍으면 둘의 몫이 동시에 정해집니다.',
      },
      {
        label: '2단계: 철수 행복선(U_A)',
        desc: '파란 곡선(U_A)은 철수의 행복 점수 선(무차별곡선)입니다. 철수는 왼쪽 아래(O_A)가 0점이므로 오른쪽 위로 갈수록(U_A1 → U_A2) 피자·콜라가 많아져 더 행복합니다. 곡선의 기울기 = 철수 마음속 교환비율(MRS_A).',
      },
      {
        label: '3단계: 영희 행복선(U_B)',
        desc: '초록 점선(U_B)은 영희의 행복 점수 선입니다. 영희는 오른쪽 위(O_B)가 0점이므로 왼쪽 아래로 갈수록(U_B1 → U_B2) 더 행복합니다. 두 선이 교차하는 구간에서는 서로 바꿔 먹어 둘 다 이득(파레토 개선)을 볼 수 있습니다.',
      },
      {
        label: '4단계: 접점 & 계약곡선',
        desc: '파란 선과 초록 선이 교차하지 않고 딱 스치는 접점(E1, E2)에서는 기울기가 같습니다(MRS_A = MRS_B). 이때부터는 누구 한 명 손해 없이는 더 못 좋아집니다(파레토 효율). 이 접점들을 쭉 이은 빨간 선이 계약곡선입니다.',
      },
    ],
  },
  dwl: {
    title: '완전경쟁 vs 독점 사중손실 DWL (4단계)',
    steps: [
      {
        label: '1단계: 축과 수요(D)·원가(MC)',
        desc: '가로축은 거래량(Q), 세로축은 가격(P)입니다. 파란 선(D)은 소비자들이 낼 수 있는 가격(수요곡선), 검은 가로선(MC)은 기업이 물건 1개 더 만드는 원가(한계비용)입니다.',
      },
      {
        label: '2단계: 완전경쟁 균형(Qc, Pc)',
        desc: '완전경쟁시장에서는 가격 = 원가(P = MC)가 만나는 점에서 거래합니다. 많이 만들고(Qc) 싸게 팔아서(Pc) 사회 전체 잉여가 최대가 됩니다.',
      },
      {
        label: '3단계: 독점 균형(MR=MC → Qm, Pm)',
        desc: '독점기업은 물건을 더 팔려면 가격을 내려야 해서 추가수입선(MR, 주황 점선)이 수요선 아래에 있습니다. 독점기업은 MR = MC에서 생산량(Qm)을 줄이고, 수요곡선까지 올려 비싼 가격(Pm)을 받습니다.',
      },
      {
        label: '4단계: 잉여 변화 & 빨간 DWL',
        desc: '독점 때문에 파란 사각형(독점 초과이윤)은 기업이 가져가고, Qm~Qc 사이에서 원가보다 비싸게 살 의향이 있던 거래가 아예 사라져 빨간 삼각형(사중손실 DWL)만큼 사회 전체 손해가 발생합니다.',
      },
    ],
  },
  swf: {
    title: '사회후생함수 무차별곡선 4종 (4단계)',
    steps: [
      {
        label: '1단계: 공리주의 (벤담)',
        desc: '가로축 = 철수 행복(U1), 세로축 = 영희 행복(U2). 공리주의는 W = U1 + U2 (그냥 더하기!). 누가 다 갖든 총합만 같으면 똑같은 점수라서 기울기 일정한 우하향 직선이 됩니다.',
      },
      {
        label: '2단계: 롤스 (Rawlsian)',
        desc: '롤스는 W = Min(U1, U2) (둘 중 제일 못 사는 사람 점수만 봄!). 영희가 5점인데 철수가 혼자 100점 돼도 사회 점수는 여전히 5점이라서 45도선 위에서 꺾인 L자형이 됩니다.',
      },
      {
        label: '3단계: 내쉬형 (Nash)',
        desc: '내쉬형은 W = U1 × U2 (곱하기!). 한 명이라도 행복이 0이면 0 × 100 = 0으로 사회 전체가 망합니다. 그래서 축에 닿지 않고 원점에 볼록한 우하향 곡선이 됩니다.',
      },
      {
        label: '4단계: 엘리트우대 (Elitist)',
        desc: '엘리트우대는 W = Max(U1, U2) (롤스 정반대, 잘 사는 1등 점수만 봄!). 1등 점수만 높으면 다른 사람이 0점이어도 상관없어서 45도선 기준 역L자형이 됩니다.',
      },
    ],
  },
  hicks: {
    title: '마샬 vs 힉스 수요곡선 & CV/EV (4단계)',
    steps: [
      {
        label: '1단계: 축과 가격 하락(P0→P1)',
        desc: '가로축은 치킨 소비량(X), 세로축은 치킨 가격(Px)입니다. 원래 가격 P0에서 치킨값이 P1으로 반값 할인된 상황을 봅니다.',
      },
      {
        label: '2단계: 마샬수요 (완만)',
        desc: '파란 선은 우리가 평소 장 보는 마샬수요입니다. 치킨값이 싸지면 ① 피자 대신 치킨 먹는 대체효과 + ② 돈이 남아 부자 된 기분으로 더 시키는 소득효과가 합쳐져 소비가 확 늘어납니다(기울기 완만).',
      },
      {
        label: '3단계: 힉스수요 U0 (가파름 · CV)',
        desc: '빨간 선은 "부자 된 기분(소득효과) 빼고 원래 행복(U0)을 유지할 때 순수 대체효과만" 본 힉스수요입니다. 소득효과가 빠져 소비가 덜 늘어나므로 마샬보다 더 가파릅니다! 이 선 왼쪽 면적이 보상변화(CV)입니다.',
      },
      {
        label: '4단계: 힉스수요 U1 (EV) & 크기 비교',
        desc: '초록 점선은 새 행복(U1) 기준 힉스수요입니다. 이 선 왼쪽 면적이 동등변화(EV)입니다. 눈으로 면적 크기를 비교해 보면 바로 보입니다: EV(초록) > 마샬 CS(파랑) > CV(빨강)!',
      },
    ],
  },
  lorenz: {
    title: '로렌츠 곡선 & 지니계수 G (4단계)',
    steps: [
      {
        label: '1단계: 100% 정사각형 틀',
        desc: '가로축 = 가난한 사람부터 줄 세운 누적 인구 비율(0~100%), 세로축 = 그 사람들이 가진 누적 소득 비율(0~100%)입니다.',
      },
      {
        label: '2단계: 45도 완전평등선',
        desc: '파란 대각선(45도)은 모든 국민이 똑같이 버는 완전평등선입니다. 인구 하위 50%가 소득의 딱 50%를 갖는 이상적인 상태입니다.',
      },
      {
        label: '3단계: 로렌츠 곡선 (아래로 처짐)',
        desc: '현실에서는 하위 50%가 소득의 50%보다 적게 가지므로 빨간 선(로렌츠 곡선)이 45도선 아래로 처집니다. 불평등할수록 바닥에 가깝게 더 깊게 처집니다.',
      },
      {
        label: '4단계: 면적 a, b & 지니계수 G',
        desc: '45도선과 로렌츠 곡선 사이 면적을 a, 로렌츠 곡선 아래 면적을 b라고 하면 지니계수 G = a / (a + b)입니다. 빨간 선이 파란 선에 붙으면(a=0) G=0(완전평등), 바닥에 붙으면(b=0) G=1(완전불평등)!',
      },
    ],
  },
  iv_dag: {
    title: '도구변수(IV) 인과경로 DAG & 3대 가정 (4단계)',
    steps: [
      {
        label: '1단계: 내생성 문제 (Cov(X, u) ≠ 0)',
        desc: '우리가 알고 싶은 건 처치 X가 결과 Y에 미치는 인과효과(β1)입니다. 그런데 숨은 혼란변수 U(가계소득, 개인 능력 등)가 X와 Y 모두에 화살표를 쏘고 있어 단순 OLS는 편향됩니다.',
      },
      {
        label: '2단계: 도구변수 Z 투입 (관련성: α1 ≠ 0)',
        desc: '외부에서 깨끗하게 X를 흔들어주는 도구변수 Z(입학 추첨, 징병 추첨, 쌍둥이 출산 등)를 도입합니다. Z → X 화살표가 강하게 존재해야 합니다(1단계 관련성, F ≥ 10).',
      },
      {
        label: '3단계: 외생성 & 배제제약 (빨간 X 두 개 필수!)',
        desc: '① 외생성: 숨은 요인 U와 Z 사이에 연결이 없어야 합니다(Cov(Z, u) = 0). ② 배제제약: Z에서 Y로 직접 가는 화살표가 없어야 합니다(오직 Z → X → Y 단일 경로!).',
      },
      {
        label: '4단계: 2SLS & LATE 완성',
        desc: '1단계에서 Z로 예측한 X̂만 2단계에 넣으면 Cov(X̂, u) = 0이 되어 내생성이 사라집니다. 이진 IV에서는 LATE = 축약형(ρ) ÷ 1단계(ϕ)로 순응자(Compliers)의 인과효과를 식별합니다.',
      },
    ],
  },
  sharp_rdd: {
    title: 'Sharp RD (MLDA 21세 점프) & 대역폭·비선형 주의 (4단계)',
    steps: [
      {
        label: '1단계: 할당변수(나이 a)와 컷오프(a0 = 21)',
        desc: '가로축은 연속적인 할당변수(나이 a), 세로축은 결과변수(사망률 Ma)입니다. 만 21세 생일(a0 = 21)에 세로 점선(컷오프)을 긋습니다. 왼쪽은 Da = 0, 오른쪽은 Da = 1입니다.',
      },
      {
        label: '2단계: 21세 미만 통제함수 & 반사실 연장',
        desc: '21세 미만(Da = 0) 구간의 추세선 Ma = α + γ(a - a0)를 긋습니다. 만약 21세에 합법 음주가 허용되지 않았다면, 이 선은 컷오프 지점에서 부드럽게 이어졌을 것입니다(연속성 가정).',
      },
      {
        label: '3단계: 컷오프 불연속 점프(ρ) & 기울기 변화(δ)',
        desc: '21세 이상(Da = 1) 구간에서 선이 위로 확 뛰어오릅니다! 컷오프(a = a0)에서의 수직 점프 크기가 바로 인과효과 ρ입니다. 상호작용항 δ[(a-a0)Da]를 넣으면 양쪽 기울기도 다르게 그릴 수 있습니다.',
      },
      {
        label: '4단계: 대역폭(b) 구간 & 비선형 오해(Panel C) 주의',
        desc: '컷오프 양옆 [a0 - b, a0 + b] 구간(연노랑 음영)이 대역폭입니다. 좁히면 편향↓·분산↑, 넓히면 분산↓·편향↑! 또한 오른쪽 미니 그림처럼 원래 비선형 곡선인데 점프로 착각하지 않도록 다항식·좁은 대역폭 점검이 필수입니다.',
      },
    ],
  },
  fuzzy_rdd: {
    title: 'Sharp RD vs Fuzzy RD (처치확률 점프 = IV) (4단계)',
    steps: [
      {
        label: '1단계: Sharp RD — 처치확률 0 → 1 완벽 점프',
        desc: '왼쪽 그림처럼 Sharp RD에서는 할당변수 X가 컷오프 c를 넘는 순간 처치확률 P(D=1|X)가 0에서 1로 100% 수직 점프합니다(예: 만 21세 음주 허용, 50점 이상 무조건 장학금).',
      },
      {
        label: '2단계: Fuzzy RD — 처치확률 일부 점프 (불완전 순응)',
        desc: '오른쪽 그림처럼 Fuzzy RD에서는 컷오프 아래에서도 일부 처치를 받고(0.2), 위에서도 일부 거부(0.7)하여 처치확률이 0→1이 아니라 π1 = 0.5만큼만 불연속 점프합니다(예: 엘리트 고교 BLS 합격).',
      },
      {
        label: '3단계: 컷오프 1(X ≥ c)을 도구변수(IV)로 사용',
        desc: 'Fuzzy RD에서는 컷오프 통과 여부 1(X ≥ c)이 실제 처치 D를 밀어 올리는 도구변수(IV) 역할을 합니다. 1단계에서 D의 점프(π1)를 구하고, 축약형에서 결과 Y의 점프(ρ)를 구합니다.',
      },
      {
        label: '4단계: Fuzzy RD = 2SLS (LATE 공식)',
        desc: '최종 인과효과 τ = (Y의 컷오프 점프 ρ) ÷ (D의 컷오프 점프 π1)이며, 2SLS 추정치와 정확히 일치합니다. 식별 대상은 컷오프 주변의 순응자(Compliers)에 대한 LATE입니다.',
      },
    ],
  },
  did_parallel: {
    title: '이중차분법(DID) 평행추세 · 반사실 점선 & 추정량 (4단계)',
    steps: [
      {
        label: '1단계: 가로축 시간(Pre → Post)과 정책 시점',
        desc: '가로축은 시간(t: 처치 전 1929~1930 → 처치 후 1931), 세로축은 결과변수(은행 수 Y)입니다. 세로 점선이 애틀랜타 연준(6지구)이 구제금융을 시작한 처치 시점입니다.',
      },
      {
        label: '2단계: 통제군(8지구) 추세 & 처치군(6지구) 사전 평행추세',
        desc: '파란 실선은 통제군(8지구: C_pre → C_post), 빨간 실선의 왼쪽 구간은 처치군(6지구)의 사전 추세입니다. 처치 전(1929~1930)에 두 선이 나란히 움직이는 것이 "사전 평행추세"입니다.',
      },
      {
        label: '3단계: 평행추세 가정 → 반사실(Counterfactual) 점선',
        desc: '만약 6지구가 구제금융을 안 했다면 통제군(8지구)과 똑같은 기울기로 떨어졌을 것입니다! 이 가상의 회색 점선이 T_counterfactual = T_pre + (C_post - C_pre)입니다.',
      },
      {
        label: '4단계: DID 추정량 δ_DD = β3 (수직 화살표!)',
        desc: '실제 관측된 처치군 결과(T_post)와 반사실 점선(T_counterfactual) 사이의 수직 간격이 순수 인과효과 δ_DD = (T_post - T_pre) - (C_post - C_pre) = β3입니다! 시험지에 이 점선과 화살표를 그리면 만점입니다.',
      },
    ],
  },
};

export default function EconDiagram({ id }: { id: string }) {
  const cfg = STEP_CONFIG[id];
  const [step, setStep] = useState<number>(1);
  if (!cfg) return null;

  const total = cfg.steps.length;
  const currentMeta = cfg.steps[step - 1];

  return (
    <div
      style={{
        background: '#FAF9F6',
        border: '1px solid #E5E4DF',
        borderRadius: '12px',
        padding: '20px 22px',
        marginBottom: '20px',
      }}
    >
      {/* Header + step tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#1F6C9F' }}>
          스텝바이스텝 그래프: {cfg.title}
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {cfg.steps.map((_, idx) => {
            const s = idx + 1;
            const active = step === s;
            return (
              <button
                key={s}
                onClick={() => setStep(s)}
                style={{
                  padding: '5px 11px',
                  borderRadius: '6px',
                  border: active ? '1px solid #111111' : '1px solid #DDDDDD',
                  background: active ? '#111111' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#555555',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {s}단계
              </button>
            );
          })}
        </div>
      </div>

      {/* Current step explanation box */}
      <div
        style={{
          background: '#FFFFFF',
          borderLeft: '4px solid #1F6C9F',
          borderRadius: '6px',
          padding: '12px 16px',
          marginBottom: '16px',
        }}
      >
        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#111111', marginBottom: '4px' }}>
          {currentMeta.label}
        </div>
        <div style={{ fontSize: '14.5px', color: '#333333', lineHeight: 1.7 }}>
          {currentMeta.desc}
        </div>
      </div>

      {/* Interactive SVG */}
      <div style={{ overflowX: 'auto', background: '#FFFFFF', borderRadius: '8px', padding: '12px', border: '1px solid #EFEFEF' }}>
        {id === 'edgeworth' && <EdgeworthDiagram step={step} />}
        {id === 'dwl' && <DwlDiagram step={step} />}
        {id === 'swf' && <SwfDiagram step={step} />}
        {id === 'hicks' && <HicksDiagram step={step} />}
        {id === 'lorenz' && <LorenzDiagram step={step} />}
        {id === 'iv_dag' && <IvDagDiagram step={step} />}
        {id === 'sharp_rdd' && <SharpRddDiagram step={step} />}
        {id === 'fuzzy_rdd' && <FuzzyRddDiagram step={step} />}
        {id === 'did_parallel' && <DidParallelDiagram step={step} />}
      </div>

      {/* Prev / Next step controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
        <button
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step === 1}
          style={{
            padding: '7px 14px',
            borderRadius: '6px',
            border: '1px solid #DDDDDD',
            background: step === 1 ? '#F5F5F5' : '#FFFFFF',
            color: step === 1 ? '#BBBBBB' : '#222222',
            fontSize: '13px',
            fontWeight: 600,
            cursor: step === 1 ? 'not-allowed' : 'pointer',
          }}
        >
          ← 이전 단계
        </button>
        <span style={{ fontSize: '12.5px', color: '#787774', fontWeight: 600 }}>
          {step} / {total} 단계
        </span>
        <button
          onClick={() => setStep((s) => Math.min(total, s + 1))}
          disabled={step === total}
          style={{
            padding: '7px 14px',
            borderRadius: '6px',
            border: 'none',
            background: step === total ? '#E5E5E5' : '#1F6C9F',
            color: step === total ? '#999999' : '#FFFFFF',
            fontSize: '13px',
            fontWeight: 600,
            cursor: step === total ? 'not-allowed' : 'pointer',
          }}
        >
          다음 선 추가 →
        </button>
      </div>
    </div>
  );
}

function EdgeworthDiagram({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 560 295" style={{ width: '100%', maxWidth: '640px', height: 'auto', display: 'block', margin: '0 auto' }}>
      {/* Step 1: Box & Axes */}
      <rect x="75" y="38" width="380" height="215" fill="#FFFFFF" stroke="#222222" strokeWidth="2.2" />
      <text x="50" y="268" fontSize="14" fontWeight="700" fill="#1F6C9F">O_A</text>
      <text x="462" y="35" fontSize="14" fontWeight="700" fill="#9F2F2D">O_B</text>
      <text x="215" y="278" fontSize="13" fill="#1F6C9F" fontWeight="700">철수(A) 피자 →</text>
      <text x="215" y="26" fontSize="13" fill="#9F2F2D" fontWeight="700">← 영희(B) 피자</text>
      <text x="6" y="150" fontSize="12.5" fill="#1F6C9F" fontWeight="700">A 콜라 ↑</text>
      <text x="466" y="150" fontSize="12.5" fill="#9F2F2D" fontWeight="700">↓ B 콜라</text>

      {/* Step 2: A's indifference curves */}
      {step >= 2 && (
        <g>
          <path d="M 115 80 Q 155 180, 295 220" fill="none" stroke="#1F6C9F" strokeWidth={step === 2 ? 3.2 : 2.2} />
          <path d="M 180 56 Q 230 140, 365 185" fill="none" stroke="#1F6C9F" strokeWidth={step === 2 ? 3.2 : 2.2} />
          <text x="300" y="226" fontSize="12.5" fill="#1F6C9F" fontWeight="700">U_A1</text>
          <text x="370" y="191" fontSize="12.5" fill="#1F6C9F" fontWeight="700">U_A2 (더 행복)</text>
        </g>
      )}

      {/* Step 3: B's indifference curves */}
      {step >= 3 && (
        <g>
          <path d="M 155 225 Q 265 190, 325 85" fill="none" stroke="#346538" strokeWidth={step === 3 ? 3.2 : 2.2} strokeDasharray="6 3" />
          <path d="M 225 240 Q 325 185, 400 70" fill="none" stroke="#346538" strokeWidth={step === 3 ? 3.2 : 2.2} strokeDasharray="6 3" />
          <text x="118" y="233" fontSize="12.5" fill="#346538" fontWeight="700">U_B2</text>
          <text x="195" y="246" fontSize="12.5" fill="#346538" fontWeight="700">U_B1</text>
        </g>
      )}

      {/* Step 4: Tangency & Contract curve */}
      {step >= 4 && (
        <g>
          <path d="M 75 253 C 175 205, 315 118, 455 38" fill="none" stroke="#9F2F2D" strokeWidth="3.5" />
          <circle cx="200" cy="182" r="5.5" fill="#9F2F2D" />
          <circle cx="295" cy="129" r="5.5" fill="#9F2F2D" />
          <text x="204" y="202" fontSize="12.5" fontWeight="700" fill="#111111">E1 (접점)</text>
          <text x="302" y="148" fontSize="12.5" fontWeight="700" fill="#111111">E2 (접점)</text>
          <text x="305" y="96" fontSize="13.5" fontWeight="700" fill="#9F2F2D">계약곡선 (MRS_A = MRS_B)</text>
        </g>
      )}
    </svg>
  );
}

function DwlDiagram({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 580 295" style={{ width: '100%', maxWidth: '640px', height: 'auto', display: 'block', margin: '0 auto' }}>
      {/* Step 1: Axes + Demand + MC */}
      <line x1="70" y1="25" x2="70" y2="255" stroke="#222222" strokeWidth="2" />
      <line x1="70" y1="255" x2="500" y2="255" stroke="#222222" strokeWidth="2" />
      <text x="48" y="34" fontSize="14" fontWeight="700" fill="#111111">P</text>
      <text x="506" y="260" fontSize="14" fontWeight="700" fill="#111111">Q</text>

      {/* Step 4 areas drawn behind curves */}
      {step >= 4 && (
        <g>
          <polygon points="200,115 310,179 200,179" fill="#FDEBEC" stroke="#9F2F2D" strokeWidth="2" />
          <rect x="70" y="115" width="130" height="64" fill="#E1F3FE" opacity="0.75" />
          <polygon points="70,40 200,115 70,115" fill="#EDF3EC" opacity="0.85" />
          <text x="212" y="162" fontSize="13.5" fontWeight="700" fill="#9F2F2D">DWL</text>
          <text x="208" y="174" fontSize="10.5" fill="#9F2F2D">(사중손실)</text>
          <text x="92" y="152" fontSize="12.5" fontWeight="700" fill="#1F6C9F">독점 초과이윤</text>
          <text x="82" y="102" fontSize="12" fontWeight="700" fill="#346538">소비자잉여</text>
        </g>
      )}

      {/* Demand & MC */}
      <line x1="70" y1="40" x2="450" y2="255" stroke="#1F6C9F" strokeWidth="2.8" />
      <text x="438" y="242" fontSize="13" fontWeight="700" fill="#1F6C9F">D (수요)</text>
      <line x1="70" y1="179" x2="465" y2="179" stroke="#222222" strokeWidth="2.8" />
      <text x="470" y="183" fontSize="13" fontWeight="700" fill="#222222">MC (원가)</text>

      {/* Step 2: Perfect competition point */}
      {step >= 2 && (
        <g>
          <line x1="310" y1="179" x2="310" y2="255" stroke="#346538" strokeDasharray="4 3" />
          <circle cx="310" cy="179" r="5" fill="#346538" />
          <text x="36" y="183" fontSize="13.5" fontWeight="700" fill="#346538">Pc</text>
          <text x="302" y="274" fontSize="13.5" fontWeight="700" fill="#346538">Qc (완전경쟁)</text>
        </g>
      )}

      {/* Step 3: MR and Monopoly point */}
      {step >= 3 && (
        <g>
          <line x1="70" y1="40" x2="260" y2="255" stroke="#956400" strokeWidth="2.4" strokeDasharray="6 3" />
          <text x="262" y="245" fontSize="13" fontWeight="700" fill="#956400">MR</text>
          <line x1="200" y1="115" x2="200" y2="255" stroke="#1F6C9F" strokeDasharray="4 3" />
          <line x1="70" y1="115" x2="200" y2="115" stroke="#1F6C9F" strokeDasharray="4 3" />
          <circle cx="200" cy="179" r="4.5" fill="#956400" />
          <circle cx="200" cy="115" r="5" fill="#1F6C9F" />
          <text x="36" y="120" fontSize="13.5" fontWeight="700" fill="#1F6C9F">Pm</text>
          <text x="188" y="274" fontSize="13.5" fontWeight="700" fill="#1F6C9F">Qm (독점)</text>
        </g>
      )}
    </svg>
  );
}

function SwfDiagram({ step }: { step: number }) {
  const panels = [
    {
      idx: 1,
      title: '1. 공리주의 (벤담)',
      formula: 'W = U1 + U2',
      shape: '우하향 직선',
      color: '#1F6C9F',
      paths: (
        <>
          <line x1="35" y1="55" x2="125" y2="145" stroke="#1F6C9F" strokeWidth="2.8" />
          <line x1="55" y1="35" x2="145" y2="125" stroke="#1F6C9F" strokeWidth="2.8" />
        </>
      ),
    },
    {
      idx: 2,
      title: '2. 롤스 (Rawlsian)',
      formula: 'W = Min(U1, U2)',
      shape: '45도선 위 L자형',
      color: '#346538',
      paths: (
        <>
          <line x1="25" y1="150" x2="145" y2="30" stroke="#CCCCCC" strokeDasharray="4 3" />
          <polyline points="65,40 65,110 140,110" fill="none" stroke="#346538" strokeWidth="2.8" />
          <polyline points="95,35 95,80 145,80" fill="none" stroke="#346538" strokeWidth="2.8" />
        </>
      ),
    },
    {
      idx: 3,
      title: '3. 내쉬형 (Nash)',
      formula: 'W = U1 × U2',
      shape: '원점에 볼록한 곡선',
      color: '#956400',
      paths: (
        <>
          <path d="M 40 45 Q 60 125, 140 138" fill="none" stroke="#956400" strokeWidth="2.8" />
          <path d="M 65 35 Q 85 100, 148 112" fill="none" stroke="#956400" strokeWidth="2.8" />
        </>
      ),
    },
    {
      idx: 4,
      title: '4. 엘리트우대 (Elitist)',
      formula: 'W = Max(U1, U2)',
      shape: '45도선 위 역L자형',
      color: '#9F2F2D',
      paths: (
        <>
          <line x1="25" y1="150" x2="145" y2="30" stroke="#CCCCCC" strokeDasharray="4 3" />
          <polyline points="25,95 80,95 80,150" fill="none" stroke="#9F2F2D" strokeWidth="2.8" />
          <polyline points="25,65 110,65 110,150" fill="none" stroke="#9F2F2D" strokeWidth="2.8" />
        </>
      ),
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '12px' }}>
      {panels.map((p) => {
        const visible = step >= p.idx;
        const isCurrent = step === p.idx;
        return (
          <div
            key={p.title}
            style={{
              background: '#FFFFFF',
              border: isCurrent ? `2px solid ${p.color}` : '1px solid #EAEAEA',
              borderRadius: '8px',
              padding: '12px',
              textAlign: 'center',
              opacity: visible ? 1 : 0.25,
              transition: 'opacity 200ms',
            }}
          >
            <div style={{ fontSize: '13.5px', fontWeight: 700, color: p.color, marginBottom: '2px' }}>{p.title}</div>
            <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: '#555555', marginBottom: '6px' }}>{p.formula}</div>
            <svg viewBox="0 0 170 170" style={{ width: '100%', maxWidth: '165px', height: 'auto', margin: '0 auto', display: 'block' }}>
              <line x1="25" y1="20" x2="25" y2="150" stroke="#333333" strokeWidth="1.5" />
              <line x1="25" y1="150" x2="155" y2="150" stroke="#333333" strokeWidth="1.5" />
              <text x="8" y="28" fontSize="11" fontWeight="700" fill="#333333">U2</text>
              <text x="148" y="164" fontSize="11" fontWeight="700" fill="#333333">U1</text>
              {visible && p.paths}
            </svg>
            <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#222222', marginTop: '4px' }}>{p.shape}</div>
          </div>
        );
      })}
    </div>
  );
}

function HicksDiagram({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 560 270" style={{ width: '100%', maxWidth: '620px', height: 'auto', display: 'block', margin: '0 auto' }}>
      {/* Step 1: Axes & Price drop */}
      <line x1="70" y1="25" x2="70" y2="235" stroke="#222222" strokeWidth="2" />
      <line x1="70" y1="235" x2="480" y2="235" stroke="#222222" strokeWidth="2" />
      <text x="48" y="34" fontSize="14" fontWeight="700" fill="#111111">Px</text>
      <text x="486" y="240" fontSize="14" fontWeight="700" fill="#111111">X</text>

      <line x1="70" y1="95" x2="420" y2="95" stroke="#CCCCCC" strokeDasharray="4 3" />
      <line x1="70" y1="175" x2="420" y2="175" stroke="#CCCCCC" strokeDasharray="4 3" />
      <text x="36" y="100" fontSize="13.5" fontWeight="700" fill="#222222">P0</text>
      <text x="36" y="180" fontSize="13.5" fontWeight="700" fill="#9F2F2D">P1</text>

      {/* Step 2: Marshallian Demand */}
      {step >= 2 && (
        <g>
          <line x1="130" y1="43" x2="430" y2="215" stroke="#1F6C9F" strokeWidth={step === 2 ? 3.5 : 2.5} />
          <circle cx="220" cy="95" r="4.5" fill="#111111" />
          <circle cx="360" cy="175" r="4.5" fill="#1F6C9F" />
          <text x="375" y="226" fontSize="12.5" fontWeight="700" fill="#1F6C9F">마샬수요 (완만: 대체+소득)</text>
        </g>
      )}

      {/* Step 3: Hicksian U0 (CV) */}
      {step >= 3 && (
        <g>
          <line x1="175" y1="43" x2="325" y2="215" stroke="#9F2F2D" strokeWidth={step === 3 ? 3.5 : 2.5} />
          <text x="210" y="226" fontSize="12.5" fontWeight="700" fill="#9F2F2D">힉스수요 U0 (가파름 · CV)</text>
        </g>
      )}

      {/* Step 4: Hicksian U1 (EV) */}
      {step >= 4 && (
        <g>
          <line x1="285" y1="89" x2="395" y2="215" stroke="#346538" strokeWidth="3" strokeDasharray="5 3" />
          <text x="295" y="82" fontSize="12.5" fontWeight="700" fill="#346538">힉스수요 U1 (EV 기준)</text>
        </g>
      )}
    </svg>
  );
}

function LorenzDiagram({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 520 275" style={{ width: '100%', maxWidth: '560px', height: 'auto', display: 'block', margin: '0 auto' }}>
      {/* Step 1: Square */}
      <rect x="80" y="25" width="210" height="210" fill="#FFFFFF" stroke="#222222" strokeWidth="2" />
      <text x="125" y="258" fontSize="13" fontWeight="600" fill="#222222">누적 인구 비율 (0~100%)</text>
      <text x="8" y="135" fontSize="13" fontWeight="600" fill="#222222">누적 소득</text>

      {/* Step 4 shaded areas behind curves */}
      {step >= 4 && (
        <g>
          <path d="M 80 235 L 290 25 Q 250 200, 80 235 Z" fill="#FDEBEC" opacity="0.9" />
          <path d="M 80 235 Q 250 200, 290 25 L 290 235 Z" fill="#E1F3FE" opacity="0.7" />
          <text x="172" y="155" fontSize="17" fontWeight="700" fill="#9F2F2D">a</text>
          <text x="235" y="205" fontSize="17" fontWeight="700" fill="#1F6C9F">b</text>
          <rect x="320" y="55" width="185" height="135" rx="8" fill="#FFFFFF" stroke="#EAEAEA" strokeWidth="1.5" />
          <text x="340" y="85" fontSize="14" fontWeight="700" fill="#111111">지니계수 공식</text>
          <text x="340" y="116" fontSize="16.5" fontWeight="700" fill="#9F2F2D">G = a / (a + b)</text>
          <text x="340" y="145" fontSize="13" fill="#346538">• G = 0 : 완전 평등</text>
          <text x="340" y="168" fontSize="13" fill="#9F2F2D">• G = 1 : 완전 불평등</text>
        </g>
      )}

      {/* Step 2: 45 degree line */}
      {step >= 2 && (
        <g>
          <line x1="80" y1="235" x2="290" y2="25" stroke="#1F6C9F" strokeWidth={step === 2 ? 3.5 : 2.5} />
          <text x="110" y="96" fontSize="12.5" fontWeight="700" fill="#1F6C9F">45° 완전평등선</text>
        </g>
      )}

      {/* Step 3: Lorenz curve */}
      {step >= 3 && (
        <g>
          <path d="M 80 235 Q 250 200, 290 25" fill="none" stroke="#9F2F2D" strokeWidth={step === 3 ? 3.8 : 3} />
          <text x="192" y="182" fontSize="12.5" fontWeight="700" fill="#9F2F2D">로렌츠 곡선</text>
        </g>
      )}
    </svg>
  );
}


function IvDagDiagram({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 600 280" style={{ width: '100%', maxWidth: '640px', height: 'auto', display: 'block', margin: '0 auto' }}>
      <defs>
        <marker id="arrDark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#222222" />
        </marker>
        <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1F6C9F" />
        </marker>
        <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#9F2F2D" />
        </marker>
      </defs>

      {/* Step 1: X -> Y and Confounder U */}
      <rect x="230" y="145" width="90" height="44" rx="8" fill="#F7F6F3" stroke="#222222" strokeWidth="2" />
      <text x="275" y="172" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111111">처치 X (D)</text>

      <rect x="440" y="145" width="90" height="44" rx="8" fill="#F7F6F3" stroke="#222222" strokeWidth="2" />
      <text x="485" y="172" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111111">결과 Y</text>

      <line x1="320" y1="167" x2="436" y2="167" stroke="#222222" strokeWidth="2.5" markerEnd="url(#arrDark)" />
      <text x="378" y="158" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111111">β1 (인과효과)</text>

      {/* Confounder U */}
      <ellipse cx="380" cy="52" rx="75" ry="26" fill="#FDEBEC" stroke="#9F2F2D" strokeWidth="2" strokeDasharray="5 3" />
      <text x="380" y="49" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#9F2F2D">숨은 요인 U (오차항)</text>
      <text x="380" y="65" textAnchor="middle" fontSize="11" fill="#9F2F2D">소득·능력 (Cov(X,u)≠0)</text>
      <line x1="340" y1="76" x2="285" y2="142" stroke="#9F2F2D" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arrRed)" />
      <line x1="420" y1="76" x2="475" y2="142" stroke="#9F2F2D" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arrRed)" />

      {/* Step 2: Instrument Z -> X */}
      {step >= 2 && (
        <g>
          <rect x="28" y="145" width="102" height="44" rx="8" fill="#E1F3FE" stroke="#1F6C9F" strokeWidth="2.5" />
          <text x="79" y="172" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1F6C9F">도구변수 Z</text>
          <line x1="130" y1="167" x2="225" y2="167" stroke="#1F6C9F" strokeWidth="3" markerEnd="url(#arrBlue)" />
          <text x="178" y="156" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1F6C9F">관련성 (α1≠0)</text>
          <text x="178" y="185" textAnchor="middle" fontSize="11" fill="#1F6C9F">1단계 ϕ (F≥10)</text>
        </g>
      )}

      {/* Step 3: Exogeneity & Exclusion Restriction */}
      {step >= 3 && (
        <g>
          {/* U -/- Z */}
          <path d="M 305 52 Q 160 52, 85 142" fill="none" stroke="#9F2F2D" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="170" cy="78" r="11" fill="#FFFFFF" stroke="#9F2F2D" strokeWidth="2" />
          <text x="170" y="83" textAnchor="middle" fontSize="14" fontWeight="800" fill="#9F2F2D">✕</text>
          <text x="165" y="55" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#9F2F2D">외생성: Cov(Z, u) = 0</text>

          {/* Z -/- Y */}
          <path d="M 85 190 Q 280 258, 478 192" fill="none" stroke="#9F2F2D" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="280" cy="224" r="11" fill="#FFFFFF" stroke="#9F2F2D" strokeWidth="2" />
          <text x="280" y="229" textAnchor="middle" fontSize="14" fontWeight="800" fill="#9F2F2D">✕</text>
          <text x="280" y="252" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#9F2F2D">배제제약: Z → Y 직접경로 금지 (오직 X 경유!)</text>
        </g>
      )}

      {/* Step 4: Summary Box */}
      {step >= 4 && (
        <g>
          <rect x="20" y="16" width="225" height="58" rx="8" fill="#EDF3EC" stroke="#346538" strokeWidth="1.5" />
          <text x="32" y="37" fontSize="12" fontWeight="700" fill="#2B5B30">2SLS: Cov(X̂, u) = α̂1·Cov(Z, u) = 0</text>
          <text x="32" y="58" fontSize="12" fontWeight="700" fill="#2B5B30">LATE: λ = ρ / ϕ (순응자 Compliers)</text>
        </g>
      )}
    </svg>
  );
}

function SharpRddDiagram({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 600 285" style={{ width: '100%', maxWidth: '640px', height: 'auto', display: 'block', margin: '0 auto' }}>
      {/* Axes */}
      <line x1="55" y1="235" x2="390" y2="235" stroke="#222222" strokeWidth="2" />
      <line x1="55" y1="235" x2="55" y2="30" stroke="#222222" strokeWidth="2" />
      <text x="220" y="266" textAnchor="middle" fontSize="13" fontWeight="600" fill="#222222">할당변수: 나이 a (Running Variable)</text>
      <text x="14" y="135" fontSize="13" fontWeight="600" fill="#222222" transform="rotate(-90, 22, 135)">사망률 Ma</text>

      {/* Step 4: Bandwidth Shading behind lines */}
      {step >= 4 && (
        <g>
          <rect x="175" y="35" width="90" height="200" fill="#FBF3DB" opacity="0.75" />
          <text x="220" y="226" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#956400">대역폭 [a0−b, a0+b]</text>
        </g>
      )}

      {/* Step 1: Cutoff line */}
      <line x1="220" y1="30" x2="220" y2="235" stroke="#9F2F2D" strokeWidth="2" strokeDasharray="6 4" />
      <text x="220" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#9F2F2D">컷오프 a0 = 21세</text>
      <text x="135" y="250" textAnchor="middle" fontSize="11.5" fill="#555555">Da = 0 (21세 미만)</text>
      <text x="305" y="250" textAnchor="middle" fontSize="11.5" fill="#555555">Da = 1 (21세 이상)</text>

      {/* Step 2: Left control function + counterfactual */}
      {step >= 2 && (
        <g>
          <line x1="75" y1="125" x2="220" y2="165" stroke="#1F6C9F" strokeWidth="3.2" />
          <line x1="220" y1="165" x2="365" y2="205" stroke="#1F6C9F" strokeWidth="2" strokeDasharray="5 4" opacity="0.65" />
          <circle cx="220" cy="165" r="4.5" fill="#FFFFFF" stroke="#1F6C9F" strokeWidth="2.5" />
          <text x="135" y="122" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1F6C9F">통제함수 (Da=0)</text>
          <text x="315" y="212" textAnchor="middle" fontSize="11" fill="#1F6C9F">반사실 연장선</text>
        </g>
      )}

      {/* Step 3: Right line + Jump rho */}
      {step >= 3 && (
        <g>
          <line x1="220" y1="95" x2="365" y2="150" stroke="#9F2F2D" strokeWidth="3.2" />
          <circle cx="220" cy="95" r="4.5" fill="#9F2F2D" />
          <line x1="228" y1="98" x2="228" y2="162" stroke="#346538" strokeWidth="3" />
          <text x="275" y="132" fontSize="13" fontWeight="800" fill="#346538">점프 ρ (LATE)</text>
          <text x="318" y="102" fontSize="11.5" fontWeight="700" fill="#9F2F2D">기울기 γ+δ (Da=1)</text>
        </g>
      )}

      {/* Step 4: Nonlinear warning mini-panel (Panel C) */}
      {step >= 4 && (
        <g>
          <rect x="408" y="38" width="178" height="196" rx="10" fill="#FFFFFF" stroke="#E0C9C9" strokeWidth="1.5" />
          <text x="497" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9F2F2D">함정 주의: 비선형 곡선</text>
          <text x="497" y="76" textAnchor="middle" fontSize="11" fill="#666666">(Panel C: 실제 점프 0!)</text>
          <line x1="428" y1="180" x2="568" y2="180" stroke="#999999" strokeWidth="1.5" />
          <line x1="498" y1="90" x2="498" y2="180" stroke="#9F2F2D" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M 432 162 C 470 160, 488 150, 498 134 C 508 118, 526 104, 562 102" fill="none" stroke="#1F6C9F" strokeWidth="2.8" />
          <text x="497" y="202" textAnchor="middle" fontSize="11" fill="#333333">직선으로 무리하게 맞추면</text>
          <text x="497" y="218" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9F2F2D">가짜 점프로 오해!</text>
        </g>
      )}
    </svg>
  );
}

function FuzzyRddDiagram({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 600 265" style={{ width: '100%', maxWidth: '640px', height: 'auto', display: 'block', margin: '0 auto' }}>
      {/* Left: Sharp RD */}
      <text x="150" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1F6C9F">Sharp RD (완전 순응)</text>
      <line x1="50" y1="205" x2="255" y2="205" stroke="#222222" strokeWidth="2" />
      <line x1="50" y1="205" x2="50" y2="45" stroke="#222222" strokeWidth="2" />
      <text x="38" y="65" textAnchor="end" fontSize="11.5" fill="#444444">1.0</text>
      <text x="38" y="205" textAnchor="end" fontSize="11.5" fill="#444444">0.0</text>
      <text x="152" y="226" textAnchor="middle" fontSize="12" fill="#444444">컷오프 c</text>
      <line x1="152" y1="45" x2="152" y2="205" stroke="#999999" strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1="55" y1="205" x2="152" y2="205" stroke="#1F6C9F" strokeWidth="3.5" />
      <line x1="152" y1="62" x2="250" y2="62" stroke="#1F6C9F" strokeWidth="3.5" />
      <circle cx="152" cy="205" r="4" fill="#FFFFFF" stroke="#1F6C9F" strokeWidth="2.5" />
      <circle cx="152" cy="62" r="4.5" fill="#1F6C9F" />
      <text x="195" y="138" fontSize="12" fontWeight="700" fill="#1F6C9F">0 → 1 점프</text>

      {/* Right: Fuzzy RD */}
      {step >= 2 && (
        <g>
          <text x="445" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#9F2F2D">Fuzzy RD (불완전 순응 = IV)</text>
          <line x1="340" y1="205" x2="555" y2="205" stroke="#222222" strokeWidth="2" />
          <line x1="340" y1="205" x2="340" y2="45" stroke="#222222" strokeWidth="2" />
          <text x="328" y="65" textAnchor="end" fontSize="11.5" fill="#444444">1.0</text>
          <text x="328" y="205" textAnchor="end" fontSize="11.5" fill="#444444">0.0</text>
          <text x="448" y="226" textAnchor="middle" fontSize="12" fill="#444444">컷오프 c</text>
          <line x1="448" y1="45" x2="448" y2="205" stroke="#999999" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Smooth rising probability with jump at c */}
          <path d="M 345 190 Q 400 184, 448 172" fill="none" stroke="#9F2F2D" strokeWidth="3.2" />
          <path d="M 448 96 Q 500 84, 550 74" fill="none" stroke="#9F2F2D" strokeWidth="3.2" />
          <circle cx="448" cy="172" r="4" fill="#FFFFFF" stroke="#9F2F2D" strokeWidth="2.5" />
          <circle cx="448" cy="96" r="4.5" fill="#9F2F2D" />
          <line x1="455" y1="99" x2="455" y2="169" stroke="#346538" strokeWidth="3" />
          <text x="464" y="138" fontSize="12" fontWeight="800" fill="#346538">1단계 점프 π1</text>
        </g>
      )}

      {/* Step 3 & 4: Formula banner */}
      {step >= 3 && (
        <g>
          <rect x="65" y="236" width="470" height="26" rx="6" fill={step >= 4 ? '#EDF3EC' : '#FBF3DB'} stroke={step >= 4 ? '#346538' : '#E6C978'} strokeWidth="1.2" />
          <text x="300" y="253" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={step >= 4 ? '#2B5B30' : '#8A5A00'}>
            {step === 3
              ? '1단계: D = π0 + π1·1(X≥c) + f(X−c)  |  축약형: Y = α0 + ρ·1(X≥c) + g(X−c)'
              : 'Fuzzy RD = 2SLS:  τ (LATE) = ρ / π1 = (Y의 컷오프 점프) ÷ (D의 컷오프 점프)'}
          </text>
        </g>
      )}
    </svg>
  );
}

function DidParallelDiagram({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 600 285" style={{ width: '100%', maxWidth: '640px', height: 'auto', display: 'block', margin: '0 auto' }}>
      {/* Axes */}
      <line x1="65" y1="230" x2="540" y2="230" stroke="#222222" strokeWidth="2" />
      <line x1="65" y1="230" x2="65" y2="28" stroke="#222222" strokeWidth="2" />
      <text x="302" y="264" textAnchor="middle" fontSize="13" fontWeight="600" fill="#222222">시간 t (처치 전 Pre → 처치 후 Post)</text>
      <text x="16" y="135" fontSize="13" fontWeight="600" fill="#222222" transform="rotate(-90, 22, 135)">결과 Y (은행 수)</text>

      {/* Step 1: Time ticks and Policy line */}
      <line x1="270" y1="30" x2="270" y2="230" stroke="#888888" strokeWidth="2" strokeDasharray="6 4" />
      <text x="270" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#555555">정책 시행 시점 (1930 → 1931)</text>
      <text x="150" y="248" textAnchor="middle" fontSize="12" fill="#444444">Pre (Post=0)</text>
      <text x="415" y="248" textAnchor="middle" fontSize="12" fill="#444444">Post (Post=1)</text>

      {/* Step 2: Control group (Blue) and Pre-trend of Treated (Red) */}
      {step >= 2 && (
        <g>
          {/* Control group: 8th District */}
          <polyline points="110,60 270,78 440,145" fill="none" stroke="#1F6C9F" strokeWidth="3.2" />
          <circle cx="270" cy="78" r="4.5" fill="#1F6C9F" />
          <circle cx="440" cy="145" r="4.5" fill="#1F6C9F" />
          <text x="165" y="55" fontSize="12" fontWeight="700" fill="#1F6C9F">통제군 (8지구: C_pre=165)</text>
          <text x="452" y="150" fontSize="12" fontWeight="700" fill="#1F6C9F">C_post=132</text>

          {/* Treated pre-trend: 6th District */}
          <polyline points="110,115 270,133" fill="none" stroke="#9F2F2D" strokeWidth="3.2" />
          <circle cx="270" cy="133" r="4.5" fill="#9F2F2D" />
          <text x="165" y="148" fontSize="12" fontWeight="700" fill="#9F2F2D">처치군 (6지구: T_pre=135)</text>
          <text x="185" y="102" fontSize="11.5" fontWeight="600" fill="#346538">사전 평행추세 ∥</text>
        </g>
      )}

      {/* Step 3: Counterfactual dashed line */}
      {step >= 3 && (
        <g>
          <line x1="270" y1="133" x2="440" y2="200" stroke="#777777" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="440" cy="200" r="4.5" fill="#FFFFFF" stroke="#555555" strokeWidth="2.5" />
          <text x="452" y="205" fontSize="11.5" fontWeight="700" fill="#555555">반사실 (102)</text>
          <text x="355" y="198" fontSize="11" fill="#666666">T_pre + (C_post−C_pre)</text>
        </g>
      )}

      {/* Step 4: Actual Treated Post & DID vertical gap */}
      {step >= 4 && (
        <g>
          <line x1="270" y1="133" x2="440" y2="162" stroke="#9F2F2D" strokeWidth="3.5" />
          <circle cx="440" cy="162" r="5" fill="#9F2F2D" />
          <text x="452" y="167" fontSize="12" fontWeight="700" fill="#9F2F2D">실제 T_post=121</text>

          {/* Vertical DID arrow */}
          <line x1="432" y1="166" x2="432" y2="196" stroke="#346538" strokeWidth="4" />
          <rect x="305" y="42" width="235" height="58" rx="8" fill="#EDF3EC" stroke="#346538" strokeWidth="1.5" />
          <text x="318" y="64" fontSize="12.5" fontWeight="700" fill="#2B5B30">DID (δ_DD = β3) = +19개</text>
          <text x="318" y="85" fontSize="11.5" fill="#2B5B30">= (121 − 135) − (132 − 165)</text>
        </g>
      )}
    </svg>
  );
}
