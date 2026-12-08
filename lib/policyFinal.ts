import type { ExamContent } from './types';

export const policyFinalData: ExamContent = {
  week: 15,
  weight: 40,
  range: 'Chapter 3 (IV/2SLS/LATE) · Chapter 4 (RDD) · Chapter 5 (DID) — Mastering ’Metrics 기반',
  examDate: '2026년 12월 14일(월) 18:00~19:15 (60~75분 예정)',
  location: '상경관 504호',
  examType: '주관식 약 4문제 (수식 유도 + 개념 상세 서술, 계산기 사용 금지)',
  notices: [
    '계산기 사용 금지 (암산 가능한 수준이거나 기호 중심 수식 유도·해석 출제)',
    '시험 중 전자기기 전원이 켜져 있는 것이 확인되면 사용 여부와 무관하게 즉시 F학점 처리',
    '답안지 이중 수령 금지, 협의되지 않은 대체 시험 불인정',
    '수학의 정석처럼 [개념 이해 → 한 줄도 안 건너뛰는 수식 유도 → 시험지용 모범 답안] 순서로 익히고, 마지막에 백지에 핵심 식 4개를 직접 써보시면 완벽합니다.',
  ],
  glossary: [
    { term: 'Endogeneity', fullName: '내생성: Cov(X, u) ≠ 0', easyMeaning: '설명변수 X가 오차항 u(숨은 요인)와 얽혀 있어서 일반 회귀(OLS)가 인과효과를 왜곡(편향)하는 현상' },
    { term: 'IV / 2SLS', fullName: '도구변수 / 2단계 최소자승법', easyMeaning: 'X의 오염된 부분을 버리고 외생적인 도구변수 Z로 예측한 깨끗한 X̂만 2단계 회귀에 넣어 인과효과를 구하는 기법' },
    { term: 'Exclusion', fullName: '배제제약 (Exclusion Restriction)', easyMeaning: '도구변수 Z는 오직 처치 X를 통해서만 결과 Y에 영향을 미쳐야 하며, Y에 직접 영향을 주면 안 된다는 핵심 가정' },
    { term: 'LATE', fullName: '국소평균처치효과 (Local ATE)', easyMeaning: 'IV가 추정하는 인과효과 = 도구변수 Z에 순응하여 행동을 바꾸는 순응자(Compliers) 집단의 평균 처치효과: λ = ρ / ϕ' },
    { term: 'First Stage (ϕ)', fullName: '1단계 효과', easyMeaning: '도구변수 Z가 실제 처치 확률 D를 얼마나 변화시켰는지: ϕ = E[D|Z=1] - E[D|Z=0] (단조성 하에서 순응자 비율)' },
    { term: 'Reduced Form (ρ)', fullName: '축약형 / ITT 효과', easyMeaning: '도구변수 Z 배정 자체가 결과 Y에 미친 총효과: ρ = E[Y|Z=1] - E[Y|Z=0]' },
    { term: 'Compliers', fullName: '순응자', easyMeaning: 'Z=1이면 처치를 받고(D=1), Z=0이면 안 받는(D=0) 집단. IV는 오직 이 집단의 효과(LATE)만 식별' },
    { term: 'Monotonicity', fullName: '단조성 가정 (No Defiers)', easyMeaning: '시키면 반대로 하는 청개구리(Defiers: W(0)=1, W(1)=0)가 존재하지 않는다는 가정' },
    { term: 'One-sided Noncompliance', fullName: '일방적 불응', easyMeaning: '통제군(Z=0) 중 처치를 받는 사람(Always-takers)이 0명인 상황 → 이때 LATE = TOT(처치군 평균효과)' },
    { term: 'Weak IV', fullName: '약한 도구변수', easyMeaning: '1단계에서 Z와 X의 상관이 너무 약할 때 2SLS에 유한표본 편향 발생 → 경험 법칙 F ≥ 10 필요 (대안: LIML)' },
    { term: 'Running Variable', fullName: '할당변수 (배정변수 X, a, R)', easyMeaning: 'RDD에서 처치 여부를 가르는 기준 연속변수(예: 나이 21세, 입학시험 점수). 기준점을 컷오프(c)라 부름' },
    { term: 'Sharp vs Fuzzy RD', fullName: '명확 RD vs 퍼지 RD', easyMeaning: 'Sharp는 컷오프에서 처치확률이 0→1로 100% 점프, Fuzzy는 확률만 일부 점프(컷오프를 IV로 쓰는 2SLS와 동일)' },
    { term: 'Bandwidth (b)', fullName: '대역폭', easyMeaning: '컷오프 양옆으로 데이터를 얼마나 가까이 자를지 정하는 폭. 좁으면 편향↓ 분산↑, 넓으면 분산↓ 편향↑' },
    { term: 'Parallel Trends', fullName: '평행추세 가정', easyMeaning: 'DID 핵심 가정: 정책이 없었다면 처치군과 통제군의 결과 변화 추세가 동일했을 것이라는 반사실적 가정' },
    { term: 'TWFE', fullName: '이원고정효과 (Two-Way Fixed Effects)', easyMeaning: 'DID 회귀에 지역 고정효과(δs)와 시간 고정효과(λt)를 모두 넣은 모형. 지역 고유 특성 및 공통 시간 충격 통제' },
    { term: 'Clustered SE', fullName: '클러스터 표준오차', easyMeaning: '패널 DID에서 같은 주(state) 내 시계열 직렬상관 때문에 OLS 표준오차가 과소추정되는 문제를 교정하는 표준오차' },
  ],
  topics: [
    {
      id: 'policy-ch3-1-iv-2sls',
      title: '1단원 [Ch 3-1] 도구변수(IV)와 2SLS — 내생성 해결의 정석',
      lectureRef: 'Chapter 3 (p.1~10, 57~68)',
      concepts: [
        {
          title: '[정석 개념 1] 왜 일반 회귀(OLS)는 실패하는가? — 내생성(Endogeneity)',
          analogy: '과외를 받은 학생 평균이 85점, 안 받은 학생이 75점이라고 해서 "과외 효과 = +10점"이라고 말할 수 있을까요? 부잣집 아이들이 원래 과외도 많이 받고(X↑) 성적도 높기(Y↑) 때문입니다. 이렇게 X와 Y 양쪽 모두에 영향을 주는 숨은 요인(가계소득)이 오차항 u에 숨어 있으면, X와 u가 같이 움직여(Cov(X, u) ≠ 0) OLS 추정치가 엉망이 됩니다.',
          explanation:
            '무작위 통제실험(RCT)이 불가능한 현실에서 정책의 인과효과를 찾으려는 접근을 준실험적 방법(Quasi-experimental approach: IV, RDD, DID)이라고 합니다.\n\n원래 추정하고 싶은 회귀식이 다음과 같다고 합시다.\n  y = β₀ + β₁ x + u\n\n여기서 OLS가 β₁을 정확히(불편추정량으로) 추정하려면 설명변수 x가 오차항 u와 무관해야 합니다(외생성: Cov(x, u) = 0). 하지만 현실에서는 다음 두 가지 이유로 내생성(Endogeneity: Cov(x, u) ≠ 0)이 발생합니다.\n1) 누락변수 편향(Omitted Variable Bias): 가계소득이나 개인 능력처럼 관측되지 않은 혼란변수(Confounder)가 오차항 u에 빠져 있는데, 이것이 x와도 상관되어 있는 경우.\n2) 역인과관계(Reverse Causality): 소득이 건강에 영향을 주지만(x → y), 반대로 건강이 좋아야 소득도 높아지는(y → x) 경우.\n\n도구변수(IV)는 오염된 변수 x를 통째로 쓰지 않고, 오직 외부에서 깨끗하게 흔들어주는 변수 z를 이용해 x 안의 "외생적인 변동 부분"만 깔끔하게 발라내는 수술 도구입니다.',
          keyPoints: [
            '내생성 정의(시험 필수 수식): Cov(Xᵢ, uᵢ) ≠ 0 → OLS 추정량 β₁은 편향(Biased)됨',
            '내생성의 2대 원인: ① 누락변수(Omitted variables) ② 역인과관계(Reverse causality)',
            'IV의 목적: x의 변동 중 선택편향이 섞인 내생적 부분은 버리고, z에 의해 유발된 외생적 변동만 분리',
          ],
        },
        {
          title: '[정석 개념 2] IV의 3대 식별 가정 + 2SLS 4단계 증명 (시험 단골!)',
          analogy: '도구변수 z는 "오직 x를 밀어주는 손가락"이어야 합니다. ① x를 실제로 밀어 움직일 힘이 있어야 하고(관련성), ② z가 x를 거치지 않고 결과 y를 직접 건드리면 안 되며(배제제약), ③ z 자체가 숨은 요인 u와 얽혀 있으면 안 됩니다(외생성/독립성).',
          explanation:
            '도구변수 z가 정당한 IV가 되려면 아래 3가지 식별 가정을 반드시 만족해야 합니다.\n1) 관련성(Relevance): z는 내생변수 x와 강한 상관관계가 있어야 함 (1단계 회귀계수 α₁ ≠ 0). 데이터로 직접 검정 가능!\n2) 배제제약(Exclusion Restriction): z는 오직 x를 통해서만 결과 y에 영향을 미쳐야 하며, y에 직접 영향을 미치면 안 됨. (직접 검정 불가, 논리적·제도적 근거 필요)\n3) 외생성 / 독립성(Exogeneity / Independence): z는 결과식의 오차항 u와 무관해야 함 → Cov(z, u) = 0.\n\n[2단계 최소자승법(2SLS) 수식 유도 — 시험지에 그대로 쓰세요!]\n• 원래 식(내생성 존재): y = β₀ + β₁ x + u   (단, Cov(x, u) ≠ 0)\n• 1단계 회귀식(First Stage): x = α₀ + α₁ z + v   (관련성 α₁ ≠ 0, 외생성 Cov(z, u) = 0)\n• 1단계 예측값(First-stage fits) 저장: x̂ = α̂₀ + α̂₁ z\n• 2단계 회귀식(Second Stage): y = β′₀ + β′₁ x̂ + u\n\n[핵심 증명: 왜 2단계의 x̂는 내생성이 사라지는가?]\n  Cov(x̂, u) = Cov(α̂₀ + α̂₁ z, u)\n            = α̂₀ · Cov(1, u) + α̂₁ · Cov(z, u)\n            = 0 + α̂₁ · 0 = 0\n상수 1과 u의 공분산은 0이고, 외생성 가정에 의해 Cov(z, u) = 0이므로 Cov(x̂, u) = 0이 성립합니다! 따라서 2단계에서 OLS를 돌린 β′₁(또는 λ_2SLS)은 일치·인과추정량이 됩니다.',
          keyPoints: [
            '3대 가정 암기: ① 관련성(α₁ ≠ 0, 검정 가능) ② 배제제약(z → x → y 단일 경로, 직접 검정 불가) ③ 외생성(Cov(z, u) = 0)',
            '핵심 3줄 증명: Cov(x̂, u) = Cov(α̂₀ + α̂₁z, u) = α̂₀Cov(1, u) + α̂₁Cov(z, u) = 0',
            '2SLS 확장 장점: ① 여러 개의 도구변수(Zᵢ, Wᵢ)를 효율적으로 결합 ② 통제변수(Aᵢ, Bᵢ)를 1단계·2단계 모두에 포함해 OVB 완화',
            '약한 도구변수(Weak IV) 주의: 1단계 F-통계량이 최소 10 이상(F ≥ 10)이어야 유한표본 편향 방지 (대안: LIML 추정량)',
          ],
        },
      ],
      practiceQuestions: [
        {
          question: '[필수 예제 1 · Ch 3] 원래 회귀모형 y = β₀ + β₁x + u에서 Cov(x, u) ≠ 0일 때, 도구변수 z를 이용한 2SLS(2단계 최소자승법)의 1단계·2단계 모형을 작성하고, 2단계 설명변수 x̂가 오차항 u와 무관함(Cov(x̂, u) = 0)을 수식으로 증명하시오. 또한 IV가 타당하기 위한 3가지 식별 가정을 서술하시오.',
          answer:
            '[모범 답안]\n1. IV의 3가지 식별 가정\n  ① 관련성(Relevance): 도구변수 z는 내생 설명변수 x와 상관관계가 있어야 한다(1단계 계수 α₁ ≠ 0). 이는 1단계 회귀의 F-통계량(경험 법칙 F ≥ 10)으로 실증 검정 가능하다.\n  ② 배제제약(Exclusion Restriction): z는 오직 x를 통해서만 결과변수 y에 영향을 미쳐야 하며, y에 직접적인 영향을 미쳐서는 안 된다.\n  ③ 외생성(Exogeneity / Independence): z는 결과식의 오차항 u와 무관해야 한다(Cov(z, u) = 0).\n\n2. 2SLS 추정 절차\n  • 1단계(First Stage): x = α₀ + α₁ z + v 를 OLS로 추정하여 예측값 x̂ = α̂₀ + α̂₁ z 를 구한다.\n  • 2단계(Second Stage): 원래의 내생변수 x 대신 예측값 x̂를 대입하여 y = β′₀ + β′₁ x̂ + u 를 추정한다.\n\n3. 외생성 회복 증명 (Cov(x̂, u) = 0)\n  Cov(x̂, u) = Cov(α̂₀ + α̂₁ z, u)\n            = α̂₀ Cov(1, u) + α̂₁ Cov(z, u)\n  상수항과 오차항의 공분산은 Cov(1, u) = 0이며, IV의 외생성 가정에 의해 Cov(z, u) = 0이다.\n  따라서 Cov(x̂, u) = 0이 성립하여 2단계 추정계수는 내생성 편향이 제거된 인과효과를 식별한다.',
          type: 'shortAnswer',
          difficulty: 'intermediate',
          isLikely: true,
        },
        {
          question: '[필수 예제 2 · Ch 3] 자녀 수(가족 규모)가 첫째 아이의 교육 연수에 미치는 인과효과를 추정할 때 단순 OLS가 편향되는 이유와, 쌍둥이 출산(Twins) 및 성별 구성(Same-sex) 도구변수의 장단점·배제제약 간접 검증 원리를 설명하시오.',
          answer:
            '[모범 답안]\n1. OLS 편향 이유: 자녀를 많이 낳는 가정과 적게 낳는 가정은 부모의 교육 수준, 소득, 가치관 등 관측되지 않은 특성이 다르므로(선택편향 / OVB) 단순 OLS의 음(-)의 상관을 인과효과로 볼 수 없다.\n\n2. 두 도구변수의 비교\n  • 쌍둥이(Twins) IV: 둘째 출산이 쌍둥이일 때 가족 규모가 크게 증가(강한 1단계, 약 +0.32~0.44명). 단, 출산 시 모친 연령이 높거나 특정 인종일수록 쌍둥이 확률이 높아 완벽히 무작위가 아니므로 모친 연령 등 통제변수를 2SLS에 포함해야 한다.\n  • 동일 성별(Same-sex) IV: 첫째·둘째가 동성(남남/여여)이면 부모가 다른 성별을 원해 셋째를 낳을 확률이 증가(1단계 약 +0.07~0.08명). 쌍둥이보다 1단계 힘은 약하지만 모친 연령·인종과 무관하여 외생성(독립성)이 더 깔끔하다.\n\n3. 배제제약 간접 검증 원리: 배제제약은 직접 검정할 수 없지만, 성별 구성에 관계없이 어차피 다자녀를 낳는 종교적 집단(Always-takers)이나 소자녀만 낳는 고학력 집단(Never-takers)처럼 순응자가 거의 없는 표본에서 Z와 Y 사이에 상관이 나타난다면 배제제약 위반 신호로 본다.',
          type: 'concept',
          difficulty: 'intermediate',
          isLikely: true,
        },
      ],
    },
    {
      id: 'policy-ch3-2-late',
      title: '2단원 [Ch 3-2] 잠재결과와 LATE — 순응자·표 계산·일방적 불응',
      lectureRef: 'Chapter 3 (p.11~51)',
      concepts: [
        {
          title: '[정석 개념 1] 4개 집단 분류와 LATE 공식 유도 (λ = ρ / ϕ)',
          analogy: 'KIPP 차터스쿨 입학 추첨(Z=1 당첨, Z=0 탈락)을 예로 들어봅시다. 추첨 결과에 따라 사람들은 딱 4종류로 나뉩니다. ① 당첨돼야만 입학하는 순응자(Compliers), ② 떨어져도 기어이 입학하는 무조건 참여자(Always-takers), ③ 붙어도 안 가는 무조건 불참자(Never-takers), ④ 붙으면 안 가고 떨어지면 가는 청개구리(Defiers).',
          explanation:
            '도구변수 Zᵢ ∈ {0, 1}과 실제 처치 Dᵢ ∈ {0, 1}이 이진(0 또는 1) 변수일 때, 개인 i의 잠재 처치 상태 Wᵢ(0)(Z=0일 때 처치 여부)와 Wᵢ(1)(Z=1일 때 처치 여부)에 따라 4집단이 정의됩니다.\n• 순응자(Compliers): Wᵢ(0) = 0, Wᵢ(1) = 1  (Z의 방향과 동일하게 행동 변경)\n• 항상 처치군(Always-takers): Wᵢ(0) = 1, Wᵢ(1) = 1  (Z와 무관하게 항상 처치)\n• 절대 비처치군(Never-takers): Wᵢ(0) = 0, Wᵢ(1) = 0  (Z와 무관하게 항상 비처치)\n• 반항자/청개구리(Defiers): Wᵢ(0) = 1, Wᵢ(1) = 0  (단조성 가정에 의해 존재하지 않는다고 가정)\n\n[LATE 유도 — KIPP 슬라이드 숫자 그대로!]\n1) 1단계 효과(First Stage, ϕ): ϕ = E[Dᵢ | Zᵢ = 1] - E[Dᵢ | Zᵢ = 0]\n   단조성(Defiers = 0)과 무작위 배정 하에서, Z=1에서 처치받는 비율은 (Always-takers + Compliers)이고, Z=0에서 처치받는 비율은 (Always-takers)입니다. 둘을 빼면 Always-takers가 소거되어 ϕ = 순응자 비율 P(Cᵢ = 1)이 됩니다!\n   (예: 0.70 - 0.20 = 0.50 → 순응자 50%)\n\n2) 축약형 효과(Reduced Form / ITT, ρ): ρ = E[Yᵢ | Zᵢ = 1] - E[Yᵢ | Zᵢ = 0]\n   배제제약에 의해 Always-takers와 Never-takers는 Z가 바뀌어도 처치 상태가 안 바뀌므로 점수 차이 = 0입니다! 따라서 전체 평균 점수 차이 ρ는 오직 순응자(비율 ϕ)에게서 발생한 효과의 합입니다.\n   ρ = ϕ × E[Y₁ᵢ - Y₀ᵢ | Cᵢ = 1]\n\n3) 양변을 ϕ로 나누면 최종 LATE 공식 완성!\n   λ_LATE = ρ / ϕ = { E[Yᵢ | Zᵢ = 1] - E[Yᵢ | Zᵢ = 0] } ÷ { E[Dᵢ | Zᵢ = 1] - E[Dᵢ | Zᵢ = 0] } = E[Y₁ᵢ - Y₀ᵢ | Cᵢ = 1]',
          keyPoints: [
            'LATE 공식(Wald 추정량): λ = ρ / ϕ = (축약형 ITT) ÷ (1단계 효과)',
            '단조성(Monotonicity = No Defiers) 하에서 1단계 ϕ = 순응자(Compliers)의 비율',
            '배제제약 하에서 Always-takers와 Never-takers의 Z에 따른 결과 차이는 0 → 오직 순응자 효과만 ρ에 반영',
            'LATE의 한계: 전체 모집단 평균(ATE)이 아니라 "순응자(Compliers)" 집단에 국한된 국소 평균 처치효과',
          ],
        },
        {
          title: '[정석 개념 2] 일방적 불응(One-sided Noncompliance)일 때 왜 LATE = TOT인가?',
          analogy: '미니애폴리스 가정폭력 실험(MDVE)에서 경찰에게 "체포(Z=0)" 또는 "훈방(Z=1)"을 무작위 배정했습니다. 그런데 체포 배정(Z=0)을 받은 사건 중 훈방(D=1)으로 바뀐 경우는 거의 0건(92건 중 1건)이었습니다. 즉, 배정 안 받았는데 멋대로 처치를 받는 Always-takers가 사실상 0명인 상황입니다!',
          explanation:
            '실제 정책이나 실험에서 통제군(Z=0)에 배정된 사람은 아예 처치를 받을 자격 자체가 없어서(D=0) Always-takers가 존재하지 않는 경우를 일방적 불응(One-sided Noncompliance)이라고 합니다.\n\n단조성(Defiers = 0) 하에서 실제로 처치를 받은 전체 집단(Dᵢ = 1)은 원래 [Z=1을 받은 순응자] + [Always-takers] 두 그룹으로 구성됩니다.\n그런데 일방적 불응으로 Always-takers = 0이 되면, 실제로 처치를 받은 모든 사람(Dᵢ = 1)이 곧 순응자(Cᵢ = 1)와 100% 일치하게 됩니다!\n\n따라서 수식으로:\n  λ_LATE = E[Y₁ᵢ - Y₀ᵢ | Cᵢ = 1] = E[Y₁ᵢ - Y₀ᵢ | Dᵢ = 1] = TOT (Treatment Effect on the Treated)\n\n시험에서 "어떤 조건에서 LATE가 TOT와 같아지는가?"라고 물으면, 반드시 ① 단조성(No Defiers)과 ② 일방적 불응으로 인한 Always-takers 부재(E[Dᵢ | Zᵢ = 0] = 0)를 근거로 위 등식을 적으시면 만점입니다.',
          keyPoints: [
            '실제 처치군(D=1) = (Z=1인 Compliers) + (Always-takers)',
            '일방적 불응: Z=0일 때 처치 불가능 → Always-takers = 0',
            '결론: 실제 처치받은 사람은 전부 Compliers이므로 LATE = TOT 성립!',
          ],
        },
      ],
      practiceQuestions: [
        {
          question: '[필수 예제 3 · Ch 3 계산/증명] KIPP 차터스쿨 입학 추첨에서 당첨자(Z=1)의 입학률은 70%, 평균 수학점수는 72점이고, 탈락자(Z=0)의 입학률은 20%, 평균 수학점수는 67점이다. (1) 1단계 효과(ϕ), 축약형 효과(ρ), LATE(λ)를 계산하시오. (2) 단조성과 배제제약 가정을 이용해 왜 ρ/ϕ가 순응자(Compliers)의 평균 처치효과(LATE)가 되는지 수식으로 증명하시오.',
          answer:
            '[모범 답안]\n(1) 수치 계산\n  • 1단계 효과(First Stage): ϕ = E[D | Z=1] - E[D | Z=0] = 0.70 - 0.20 = 0.50 (순응자 비율 50%)\n  • 축약형 효과(Reduced Form / ITT): ρ = E[Y | Z=1] - E[Y | Z=0] = 72 - 67 = 5점\n  • LATE(λ): λ = ρ / ϕ = 5 / 0.50 = 10점\n  (해석: 추첨 당첨 여부에 따라 입학 결정을 바꾸는 순응자 학생이 KIPP에 입학하면 수학 점수가 평균 10점 상승한다.)\n\n(2) 수식 증명\n  • 단조성(No Defiers)에 의해 모집단은 Always-takers(비율 pA), Never-takers(pN), Compliers(pC)로 나뉜다.\n  • Z=1에서 입학률 = pA + pC, Z=0에서 입학률 = pA 이므로, 1단계 ϕ = (pA + pC) - pA = pC (순응자 비율).\n  • 무작위 배정(독립성)에 의해 세 집단의 비율은 Z=1과 Z=0에서 동일하며, 배제제약에 의해 Always-takers와 Never-takers는 Z가 변해도 입학 여부가 불변이므로 결과 차이도 0이다.\n  • 따라서 전체 점수 차이 ρ = pA·0 + pN·0 + pC · E[Y₁ - Y₀ | C=1] = ϕ · E[Y₁ - Y₀ | C=1].\n  • 양변을 ϕ로 나누면 ρ / ϕ = E[Y₁ - Y₀ | C=1] = LATE가 성립한다.',
          type: 'calculation',
          difficulty: 'intermediate',
          isLikely: true,
        },
        {
          question: '[필수 예제 4 · Ch 3] 일방적 불응(One-sided Noncompliance)이 존재하는 무작위 실험(예: MDVE)에서 IV 추정량(LATE)이 처치군 평균처치효과(TOT)와 일치함을 논리적·수식적으로 설명하시오.',
          answer:
            '[모범 답안]\n1. 일방적 불응의 정의: 처치군 배정자(Z=1) 중 일부는 처치를 받지 않지만(Never-takers 존재), 통제군 배정자(Z=0)는 아무도 처치를 받지 못하는(P(D=1 | Z=0) = 0) 상황이다.\n2. Always-takers의 부재: Always-takers는 Z=0일 때도 처치를 받는 집단인데, 통제군에서 처치자가 0명이므로 Always-takers 비율 = 0이다.\n3. LATE = TOT 도출: 단조성(Defiers = 0) 하에서 실제 처치를 받은 집단(D=1)은 원래 Always-takers와 Z=1에 배정된 Compliers로 구성된다. Always-takers가 없으므로 실제 처치군(D=1) 전원이 Compliers(C=1)와 일치한다.\n   따라서 λ_LATE = E[Y₁ᵢ - Y₀ᵢ | Cᵢ = 1] = E[Y₁ᵢ - Y₀ᵢ | Dᵢ = 1] = TOT가 성립한다.',
          type: 'shortAnswer',
          difficulty: 'basic',
          isLikely: true,
        },
      ],
    },
    {
      id: 'policy-ch4-rdd',
      title: '3단원 [Ch 4] 회귀불연속설계(RDD) — Sharp RD · 비선형 · Fuzzy RD = IV',
      lectureRef: 'Chapter 4 (p.1~45)',
      concepts: [
        {
          title: '[정석 개념 1] Sharp RD 모형 3단계 확장 (기본 → 기울기 변화 → 2차 비선형)',
          analogy: '미국 법정 음주연령(MLDA)은 만 21세 생일(컷오프 c = 21)입니다. 만 20세 364일인 사람과 만 21세 1일인 사람은 나이도, 건강도, 성격도 사실상 똑같은데 딱 하루 차이로 합법 음주 여부(Dₐ)만 0에서 1로 확 바뀝니다! 그래서 컷오프 바로 양옆을 비교하면 자연스럽게 무작위 실험(국소 실험)이 됩니다.',
          explanation:
            'RDD(Regression Discontinuity Design)는 연속적인 할당변수(Running variable: X 또는 나이 a)가 임의의 컷오프(Cutoff: c 또는 a₀)를 넘는 순간 처치 여부가 불연속적으로 변하는 상황을 이용합니다.\n\n[Sharp RD 핵심 정의]\n  Dₐ = 1 (if a ≥ a₀),  0 (if a < a₀)   (컷오프에서 처치 확률이 0 → 1로 100% 결정)\n\n[시험 필수! 모수적(Parametric) Sharp RD 회귀식 3단계]\n1) 기본 선형 모형 (컷오프 양쪽 기울기가 같다고 가정 — 식 4.2):\n   Mₐ = α + ρ Dₐ + γ a + eₐ\n   • γ: 나이에 따른 사망률의 부드러운 선형 추세(통제함수, Control function)\n   • ρ: 컷오프(21세)에서의 불연속 점프 크기 = 국소 인과효과(LATE at cutoff)\n\n2) 양쪽 기울기가 다른 선형 모형 (중심화 a - a₀ 도입 — 식 4.3):\n   Mₐ = α + ρ Dₐ + γ(a - a₀) + δ[(a - a₀) Dₐ] + eₐ\n   • Dₐ = 0 (21세 미만): Mₐ = α + γ(a - a₀)\n   • Dₐ = 1 (21세 이상): Mₐ = (α + ρ) + (γ + δ)(a - a₀)\n   • 나이 a에서의 처치효과 = 두 식의 차 = ρ + δ(a - a₀)\n   • 특히 컷오프 지점(a = a₀)에서는 (a - a₀) = 0이므로 처치효과는 깔끔하게 ρ!\n\n3) 양쪽 기울기와 곡률(2차항)이 모두 다른 유연한 모형 (식 4.4):\n   Mₐ = α + ρ Dₐ + γ₁(a - a₀) + γ₂(a - a₀)² + δ₁[(a - a₀)Dₐ] + δ₂[(a - a₀)² Dₐ] + eₐ\n   • 컷오프(a = a₀)에서의 처치효과 = ρ, 컷오프 밖에서는 ρ + δ₁(a - a₀) + δ₂(a - a₀)².\n   • 왜 중심화(a - a₀)를 하는가? a - a₀로 빼줘야 a = a₀일 때 상호작용항이 전부 0이 되어 계수 ρ 자체가 곧바로 컷오프에서의 점프 크기가 되기 때문입니다!',
          keyPoints: [
            '핵심 식별 가정(연속성): 처치가 없었다면 잠재결과와 모든 공변량(Covariates)이 컷오프 주변에서 부드럽게 연속이어야 함(조작·점프 없음)',
            '비선형 추세를 점프로 오해(Panel C 함정)하지 않기 위한 2가지 전략: ① 고차 다항식(Flexible parametric) ② 좁은 대역폭(Local/Nonparametric RD)',
            '대역폭(Bandwidth b) 트레이드오프: 좁은 b → 비선형 편향(Bias)↓, 대신 표본 감소로 분산(Variance)↑ / 넓은 b → 분산↓, 편향↑',
            '강건성 검증(Robustness checks): ① 공변량 균형(Covariate balance) ② 내인성 사망(암 등) 위약검정(Placebo: 점프 0 확인) ③ 다항식 차수·대역폭 민감도 분석',
          ],
        },
        {
          title: '[정석 개념 2] Fuzzy RD = 2SLS(IV) (보스턴 엘리트 고교 BLS 사례)',
          analogy: '보스턴 라틴스쿨(BLS) 입학시험에서 커트라인을 넘었다고 100% 다 입학하는 게 아니라(일부는 사립고 진학), 합격 기준(Dᵢ = 1)을 넘으면 입학 확률이나 동료 학업 수준(X̄(i))이 확 점프합니다. 즉, 컷오프 통과 여부가 "완벽한 처치"가 아니라 "처치를 부추기는 도구변수(IV)" 역할을 합니다!',
          explanation:
            'Fuzzy RD에서는 컷오프 통과 여부 1(X ≥ c)가 실제 처치 D를 0에서 1로 완벽하게 바꾸지 못하고, 처치 확률(또는 처치 강도)만 불연속적으로 점프시킵니다(불완전 순응, Imperfect Compliance).\n\n따라서 Fuzzy RD는 컷오프 지표 1(X ≥ c)를 도구변수(IV)로 사용하는 2SLS와 수학적으로 완전히 동일합니다!\n\n[Fuzzy RD의 2SLS 2단계 모형 (시험 필수 수식!)]\n• 1단계(First Stage — 컷오프가 실제 처치 D에 미치는 점프 π₁):\n  D = π₀ + π₁ · 1(X ≥ c) + f(X - c) + Controls + ε₁\n• 2단계(Second Stage — 1단계 예측값 D̂가 결과 Y에 미치는 인과효과 τ):\n  Y = β₀ + τ D̂ + g(X - c) + Controls + ε₂\n  (여기서 f(·)와 g(·)는 동일한 형태의 통제함수, τ = 컷오프 주변 순응자의 LATE)\n\n[축약형(Reduced Form) 비율로도 동일]\n  τ_Fuzzy = { 컷오프에서의 Y 점프 (Reduced Form ρ) } ÷ { 컷오프에서의 D 점프 (First Stage ϕ) } = ρ / ϕ\n\n(보스턴 엘리트 고교 BLS 사례 주의점: 컷오프 통과를 동료 수준 X̄(i)의 IV로 쓸 때, 배제제약은 "합격이 오직 동료 수준을 통해서만 성적에 영향을 미친다"는 강한 가정을 요구함. 만약 우수한 교사 등 다른 긍정적 요인도 함께 작용한다면 2SLS 추정치는 순수 동료효과보다 과대추정될 수 있음.)',
          keyPoints: [
            'Sharp RD: 처치 확률 0 → 1 점프 / Fuzzy RD: 처치 확률이 1 미만으로 일부 점프 → 컷오프를 IV로 쓰는 2SLS!',
            'Fuzzy RD 수식 3종: 1단계(D on 1(X≥c), f(X-c)), 축약형(Y on 1(X≥c)), 2단계(Y on D̂, g(X-c))',
            'Fuzzy RD 추정량 = (Y의 컷오프 점프) ÷ (D의 컷오프 점프) = 컷오프 주변 Compliers의 LATE',
          ],
        },
      ],
      practiceQuestions: [
        {
          question: '[필수 예제 5 · Ch 4] 미국 법정 음주연령(MLDA, 컷오프 a₀ = 21)이 사망률(Mₐ)에 미치는 효과를 Sharp RD로 추정하려 한다. (1) 컷오프 양쪽의 선형 기울기가 다를 수 있도록 허용한 회귀모형을 중심화 변수 (a - a₀)를 사용해 작성하고, 컷오프(a = a₀) 및 임의의 나이 a에서의 처치효과를 도출하시오. (2) 비선형 관계를 잘못 해석할 위험을 줄이는 2가지 전략과 대역폭(Bandwidth) 선택의 트레이드오프를 설명하시오.',
          answer:
            '[모범 답안]\n(1) 기울기 변화를 허용한 Sharp RD 모형 및 처치효과 도출\n  • 처치 더미: Dₐ = 1 (a ≥ 21), 0 (a < 21)\n  • 회귀모형: Mₐ = α + ρ Dₐ + γ(a - a₀) + δ[(a - a₀) Dₐ] + eₐ\n  • Dₐ = 1일 때 기대값: E[Mₐ | Dₐ = 1, a] = α + ρ + (γ + δ)(a - a₀)\n  • Dₐ = 0일 때 기대값: E[Mₐ | Dₐ = 0, a] = α + γ(a - a₀)\n  • 임의의 나이 a에서의 처치효과 = 두 식의 차 = ρ + δ(a - a₀)\n  • 컷오프(a = a₀)에서의 처치효과: a - a₀ = 0이므로 정확히 ρ가 된다. (중심화를 통해 ρ가 곧 컷오프 점프 크기가 됨)\n\n(2) 비선형 오해 방지 전략과 대역폭 트레이드오프\n  • 전략 ① 모수적 유연화(Parametric): 2차항 등 다항식 (a - a₀)² 및 상호작용항을 추가해 비선형 추세를 통제하고, 함수 형태 변화에 대한 민감도를 보고한다.\n  • 전략 ② 국소/비모수적 접근(Local RD): 컷오프 주변 좁은 구간(a₀ - b ≤ a ≤ a₀ + b)의 표본만 사용해 선형 근사한다.\n  • 대역폭(b) 트레이드오프: 대역폭을 좁히면 비선형 함수 오설정으로 인한 편향(Bias)은 줄어들지만, 표본 수가 적어져 분산(Variance)이 커지고 추정이 부정확해진다. 반대로 대역폭을 넓히면 분산은 줄어들지만 편향 위험이 커진다.',
          type: 'shortAnswer',
          difficulty: 'intermediate',
          isLikely: true,
        },
        {
          question: '[필수 예제 6 · Ch 4] Sharp RD와 Fuzzy RD의 차이를 설명하고, Fuzzy RD를 2단계 최소자승법(2SLS)으로 추정하는 1단계 및 2단계 회귀모형을 정확히 작성하시오. 이때 추정계수 τ의 인과적 해석은 무엇인가?',
          answer:
            '[모범 답안]\n1. Sharp RD vs Fuzzy RD\n  • Sharp RD: 할당변수 X가 컷오프 c를 넘으면 처치 확률이 0에서 1로 완전히(결정론적으로) 바뀐다(예: 21세 법정 음주연령).\n  • Fuzzy RD: 컷오프를 넘어도 불완전 순응(Imperfect compliance)이 존재하여 처치 확률이 0→1이 아니라 불연속적으로 일부만 상승한다(예: 65세 치료 권고, 엘리트 고교 합격 기준).\n\n2. Fuzzy RD의 2SLS 추정 모형 (도구변수 Z = 1(X ≥ c))\n  • 1단계(First Stage): D = π₀ + π₁ · 1(X ≥ c) + f(X - c) + Controls + ε₁\n    (π₁은 컷오프에서 실제 처치 확률 D가 점프하는 크기)\n  • 2단계(Second Stage): Y = β₀ + τ D̂ + g(X - c) + Controls + ε₂\n    (단, D̂는 1단계 예측값이며 f(·)와 g(·)는 동일한 통제함수)\n\n3. 추정계수 τ의 해석\n  • τ는 축약형 Y의 점프를 1단계 D의 점프로 나눈 값(ρ/π₁)과 같으며, "컷오프 근처에 위치하면서 컷오프 통과 여부에 따라 처치 상태를 바꾸는 순응자(Compliers)"에 대한 국소평균처치효과(LATE)를 식별한다.',
          type: 'shortAnswer',
          difficulty: 'intermediate',
          isLikely: true,
        },
      ],
    },
    {
      id: 'policy-ch5-did',
      title: '4단원 [Ch 5] 이중차분법(DID) — 2×2 증명 · TWFE · 집단별 추세 · 클러스터 SE',
      lectureRef: 'Chapter 5 (p.1~43)',
      concepts: [
        {
          title: '[정석 개념 1] 단순 비교의 2가지 오류와 DID 2×2 회귀 증명 (시험 1순위!)',
          analogy: '미시시피 주를 가로지르는 경계 남쪽(6지구, 애틀랜타 연준)은 대공황 때 은행에 돈을 풀었고(처치군), 북쪽(8지구, 세인트루이스 연준)은 돈을 조였습니다(통제군). 두 지역은 원래 은행 수 자체가 다르고(횡단면 비교 불가), 대공황 때문에 시간 지나면서 둘 다 은행이 줄었으므로(전후 비교 불가), "6지구의 변화량"에서 "8지구의 변화량"을 한 번 더 빼야(이중차분) 순수 정책 효과가 나옵니다!',
          explanation:
            '[단순 비교 2가지가 틀리는 이유]\n1) 처치 후 횡단면 비교(T_post - C_post): 처치군과 통제군 사이에 원래부터 존재하던 기본 차이(Baseline difference)를 통제 못 함.\n2) 처치군 내부 전후 비교(T_post - T_pre): 정책 효과와 시간 경과에 따른 경기 변동 등 공통 시간 충격을 구분 못 함.\n\n[DID 추정량 정의]\n  DID = (T_post - T_pre) - (C_post - C_pre)\n  (반사실적 결과 T_counterfactual = T_pre + (C_post - C_pre) 로 추론하여 T_post - T_counterfactual 계산!)\n  • 미시시피 실제 숫자: (121 - 135) - (132 - 165) = (-14) - (-33) = +19 (은행 19개 생존 효과!)\n\n[회귀 DID 모형과 β₃ = DID 증명 — 시험지에 그대로 쓰세요!]\n  Yᵢₛₜ = β₀ + β₁ Treatₛ + β₂ Postₜ + β₃ (Treatₛ × Postₜ) + εᵢₛₜ\n  • E₀₀ = E[Y | Treat=0, Post=0] = β₀\n  • E₁₀ = E[Y | Treat=1, Post=0] = β₀ + β₁\n  • E₀₁ = E[Y | Treat=0, Post=1] = β₀ + β₂\n  • E₁₁ = E[Y | Treat=1, Post=1] = β₀ + β₁ + β₂ + β₃\n\n  ∴ DID = (E₁₁ - E₁₀) - (E₀₁ - E₀₀)\n        = { (β₀ + β₁ + β₂ + β₃) - (β₀ + β₁) } - { (β₀ + β₂) - β₀ }\n        = (β₂ + β₃) - β₂ = β₃  (증명 끝!)',
          keyPoints: [
            '핵심 식별 가정: 평행추세 가정(Parallel Trends) — 처치가 없었다면 두 집단의 시간 추세가 같았을 것',
            '평행추세는 반사실적(Counterfactual) 가정이라 직접 검정 불가 → 사전 평행추세(Parallel pre-trends)와 Event-study 모형으로 간접 지지',
            '추가 위협 요인: 동시 충격(Contemporaneous shocks, 예: 맥주세 동시 변경) 및 처치 후 혼란변수 존재 시 DID 편향',
            '4개 기대값(E₀₀, E₁₀, E₀₁, E₁₁) 대입 → 상호작용항 계수 β₃(또는 δ_rDD) = DID 추정량 완벽 증명!',
          ],
        },
        {
          title: '[정석 개념 2] 이원고정효과(TWFE), 집단별 선형추세, WLS, 클러스터 표준오차',
          analogy: '50개 주(State)와 14개 연도(1970~1983)처럼 여러 지역·여러 시점으로 확장되면 Treat/Post 더미 2개로는 부족합니다. 모든 주마다 고유 더미(δₛ)를 주고 모든 연도마다 연도 더미(λₜ)를 주는 것이 이원고정효과(TWFE)입니다!',
          explanation:
            '1) 이원고정효과(Two-Way Fixed Effects, TWFE) DID 모형:\n   Yᵢₛₜ = α + δₛ + λₜ + β₃ (Treatₛ × Postₜ) + εᵢₛₜ\n   • δₛ (지역 고정효과): 시간에 따라 변하지 않는 지역별 고유 특성 통제 (Treatₛ 흡수)\n   • λₜ (시간 고정효과): 모든 지역에 공통으로 영향을 미치는 연도별 충격 통제 (Postₜ 흡수)\n   • 다주(Multistate) MLDA 모형에서는 Treatₛ × Postₜ를 음주 허용 비율 LEGALₛₜ로 대체.\n\n2) 집단별 선형추세(Group/State-Specific Time Trends) 통제:\n   만약 사전 평행추세가 약간 어긋나 보일 때, 각 주(집단)마다 고유의 선형 기울기(γₕ 또는 θₖ)를 추가로 허용합니다.\n   Yᵢₛₜ = α + δₛ + λₜ + β₃ (Treatₛ × Postₜ) + Σ_(h≠C) γₕ [1{s = h} × t] + εᵢₛₜ\n   (주의: 기준 집단 C 하나를 반드시 제외해야 시간 고정효과 λₜ와의 완전 다중공선성을 피할 수 있음!)\n\n3) 가중최소자승법(WLS): 주마다 인구 규모가 크게 다르므로, 잔차제곱합에 인구 가중치를 부여해 인구가 많은 주에 더 큰 비중을 둠으로써 효율성과 대표성을 확보하는 강건성 검증.\n\n4) 클러스터 표준오차(Clustered Standard Errors — 매우 중요!):\n   주-연도 패널 데이터에서는 같은 주의 오차항과 처치변수가 시간에 따라 서로 비슷하게 이어지는 직렬상관(Serial Correlation)이 존재합니다. 이를 무시하고 일반 OLS 표준오차를 쓰면 표준오차가 실제보다 너무 작게(정밀도가 과장되게) 계산되어 가짜 유의성(제1종 오류)이 발생합니다. 따라서 주(State) 단위로 오차를 묶어 계산하는 클러스터 표준오차를 반드시 사용해야 합니다(단, 클러스터 개수가 수십 개 이상 충분히 많아야 점근이론 성립).',
          keyPoints: [
            'TWFE: Y = α + δₛ + λₜ + β₃(Treat×Post) + ε (δₛ가 Treat 흡수, λₜ가 Post 흡수)',
            '집단별 추세 모형: Σ γₕ[1{s=h} × t] 추가 시 기준 집단 1개 제외(완전 다중공선성 방지)',
            'Event-study 모형: k = -1을 기준 시점으로 삼아 사전 계수 βₖ(k < 0) ≈ 0이면 평행추세 지지, 사후 계수(k ≥ 0)로 동태적 효과 확인',
            '클러스터 표준오차 이유: 패널 내 직렬상관(Serial correlation) 무시 시 OLS 표준오차 과소추정(정밀도 과장) → 주(state) 단위 클러스터링 필수',
          ],
        },
      ],
      practiceQuestions: [
        {
          question: '[필수 예제 7 · Ch 5 핵심 증명] 기본 DID 회귀모형 Yᵢₛₜ = β₀ + β₁Treatₛ + β₂Postₜ + β₃(Treatₛ × Postₜ) + εᵢₛₜ에서 네 가지 집단·시점 조합의 조건부 기대값(E₀₀, E₁₀, E₀₁, E₁₁)을 구하고, 이중차분 추정량이 β₃와 같음을 증명하시오. 또한 평행추세 가정의 의미와 이를 Event-study 모형으로 어떻게 간접 검증하는지 서술하시오.',
          answer:
            '[모범 답안]\n1. 네 기대값 도출 및 β₃ = DID 증명\n  • E₀₀ = E[Y | Treat=0, Post=0] = β₀\n  • E₁₀ = E[Y | Treat=1, Post=0] = β₀ + β₁\n  • E₀₁ = E[Y | Treat=0, Post=1] = β₀ + β₂\n  • E₁₁ = E[Y | Treat=1, Post=1] = β₀ + β₁ + β₂ + β₃\n  • 처치군 전후 변화: E₁₁ - E₁₀ = (β₀ + β₁ + β₂ + β₃) - (β₀ + β₁) = β₂ + β₃\n  • 통제군 전후 변화: E₀₁ - E₀₀ = (β₀ + β₂) - β₀ = β₂\n  • DID 추정량 = (E₁₁ - E₁₀) - (E₀₁ - E₀₀) = (β₂ + β₃) - β₂ = β₃.\n\n2. 평행추세 가정과 Event-study 검증\n  • 평행추세 가정(Parallel Trends): 처치가 없었다면 처치군과 통제군의 결과 추세가 시간에 따라 평행하게 움직였을 것이라는 반사실적 가정이다. 반사실은 관측 불가하므로 직접 검정은 불가능하다.\n  • Event-study 간접 검증: 처치 직전 시점(k = -1)을 기준으로 삼아 모형 Yᵢₛₜ = α + δₛ + λₜ + Σ_(k≠-1) βₖ[Treatₛ × 1{k = t - T₀}] + εᵢₛₜ 를 추정한다. 처치 이전 기간(k < -1)의 추정계수 β̂ₖ들이 0에 가깝고 통계적으로 유의하지 않으면 사전 평행추세(Parallel pre-trends)를 지지하는 근거가 된다.',
          type: 'shortAnswer',
          difficulty: 'intermediate',
          isLikely: true,
        },
        {
          question: '[필수 예제 8 · Ch 5] 다기간·다지역 패널 DID에서 (1) 이원고정효과(TWFE) 모형과 집단별 선형추세(Group-specific time trends) 모형을 작성하고 각 항의 역할을 설명하시오. (2) 패널 DID에서 일반 OLS 표준오차 대신 클러스터 표준오차(Clustered SE)를 사용해야 하는 이유를 설명하시오.',
          answer:
            '[모범 답안]\n(1) TWFE 및 집단별 선형추세 모형\n  • TWFE 모형: Yᵢₛₜ = α + δₛ + λₜ + β₃(Treatₛ × Postₜ) + εᵢₛₜ\n    - δₛ(지역 고정효과): 시간에 불변하는 지역 고유의 기본 차이를 통제한다(Treatₛ 흡수).\n    - λₜ(시간 고정효과): 모든 지역에 공통으로 발생하는 연도별 거시 충격을 통제한다(Postₜ 흡수).\n  • 집단별 선형추세 추가 모형: Yᵢₛₜ = α + δₛ + λₜ + β₃(Treatₛ × Postₜ) + Σ_(h≠C) γₕ[1{s=h} × t] + εᵢₛₜ\n    - 각 집단(주)이 처치 없이도 서로 다른 고유 선형 추세(γₕ)를 따를 수 있도록 허용하여, 자연적 추세 차이를 정책 효과로 오인하는 것을 방지한다. 기준 집단 C를 제외해야 시간 고정효과 λₜ와의 완전 다중공선성을 피할 수 있다.\n\n(2) 클러스터 표준오차(Clustered SE)의 필요성\n  • 주-연도 패널 데이터에서는 같은 주(state) 내의 관측치들이 인접 시점에 걸쳐 서로 유사한 직렬상관(Serial correlation)을 가진다(오차항과 처치변수 모두 직렬상관).\n  • 이를 무시하고 일반 OLS 표준오차를 쓰면 표준오차가 과소추정되어(정밀도가 과장되어) 실제로는 효과가 없는데도 유의하다고 오판할 위험이 크다. 따라서 주(state)를 하나의 클러스터로 묶어 내부 상관을 허용하는 클러스터 표준오차를 사용해야 한다.',
          type: 'shortAnswer',
          difficulty: 'intermediate',
          isLikely: true,
        },
      ],
    },
  ],
};
