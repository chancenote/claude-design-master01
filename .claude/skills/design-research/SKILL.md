---
name: design-research
description: Claude Design 기능 심층 연구 스킬. design-researcher 에이전트가 사용한다. Anthropic의 Claude Design 기능(Artifacts, Figma MCP, 웹 빌더, 디자인 시스템, 비주얼 프로토타이핑)을 체계적으로 탐구하고 What/How/When 구조로 정리하는 방법론을 안내한다.
---

# Claude Design 기능 연구 방법론

## 탐구 대상 기능 목록

### 1. Claude Artifacts
- **What:** Claude.ai에서 생성하는 인터랙티브 결과물 (HTML, React, SVG, 코드)
- 탐구 포인트: 지원 형식, 크기 제한, 외부 라이브러리 로드 가능 여부
- 실습 프롬프트 예시 작성

### 2. Figma MCP 통합
- **What:** Figma 디자인을 Claude가 직접 읽고 코드로 변환
- 탐구 포인트: get_design_context, get_screenshot, Code Connect, send_code_connect_mappings
- 워크플로우: Figma URL → Claude 분석 → 코드 생성

### 3. Claude Code 웹 빌더
- **What:** Claude Code에서 HTML/CSS/JS/React 사이트를 직접 생성
- 탐구 포인트: 디자인 프롬프트 작성법, 반복 개선 방법, 기존 코드 수정
- 실제 작동하는 컴포넌트 생성 방법

### 4. 디자인 시스템 분석
- **What:** 기존 코드베이스의 디자인 시스템 파악 및 일관성 유지
- 탐구 포인트: 컴포넌트 재사용 전략, 토큰 매핑

### 5. 비주얼 프로토타이핑
- **What:** 아이디어를 빠르게 시각적 결과물로 만드는 워크플로우
- 탐구 포인트: 프롬프트 → 프로토타입 → 피드백 루프

### 6. 이미지 기반 디자인 재현
- **What:** 스크린샷이나 레퍼런스 이미지를 보고 코드로 재현
- 탐구 포인트: 정확도 향상 방법, 반응형 변환

## 연구 절차

1. **웹 검색** — "Claude [기능명] 2025", "Anthropic [기능명] guide" 키워드로 최신 정보 탐색
2. **공식 문서 확인** — docs.anthropic.com, claude.ai 변경 사항 확인
3. **실제 사용 패턴 발굴** — 커뮤니티, 블로그, 사례 연구 검색
4. **정리** — What/How/When 구조로 `_workspace/01_research_{feature}.md`에 작성

## 출력 형식 템플릿

```markdown
# {기능명} 연구 노트

## What — 이 기능이 무엇인가
[기능 설명, 지원 범위]

## How — 어떻게 쓰는가
[단계별 사용 방법]

### 실습 프롬프트 예시
```
[실제 사용할 수 있는 프롬프트]
```

## When — 언제 써야 가장 효과적인가
[최적 활용 상황]

## 한계 및 주의사항
[알려진 제한사항]

## nextcw.com 적용 힌트
[AX 컨설팅 관점에서의 활용 가능성 간단 메모]
```
