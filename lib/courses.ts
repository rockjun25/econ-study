import type { Course } from './types';
import { micro2FinalData } from './micro2Final';
import { managementFinalData } from './managementFinal';
import { financeFinalData } from './financeFinal';
import { policyFinalData } from './policyFinal';
import { koreanEconFinalData } from './koreanEconFinal';
import { econometricsFinalData } from './econometricsFinal';

export const courses: Course[] = [
  {
    id: 'micro2',
    name: '미시경제학2',
    nameShort: '미시2',
    code: '322070-2',
    professor: '김상겸',
    gradeNote: 'A 40% 내외 / B 80% 내외 (MAX 적용)',
    color: '#E1F3FE',
    accent: '#1F6C9F',
    exams: {
      midterm: {
        week: 8,
        weight: 30,
        range: '1~7강 (시장구조론)',
        examType: '객관식 + 주관식',
        topics: [
          {
            id: 'perfect-competition',
            title: '완전경쟁시장',
            lectureRef: '1강',
            concepts: [
              {
                title: '완전경쟁시장이 뭔가요?',
                explanation: '완전경쟁은 수많은 판매자와 구매자가 있어서 어느 한 명도 가격에 영향을 못 주는 시장입니다. 생각해보면 쿠팡에서 같은 상품을 파는 수천 개 판매자 중 하나가 가격을 올린다고 해서 전체 시장 가격이 바뀌지는 않죠. 그게 완전경쟁입니다.',
                keyPoints: [
                  '성립 조건 4가지: ①수많은 공급자·수요자, ②동질적 상품, ③자유로운 진입·이탈, ④완전한 정보',
                  '개별 기업은 Price taker — 시장가격을 그대로 받아들일 뿐 조정 불가',
                  '이윤극대화 조건: P = MR = MC',
                  '가격 > AVC면 생산 지속, 가격 < AVC면 생산 중단 (매몰비용 개념)',
                ],
              },
              {
                title: '단기균형과 장기균형',
                explanation: '단기에는 공장 규모를 바꿀 수 없어서 기존 기업들만 생산량으로 대응합니다. 반면 장기에는 새로운 기업이 들어오거나 손실 나는 기업이 나갑니다. 초과이윤이 생기면 경쟁자가 몰려와서 결국 이윤이 0이 되는 점에서 균형이 됩니다.',
                keyPoints: [
                  '단기공급곡선 = SMC 곡선 중 SAVC보다 위의 부분',
                  '장기균형 조건: P = LMC = LAC (초과이윤 = 0)',
                  '장기균형에서는 모든 기업이 최소비용점에서 생산',
                  '진입·이탈 자유 → 장기적으로 초과이윤 불가능',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '완전경쟁시장의 성립 조건 4가지를 쓰고, 각각이 왜 필요한지 간단히 설명하시오.',
                answer: '①수많은 공급자·수요자 (price taker 조건), ②동질적 상품 (브랜드 차별 불가), ③자유로운 진입·이탈 (장기 초과이윤 제거), ④완전한 정보 (가격 차별 방지). 하나라도 충족 안 되면 시장지배력이 생겨 완전경쟁이 성립하지 않는다.',
                type: 'concept',
                difficulty: 'basic',
                isLikely: true,
              },
              {
                question: '가격이 평균가변비용(AVC)보다 낮아도 단기에는 생산을 지속할 수 있는 경우가 있는가? 없는가? 이유를 설명하시오.',
                answer: '없다. 가격 < AVC이면 생산할수록 가변비용도 못 회수하므로 생산을 중단하는 것이 낫다. 고정비용은 생산 여부와 무관하게 발생하는 매몰비용이므로 의사결정에서 무시한다. 즉 가격 ≥ AVC인 경우에만 생산을 지속하는 것이 합리적이다.',
                type: 'shortAnswer',
                difficulty: 'intermediate',
                isLikely: true,
              },
              {
                question: '완전경쟁시장에서 장기균형 조건을 수식으로 나타내고, 초과이윤이 0이 되는 이유를 설명하시오.',
                answer: 'P = LMC = LAC. 초과이윤이 있으면 신규 기업이 진입해 공급이 늘고 가격이 하락한다. 손실이 있으면 기업이 퇴출해 공급이 줄고 가격이 오른다. 이 과정이 반복되다가 초과이윤이 0인 점에서 장기균형이 달성된다.',
                type: 'concept',
                difficulty: 'basic',
                isLikely: false,
              },
            ],
          },
          {
            id: 'monopoly',
            title: '독점시장',
            lectureRef: '2강',
            concepts: [
              {
                title: '독점이란? 왜 생기나요?',
                explanation: '독점은 공급자가 단 하나인 시장입니다. 완전경쟁과 정반대죠. 독점 기업은 시장가격을 자기 마음대로 정할 수 있습니다 (price setter). 독점이 생기는 이유는 경쟁자가 들어오지 못하게 막는 "진입장벽"이 있기 때문입니다.',
                keyPoints: [
                  '진입장벽 원인: 핵심 요소 독점, 규모의 경제(자연독점), 특허권, 전매권 등',
                  '독점기업은 수요곡선이 우하향 → 더 팔려면 가격을 낮춰야 함',
                  '이윤극대화: MR = MC (단, P > MR)',
                  '독점시장에는 공급곡선이 존재하지 않음 — 수량에 따라 가격이 달라지므로',
                ],
              },
              {
                title: '독점의 폐해: 왜 나쁜가요?',
                explanation: '독점 기업은 완전경쟁보다 적게 생산하고 더 비싸게 팝니다. 그 결과 소비자들이 살 수 있었을 물건을 못 사게 되는 "사회적 손실(자중손실)"이 발생합니다. 그래서 정부는 독점을 규제하거나 자연독점은 공기업으로 운영합니다.',
                keyPoints: [
                  '독점가격(Pm) > 한계비용(MC) → 비효율적 배분',
                  '자중손실(Deadweight Loss): 독점으로 사라지는 사회후생',
                  '러너지수 L.I. = (P-MC)/P = 1/|탄력성|: 시장지배력 측정',
                  '가격차별: 소비자를 그룹별로 나눠 다른 가격 책정 (1, 2, 3급)',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '수요함수 P = 25 - 2.5Q, MC = 5Q일 때 독점 균형 가격과 수량을 구하시오.',
                answer: 'TR = 25Q - 2.5Q², MR = 25 - 5Q. MR = MC → 25 - 5Q = 5Q → Q* = 2.5. P* = 25 - 2.5×2.5 = 18.75.',
                type: 'calculation',
                difficulty: 'intermediate',
                isLikely: true,
              },
              {
                question: '러너지수(Lerner Index)의 의미를 설명하고, 완전경쟁과 순수독점에서 각각의 값을 구하시오.',
                answer: 'L.I. = (P-MC)/P = 1/|탄력성|. 시장지배력의 크기를 나타낸다. 완전경쟁: P = MC이므로 L.I. = 0. 순수독점: |탄력성| = 1이면 L.I. = 1 (최대). 탄력성이 클수록 소비자 이탈 위협이 커서 마크업을 낮춰야 하므로 L.I.가 작아진다.',
                type: 'concept',
                difficulty: 'intermediate',
                isLikely: false,
              },
            ],
          },
          {
            id: 'oligopoly',
            title: '과점시장',
            lectureRef: '3강',
            concepts: [
              {
                title: '과점이란? 특징은?',
                explanation: '과점은 공급자가 소수인 시장입니다. 삼성-LG-애플 스마트폰 시장처럼요. 과점의 핵심 특징은 서로가 서로를 의식한다는 점입니다. 삼성이 가격을 내리면 LG도 내려야 할지 고민하게 됩니다. 이런 전략적 대응이 과점 분석의 핵심입니다.',
                keyPoints: [
                  'CV(추측변동) 모형: 상대방 반응을 어떻게 예측하느냐에 따라 모형이 달라짐',
                  'Cournot 모형: 상대방이 현재 산출량을 유지할 것이라 추측 (follower-follower)',
                  'Stackelberg 모형: Leader가 먼저 산출량 결정, Follower는 반응곡선으로 대응',
                  'Bertrand 모형: 가격 경쟁 → 결국 P = MC (완전경쟁 결과)',
                ],
              },
              {
                title: 'Cournot 균형: 어떻게 계산하나요?',
                explanation: '쿠르노 모형에서는 각 기업이 "상대방은 지금 산출량을 그대로 유지하겠지"라고 생각합니다. 이를 기반으로 자신의 이윤극대화 산출량을 정합니다. 두 기업의 반응곡선이 교차하는 점이 균형입니다.',
                keyPoints: [
                  '반응곡선: 상대방 산출량을 주어진 것으로 보고 자신의 최적 산출량을 나타낸 선',
                  '예시: P = -2Q+60, MC=0 → Q1=Q2=10, 시장Q=20',
                  '완전경쟁(Q=30)과 독점(Q=15) 사이에 위치',
                  '기업 수가 늘어날수록 완전경쟁에 가까워짐',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '수요함수 P = 60 - 2Q, MC = 0인 복점 Cournot 균형의 각 기업 산출량과 균형가격을 구하시오.',
                answer: '총Q = Q1+Q2. 기업1: TR1 = P×Q1 = (60-2Q1-2Q2)Q1. MR1 = 60-4Q1-2Q2 = 0 → Q1 = 15 - Q2/2. 대칭 조건에 의해 Q1=Q2=10. 균형가격 P = 60-2×20 = 20.',
                type: 'calculation',
                difficulty: 'intermediate',
                isLikely: true,
              },
            ],
          },
          {
            id: 'game-theory',
            title: '게임이론',
            lectureRef: '4강',
            concepts: [
              {
                title: '게임이론이란? 왜 쓰나요?',
                explanation: '게임이론은 서로의 선택이 상대방 결과에 영향을 미칠 때 최적 전략을 분석하는 도구입니다. 과점 기업들의 경쟁, 협상, 군비경쟁 같은 상황에 쓰입니다. 핵심은 "내 최선이 상대방 선택에 달려있다"는 것입니다.',
                keyPoints: [
                  '내쉬균형: 상대방 전략이 주어졌을 때 각자 최선의 전략을 선택한 상태',
                  '우월전략: 상대방 전략과 무관하게 항상 최선인 전략',
                  '죄수의 딜레마: 개인적 합리성 → 집단적 비합리성',
                  '반복게임: 미래 상호작용이 있으면 협조가 가능해짐',
                ],
              },
              {
                title: '죄수의 딜레마가 뭔가요?',
                explanation: '두 죄수가 각자 "배신"과 "협조" 중 하나를 선택합니다. 둘 다 협조하면 가장 좋지만, 내가 협조하고 상대가 배신하면 내가 최악입니다. 그래서 둘 다 배신을 선택하는 게 내쉬균형이 됩니다. 과점 기업들의 가격경쟁, 국가 간 군비경쟁에서 같은 패턴이 반복됩니다.',
                keyPoints: [
                  '개인 최적 전략 ≠ 집단 최적 결과',
                  '카르텔이 깨지는 이유: 배신이 우월전략이기 때문',
                  '해결책: 반복 게임, 법적 구속력, 외부 강제',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '내쉬균형(Nash Equilibrium)의 정의를 쓰고, 다음 보수행렬에서 내쉬균형을 찾으시오. (A/B 전략 구성, 보수 주어진 형태)',
                answer: '내쉬균형: 상대방 전략이 주어졌을 때 어느 플레이어도 자신의 전략을 바꿔 더 나아질 수 없는 상태. 보수행렬에서 각 플레이어의 최적 대응 전략이 교차하는 셀이 내쉬균형이다.',
                type: 'concept',
                difficulty: 'basic',
                isLikely: true,
              },
            ],
          },
          {
            id: 'production-factors',
            title: '생산요소시장',
            lectureRef: '5~7강',
            concepts: [
              {
                title: '생산요소시장이란?',
                explanation: '노동, 자본, 토지처럼 재화를 만드는 데 쓰이는 요소들이 거래되는 시장입니다. 기업은 이 요소들을 수요하고, 가계는 공급합니다. 임금은 노동 가격, 이자는 자본 가격, 지대는 토지 가격입니다.',
                keyPoints: [
                  '생산요소 수요 = 파생수요 (재화 생산을 위해 파생됨)',
                  '이윤극대화: 요소의 한계생산물가치(VMP) = 요소가격',
                  'VMP = P × MPL (가격 × 한계생산물)',
                  '노동수요곡선 = VMP 곡선 (우하향)',
                ],
              },
              {
                title: '소득분배: 왜 임금이 다를까요?',
                explanation: '같은 노동이라도 임금이 다른 이유는 생산성 차이, 교육투자, 위험보상 등 다양합니다. 경제학에서는 생산성(한계생산물)이 높을수록 더 높은 임금을 받아야 효율적이라고 봅니다.',
                keyPoints: [
                  '경제지대: 실제 받는 보수 - 최소 수락 보수 (준지대 포함)',
                  '인적자본론: 교육·훈련 = 미래 생산성 향상에 대한 투자',
                  '보상적 임금격차: 위험하거나 불쾌한 일은 더 높은 임금',
                  '최저임금의 고용효과: 경쟁시장 → 고용 감소, 수요독점 → 고용 증가 가능',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '한계생산물가치(VMP)가 왜 노동수요곡선이 되는지 설명하시오.',
                answer: 'VMP = P × MPL. 기업은 노동 한 단위 추가 고용에서 얻는 수입(VMP)이 비용(임금 w)보다 클 때 고용을 늘린다. VMP = w가 이윤극대화 조건. MPL은 체감하므로 w가 낮아질수록 고용량이 늘어난다 → 우하향하는 노동수요곡선.',
                type: 'concept',
                difficulty: 'basic',
                isLikely: false,
              },
            ],
          },
        ],
      },
      final: micro2FinalData,
    },
  },

  {
    id: 'econometrics',
    name: '계량경제학',
    nameShort: '계량',
    code: '322080-2',
    professor: '박사라',
    color: '#EDF3EC',
    accent: '#346538',
    exams: {
      midterm: {
        week: 8,
        weight: 35,
        range: '1~5강 (계량·통계 기초)',
        examType: '주관식 (전자계산기 지참)',
        topics: [
          {
            id: 'intro-econometrics',
            title: '계량경제학의 기초',
            lectureRef: '1강',
            concepts: [
              {
                title: '계량경제학이 뭔가요?',
                explanation: '계량경제학은 경제이론을 실제 데이터로 검증하는 학문입니다. "소득이 오르면 소비도 오른다"는 이론을 실제로 얼마나 오르는지 측정하는 것이 계량경제학입니다. 수학·통계학·경제학을 결합한 분야입니다.',
                keyPoints: [
                  '계량경제모형 = 경제모형 + 오차항(u): Yᵢ = β₀ + β₁Xᵢ + uᵢ',
                  '오차항의 역할: 모형에 포함되지 않은 요인, 측정오차, 우연적 충격 포괄',
                  '사용 목적: ①경제현상 발견, ②이론 검증, ③미래 예측·정책 수립',
                  '수리경제학(이론) vs 계량경제학(실증 검증) 구분',
                ],
              },
              {
                title: '통계학 기초 개념',
                explanation: '계량경제학에서 통계학은 도구입니다. 모집단 전체를 조사할 수 없으니 표본을 뽑아서 모집단의 특성을 추론합니다. 이때 모집단의 특성치를 "모수", 표본의 특성치를 "통계량"이라 합니다.',
                keyPoints: [
                  '모집단(N) vs 표본(n): 모수 추정을 위해 표본 활용',
                  '모수: μ(평균), σ²(분산), σ(표준편차) / 통계량: X̄, S², S',
                  '기술통계학: 자료 정리·요약 / 추리통계학: 표본→모집단 추론',
                  '통계적 추론: 표본 정보로 모집단 특성 도출',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '계량경제모형과 경제모형의 차이를 오차항을 중심으로 설명하시오.',
                answer: '경제모형은 이론적 관계(C = β₀ + β₁Y)만 나타낸다. 계량경제모형은 실제 관측값의 불확실성·관측 불가 요인을 반영하는 오차항(u)을 추가(C = β₀ + β₁Y + u)한다. u는 모형에 빠진 변수, 측정오차, 순수한 무작위성 등을 포함한다.',
                type: 'concept',
                difficulty: 'basic',
                isLikely: true,
              },
            ],
          },
          {
            id: 'data-types',
            title: '자료의 종류와 수집',
            lectureRef: '2강',
            concepts: [
              {
                title: '자료를 어떻게 분류하나요?',
                explanation: '데이터에는 여러 종류가 있습니다. 숫자인지 범주인지로 나누고, 시간·공간에 따라서도 나눕니다. 분석 목적에 맞는 자료 형태를 아는 것이 계량분석의 첫 단계입니다.',
                keyPoints: [
                  '양적자료: 구간자료(간격의미 O, 절대0 X) vs 비율자료(절대0 O)',
                  '질적자료: 명목자료(범주 구분) vs 서열자료(순위 표현)',
                  '횡단면자료: 동일 시점, 여러 주체 / 시계열자료: 동일 주체, 여러 시점',
                  '패널자료: 여러 주체 × 여러 시점 (횡단면+시계열 결합)',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '구간자료와 비율자료의 차이를 "자연적 0"을 기준으로 설명하고, 각각의 예를 드시오.',
                answer: '구간자료: 수치 간 간격이 동일하지만 절대적 0점 없음. 예: 온도(0℃는 온도 없음 아님), IQ(0이 지능 없음 아님). 비율자료: 간격이 동일하고 절대 0이 존재. 예: 키(0cm = 없음), 소득(0원 = 소득 없음). 비율자료는 배수 비교(2배, 3배)가 가능하지만 구간자료는 불가.',
                type: 'concept',
                difficulty: 'basic',
                isLikely: true,
              },
            ],
          },
          {
            id: 'descriptive-stats',
            title: '기술통계와 자료분석',
            lectureRef: '3강',
            concepts: [
              {
                title: '기술통계: 자료를 어떻게 요약하나요?',
                explanation: '방대한 데이터를 몇 개 숫자로 요약하는 것이 기술통계입니다. "자료가 어디에 모여있나(집중화)"와 "얼마나 퍼져있나(산포)"를 파악합니다.',
                keyPoints: [
                  '집중화 경향: 평균(산술), 중위수(중앙값), 최빈값 — 왜도가 있으면 서로 다름',
                  '산포 경향: 분산(편차² 평균), 표준편차(분산의 √), 범위, IQR',
                  '분산 = Σ(Xᵢ-X̄)²/(n-1) (표본분산, 자유도 n-1 사용)',
                  '그래프: 히스토그램(분포), 상자그림(IQR), 산점도(두 변수 관계)',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '다음 자료의 평균, 중위수, 분산을 구하시오: 2, 4, 4, 6, 8, 10, 14',
                answer: '평균: (2+4+4+6+8+10+14)/7 = 48/7 ≈ 6.86. 중위수: 정렬 후 4번째 값 = 6. 분산: 각 값에서 평균을 빼고 제곱한 뒤 (n-1)=6으로 나눔. S² = [(2-6.86)²+(4-6.86)²+...+(14-6.86)²]/6 ≈ 17.81.',
                type: 'calculation',
                difficulty: 'intermediate',
                isLikely: true,
              },
            ],
          },
          {
            id: 'probability',
            title: '확률의 기초',
            lectureRef: '4강',
            concepts: [
              {
                title: '확률이란 무엇인가요?',
                explanation: '확률은 어떤 사건이 일어날 가능성을 0과 1 사이의 숫자로 나타낸 것입니다. 계량경제학에서 확률은 "우리가 측정하지 못하는 불확실성"을 다루기 위한 도구입니다.',
                keyPoints: [
                  '표본공간(S), 사건(A), 확률 P(A): 0 ≤ P(A) ≤ 1',
                  '조건부 확률: P(A|B) = P(A∩B)/P(B) — B가 주어졌을 때 A의 확률',
                  '독립 사건: P(A|B) = P(A) → A와 B는 서로 무관',
                  '베이즈 정리: 사전 확률 + 새로운 정보 → 사후 확률 업데이트',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '두 사건 A, B가 서로 독립일 때 P(A∩B)는? P(A)=0.3, P(B)=0.4인 경우 계산하시오.',
                answer: '독립 사건이면 P(A∩B) = P(A)×P(B) = 0.3×0.4 = 0.12.',
                type: 'calculation',
                difficulty: 'basic',
                isLikely: true,
              },
            ],
          },
          {
            id: 'random-variables',
            title: '확률변수와 확률분포',
            lectureRef: '5강',
            concepts: [
              {
                title: '확률변수란?',
                explanation: '확률변수는 "무작위 실험의 결과를 숫자로 나타낸 것"입니다. 주사위를 던진 결과(1~6)를 X라고 하면 X가 확률변수입니다. 계량에서는 오차항 u가 확률변수입니다.',
                keyPoints: [
                  '이산확률변수: 값이 분리됨 (주사위, 동전)',
                  '연속확률변수: 값이 연속적 (키, 소득, 오차항)',
                  '기댓값 E(X): 평균적으로 기대되는 값 (가중평균)',
                  '분산 Var(X) = E[(X-μ)²]: 기댓값 주위 퍼짐 정도',
                ],
              },
              {
                title: '정규분포가 왜 중요한가요?',
                explanation: '정규분포(종 모양)는 자연현상과 사회현상에서 매우 자주 나타납니다. 또한 중심극한정리에 의해 표본 크기가 충분히 크면 어떤 분포든 표본평균이 정규분포에 가까워집니다. 그래서 통계 검정의 기반이 됩니다.',
                keyPoints: [
                  '정규분포 N(μ, σ²): 좌우 대칭, 종 모양, 완전히 μ와 σ²으로 결정',
                  '표준정규분포 Z ~ N(0,1): Z = (X-μ)/σ로 표준화',
                  '중심극한정리: n이 충분히 크면 X̄ → N(μ, σ²/n)',
                  '계량경제학에서 u ~ N(0, σ²) 가정이 기본',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: 'X ~ N(100, 25)일 때 P(X ≤ 110)를 구하시오. (Z표 사용, Z=2일 때 Φ(2)=0.9772)',
                answer: 'Z = (110-100)/√25 = 10/5 = 2. P(X ≤ 110) = P(Z ≤ 2) = Φ(2) = 0.9772.',
                type: 'calculation',
                difficulty: 'intermediate',
                isLikely: true,
              },
            ],
          },
        ],
      },
      final: econometricsFinalData,
    },
  },

  {
    id: 'policy',
    name: '정책평가방법론',
    nameShort: '정책평가',
    code: '322100-1',
    professor: '조승진',
    color: '#FBF3DB',
    accent: '#956400',
    exams: {
      midterm: {
        week: 8,
        weight: 45,
        range: 'Ch0 인과추론·회귀분석',
        topics: [
          {
            id: 'causal-inference',
            title: '인과추론 (Causal Inference)',
            lectureRef: 'Ch0-a',
            concepts: [
              {
                title: '인과관계 vs 상관관계',
                explanation: '"상관관계는 인과관계가 아니다." 예를 들어 아이스크림 판매량과 익사 사고가 상관관계가 있지만, 아이스크림이 익사를 유발하는 건 아닙니다. 둘 다 여름 더위라는 공통 원인이 있을 뿐이죠. 정책 분석에서는 진짜 인과관계를 파악하는 것이 핵심입니다.',
                keyPoints: [
                  '"Correlation does not imply causation" — 상관관계 ≠ 인과관계',
                  '교란요인(confounders): 두 변수 모두에 영향 주는 제3 변수',
                  '"No causation without manipulation" — 조작 가능한 처치에만 인과 정의',
                  '인과모형 vs 예측모형: 정책 효과 분석 = 인과 / 정확도 극대화 = 예측',
                ],
              },
              {
                title: '반사실적 분석과 처치효과',
                explanation: '"만약 최저임금을 올리지 않았다면 고용이 어떻게 됐을까?" 이 상상 속 결과가 반사실(counterfactual)입니다. 처치효과는 실제 결과에서 이 반사실을 뺀 것입니다. 문제는 같은 사람이 처치를 받기도 하고 안 받기도 할 수 없다는 것입니다.',
                keyPoints: [
                  'ATE(평균처치효과): E[Y(1) - Y(0)] — 처치 받았을 때와 안 받았을 때의 평균 차이',
                  '근본 문제: 동일 개체의 두 잠재결과를 동시에 관찰 불가',
                  '해결책: 무작위 배정(RCT), 준실험적 방법(IV, RDD, DiD)',
                  '선택 편의: 처치·통제 집단이 처음부터 달라서 생기는 추정 오류',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '최저임금 인상이 고용에 미치는 인과효과를 단순 비교(임금 올린 지역 vs 안 올린 지역)로 추정할 때 발생하는 문제를 설명하시오.',
                answer: '선택 편의 문제. 최저임금을 올린 지역은 이미 경제 상황이 달랐을 수 있다. 예를 들어 성장하는 지역은 임금도 올리고 고용도 늘어나는 반면, 침체 지역은 임금을 안 올려도 고용이 줄어든다면 단순 비교는 임금 인상의 긍정적 효과를 과소추정한다. 이런 내생성 문제 때문에 준실험적 방법이 필요하다.',
                type: 'shortAnswer',
                difficulty: 'intermediate',
                isLikely: true,
              },
            ],
          },
          {
            id: 'regression',
            title: '단순·다중 회귀분석',
            lectureRef: 'Ch0-b, Ch0-c',
            concepts: [
              {
                title: '회귀분석을 왜 쓰나요?',
                explanation: '정책 효과를 측정할 때 단순히 두 그룹 평균을 비교하면 다른 요인들이 섞입니다. 회귀분석은 다른 요인들을 "통제"하면서 특정 변수의 순수한 효과를 추출합니다. 교육과 소득의 관계를 볼 때 연령, 성별, 지역 등을 통제하는 것처럼요.',
                keyPoints: [
                  '단순회귀: Y = β₀ + β₁X + u (X의 Y에 대한 순수 효과)',
                  '다중회귀: Y = β₀ + β₁X₁ + β₂X₂ + ... + u (다른 변수 통제)',
                  '편회귀계수: 다른 변수들이 고정될 때 Xⱼ 1단위 증가의 Y 변화',
                  '생략변수 편의(OVB): 중요한 변수를 빼면 β̂₁이 왜곡됨',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '다중회귀모형에서 생략변수 편의(Omitted Variable Bias)가 발생하는 조건을 설명하시오.',
                answer: '두 조건이 동시에 충족될 때: ①생략된 변수(Z)가 결과변수(Y)에 영향을 줌, ②Z와 포함된 설명변수(X) 사이에 상관관계가 있음. 이 때 X의 계수 추정값이 Z의 효과를 함께 흡수하므로 인과효과 추정이 왜곡된다.',
                type: 'concept',
                difficulty: 'intermediate',
                isLikely: true,
              },
            ],
          },
        ],
      },
      final: policyFinalData,
    },
  },

  {
    id: 'env',
    name: '환경경제학',
    nameShort: '환경경제',
    code: '322060-2',
    professor: '이상의',
    color: '#EDF3EC',
    accent: '#346538',
    exams: {
      midterm: {
        week: 8,
        weight: 35,
        range: '1~7주차',
        examType: 'T/F + 단답 + 서술형 주관식 (계산기 지참)',
        topics: [
          {
            id: 'intro-env',
            title: '환경경제학의 정의와 문제의식',
            lectureRef: '1강',
            concepts: [
              {
                title: '환경경제학이 왜 따로 있나요?',
                explanation: '일반 경제학은 시장이 잘 작동하면 자원이 효율적으로 배분된다고 합니다. 그런데 환경재(공기, 물, 생태계)는 시장이 잘 작동하지 않습니다. 오염 유발자가 그 비용을 모두 부담하지 않기 때문입니다. 그래서 경제학 원리를 환경 문제에 맞게 적용하는 환경경제학이 필요합니다.',
                keyPoints: [
                  '핵심 질문: 경제주체의 환경 이용 행동을 통제하는 "경제적 유인"이 무엇인가',
                  '실증 문제 vs 규범 문제: 부과금 효과(실증) vs 최적 부과금 수준(규범)',
                  '시장실패 원인: 불명확한 소유권, 외부비용 미반영',
                  '정책 목표: 배출량 0이 아닌 "사회적으로 바람직한 수준"',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '환경경제학이 윤리적 환경운동과 구별되는 핵심을 설명하시오.',
                answer: '환경경제학은 개인의 도덕심이 아닌 경제적 유인 구조에 초점을 둔다. 탄소세, 쓰레기종량제처럼 비용·편익 구조를 바꿔서 경제주체가 스스로 환경친화적 행동을 하도록 유도한다. 도덕에 호소하는 것이 아니라 시스템 설계로 행동을 바꾸는 것이 경제학적 접근이다.',
                type: 'shortAnswer',
                difficulty: 'basic',
                isLikely: true,
              },
            ],
          },
          {
            id: 'externalities',
            title: '외부효과와 시장실패',
            lectureRef: '2강',
            concepts: [
              {
                title: '외부효과란 무엇인가요?',
                explanation: '외부효과는 어떤 경제 활동이 시장 거래에 참여하지 않은 제3자에게 영향을 미치는 것입니다. 공장 굴뚝 연기가 주변 주민 건강을 해치는 것이 부정적 외부효과입니다. 문제는 공장이 이 비용을 가격에 반영하지 않는다는 것입니다.',
                keyPoints: [
                  '부정적 외부효과: SMC > PMC → 사회 최적보다 과다 생산',
                  '긍정적 외부효과: SMB > PMB → 사회 최적보다 과소 생산',
                  '피구세: 외부비용만큼 세금 부과 → PMC + 세금 = SMC',
                  '코즈 정리: 소유권이 명확하고 거래비용이 0이면 협상으로 최적 달성',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '부정적 외부효과가 있을 때 사회적 최적 생산량과 시장 균형 생산량을 비교하고, 피구세를 이용해 어떻게 교정하는지 설명하시오.',
                answer: '부정적 외부효과 시 SMC = PMC + 외부비용. 시장은 PMC만 고려하므로 Q_market(PMC=P 점)이 Q_social(SMC=P 점)보다 크다. 피구세 t = 외부비용만큼 부과하면 기업 입장의 비용이 PMC+t = SMC가 되어 생산량이 사회적 최적으로 감소한다.',
                type: 'shortAnswer',
                difficulty: 'intermediate',
                isLikely: true,
              },
            ],
          },
        ],
      },
      final: {
        week: 15,
        weight: 35,
        range: '8~15주차 (세부 범위 공지 대기)',
        examDate: '2026년 12월 15일(화) 16:30 시작 (16:20 입실 완료, 기존 15:00에서 변경)',
        examType: 'T/F + 단답 + 서술형 주관식 (엑셀 함수 제외, 분석 목적·개념 중심)',
        notices: [
          '시험 시간 변경: 기존 15:00 → 16:30 시작 (16:20까지 10분 전 입실 완료 필수)',
          '엑셀 함수 자체는 시험에 출제되지 않음',
          '특정 분석을 왜 해야 하는지 등 분석의 목적과 개념·원리 중심으로 출제 가능',
        ],
        topics: [
          {
            id: 'env-policy',
            title: '환경정책 수단',
            lectureRef: '후반부',
            concepts: [
              {
                title: '환경정책 수단 비교',
                explanation: '정부가 환경 문제를 해결하는 방법에는 직접 규제(배출량 기준 설정)와 경제적 수단(세금·보조금·배출권 거래)이 있습니다. 경제학자들은 경제적 수단이 비용 효율적이라고 선호합니다.',
                keyPoints: [
                  '직접규제(CAC): 기준 초과 시 처벌 → 단순하지만 비용 비효율',
                  '환경세(피구세): 오염 한 단위당 세금 → 사회적 비용 내재화',
                  '배출권 거래제(ETS): 총량 설정 후 시장 거래 → 비용효율적',
                  '보조금: 친환경 행동에 인센티브 (태양광 보조금 등)',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '배출권 거래제(ETS)와 환경세가 동일한 수준의 오염 감소를 달성할 때 비용 측면에서 어떻게 다른지 설명하시오.',
                answer: 'ETS: 총 허용 배출량을 설정하고 기업들이 배출권을 거래한다. 감축 비용이 낮은 기업이 더 많이 감축하고 배출권을 팔아 이익을 본다. 환경세: 배출량 단위당 세금을 부과한다. 기업은 세금과 감축 비용을 비교해 행동한다. 두 방식 모두 비용효율적이지만, ETS는 총 배출량이 확실히 정해지는 반면 세금은 배출량 결과가 불확실하다.',
                type: 'shortAnswer',
                difficulty: 'intermediate',
                isLikely: false,
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'korean-econ',
    name: '한국경제론',
    nameShort: '한국경제',
    code: '427920-1',
    professor: '임동민',
    color: '#FDEBEC',
    accent: '#9F2F2D',
    exams: {
      midterm: {
        week: 8,
        weight: 40,
        range: '1~7주차 (해방~외환위기 이전)',
        examType: '질의·응답 + 시험',
        topics: [
          {
            id: 'liberation-economy',
            title: '해방 이후~1950년대 한국경제',
            lectureRef: '3~4강',
            concepts: [
              {
                title: '해방 직후 경제 상황',
                explanation: '1945년 해방 후 한국 경제는 일제강점기 유산과 남북 분단으로 극히 혼란스러웠습니다. 산업 인프라 대부분이 북쪽에 집중되어 있었고, 화폐 개혁과 미군정 하에서 인플레이션이 심각했습니다.',
                keyPoints: [
                  '식민지근대화논쟁: 일제 하 경제성장이 해방 후 발전의 기초인지 논란',
                  '귀속재산 처리: 일본이 남긴 산업 시설을 국가가 민간에 불하',
                  '농지개혁(1950): 지주제 해체, 자작농 창출 → 계급 구조 변화',
                  '6·25 전쟁(1950~53): 경제 기반 초토화, 원조 경제 시작',
                ],
              },
              {
                title: '1960~70년대 고도성장',
                explanation: '박정희 정권 하에서 한국은 세계 역사상 유례없는 고도성장을 달성합니다. 수출 주도 성장 전략, 정부 주도 산업화, 대기업(재벌) 육성이 핵심이었습니다.',
                keyPoints: [
                  '수출 주도 성장: 내수 대신 수출로 성장 동력 마련',
                  '경제개발 5개년 계획: 정부 주도의 산업화 전략',
                  '중화학공업화(1973~): 철강, 조선, 석유화학, 전자 집중 육성',
                  '한강의 기적: GDP 연평균 9~10% 성장',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '1950년대 농지개혁이 한국 경제 발전에 미친 영향을 설명하시오.',
                answer: '농지개혁으로 소작 관계가 해체되고 자작농이 창출되었다. ①불평등 구조 완화 → 사회 안정, ②농업 생산성 향상 → 식량 공급 증가, ③농촌 자본이 도시 산업화에 투자될 기반 마련. 단, 이후 한국 성장이 농업보다 제조업 중심으로 전개된 점에서 농지개혁의 역할에 대한 평가는 다양하다.',
                type: 'shortAnswer',
                difficulty: 'basic',
                isLikely: true,
              },
            ],
          },
          {
            id: 'financial-crisis-1997',
            title: '1997년 외환위기',
            lectureRef: '7강',
            concepts: [
              {
                title: '외환위기는 왜 터졌나요?',
                explanation: '1997년 한국은 IMF에 구제금융을 신청하는 초유의 사태를 맞았습니다. 원인은 단기 외채 과다, 기업들의 과도한 부채 경영, 외환보유액 부족, 아시아 금융위기 전염 효과가 복합적으로 작용한 것입니다.',
                keyPoints: [
                  '직접 원인: 단기 외채 급증 + 외환보유액 급감',
                  '구조적 원인: 재벌의 과도한 차입 경영, 금융기관 부실',
                  'IMF 구제금융: 고금리·긴축 정책 조건부 570억 달러 지원',
                  '결과: 대규모 실업, 기업 도산, 경제 구조 대개혁',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '1997년 외환위기의 직접 원인과 구조적 원인을 구분해 설명하시오.',
                answer: '직접 원인: 외환보유액 부족과 단기 외채 만기 집중. 외국 채권자들이 일시에 자금을 회수하면서 달러가 바닥났다. 구조적 원인: 재벌의 과도한 부채 경영(차입금 의존), 정부-기업-금융의 유착, 금융기관의 위험 관리 부실, 자본 자유화 이후 단기 외채 급증.',
                type: 'shortAnswer',
                difficulty: 'intermediate',
                isLikely: true,
              },
            ],
          },
        ],
      },
      final: koreanEconFinalData,
    },
  },

  {
    id: 'finance',
    name: '금융경제학',
    nameShort: '금융경제',
    code: '322090-1',
    professor: '조홍종',
    color: '#E1F3FE',
    accent: '#1F6C9F',
    exams: {
      midterm: {
        week: 8,
        weight: 40,
        range: '1~7주차 (금융시장 기초)',
        topics: [
          {
            id: 'financial-markets',
            title: '금융시장의 기초',
            lectureRef: '1~2강',
            concepts: [
              {
                title: '금융시장이 왜 필요한가요?',
                explanation: '돈이 필요한 사람(기업, 정부)과 돈을 굴리려는 사람(저축자) 사이를 이어주는 것이 금융시장입니다. 은행이 대표적인 예입니다. 금융시장이 잘 작동하면 돈이 가장 생산적인 곳으로 흘러가 경제 전체가 성장합니다.',
                keyPoints: [
                  '금융시장의 역할: 자금 중개, 위험 분산, 정보 처리, 유동성 제공',
                  '직접 금융: 주식·채권 발행으로 직접 자금 조달',
                  '간접 금융: 은행을 통한 자금 중개',
                  '이자율 결정: 자금 수요·공급 + 위험 프리미엄 + 기대인플레이션',
                ],
              },
              {
                title: '이자율이란 무엇인가요?',
                explanation: '이자율은 돈의 가격입니다. 지금 100만 원을 빌려주면 1년 후 얼마를 돌려받을지를 나타냅니다. 명목이자율(표면적 이자율)에서 물가 상승분을 빼면 실질이자율이 됩니다.',
                keyPoints: [
                  '피셔 방정식: 명목이자율 ≈ 실질이자율 + 기대인플레이션',
                  '채권 가격과 이자율: 역관계 (이자율 ↑ → 채권 가격 ↓)',
                  '이자율 기간 구조: 만기별 이자율 차이 (수익률 곡선)',
                  '위험 프리미엄: 위험이 높을수록 더 높은 이자율 요구',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '채권 가격과 이자율이 역관계인 이유를 설명하시오.',
                answer: '채권은 미래에 일정 금액(쿠폰 + 원금)을 지급하는 약속이다. 이 미래 현금흐름의 현재가치 = 미래가치/(1+이자율). 이자율이 오르면 분모가 커져서 현재가치(채권 가격)가 내려간다. 예: 1년 후 110만원을 주는 채권은 이자율 10%면 100만원이지만, 이자율 20%면 110/1.2 ≈ 91.7만원.',
                type: 'concept',
                difficulty: 'basic',
                isLikely: true,
              },
            ],
          },
          {
            id: 'asset-selection',
            title: '자산선택이론',
            lectureRef: '2강',
            concepts: [
              {
                title: '왜 분산투자를 해야 하나요?',
                explanation: '"계란을 한 바구니에 담지 마라"는 말이 있습니다. 자산선택이론이 이를 수학적으로 설명합니다. 서로 관계없는 자산에 분산 투자하면 전체 포트폴리오의 위험을 줄일 수 있습니다.',
                keyPoints: [
                  '기대수익률 = 각 시나리오 수익률의 가중 평균',
                  '위험 = 수익률의 표준편차 (변동성)',
                  '포트폴리오 분산: 자산 간 상관관계가 낮을수록 분산 효과 큼',
                  '효율적 포트폴리오: 동일 위험 중 최고 수익 (효율적 프론티어)',
                ],
              },
            ],
            practiceQuestions: [
              {
                question: '두 자산의 상관관계가 -1일 때 분산투자 효과가 극대화되는 이유를 설명하시오.',
                answer: '상관계수가 -1이면 한 자산이 오를 때 다른 자산이 정확히 반대로 내린다. 두 자산을 적절한 비율로 섞으면 변동성이 완전히 상쇄된다. 포트폴리오 분산 = w₁²σ₁² + w₂²σ₂² + 2w₁w₂σ₁σ₂ρ에서 ρ=-1이면 분산을 0으로 만드는 가중치 조합이 존재한다.',
                type: 'concept',
                difficulty: 'intermediate',
                isLikely: false,
              },
            ],
          },
        ],
      },
      final: financeFinalData,
    },
  },

  {
    id: 'management',
    name: '경영학원론',
    nameShort: '경영학',
    code: '306430-6',
    professor: '이은재',
    gradeNote: '중간고사 없음. 기말고사 12/8(화) 종강일, 12/9 휴강',
    color: '#FBF3DB',
    accent: '#956400',
    exams: {
      final: managementFinalData,
    },
  },
];

export function getCourse(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getExamContent(courseId: string, examType: 'midterm' | 'final') {
  const course = getCourse(courseId);
  if (!course) return undefined;
  return course.exams[examType];
}
