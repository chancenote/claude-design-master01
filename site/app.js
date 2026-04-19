'use strict';

// ─── DATA ──────────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 'p1',
    title: '정부 AI 도입 제안서',
    feature: 'Claude Artifacts',
    featureClass: 'fb-purple',
    heroTagColor: '#a5b4fc',
    desc: '인터랙티브 차트와 비교 데이터로 장관·국장을 설득하는 웹 보고서를 처음부터 완성합니다. 이 프로젝트를 마치면 Claude Artifacts를 자유자재로 다룰 수 있습니다.',
    steps: [
      {
        id: 'p1-s1',
        title: '브리핑 & 완성본 미리보기',
        desc: 'Claude Artifacts 개요와 이번 프로젝트 완성본을 역분해합니다',
        concept: 'Claude Artifacts는 Claude.ai나 Claude Code에서 생성하는 <strong>즉시 렌더링되는 독립 실행 결과물</strong>입니다. HTML·SVG·React·Mermaid를 지원하며, 생성된 결과를 바로 브라우저에서 보고 수정할 수 있습니다. 텍스트 보고서와 달리 클릭·필터·애니메이션이 가능해 의사결정자가 <strong>데이터를 스스로 탐색</strong>할 수 있다는 것이 핵심 가치입니다.',
        goals: [
          '완성된 AI 도입 제안서 샘플 구조 파악',
          'Artifacts로 만들 시각화 요소 목록 3개 이상 작성',
          '이번 프로젝트에서 배울 기능 범위 확인'
        ],
        guide: [
          'Claude.ai를 열고 대화창에 "AI 도입 제안서 샘플을 HTML로 만들어줘"라고 입력합니다',
          '생성된 Artifact를 확인하고, 어떤 섹션으로 구성되었는지 분석합니다',
          '특히 데이터 시각화 부분을 클릭해보며 인터랙티브 기능을 직접 체험합니다',
          '분석한 구조를 Notion이나 메모장에 정리해두세요 — 다음 스텝의 기초가 됩니다'
        ],
        prompt: `간단한 정부 AI 도입 제안서 샘플을 인터랙티브 HTML Artifact로 만들어줘.

구성:
- 요약 (핵심 수치 3개 카드)
- 부처별 AI 도입 현황 차트
- 기대 효과 비교 (도입 전/후)
- 추진 타임라인

다크 테마, 한국어, 전문적인 느낌으로.`
      },
      {
        id: 'p1-s2',
        title: '보고서 구조 설계',
        desc: '독자(의사결정권자) 분석에서 시작해 설득력 있는 섹션 계획을 세웁니다',
        concept: '좋은 정책 보고서는 <strong>독자의 질문 순서</strong>를 따릅니다. 장관·국장은 먼저 "왜 해야 하나?"를 묻고, 그 다음 "얼마나 효과가 있나?", 마지막으로 "어떻게 할 것인가?"를 봅니다. 이 순서대로 섹션을 배치하면 설득력이 극대화됩니다. Claude에게 독자 분석을 맡기면 이 흐름을 자동으로 설계해줍니다.',
        goals: [
          '독자 페르소나 1개 작성 (장관 또는 국장)',
          '보고서 5개 섹션 제목과 핵심 메시지 정의',
          '각 섹션에 들어갈 데이터·시각화 목록 확정'
        ],
        guide: [
          'Claude에게 "행정안전부 AI 도입 제안서의 주 독자는 국장급 공무원이야. 이 독자가 가장 궁금해할 질문 5가지를 순서대로 나열해줘"라고 질문합니다',
          '나온 질문들을 보고서 섹션 제목으로 변환합니다 (예: "왜 지금인가?" → "AI 도입 적기 분석")',
          '각 섹션에 필요한 데이터·차트·핵심 수치를 목록으로 작성합니다',
          '최종 구조를 Claude에게 검토받고 빠진 부분을 보완합니다'
        ],
        prompt: `행정안전부 AI 도입 제안서를 쓰려고 해. 주 독자는 IT 비전문가인 국장급 공무원이야.

이 독자의 관점에서:
1. 가장 먼저 궁금해할 질문 5가지를 순서대로
2. 각 질문에 답할 최적의 보고서 섹션 구성
3. 각 섹션에 포함해야 할 핵심 데이터/수치

설득력 있는 구조로 제안해줘.`
      },
      {
        id: 'p1-s3',
        title: 'Artifacts로 데이터 시각화',
        desc: '인터랙티브 차트 3종을 생성하고 수정 피드백 루프를 익힙니다',
        concept: 'Claude Artifacts의 핵심 가치는 <strong>즉각적인 피드백 루프</strong>입니다. "이 색을 바꿔줘", "툴팁을 추가해줘", "모바일에서 잘 보이게 해줘" 같은 자연어 피드백으로 결과물을 실시간으로 개선할 수 있습니다. 처음부터 완벽하게 만들려 하지 말고, <strong>빠르게 초안을 만든 후 반복 개선</strong>하는 방식이 핵심입니다.',
        goals: [
          '부처별 AI 도입률 비교 막대 차트 완성',
          'AI 예산 배분 파이/도넛 차트 완성',
          '도입 단계별 로드맵 타임라인 완성'
        ],
        guide: [
          '아래 프롬프트로 막대 차트를 먼저 생성합니다',
          '색상이나 레이블이 마음에 안 들면 "파란색 계열로 바꿔줘" 등 자연어로 수정합니다',
          '"클릭하면 세부 현황이 나오도록 해줘" 같이 인터랙션을 추가합니다',
          '완성된 코드를 복사해 <code>site/artifacts/p1-chart-bar.html</code>로 저장합니다',
          '같은 방식으로 파이 차트와 타임라인도 만들어 저장합니다'
        ],
        prompt: `다음 데이터로 인터랙티브 막대 차트를 HTML Artifact로 만들어줘.

데이터 (부처별 AI 도입률):
- 행정안전부: 78%
- 과학기술정보통신부: 65%
- 교육부: 42%
- 보건복지부: 28%
- 국토교통부: 15%

요구사항:
- 각 막대 클릭 시 세부 현황 툴팁 표시
- 상태별 색상 구분 (70%+: 초록, 40-70%: 파랑, 40% 미만: 회색)
- 다크 테마, 한국어 레이블
- 부드러운 로드 애니메이션`
      },
      {
        id: 'p1-s4',
        title: 'Claude Code로 레이아웃 완성',
        desc: '만든 차트들을 하나의 완성된 HTML 보고서로 조립합니다',
        concept: 'Claude Code의 Web Builder는 <strong>파일을 직접 생성·수정</strong>합니다. 단순한 코드 제안이 아니라 프로젝트 디렉토리에 파일을 쓰고, 로컬에서 브라우저로 확인할 수 있습니다. Artifact로 만든 개별 컴포넌트를 하나의 보고서로 통합하고, 인쇄 스타일까지 추가해 실제 제출 가능한 산출물로 완성하는 것이 이번 스텝의 목표입니다.',
        goals: [
          '완성된 AI 도입 제안서 HTML 파일 1개 완성',
          '앞서 만든 차트 3개가 보고서 안에 통합됨',
          '인쇄 가능한 @media print 스타일 적용'
        ],
        guide: [
          'Claude Code에서 이 프로젝트 디렉토리를 열고 시작합니다',
          '아래 프롬프트로 보고서 레이아웃을 생성합니다',
          '생성된 파일에 앞서 만든 차트 HTML 코드를 해당 섹션에 삽입합니다',
          '"인쇄 버튼을 추가하고 PDF로 출력해도 깔끔하게 보이도록 해줘"라고 추가 요청합니다'
        ],
        prompt: `site/artifacts/ 폴더에 정부 AI 도입 제안서 보고서를 만들어줘.
파일명: report-ai-adoption.html

섹션 구성:
1. 표지 (부처명, 보고서 제목, 날짜)
2. 요약 (핵심 수치 3개 카드)
3. 현황 분석 (차트 삽입 영역 — <!-- CHART HERE --> 주석 표시)
4. 기대 효과 (도입 전/후 비교)
5. 추진 계획 (타임라인)
6. 예산 개요

요구사항:
- 다크 테마 전문 보고서 스타일, Noto Sans KR
- 인쇄 시 깔끔한 @media print 스타일
- 우상단에 "PDF로 내보내기" 버튼 (window.print() 사용)`
      },
      {
        id: 'p1-s5',
        title: '완성 & 회고',
        desc: '최종 결과물을 검토하고, Artifacts 학습을 정리한 후 Notion에 기록합니다',
        concept: '<strong>메타 학습</strong>은 "무엇을 만들었나"가 아니라 "무엇을 배웠나"를 묻습니다. 이번 프로젝트에서 가장 시간을 절약해준 Artifacts 기능은 무엇인지, 반복 피드백에서 어떤 패턴이 효과적이었는지를 정리하면 다음 프로젝트에서 더 빠르게 활용할 수 있습니다. 이 과정이 학습을 기술로 굳히는 핵심 단계입니다.',
        goals: [
          '완성된 보고서 최종 확인 (브라우저에서 직접 열어보기)',
          'Claude Artifacts 핵심 인사이트 3가지 정리',
          'Notion 학습 일지 업데이트',
          '다음 프로젝트(교육 랜딩페이지) 브리핑 확인'
        ],
        guide: [
          '<code>site/artifacts/report-ai-adoption.html</code>을 브라우저에서 열어 최종 확인합니다',
          '"PDF로 내보내기" 버튼을 눌러 출력 품질을 확인합니다',
          '아래 회고 프롬프트로 학습 내용을 Claude와 함께 정리합니다',
          'Notion에 오늘 날짜로 학습 일지 레코드를 추가합니다'
        ],
        prompt: `이번 프로젝트(정부 AI 도입 제안서)에서 Claude Artifacts를 사용한 경험을 바탕으로:

1. 가장 효과적이었던 프롬프트 패턴 3가지
2. 처음엔 어색했지만 익숙해진 워크플로우
3. 다음에 더 잘 활용할 수 있는 방법
4. nextcw.com 컨설팅에 즉시 적용 가능한 Quick Win 2가지

Notion 학습 일지에 넣을 형식으로 간결하게 정리해줘.`
      }
    ]
  },
  {
    id: 'p2',
    title: '공무원 AI 교육 랜딩페이지',
    feature: 'Figma MCP · Web Builder',
    featureClass: 'fb-teal',
    heroTagColor: '#5eead4',
    desc: 'Figma 디자인을 Claude가 직접 읽고 코드로 변환하는 디자인-코드 통합 워크플로우를 마스터합니다. 완성된 교육 랜딩페이지를 실제 다음 교육 과정에 바로 사용할 수 있습니다.',
    steps: [
      {
        id: 'p2-s1',
        title: '브리핑 & 사례 분석',
        desc: '랜딩페이지 구조를 이해하고, 레퍼런스 사례를 Claude와 함께 분석합니다',
        concept: '교육 랜딩페이지의 목표는 <strong>신청 전환율</strong>입니다. 공무원 독자를 대상으로 한 교육 사이트는 신뢰감(공신력)과 명확성(간결한 혜택 설명)이 가장 중요합니다. Figma MCP를 사용하면 디자인 시안을 Claude에게 URL로 공유하는 것만으로 레이아웃·색상·타이포를 자동으로 읽고 코드를 생성합니다.',
        goals: [
          '랜딩페이지 필수 섹션 목록 작성 (히어로·커리큘럼·강사·신청폼)',
          '레퍼런스 사이트 1개 구조 분석 (스크린샷 촬영)',
          'Claude Code에서 Figma MCP 연결 확인'
        ],
        guide: [
          '마음에 드는 교육 사이트 스크린샷을 찍어두세요 (국내 공공기관 교육원 사이트 추천)',
          '아래 분석 프롬프트로 Claude와 구조를 분석합니다',
          'Claude Code 사이드바에서 Figma MCP 서버가 활성화되어 있는지 확인합니다',
          'Figma가 없다면 스크린샷 이미지를 첨부하는 방식으로 진행합니다'
        ],
        prompt: `공무원 AI 역량 교육 과정을 위한 랜딩페이지를 만들 예정이야.

대상: 지방정부 행정직 공무원 (30-50대, IT 비전문가)
목표: 교육 신청 전환율 극대화

이 랜딩페이지에 필요한:
1. 필수 섹션 목록과 순서 (이유 포함)
2. 신뢰감을 높이는 디자인 요소 5가지
3. 전환율 높이는 CTA 버튼 문구 3가지 후보
4. 피해야 할 실수 3가지

공무원 대상 정부 교육 사이트 관점에서 제안해줘.`
      },
      {
        id: 'p2-s2',
        title: 'Figma MCP로 디자인 읽기',
        desc: 'Figma URL 하나로 Claude가 디자인을 분석하고 코드를 생성하는 과정을 체험합니다',
        concept: 'Figma MCP의 <strong>get_design_context</strong>는 Figma 파일의 레이아웃·색상·타이포·간격을 Claude가 직접 읽습니다. 이를 통해 "이 디자인을 HTML로 구현해줘"라는 지시만으로 디자인 시스템이 자동 추출됩니다. Figma가 없다면 스크린샷을 이미지로 첨부해도 동일하게 작동합니다. <strong>핵심은 말로 설명하지 않고 시각적으로 보여주는 것</strong>입니다.',
        goals: [
          'Figma URL 또는 스크린샷으로 디자인 분석 완료',
          '색상 팔레트 5개 이상 추출 (hex 코드)',
          '폰트·간격 시스템 파악',
          'CSS 변수 파일 초안 작성'
        ],
        guide: [
          'Figma 디자인이 있다면: 해당 프레임을 선택하고 Share 링크를 복사합니다',
          'Claude Code에서 Figma URL을 붙여넣고 아래 프롬프트를 실행합니다',
          'Figma가 없다면: 레퍼런스 사이트 스크린샷을 Claude에게 첨부하고 동일한 방식으로 요청합니다',
          '추출된 색상·폰트 정보를 <code>site/landing/tokens.css</code> 파일로 저장합니다'
        ],
        prompt: `[Figma URL 또는 레퍼런스 스크린샷 첨부]

이 디자인을 분석해서:
1. 주요 색상 팔레트 (hex 코드 포함, 배경/텍스트/강조/버튼 구분)
2. 폰트 시스템 (크기 계층, 굵기, 줄간격)
3. 간격 시스템 (섹션 패딩, 컴포넌트 마진 패턴)
4. 주요 UI 컴포넌트 목록

분석 결과를 CSS 변수(:root) 선언부로 변환해줘.
파일: site/landing/tokens.css`
      },
      {
        id: 'p2-s3',
        title: '컴포넌트 빌드',
        desc: '히어로 섹션, 커리큘럼 카드, 신청 폼을 순서대로 완성합니다',
        concept: 'Claude Code의 Web Builder는 <strong>컴포넌트 단위</strong>로 작업합니다. 전체 페이지를 한 번에 만들기보다 히어로→커리큘럼→강사→폼 순서로 하나씩 완성하고 조립합니다. 각 컴포넌트가 완성될 때마다 브라우저에서 확인하는 습관이 오류를 줄이는 핵심입니다. <strong>"하나 만들고 확인하고, 다음으로"</strong>.',
        goals: [
          '히어로 섹션 완성 (헤드라인, 서브헤드, 수강 혜택 아이콘, CTA 버튼)',
          '커리큘럼 카드 3개 완성 (과정 정보, 일정, 대상)',
          '신청 폼 완성 (이름, 부서, 이메일, 제출 버튼)'
        ],
        guide: [
          '<code>site/landing/</code> 디렉토리를 만들고 시작합니다',
          '히어로 섹션 프롬프트를 실행해 <code>index.html</code>을 생성합니다',
          '브라우저에서 열어 확인하고 "글자가 너무 크다", "버튼 색을 바꿔줘" 등으로 수정합니다',
          '같은 방식으로 커리큘럼 카드, 신청 폼 섹션을 순서대로 추가합니다'
        ],
        prompt: `공무원 AI 교육 랜딩페이지를 만들어줘.
파일: site/landing/index.html (새 파일 생성)

히어로 섹션:
- 메인 헤드라인: "공직자를 위한 AI 실무 역량 교육"
- 서브헤드: "행정 업무에 AI를 바로 적용하는 4주 집중 과정"
- 혜택 아이콘 3개: 실무 중심 커리큘럼 / 수료증 발급 / 수강료 지원
- CTA 버튼: "지금 신청하기" (강조색)

커리큘럼 섹션 (카드 3개):
- 1주차: AI 기초 개념과 행정 업무 적용
- 2주차: Claude로 문서 작성 자동화
- 3-4주차: 실전 프로젝트 (내 업무에 AI 적용)

신청 폼: 이름, 소속 기관, 부서, 이메일, 신청 버튼

스타일: 신뢰감 있는 공공기관 톤, 네이비/화이트 계열, Noto Sans KR, 모바일 반응형`
      },
      {
        id: 'p2-s4',
        title: '인터랙션 & 반응형 완성',
        desc: '스크롤 애니메이션, 폼 유효성 검사, 모바일 최적화로 완성도를 높입니다',
        concept: '인터랙션은 <strong>사용자의 신뢰도</strong>를 높입니다. 부드러운 스크롤 애니메이션, 명확한 폼 피드백, 모바일에서도 잘 보이는 레이아웃은 "이 기관은 전문적이다"라는 인상을 줍니다. Claude에게 "UX를 개선해줘"보다 <strong>"모바일에서 버튼 최소 44px로, 폼 제출 시 성공 메시지 표시"처럼 구체적으로 지시</strong>하는 것이 훨씬 더 정확한 결과를 만듭니다.',
        goals: [
          '섹션 등장 시 fade-in 스크롤 애니메이션 적용',
          '신청 폼 유효성 검사 (빈 필드, 이메일 형식)',
          '모바일(375px) 레이아웃 최종 확인',
          '폼 제출 성공 메시지 표시'
        ],
        guide: [
          '아래 프롬프트로 전체 인터랙션을 한 번에 추가합니다',
          'Chrome DevTools → Device toolbar → iPhone SE로 모바일 레이아웃 확인합니다',
          '폼을 실제로 제출해보며 유효성 검사와 성공 메시지가 작동하는지 확인합니다',
          '"Lighthouse 점수를 높이려면 어떻게 해야 해?"라고 Claude에게 추가 최적화를 물어봅니다'
        ],
        prompt: `site/landing/index.html에 다음 인터랙션을 추가해줘:

1. 스크롤 애니메이션: Intersection Observer로 각 섹션 진입 시 fade-in + translateY(-20px→0) 효과 (0.4s ease-out)

2. 폼 유효성 검사:
   - 빈 필드: 빨간 테두리 + "필수 항목입니다" 오류 메시지
   - 잘못된 이메일: "올바른 이메일 형식을 입력해주세요"
   - 제출 성공: 폼 대신 "신청이 접수되었습니다. 담당자가 연락드리겠습니다." 메시지

3. 모바일 최적화: CTA 버튼 최소 44px 높이, 입력 필드 font-size 16px (iOS 줌 방지)

기존 HTML 구조와 스타일은 최대한 유지하면서 JS만 추가해줘.`
      },
      {
        id: 'p2-s5',
        title: '완성 & 회고',
        desc: 'Figma MCP와 Web Builder 워크플로우를 정리하고 재사용 가이드를 만듭니다',
        concept: '이번 프로젝트의 핵심 가치는 <strong>재사용 가능한 워크플로우</strong>입니다. Figma → Claude MCP → 코드 생성 → 수정 피드백 사이클을 한 번 체험했으면, 다음엔 같은 방식으로 더 빠르게 만들 수 있습니다. 완성된 랜딩페이지를 템플릿으로 저장해두면 다음 교육 과정에 바로 재활용할 수 있습니다.',
        goals: [
          'site/landing/index.html 최종 완성 확인 (전체 스크롤 테스트)',
          'Figma MCP 워크플로우 핵심 프롬프트 템플릿 1개 저장',
          '재사용 가능한 CSS 컴포넌트 목록 정리',
          'Notion 학습 일지 업데이트'
        ],
        guide: [
          '완성된 랜딩페이지를 브라우저에서 전체 스크롤하며 확인합니다',
          '모바일 뷰에서도 한 번 더 확인합니다 (DevTools 또는 실제 폰)',
          '아래 회고 프롬프트로 학습 내용을 정리합니다',
          '가장 재사용하기 좋은 CSS 컴포넌트 클래스를 별도 메모에 정리합니다'
        ],
        prompt: `이번 프로젝트(공무원 AI 교육 랜딩페이지)에서 Figma MCP와 Web Builder를 사용한 경험을 정리해줘:

1. Figma MCP로 가장 시간을 절약한 작업은?
2. Web Builder에서 가장 효과적인 컴포넌트 분리 방법은?
3. 다음 랜딩페이지 프로젝트에서 바로 재사용할 수 있는 프롬프트 템플릿 1개
4. nextcw.com 실제 프로젝트에 적용하면 좋을 시나리오 2가지

Notion Quick Wins 형식 (기능명 / 적용 시나리오 / 우선순위 / 실행 방법)으로 정리해줘.`
      }
    ]
  },
  {
    id: 'p3',
    title: '정책 브리핑 대시보드',
    feature: '디자인 시스템 · 프로토타이핑',
    featureClass: 'fb-amber',
    heroTagColor: '#fcd34d',
    desc: 'KPI 카드·차트·타임라인이 통합된 실시간 느낌의 정책 현황 대시보드로 Claude Design 마스터리를 완성합니다. 이 프로젝트 후 당신은 30분 안에 의사결정자용 대시보드를 만들 수 있습니다.',
    steps: [
      {
        id: 'p3-s1',
        title: '브리핑 & 레퍼런스 분석',
        desc: '대시보드 설계 원칙을 이해하고, 정부 대시보드 사례를 분석합니다',
        concept: '좋은 대시보드는 <strong>3초 안에 핵심을 파악</strong>할 수 있어야 합니다. 의사결정권자는 대시보드를 천천히 읽지 않습니다. KPI 카드 → 트렌드 차트 → 세부 데이터 순서로 정보 밀도를 높여가는 <strong>계층 구조</strong>가 필수입니다. 이 프로젝트에서는 Claude의 디자인 시스템 분석과 비주얼 프로토타이핑 기능을 동시에 활용합니다.',
        goals: [
          '정책 대시보드에 필요한 위젯 5개 확정 (KPI·차트·타임라인 등)',
          '색상 시스템 방향 결정 (정부 신뢰감 + 현대적 느낌 균형)',
          '보여줄 KPI 지표 목록과 데이터 출처 확정'
        ],
        guide: [
          'Claude에게 "정부 AI 정책 현황 대시보드의 핵심 KPI 5가지를 제안해줘"라고 물어봅니다',
          '마음에 드는 대시보드 스크린샷을 찾아 Claude와 구조를 분석합니다',
          '보여줄 데이터와 위젯 종류를 확정하고 메모합니다',
          '아래 프롬프트로 전체 계획을 정리합니다'
        ],
        prompt: `정책 결정권자(국장~장관급)를 위한 AI 정책 현황 대시보드를 설계하려고 해.

다음을 제안해줘:
1. 반드시 포함할 KPI 위젯 5가지 (지표명, 단위, 시각화 방식)
2. 상단/중단/하단 레이아웃 구성안
3. 색상 전략 (신뢰감 + 현대적 균형을 위한 팔레트)
4. "3초 안에 핵심 파악" 원칙에 맞는 정보 계층 구조

실제 공공데이터 포털에서 가져올 수 있는 지표 기반으로 구성하고,
의사결정자가 매일 아침 2분 이내로 체크할 수 있는 수준으로 설계해줘.`
      },
      {
        id: 'p3-s2',
        title: '디자인 시스템 구축',
        desc: 'Claude로 대시보드 전용 디자인 토큰·컴포넌트 시스템을 정의합니다',
        concept: '디자인 시스템은 <strong>일관성의 원천</strong>입니다. 색상 토큰, 간격 단위, 컴포넌트 스타일을 한 번 정의하면, 이후 모든 위젯을 같은 규칙으로 만들 수 있습니다. Claude의 디자인 시스템 분석 기능은 "이 CSS 파일의 패턴을 파악하고 새 컴포넌트를 같은 방식으로 만들어줘"라는 방식으로 <strong>일관성을 자동으로 보장</strong>합니다.',
        goals: [
          'CSS 디자인 토큰 파일 완성 (색상·간격·그림자·반경)',
          'KPI 카드 베이스 컴포넌트 1개 완성',
          '재사용 가능한 차트 컨테이너 스타일 완성'
        ],
        guide: [
          '<code>site/dashboard/</code> 디렉토리를 만들고 <code>tokens.css</code> 파일을 먼저 작성합니다',
          '아래 프롬프트로 토큰 시스템을 Claude와 함께 정의합니다',
          '정의한 토큰을 사용해 KPI 카드 컴포넌트를 만들어봅니다',
          '"이 KPI 카드 스타일을 기반으로 차트 카드도 동일한 패턴으로 만들어줘"라고 일관성을 확장합니다'
        ],
        prompt: `정책 AI 대시보드용 디자인 토큰 시스템을 만들어줘.
파일: site/dashboard/tokens.css

포함할 토큰:
- 색상: 배경 3단계, 텍스트 3단계, 강조색(파랑 계열), 상태색(성공/경고/위험)
- 간격: 4px 기반 단계 시스템 (--space-1 ~ --space-16)
- 그림자: 카드용 2단계 (기본/호버)
- 반경: 소(6px)/중(12px)/대(18px)
- 트랜지션: 기본 0.2s ease

그리고 이 토큰을 사용해 KPI 카드 컴포넌트 HTML+CSS 예시도 만들어줘:
- 지표명, 현재값, 증감률(▲▼), 목표 대비 프로그레스 바 포함`
      },
      {
        id: 'p3-s3',
        title: '위젯 빌드',
        desc: 'KPI 카드, 라인 차트, 도넛 차트, 타임라인 4개 위젯을 완성합니다',
        concept: '비주얼 프로토타이핑의 핵심은 <strong>빠른 반복</strong>입니다. 30분 안에 클릭 가능한 프로토타입을 만들고, 실제 의사결정권자에게 보여주고, 피드백을 받아 수정하는 사이클이 가능합니다. <strong>"오전에 아이디어가 생기면 오후 미팅에서 시연"</strong>이 이제 현실입니다. 각 위젯을 독립 파일로 먼저 만들고, 다음 스텝에서 하나로 통합합니다.',
        goals: [
          'KPI 카드 4개 완성 (숫자, 증감 화살표, 목표 프로그레스)',
          '월별 AI 도입 기관 수 라인 차트 완성',
          '부처별 예산 배분 도넛 차트 완성',
          '2024-2026 정책 추진 타임라인 완성'
        ],
        guide: [
          'KPI 카드부터 시작합니다. 아래 프롬프트를 실행합니다',
          '브라우저에서 확인하고 tokens.css의 변수가 일관되게 사용되었는지 확인합니다',
          '"이 스타일을 유지하면서 라인 차트 위젯도 같은 카드 안에 만들어줘"라고 확장합니다',
          '4개 위젯이 모두 완성되면 <code>site/dashboard/widgets.html</code>로 저장합니다'
        ],
        prompt: `site/dashboard/widgets.html에 대시보드 위젯 4개를 만들어줘.
tokens.css를 import하고 정의된 토큰만 사용할 것.

1. KPI 카드 (가로로 4개 배치)
   - AI 도입 기관: 247개 (목표 300개, +23 ▲ 전월 대비)
   - 교육 수료 인원: 12,450명 (목표 15,000명, +1,200 ▲)
   - 정책 이행률: 78.3% (목표 80%, +5.2%p ▲)
   - 예산 집행률: 64.8% (목표 70%, 주의 ⚠)

2. 월별 AI 도입 기관 수 라인 차트 (Jan-Dec 2024)
3. 부처별 예산 배분 도넛 차트 (5개 부처)
4. 정책 추진 타임라인 (완료/진행중/예정 상태 색상 구분)

데이터는 현실적인 샘플값으로.`
      },
      {
        id: 'p3-s4',
        title: '대시보드 통합 완성',
        desc: '모든 위젯을 하나의 대시보드로 조립하고 인터랙션을 추가합니다',
        concept: '통합 단계는 <strong>공간 설계</strong>가 핵심입니다. 개별 위젯이 아무리 잘 만들어졌어도, 배치가 어색하면 전체 대시보드의 가독성이 떨어집니다. CSS Grid로 반응형 레이아웃을 설계하고, 필터 기능을 추가해 의사결정권자가 원하는 데이터만 볼 수 있게 합니다. 이 단계를 마치면 <strong>실제 브리핑에서 바로 사용 가능한 대시보드</strong>가 완성됩니다.',
        goals: [
          'site/dashboard/index.html 완성 (모든 위젯 통합)',
          '상단 네비게이션 + 기간 필터 완성',
          'CSS Grid 기반 반응형 레이아웃',
          '"PDF 내보내기" 버튼 완성'
        ],
        guide: [
          '<code>site/dashboard/index.html</code>을 새로 만들고 widgets.html의 위젯들을 통합합니다',
          '아래 프롬프트로 전체 레이아웃과 추가 기능을 요청합니다',
          '"부처별 필터 드롭다운을 추가해줘"라고 인터랙션을 추가합니다',
          '모바일에서도 스택 레이아웃으로 잘 보이는지 확인합니다'
        ],
        prompt: `site/dashboard/index.html에 완성된 AI 정책 대시보드를 만들어줘.
widgets.html의 4개 위젯을 통합하고 다음을 추가해줘:

레이아웃:
- 상단 헤더: 대시보드 제목 + 마지막 업데이트 시간 + 기간 필터 (오늘/이번달/올해)
- KPI 카드 4개: 전체 너비, 4열 그리드
- 라인차트 (2/3 너비) + 도넛차트 (1/3 너비)
- 타임라인: 전체 너비

추가 기능:
- 부처 선택 드롭다운 필터
- "PDF 내보내기" 버튼 (window.print() 활용)
- 다크/라이트 모드 토글 버튼

CSS Grid 반응형 (데스크탑 1200px / 태블릿 768px / 모바일 375px 3단계)`
      },
      {
        id: 'p3-s5',
        title: '마스터리 완성 & 전체 회고',
        desc: '3개 프로젝트를 완성한 Claude Design 마스터로서 전체 학습을 정리합니다',
        concept: '이제 당신은 Claude Artifacts, Figma MCP, Web Builder, 디자인 시스템 분석, 비주얼 프로토타이핑을 <strong>실제 프로젝트로 마스터</strong>했습니다. 다음 단계는 이 기술들을 nextcw.com의 실제 클라이언트 프로젝트에 적용하는 것입니다. 오늘 배운 것을 <strong>내일 클라이언트 미팅에서 바로 시연</strong>해보세요. 그것이 진짜 마스터리의 시작입니다.',
        goals: [
          'site/dashboard/index.html 최종 완성 확인 (PDF 출력 테스트 포함)',
          '3개 프로젝트 통합 회고 — 마스터한 기술 목록',
          'nextcw.com 즉시 적용 액션 플랜 3개 작성',
          '전체 Notion 학습 DB 업데이트'
        ],
        guide: [
          '대시보드를 브라우저에서 열어 모든 필터와 인터랙션을 테스트합니다',
          '"PDF 내보내기" 버튼으로 출력 품질을 확인합니다',
          '아래 전체 회고 프롬프트를 실행합니다',
          '"claude-design-master" 스킬을 실행해 Notion 전체 동기화를 진행합니다'
        ],
        prompt: `3개 프로젝트(AI 도입 제안서, 교육 랜딩페이지, 정책 브리핑 대시보드)를 모두 완성했어.

다음을 정리해줘:

1. 마스터한 Claude Design 기능 목록과 각각의 핵심 활용법 (한 줄 요약)
2. nextcw.com AX 컨설팅에서 다음 달 바로 사용할 수 있는 구체적 시나리오 3개
   (형식: 상황 / 사용 기능 / 기대 효과 / 실행 방법)
3. 더 깊이 탐구하고 싶은 기능과 학습 방향
4. 이 학습 경험을 팀/클라이언트와 공유하는 방법

Notion 마스터리 완성 기록 형식으로 작성해줘.`
      }
    ]
  }
];

// ─── STATE ────────────────────────────────────────────────────────────────────
const STORAGE_KEY = 'cdm_v2_state';

function getState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { completed: [], lastVisited: null };
  } catch {
    return { completed: [], lastVisited: null };
  }
}

function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

function isStepCompleted(stepId) {
  return getState().completed.includes(stepId);
}

function completeStep(stepId) {
  const state = getState();
  if (!state.completed.includes(stepId)) state.completed.push(stepId);
  state.lastVisited = stepId;
  saveState(state);
}

function setLastVisited(stepId) {
  const state = getState();
  state.lastVisited = stepId;
  saveState(state);
}

function isProjectUnlocked(pi) {
  if (pi === 0) return true;
  return PROJECTS[pi - 1].steps.every(s => isStepCompleted(s.id));
}

function isStepUnlocked(pi, si) {
  if (!isProjectUnlocked(pi)) return false;
  if (si === 0) return true;
  return isStepCompleted(PROJECTS[pi].steps[si - 1].id);
}

function getTotalProgress() {
  const done = getState().completed.length;
  const total = PROJECTS.reduce((a, p) => a + p.steps.length, 0);
  return { done, total, pct: Math.round((done / total) * 100) };
}

function getLastVisitedLocation() {
  const lastId = getState().lastVisited;
  if (!lastId) return null;
  for (let pi = 0; pi < PROJECTS.length; pi++) {
    for (let si = 0; si < PROJECTS[pi].steps.length; si++) {
      if (PROJECTS[pi].steps[si].id === lastId) return { pi, si };
    }
  }
  return null;
}

// ─── ROUTER ───────────────────────────────────────────────────────────────────
let currentView = { name: 'home', pi: null, si: null };

function navigate(name, pi = null, si = null) {
  currentView = { name, pi, si };
  if (name === 'step' && pi !== null && si !== null) {
    setLastVisited(PROJECTS[pi].steps[si].id);
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
  const { done, total, pct } = getTotalProgress();
  const app = document.getElementById('app');

  let html = renderHeader(pct, done, total);
  html += '<main class="main">';
  if (currentView.name === 'home')    html += renderHome();
  else if (currentView.name === 'project') html += renderProject(currentView.pi);
  else if (currentView.name === 'step')    html += renderStep(currentView.pi, currentView.si);
  html += '</main>';

  app.innerHTML = html;
  attachListeners();
}

// ─── VIEWS ───────────────────────────────────────────────────────────────────

function renderHeader(pct, done, total) {
  const isHome = currentView.name === 'home';

  let center = '';
  if (currentView.name === 'project') {
    const p = PROJECTS[currentView.pi];
    center = `<div class="header-breadcrumb">
      <span class="bc-link" data-act="home">홈</span>
      <span class="bc-sep">›</span>
      <span>${p.title}</span>
    </div>`;
  } else if (currentView.name === 'step') {
    const p = PROJECTS[currentView.pi];
    center = `<div class="header-breadcrumb">
      <span class="bc-link" data-act="home">홈</span>
      <span class="bc-sep">›</span>
      <span class="bc-link" data-act="project" data-pi="${currentView.pi}">${p.title}</span>
      <span class="bc-sep">›</span>
      <span>Step ${currentView.si + 1}</span>
    </div>`;
  }

  const progress = `
    <div class="header-progress">
      <span class="header-prog-label">${done}/${total}</span>
      <div class="header-prog-bar">
        <div class="header-prog-fill" style="width:${pct}%"></div>
      </div>
      <span class="header-prog-pct">${pct}%</span>
    </div>`;

  return `<header class="app-header">
    <div class="header-logo" data-act="home">
      <span class="header-logo-badge">⚡ nextcw</span>
      <span class="header-logo-text">Claude Design 마스터</span>
    </div>
    <div class="header-center">${center}</div>
    ${progress}
  </header>`;
}

function renderHome() {
  const loc = getLastVisitedLocation();
  let resumeHtml = '';
  if (loc) {
    const p = PROJECTS[loc.pi];
    const s = p.steps[loc.si];
    resumeHtml = `
    <div class="resume-banner" data-act="step" data-pi="${loc.pi}" data-si="${loc.si}">
      <div>
        <div class="resume-pill">▶ 이어서 학습하기</div>
        <div class="resume-title">Project ${loc.pi + 1} · Step ${loc.si + 1} — ${s.title}</div>
        <div class="resume-sub">${p.title}</div>
      </div>
      <button class="resume-btn">계속하기 →</button>
    </div>`;
  }

  const cards = PROJECTS.map((p, pi) => {
    const unlocked = isProjectUnlocked(pi);
    const doneCount = p.steps.filter(s => isStepCompleted(s.id)).length;
    const allDone = doneCount === p.steps.length;
    const inProgress = doneCount > 0 && !allDone;
    const cardClass = !unlocked ? 'p-locked' : allDone ? 'p-done' : inProgress ? 'p-active' : '';
    const actAttr = unlocked ? `data-act="project" data-pi="${pi}"` : '';

    const dots = p.steps.map((s, si) => {
      const d = isStepCompleted(s.id);
      const a = !d && isStepUnlocked(pi, si);
      return `<div class="p-dot${d ? ' done' : a ? ' active' : ''}"></div>`;
    }).join('');

    const progressText = allDone
      ? `<span style="color:var(--success)">✓ 완료</span>`
      : `<span>${doneCount}/${p.steps.length} 스텝</span>`;

    const ctaTxt = !unlocked ? '🔒 이전 프로젝트 완료 후 해제'
      : allDone ? '복습하기'
      : inProgress ? '이어하기 →'
      : '시작하기 →';
    const ctaCls = !unlocked ? 'cta-locked' : allDone ? 'cta-done' : inProgress ? 'cta-continue' : 'cta-start';

    return `
    <div class="proj-card ${cardClass}" ${actAttr}>
      <div class="proj-num">PROJECT 0${pi + 1}</div>
      <div class="proj-feature-badge ${p.featureClass}">${p.feature}</div>
      <div class="proj-title">${p.title}</div>
      <div class="proj-desc">${p.desc}</div>
      <div class="proj-dots">${dots}</div>
      <div class="proj-progress-text">${progressText}</div>
      <button class="proj-cta ${ctaCls}">${ctaTxt}</button>
    </div>`;
  }).join('');

  return `
  <div class="home-hero">
    <div class="home-hero-eyebrow">✦ nextcw.com 개인 학습 플랫폼</div>
    <h1>Claude Design<br>마스터 과정</h1>
    <p>실제 AX 컨설팅 프로젝트 3개를 완성하면서<br>Claude Design의 핵심 기능을 체험으로 마스터합니다.</p>
  </div>
  ${resumeHtml}
  <div class="home-section-label">학습 프로젝트</div>
  <div class="projects-grid">${cards}</div>`;
}

function renderProject(pi) {
  const p = PROJECTS[pi];
  const doneCount = p.steps.filter(s => isStepCompleted(s.id)).length;

  const steps = p.steps.map((s, si) => {
    const done = isStepCompleted(s.id);
    const unlocked = isStepUnlocked(pi, si);
    const active = unlocked && !done;
    const itemCls = done ? 's-done' : active ? 's-active' : 's-locked';
    const circleCls = done ? 'sc-done' : active ? 'sc-active' : 'sc-locked';
    const badgeCls = done ? 'ssb-done' : active ? 'ssb-active' : 'ssb-locked';
    const badgeTxt = done ? '완료 ✓' : active ? '학습 가능' : '🔒 잠금';
    const actAttr = (done || active) ? `data-act="step" data-pi="${pi}" data-si="${si}"` : '';

    return `
    <div class="step-item ${itemCls}" ${actAttr}>
      <div class="step-circle ${circleCls}">${done ? '✓' : si + 1}</div>
      <div class="step-info">
        <div class="step-title">Step ${si + 1} — ${s.title}</div>
        <div class="step-desc-small">${s.desc}</div>
        <span class="step-status-badge ${badgeCls}">${badgeTxt}</span>
      </div>
    </div>`;
  }).join('');

  // Find first available step
  let firstAvailSi = p.steps.findIndex((s, si) => isStepUnlocked(pi, si) && !isStepCompleted(s.id));
  const startBtn = firstAvailSi >= 0
    ? `<button class="proj-cta cta-start" style="padding:10px 24px;width:auto;" data-act="step" data-pi="${pi}" data-si="${firstAvailSi}">
        ${doneCount === 0 ? 'Step 1 시작하기 →' : `Step ${firstAvailSi + 1} 이어하기 →`}
       </button>`
    : `<span style="font-size:12px;color:var(--success)">✓ 모든 스텝 완료</span>`;

  return `
  <div class="proj-hero-card">
    <div class="proj-hero-tag" style="color:${p.heroTagColor}">PROJECT 0${pi + 1} · ${p.feature}</div>
    <div class="proj-hero-title">${p.title}</div>
    <div class="proj-hero-desc">${p.desc}</div>
    <div class="proj-hero-meta">
      <div class="proj-meta-item">
        <div>진행 현황</div>
        <div class="proj-meta-value">${doneCount} / ${p.steps.length} 스텝 완료</div>
      </div>
      <div class="proj-meta-item">
        <div>마스터 기능</div>
        <div class="proj-meta-value">${p.feature}</div>
      </div>
      <div style="margin-left:auto;display:flex;align-items:center;">${startBtn}</div>
    </div>
  </div>
  <div class="steps-label">학습 단계</div>
  <div class="steps-timeline">${steps}</div>`;
}

function renderStep(pi, si) {
  const p = PROJECTS[pi];
  const s = p.steps[si];
  const done = isStepCompleted(s.id);

  const goals = s.goals.map(g =>
    `<li><span class="goal-arrow">→</span>${g}</li>`
  ).join('');

  const guide = s.guide.map((g, i) =>
    `<li><div class="guide-num">${i + 1}</div><span>${g}</span></li>`
  ).join('');

  const prevBtn = si > 0
    ? `<button class="btn-prev" data-act="step" data-pi="${pi}" data-si="${si - 1}">← 이전 스텝</button>`
    : `<button class="btn-prev" data-act="project" data-pi="${pi}">← 프로젝트로</button>`;

  const nextSi = si + 1;
  const hasNext = nextSi < p.steps.length;

  const completeBtn = done
    ? `<button class="btn-complete already-done" data-act="next" data-pi="${pi}" data-si="${si}">
        ✓ 완료됨${hasNext ? ' — 다음 스텝 →' : ' — 프로젝트로 →'}
       </button>`
    : `<button class="btn-complete" data-act="complete" data-pi="${pi}" data-si="${si}">
        완료 ✓${hasNext ? ' → 다음 스텝' : ' → 프로젝트 완료'}
       </button>`;

  return `
  <div class="step-view-header">
    <div class="svh-eyebrow">Step ${si + 1} of ${p.steps.length} · ${p.feature}</div>
    <div class="svh-title">${s.title}</div>
    <div class="svh-desc">${s.desc}</div>
  </div>

  <div class="content-block">
    <div class="cb-header">
      <span class="cb-icon">📖</span>
      <span class="cb-concept">개념 — Why &amp; What</span>
    </div>
    <div class="cb-body">${s.concept}</div>
  </div>

  <div class="content-block">
    <div class="cb-header">
      <span class="cb-icon">🎯</span>
      <span class="cb-goal">이번 스텝 목표</span>
    </div>
    <ul class="goal-list">${goals}</ul>
  </div>

  <div class="content-block">
    <div class="cb-header">
      <span class="cb-icon">📋</span>
      <span class="cb-guide">실습 가이드</span>
    </div>
    <ol class="guide-list">${guide}</ol>
  </div>

  <div class="content-block">
    <div class="cb-header">
      <span class="cb-icon">💬</span>
      <span class="cb-prompt">실습 프롬프트</span>
    </div>
    <div class="prompt-block">
      <div class="prompt-text" id="pt-${esc(s.id)}">${esc(s.prompt)}</div>
      <div class="prompt-actions">
        <button class="prompt-copy-btn" data-act="copy" data-target="pt-${esc(s.id)}">📋 클립보드에 복사</button>
        <span class="prompt-hint">복사 후 Claude.ai 또는 Claude Code에 붙여넣기</span>
      </div>
    </div>
  </div>

  <div class="step-footer">
    ${prevBtn}
    ${completeBtn}
  </div>`;
}

// ─── UTILS ────────────────────────────────────────────────────────────────────
function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function attachListeners() {
  document.querySelectorAll('[data-act]').forEach(el => {
    el.addEventListener('click', handleAct);
  });
}

function handleAct(e) {
  e.stopPropagation();
  const el = e.currentTarget;
  const act = el.dataset.act;
  const pi = el.dataset.pi !== undefined ? parseInt(el.dataset.pi) : null;
  const si = el.dataset.si !== undefined ? parseInt(el.dataset.si) : null;

  switch (act) {
    case 'home':
      navigate('home');
      break;

    case 'project':
      if (pi !== null && isProjectUnlocked(pi)) navigate('project', pi);
      break;

    case 'step':
      if (pi !== null && si !== null) {
        const stepUnlocked = isStepUnlocked(pi, si);
        const stepDone = isStepCompleted(PROJECTS[pi].steps[si].id);
        if (stepUnlocked || stepDone) navigate('step', pi, si);
      }
      break;

    case 'complete': {
      if (pi === null || si === null) break;
      completeStep(PROJECTS[pi].steps[si].id);
      const nextSi = si + 1;
      if (nextSi < PROJECTS[pi].steps.length) navigate('step', pi, nextSi);
      else navigate('project', pi);
      break;
    }

    case 'next': {
      if (pi === null || si === null) break;
      const nextSi = si + 1;
      if (nextSi < PROJECTS[pi].steps.length) navigate('step', pi, nextSi);
      else navigate('project', pi);
      break;
    }

    case 'copy': {
      const target = document.getElementById(el.dataset.target);
      if (!target) break;
      navigator.clipboard.writeText(target.textContent).then(() => {
        el.textContent = '✓ 복사됨!';
        el.classList.add('copied');
        setTimeout(() => {
          el.textContent = '📋 클립보드에 복사';
          el.classList.remove('copied');
        }, 2200);
      }).catch(() => {
        // fallback
        const ta = document.createElement('textarea');
        ta.value = target.textContent;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        el.textContent = '✓ 복사됨!';
        el.classList.add('copied');
        setTimeout(() => {
          el.textContent = '📋 클립보드에 복사';
          el.classList.remove('copied');
        }, 2200);
      });
      break;
    }
  }
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  navigate('home');
});
