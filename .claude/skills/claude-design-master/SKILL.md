---
name: claude-design-master
description: Claude Design 마스터 학습 오케스트레이터. Anthropic의 Claude Design 기능 학습, nextcw.com AX 컨설팅 비즈니스 적용 분석, 학습 사이트 업데이트, Notion 동기화를 통합 실행한다. "Claude Design 학습", "기능 탐구", "학습 사이트 업데이트", "Notion 동기화", "비즈니스 적용 분석", "다시 실행", "업데이트", "새 기능 추가", "학습 재시작" 등의 표현에 반드시 이 스킬을 사용한다.
---

# Claude Design 마스터 — 학습 오케스트레이터

## 실행 모드

**파이프라인** (Pipeline) — 4개 에이전트가 순차적으로 협업한다:
1. design-researcher → 2. biz-application-analyst → 3. site-content-builder → 4. notion-sync

모든 Agent 호출 시 `model: "opus"` 파라미터를 사용한다.

## Phase 0: 컨텍스트 확인

```
1. _workspace/ 디렉토리 확인
   - 파일 없음 → 초기 실행 모드
   - 파일 있음 + 전체 재실행 요청 → _workspace/를 _workspace_prev/로 이동 후 새 실행
   - 파일 있음 + 특정 업데이트 요청 → 해당 에이전트만 부분 재실행

2. site/ 디렉토리 확인
   - site/index.html 없음 → 전체 사이트 초기 생성
   - 있음 → 증분 업데이트

3. 사용자 요청 분석
   - "전체 탐구" / "처음부터" → Phase 1-4 전체 실행
   - "기능 추가" / "업데이트" → Phase 1 → Phase 3 (Phase 2 건너뜀 가능)
   - "Notion 동기화만" → Phase 4만 실행
   - "사이트 업데이트만" → Phase 3만 실행
```

## Phase 1: Claude Design 기능 연구

**실행 모드:** 서브 에이전트 (단일 작업)

design-researcher 에이전트를 호출하여 Claude Design 기능을 탐구한다.

```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  prompt: """
  당신은 design-researcher 에이전트입니다.
  에이전트 정의: .claude/agents/design-researcher.md
  
  다음을 실행하세요:
  1. Anthropic의 Claude Design 관련 최신 기능 탐구 (WebSearch 활용)
     - Claude Artifacts (인터랙티브 결과물)
     - Figma MCP 통합
     - Claude Code 웹 빌더
     - 디자인 시스템 분석
     - 비주얼 프로토타이핑
  2. 각 기능별 .claude/agents/design-researcher.md에 명시된 What/How/When 구조로 정리
  3. _workspace/01_research_{feature}.md 생성
  4. _workspace/01_research_summary.md 생성 (전체 요약)
  
  기존 _workspace/01_research_*.md 파일이 있으면 증분 업데이트하세요.
  작업 디렉토리: /Users/chance/Documents/Claude/Harness/claude-design-master/
  """
)
```

**Phase 1 완료 조건:** `_workspace/01_research_summary.md` 파일 존재

## Phase 2: 비즈니스 적용 분석

**실행 모드:** 서브 에이전트 (단일 작업)

biz-application-analyst 에이전트를 호출하여 nextcw.com AX 컨설팅에 적용 시나리오를 개발한다.

```
Agent(
  subagent_type: "general-purpose", 
  model: "opus",
  prompt: """
  당신은 biz-application-analyst 에이전트입니다.
  에이전트 정의: .claude/agents/biz-application-analyst.md
  
  _workspace/01_research_summary.md를 읽고 다음을 실행하세요:
  1. nextcw.com AX 컨설팅 업무 맥락에서 각 Claude Design 기능의 적용 시나리오 개발
  2. 4가지 분석 프레임워크 적용 (적용 시나리오 / 기대 효과 / 실행 방법 / 우선순위)
  3. _workspace/02_biz_application.md 생성
  4. _workspace/02_quick_wins.md 생성 (즉시 적용 High-priority만)
  
  작업 디렉토리: /Users/chance/Documents/Claude/Harness/claude-design-master/
  """
)
```

**Phase 2 완료 조건:** `_workspace/02_biz_application.md` 파일 존재

## Phase 3: 학습 사이트 빌드/업데이트

**실행 모드:** 서브 에이전트 (단일 작업)

site-content-builder 에이전트를 호출하여 학습 가이드 사이트를 생성/업데이트한다.

```
Agent(
  subagent_type: "general-purpose",
  model: "opus", 
  prompt: """
  당신은 site-content-builder 에이전트입니다.
  에이전트 정의: .claude/agents/site-content-builder.md
  
  다음 파일들을 읽고 학습 사이트를 빌드/업데이트하세요:
  - _workspace/01_research_summary.md
  - _workspace/02_biz_application.md
  - _workspace/02_quick_wins.md
  
  site/ 디렉토리에 index.html, style.css, app.js를 생성/업데이트하세요.
  
  사이트 섹션:
  1. 대시보드 (학습 현황)
  2. Claude Design 기능 가이드 (기능별 카드)
  3. 비즈니스 적용 시나리오 (nextcw.com 컨설팅)
  4. 학습 로드맵 (체크박스)
  5. Notion 연동 가이드
  
  디자인: 다크 테마, 한국어, 모바일 반응형
  
  작업 디렉토리: /Users/chance/Documents/Claude/Harness/claude-design-master/
  """
)
```

**Phase 3 완료 조건:** `site/index.html` 파일 존재

## Phase 4: Notion 동기화

**실행 모드:** 서브 에이전트 (단일 작업)

notion-sync 에이전트를 호출하여 Notion에 학습 결과를 동기화한다.

```
Agent(
  subagent_type: "general-purpose",
  model: "opus",
  prompt: """
  당신은 notion-sync 에이전트입니다.
  에이전트 정의: .claude/agents/notion-sync.md
  
  다음을 실행하세요:
  1. _workspace/01_research_summary.md, _workspace/02_quick_wins.md 읽기
  2. Notion에서 "Claude Design" 관련 기존 페이지 검색
  3. 학습 일지 DB 업데이트 또는 생성
  4. Quick Wins 항목 Notion에 기록
  5. _workspace/04_notion_sync_log.md에 동기화 결과 기록
  
  작업 디렉토리: /Users/chance/Documents/Claude/Harness/claude-design-master/
  """
)
```

**Phase 4 완료 조건:** `_workspace/04_notion_sync_log.md` 파일 존재

## 최종 보고

모든 Phase 완료 후 사용자에게 보고한다:

```
## Claude Design 마스터 세션 완료

### 생성된 결과물
- 연구 보고서: _workspace/01_research_summary.md
- 비즈니스 적용: _workspace/02_biz_application.md
- 즉시 적용 항목: _workspace/02_quick_wins.md
- 학습 사이트: site/index.html (브라우저에서 열기)
- Notion 동기화: _workspace/04_notion_sync_log.md

### 오늘의 Quick Wins
[_workspace/02_quick_wins.md에서 상위 3개 항목 요약]

### 다음 세션 제안
[탐구하지 못한 영역 또는 심화 학습 추천]
```

## 에러 핸들링

| 에러 상황 | 처리 방법 |
|----------|---------|
| 웹 검색 실패 | 마지막 연구 결과 재사용, 계속 진행 |
| Notion MCP 오류 | 로컬 백업 후 "수동 업로드 필요" 표시 |
| 사이트 빌드 오류 | HTML 수정 후 재시도 1회, 실패 시 이전 버전 유지 |
| 에이전트 결과 없음 | 해당 Phase 결과 없이 다음 Phase 진행, 최종 보고에 누락 명시 |

## 테스트 시나리오

**정상 흐름 (초기 실행):**
1. 사용자: "Claude Design 전체 탐구 시작해줘"
2. Phase 0: _workspace/ 없음 → 초기 실행
3. Phase 1-4 순차 실행
4. site/index.html 생성, Notion 동기화 완료

**에러 흐름 (Notion 연결 실패):**
1. Phase 4에서 Notion MCP 오류 발생
2. `_workspace/04_notion_pending.md`에 내용 저장
3. 최종 보고에 "Notion 동기화 실패 — 수동 업로드 필요" 표시
4. 나머지 결과물은 정상 전달

**부분 재실행 (사이트만 업데이트):**
1. 사용자: "사이트만 다시 만들어줘"
2. Phase 0: 기존 _workspace/ 확인
3. Phase 3만 실행 (기존 _workspace 파일 활용)
