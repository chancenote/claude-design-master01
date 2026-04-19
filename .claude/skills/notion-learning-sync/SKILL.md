---
name: notion-learning-sync
description: Claude Design 학습 결과를 Notion에 동기화하는 스킬. notion-sync 에이전트가 사용한다. Notion MCP를 활용하여 학습 일지, Quick Wins, 프로젝트 연결 노트를 체계적으로 관리하는 방법론을 안내한다.
---

# Notion 학습 동기화 방법론

## 동기화 전 사전 확인

```
1. notion-search로 다음 키워드 검색:
   - "Claude Design 학습"
   - "AI 도구 연구"
   - "Claude Design 마스터"
   
2. 검색 결과에 따라 분기:
   - 기존 페이지 있음 → notion-update-page 사용
   - 없음 → notion-create-pages로 신규 생성
   
3. 학습 일지 DB가 있는지 확인:
   - 있음 → 새 레코드만 추가
   - 없음 → notion-create-database로 DB 생성
```

## Notion DB 스키마

### 학습 일지 Database
| 속성 | 타입 | 설명 |
|------|------|------|
| 날짜 | Date | 학습 날짜 (YYYY-MM-DD) |
| 탐구 기능 | Multi-select | Claude Artifacts, Figma MCP 등 |
| 핵심 인사이트 | Text | 오늘 발견한 가장 중요한 것 |
| 다음 목표 | Text | 다음 세션에서 탐구할 것 |
| 세션 완성도 | Select | 완료/부분완료/중단 |

### Quick Wins Database
| 속성 | 타입 | 설명 |
|------|------|------|
| 기능명 | Title | Claude Design 기능 |
| 적용 시나리오 | Text | AX 컨설팅 적용 방법 |
| 우선순위 | Select | High/Medium/Low |
| 완료 여부 | Checkbox | 실제로 활용했는지 |
| 활용 날짜 | Date | 처음 실제 사용한 날짜 |

## 동기화 항목 우선순위

1. **필수:** 오늘 날짜 학습 일지 레코드 추가
2. **필수:** 신규 Quick Wins 항목 추가
3. **선택:** 기존 AX 컨설팅 프로젝트 페이지에 관련 인사이트 코멘트 추가

## 오류 처리

Notion MCP 연결 실패 시:
1. `_workspace/04_notion_pending.md`에 동기화 예정 내용 저장
2. 파일 상단에 `<!-- STATUS: PENDING - Notion 연결 실패, 수동 업로드 필요 -->` 표시
3. 오케스트레이터에 "Notion 동기화 실패" 보고 — 나머지 작업에 영향 없음

## 동기화 로그 형식

```markdown
# Notion 동기화 로그 — {날짜}

## 성공
- [x] 학습 일지 레코드 추가 (Page ID: {id})
- [x] Quick Wins {N}개 추가

## 실패
- [ ] {항목}: {오류 이유}

## 다음 세션 수동 업로드 필요 항목
- {항목 목록}
```
