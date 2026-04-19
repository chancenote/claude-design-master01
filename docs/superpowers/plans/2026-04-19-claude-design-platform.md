# Claude Design 마스터 학습 플랫폼 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 3개의 실제 AX 컨설팅 프로젝트를 선형 스텝으로 완성하며 Claude Design 6개 기능을 마스터하는 단일 파일 SPA 학습 플랫폼 구축

**Architecture:** `index.html`(셸) + `style.css`(디자인 시스템) + `app.js`(데이터·상태·렌더러) 3파일 구조. 외부 의존성 없이 브라우저에서 직접 열리며, localStorage로 진행 상태를 영속 저장한다.

**Tech Stack:** 바닐라 JS (ES2020), CSS Custom Properties, Google Fonts (Noto Sans KR), localStorage

---

## 파일 구조

| 파일 | 역할 |
|------|------|
| `site/index.html` | 앱 셸 — `<div id="app">` + 스크립트/스타일 링크 |
| `site/style.css` | 디자인 토큰, 컴포넌트(카드·배지·버튼·타임라인), 반응형 |
| `site/app.js` | STATE(localStorage 읽기/쓰기) + DATA(프로젝트·스텝 콘텐츠 15개) + ROUTER + VIEWS(renderHome·renderProject·renderStep) + UTILS |

---

## Task 1: index.html 셸 + style.css 디자인 시스템

**Files:**
- Overwrite: `site/index.html`
- Overwrite: `site/style.css`

- [ ] **Step 1: index.html 작성** — 앱 마운트 포인트만 포함하는 최소 셸

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Claude Design 마스터 — nextcw.com</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div id="app"></div>
  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 2: style.css 디자인 토큰 작성**

```css
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&display=swap');

:root {
  --bg:          #07090f;
  --bg-card:     #0f1623;
  --bg-elevated: #151f2e;
  --bg-hover:    #1a2540;
  --accent:      #6366f1;
  --accent-dim:  #312e81;
  --accent-glow: rgba(99,102,241,0.15);
  --teal:        #14b8a6;
  --teal-dim:    rgba(20,184,166,0.15);
  --amber:       #f59e0b;
  --amber-dim:   rgba(245,158,11,0.15);
  --success:     #10b981;
  --text:        #f0f4ff;
  --text-2:      #8896b3;
  --text-3:      #4a5568;
  --border:      #1e2d42;
  --border-2:    #263347;
  --radius:      14px;
  --radius-sm:   8px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Noto Sans KR', -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  line-height: 1.6;
}
```

- [ ] **Step 3: style.css — 헤더·레이아웃·홈뷰 컴포넌트 작성**

```css
/* ── App Header ─────────────────────────────────────────── */
.app-header {
  position: sticky; top: 0; z-index: 50;
  background: rgba(7,9,15,0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  padding: 0 32px;
  height: 60px;
  display: flex; align-items: center; justify-content: space-between;
}
.header-logo {
  display: flex; align-items: center; gap: 10px;
  font-size: 14px; font-weight: 700; color: var(--text);
  cursor: pointer;
}
.header-logo-badge {
  background: linear-gradient(135deg, var(--accent), #8b5cf6);
  padding: 3px 10px; border-radius: 20px;
  font-size: 10px; font-weight: 700; letter-spacing: 0.5px;
}
.header-progress {
  display: flex; align-items: center; gap: 12px;
}
.header-prog-label { font-size: 12px; color: var(--text-2); }
.header-prog-bar {
  width: 140px; height: 5px;
  background: var(--border-2); border-radius: 3px; overflow: hidden;
}
.header-prog-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #8b5cf6);
  border-radius: 3px;
  transition: width 0.5s ease;
}
.header-prog-text { font-size: 12px; color: var(--text-2); }
.header-breadcrumb {
  font-size: 12px; color: var(--text-3);
  display: flex; align-items: center; gap: 6px;
}
.header-breadcrumb .bc-link {
  color: var(--text-2); cursor: pointer;
}
.header-breadcrumb .bc-link:hover { color: var(--accent); }
.header-breadcrumb .bc-sep { color: var(--text-3); }

/* ── Main ───────────────────────────────────────────────── */
.main { max-width: 960px; margin: 0 auto; padding: 48px 24px 80px; }

/* ── Home View ───────────────────────────────────────────── */
.home-hero { margin-bottom: 48px; }
.home-hero h1 {
  font-size: 36px; font-weight: 900; line-height: 1.2;
  background: linear-gradient(135deg, var(--text) 0%, #818cf8 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  margin-bottom: 12px;
}
.home-hero p { font-size: 16px; color: var(--text-2); max-width: 520px; }

.resume-banner {
  background: var(--accent-glow);
  border: 1px solid rgba(99,102,241,0.25);
  border-radius: var(--radius); padding: 20px 24px;
  display: flex; align-items: center; justify-content: space-between;
  gap: 16px; margin-bottom: 40px; cursor: pointer;
  transition: border-color 0.2s;
}
.resume-banner:hover { border-color: var(--accent); }
.resume-label { font-size: 11px; color: var(--accent); font-weight: 700;
  text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
.resume-title { font-size: 15px; font-weight: 700; color: var(--text); }
.resume-sub { font-size: 12px; color: var(--text-2); margin-top: 2px; }
.resume-btn {
  background: var(--accent); color: white;
  padding: 10px 20px; border-radius: 8px;
  font-size: 13px; font-weight: 700; border: none;
  cursor: pointer; white-space: nowrap; flex-shrink: 0;
}

.projects-grid {
  display: grid; grid-template-columns: repeat(3,1fr); gap: 20px;
}

.proj-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius); padding: 24px;
  cursor: pointer; transition: all 0.2s ease;
  display: flex; flex-direction: column; gap: 0;
}
.proj-card:hover { border-color: var(--border-2); transform: translateY(-2px); }
.proj-card.p-active { border-color: var(--accent); }
.proj-card.p-done { border-color: rgba(16,185,129,0.4); }
.proj-card.p-locked { opacity: 0.45; cursor: not-allowed; }
.proj-card.p-locked:hover { transform: none; }

.proj-num { font-size: 10px; font-weight: 700; color: var(--text-3);
  text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; }
.proj-feature-badge {
  display: inline-block; padding: 3px 10px; border-radius: 20px;
  font-size: 10px; font-weight: 700; margin-bottom: 14px;
}
.fb-purple { background: rgba(99,102,241,0.15); color: #818cf8; }
.fb-teal   { background: rgba(20,184,166,0.15); color: #2dd4bf; }
.fb-amber  { background: rgba(245,158,11,0.15);  color: #fbbf24; }

.proj-title { font-size: 17px; font-weight: 700; color: var(--text);
  line-height: 1.3; margin-bottom: 10px; }
.proj-desc { font-size: 12px; color: var(--text-2); line-height: 1.7;
  flex: 1; margin-bottom: 16px; }

.proj-progress { margin-bottom: 16px; }
.proj-dots { display: flex; gap: 5px; margin-bottom: 6px; }
.p-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--border-2); }
.p-dot.done { background: var(--success); }
.p-dot.active { background: var(--accent); }
.proj-progress-label { font-size: 11px; color: var(--text-3); }

.proj-cta {
  width: 100%; padding: 10px; border-radius: var(--radius-sm);
  font-size: 12px; font-weight: 700; border: none; cursor: pointer;
  transition: all 0.15s;
}
.cta-start    { background: var(--accent); color: white; }
.cta-continue { background: var(--accent-glow); color: #818cf8; border: 1px solid rgba(99,102,241,0.3); }
.cta-done     { background: rgba(16,185,129,0.1); color: var(--success); border: 1px solid rgba(16,185,129,0.2); }
.cta-locked   { background: var(--bg-elevated); color: var(--text-3); cursor: not-allowed; }

/* ── Project Detail View ────────────────────────────────── */
.proj-hero-card {
  background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card));
  border: 1px solid var(--border-2);
  border-radius: var(--radius); padding: 32px; margin-bottom: 32px;
}
.proj-hero-tag {
  font-size: 11px; font-weight: 700; text-transform: uppercase;
  letter-spacing: 1.5px; margin-bottom: 10px;
}
.proj-hero-title { font-size: 26px; font-weight: 900; margin-bottom: 10px; }
.proj-hero-desc { font-size: 14px; color: var(--text-2); line-height: 1.8; }

.steps-timeline { display: flex; flex-direction: column; gap: 0; }
.step-item {
  display: flex; gap: 20px; align-items: flex-start;
  padding: 20px 20px 20px 0;
  border-bottom: 1px solid var(--border);
  cursor: pointer; transition: background 0.15s;
  border-radius: var(--radius-sm);
}
.step-item:last-child { border-bottom: none; }
.step-item:hover:not(.s-locked) { background: var(--bg-elevated); padding-left: 12px; }
.step-item.s-locked { cursor: not-allowed; opacity: 0.4; }

.step-num-wrap {
  display: flex; flex-direction: column; align-items: center; gap: 0; flex-shrink: 0;
}
.step-circle {
  width: 36px; height: 36px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; flex-shrink: 0;
}
.sc-done   { background: var(--success); color: white; }
.sc-active { background: var(--accent);  color: white; }
.sc-locked { background: var(--border-2); color: var(--text-3); }

.step-info { flex: 1; }
.step-title { font-size: 15px; font-weight: 700; color: var(--text); margin-bottom: 4px; }
.step-item.s-locked .step-title { color: var(--text-3); }
.step-desc { font-size: 12px; color: var(--text-2); }
.step-status-badge {
  display: inline-block; margin-top: 8px;
  padding: 3px 10px; border-radius: 20px; font-size: 10px; font-weight: 700;
}
.ssb-done   { background: rgba(16,185,129,0.1); color: var(--success); }
.ssb-active { background: var(--accent-glow); color: #818cf8; }
.ssb-locked { background: var(--bg-elevated); color: var(--text-3); }

/* ── Step View ──────────────────────────────────────────── */
.step-view-header {
  border-left: 4px solid var(--accent);
  padding: 20px 20px 20px 24px;
  background: var(--bg-card); border-radius: var(--radius);
  margin-bottom: 24px;
}
.svh-eyebrow { font-size: 11px; color: var(--accent); font-weight: 700;
  text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 6px; }
.svh-title { font-size: 22px; font-weight: 900; margin-bottom: 6px; }
.svh-desc { font-size: 13px; color: var(--text-2); }

.content-block {
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 22px; margin-bottom: 16px;
}
.cb-header {
  display: flex; align-items: center; gap: 8px;
  font-size: 11px; font-weight: 700; text-transform: uppercase;
  letter-spacing: 1px; margin-bottom: 14px;
}
.cb-icon { font-size: 16px; }
.cb-concept { color: #818cf8; }
.cb-goal    { color: #2dd4bf; }
.cb-guide   { color: #fbbf24; }
.cb-prompt  { color: #f472b6; }

.cb-body { font-size: 14px; color: var(--text-2); line-height: 1.85; }
.cb-body strong { color: var(--text); }
.cb-body code {
  background: var(--bg-elevated); padding: 1px 6px;
  border-radius: 4px; font-size: 12px; color: #a5b4fc;
}

.goal-list { list-style: none; }
.goal-list li {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 8px 0; border-bottom: 1px solid var(--border);
  font-size: 14px; color: var(--text-2);
}
.goal-list li:last-child { border-bottom: none; }
.goal-list li::before {
  content: '→'; color: var(--accent); font-weight: 700; flex-shrink: 0;
}

.guide-list { list-style: none; counter-reset: guide; }
.guide-list li {
  counter-increment: guide;
  display: flex; align-items: flex-start; gap: 12px;
  padding: 10px 0; border-bottom: 1px solid var(--border);
  font-size: 13px; color: var(--text-2);
}
.guide-list li:last-child { border-bottom: none; }
.guide-list li::before {
  content: counter(guide);
  background: var(--bg-elevated); color: var(--accent);
  width: 24px; height: 24px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700; flex-shrink: 0; margin-top: 1px;
}

.prompt-block {
  background: var(--bg);
  border: 1px solid var(--border-2);
  border-left: 3px solid #f472b6;
  border-radius: var(--radius-sm);
  padding: 16px 18px;
  position: relative;
}
.prompt-text {
  font-family: 'SF Mono', 'Fira Code', monospace;
  font-size: 12px; color: #c4b5fd; line-height: 1.8;
  white-space: pre-wrap; word-break: break-word;
}
.prompt-copy-btn {
  margin-top: 12px;
  background: rgba(244,114,182,0.1); color: #f472b6;
  border: 1px solid rgba(244,114,182,0.2);
  border-radius: 6px; padding: 6px 14px;
  font-size: 11px; font-weight: 700; cursor: pointer;
  transition: all 0.15s;
}
.prompt-copy-btn:hover { background: rgba(244,114,182,0.2); }
.prompt-copy-btn.copied { background: rgba(16,185,129,0.1); color: var(--success); border-color: rgba(16,185,129,0.2); }

.step-footer {
  display: flex; justify-content: space-between; align-items: center;
  padding: 20px 0; margin-top: 8px;
}
.btn-prev {
  background: none; border: 1px solid var(--border-2);
  color: var(--text-2); padding: 10px 20px;
  border-radius: var(--radius-sm); font-size: 13px; cursor: pointer;
  transition: all 0.15s;
}
.btn-prev:hover { border-color: var(--border); color: var(--text); }
.btn-complete {
  background: var(--success); color: white;
  padding: 12px 28px; border-radius: var(--radius-sm);
  font-size: 13px; font-weight: 700; border: none; cursor: pointer;
  transition: all 0.15s;
}
.btn-complete:hover { filter: brightness(1.1); }
.btn-complete.already-done {
  background: var(--bg-elevated); color: var(--success);
  border: 1px solid rgba(16,185,129,0.3);
}
.btn-complete.already-done:hover { background: rgba(16,185,129,0.1); }

/* ── Responsive ─────────────────────────────────────────── */
@media (max-width: 768px) {
  .main { padding: 24px 16px 60px; }
  .projects-grid { grid-template-columns: 1fr; }
  .app-header { padding: 0 16px; }
  .home-hero h1 { font-size: 26px; }
  .header-progress { display: none; }
  .resume-banner { flex-direction: column; align-items: flex-start; }
}

/* ── Scrollbar ───────────────────────────────────────────── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--border-2); border-radius: 3px; }
```

- [ ] **Step 4: 브라우저에서 index.html 열어 빈 화면(흰 배경 없음, 어두운 배경) 확인**

```bash
open /Users/chance/Documents/Claude/Harness/claude-design-master/site/index.html
```

Expected: 검은 배경 빈 페이지 (app div가 비어있으므로)

---

## Task 2: app.js — 상태 관리 + 라우터

**Files:**
- Overwrite: `site/app.js`

- [ ] **Step 1: STATE 모듈 작성** — app.js 파일 시작부에 상태 관리 코드 작성

```js
// ─── STATE ─────────────────────────────────────────────────────────────────
const STORAGE_KEY = 'cdm_v2_state';

function getState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completed: [], lastVisited: null };
  } catch {
    return { completed: [], lastVisited: null };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function isStepCompleted(stepId) {
  return getState().completed.includes(stepId);
}

function completeStep(stepId) {
  const state = getState();
  if (!state.completed.includes(stepId)) {
    state.completed.push(stepId);
  }
  state.lastVisited = stepId;
  saveState(state);
}

function setLastVisited(stepId) {
  const state = getState();
  state.lastVisited = stepId;
  saveState(state);
}

function isProjectUnlocked(projectIdx) {
  if (projectIdx === 0) return true;
  const prevProject = PROJECTS[projectIdx - 1];
  return prevProject.steps.every(s => isStepCompleted(s.id));
}

function isStepUnlocked(projectIdx, stepIdx) {
  if (!isProjectUnlocked(projectIdx)) return false;
  if (stepIdx === 0) return true;
  const prevStep = PROJECTS[projectIdx].steps[stepIdx - 1];
  return isStepCompleted(prevStep.id);
}

function getTotalProgress() {
  const state = getState();
  const total = PROJECTS.reduce((acc, p) => acc + p.steps.length, 0);
  const done = state.completed.length;
  return { done, total, pct: Math.round((done / total) * 100) };
}
```

- [ ] **Step 2: ROUTER 모듈 작성** — 상태 코드 아래에 추가

```js
// ─── ROUTER ────────────────────────────────────────────────────────────────
let currentView = { name: 'home', projectIdx: null, stepIdx: null };

function navigate(view, projectIdx = null, stepIdx = null) {
  currentView = { name: view, projectIdx, stepIdx };
  if (view === 'step' && stepIdx !== null && projectIdx !== null) {
    setLastVisited(PROJECTS[projectIdx].steps[stepIdx].id);
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
  const app = document.getElementById('app');
  const { done, total, pct } = getTotalProgress();

  let headerHtml = renderHeader(pct, done, total);
  let bodyHtml = '';

  if (currentView.name === 'home') {
    bodyHtml = renderHome();
  } else if (currentView.name === 'project') {
    bodyHtml = renderProject(currentView.projectIdx);
  } else if (currentView.name === 'step') {
    bodyHtml = renderStep(currentView.projectIdx, currentView.stepIdx);
  }

  app.innerHTML = headerHtml + `<main class="main">${bodyHtml}</main>`;
  attachEventListeners();
}
```

---

## Task 3: app.js — 프로젝트 데이터 (15개 스텝 전체 콘텐츠)

**Files:**
- Modify: `site/app.js` (ROUTER 코드 위에 DATA 섹션 삽입)

- [ ] **Step 1: PROJECTS 데이터 상수 작성** — 파일 맨 위에 삽입

```js
// ─── DATA ──────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 'p1',
    title: '정부 AI 도입 제안서',
    feature: 'Claude Artifacts',
    featureClass: 'fb-purple',
    heroTagColor: '#818cf8',
    desc: '인터랙티브 차트와 비교 데이터로 장관·국장을 설득하는 웹 보고서를 처음부터 완성합니다.',
    steps: [
      {
        id: 'p1-s1',
        title: '브리핑 & 완성본 미리보기',
        desc: 'Claude Artifacts 개요와 이번 프로젝트 완성본을 역분해합니다',
        concept: 'Claude Artifacts는 Claude.ai나 Claude Code에서 생성하는 <strong>즉시 렌더링되는 독립 실행 결과물</strong>입니다. HTML·SVG·React·Mermaid를 지원하며, 생성된 결과를 바로 브라우저에서 보고 수정할 수 있습니다. 텍스트 보고서와 달리 클릭·필터·애니메이션이 가능해 의사결정자가 데이터를 스스로 탐색할 수 있습니다.',
        goals: ['완성된 AI 도입 제안서 샘플 구조 파악', 'Artifacts로 만들 3개 시각화 요소 목록 작성', '이번 프로젝트에서 배울 기능 범위 확인'],
        guide: ['Claude.ai를 열고 대화창에 "AI 도입 제안서 샘플을 HTML로 만들어줘"라고 입력합니다', '생성된 Artifact를 확인하고, 어떤 섹션으로 구성되었는지 분석합니다', '특히 데이터 시각화 부분을 클릭해보며 인터랙티브 기능을 체험합니다', '분석한 구조를 Notion이나 메모장에 정리해두세요'],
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
        concept: '좋은 정책 보고서는 <strong>독자의 질문 순서</strong>를 따릅니다. 장관/국장은 먼저 "왜 해야 하나?"를 묻고, 그 다음 "얼마나 효과가 있나?", 마지막으로 "어떻게 할 것인가?"를 봅니다. 이 순서대로 섹션을 배치하면 설득력이 극대화됩니다.',
        goals: ['독자 페르소나 1개 작성 (장관 또는 국장)', '보고서 5개 섹션 제목과 핵심 메시지 정의', '각 섹션에 들어갈 데이터/시각화 목록 확정'],
        guide: ['Claude에게 "행정안전부 AI 도입 제안서의 주 독자는 국장급 공무원이야. 이 독자가 가장 궁금해할 질문 5가지를 순서대로 나열해줘"라고 물어봅니다', '나온 질문들을 섹션 제목으로 변환합니다 (예: "왜 지금인가?" → "AI 도입 적기 분석")', '각 섹션에 필요한 데이터·차트·숫자를 목록으로 작성합니다', '최종 구조를 Claude에게 검토받고 빠진 부분을 보완합니다'],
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
        concept: 'Claude Artifacts의 핵심 가치는 <strong>즉각적인 피드백 루프</strong>입니다. "이 색을 바꿔줘", "툴팁을 추가해줘", "모바일에서 잘 보이게 해줘" 같은 자연어 피드백으로 결과물을 실시간으로 개선할 수 있습니다. 처음부터 완벽하게 만들려 하지 말고, 빠르게 초안을 만든 후 반복 개선하는 방식이 핵심입니다.',
        goals: ['부처별 AI 도입률 비교 막대 차트 완성', 'AI 예산 배분 파이/도넛 차트 완성', '도입 단계별 타임라인 차트 완성'],
        guide: ['아래 프롬프트로 막대 차트를 먼저 생성합니다', '색상이나 레이블이 마음에 안 들면 "파란색 계열로 바꿔줘" 등 자연어로 수정합니다', '"클릭하면 세부 현황이 나오도록 해줘" 같이 인터랙션을 추가합니다', '완성된 코드를 <code>site/artifacts/p1-chart.html</code>로 저장합니다', '같은 방식으로 파이 차트와 타임라인도 만듭니다'],
        prompt: `다음 데이터로 인터랙티브 막대 차트를 HTML Artifact로 만들어줘.

데이터 (부처별 AI 도입률):
- 행정안전부: 78%
- 과학기술정보통신부: 65%
- 교육부: 42%
- 보건복지부: 28%
- 국토교통부: 15%

요구사항:
- 각 막대 클릭 시 세부 현황 툴팁
- 상태별 색상 (70%+: 초록, 40-70%: 파랑, 40%미만: 회색)
- 다크 테마, 한국어 레이블
- 부드러운 로드 애니메이션`
      },
      {
        id: 'p1-s4',
        title: 'Claude Code로 레이아웃 완성',
        desc: '만든 차트들을 하나의 완성된 HTML 보고서로 조립합니다',
        concept: 'Claude Code의 Web Builder는 <strong>파일을 직접 생성·수정</strong>합니다. 단순한 코드 제안이 아니라 프로젝트 디렉토리에 파일을 쓰고, 로컬 서버를 실행해 결과를 브라우저에서 확인할 수 있습니다. Artifact로 만든 개별 컴포넌트를 하나의 보고서로 통합하는 것이 이번 스텝의 목표입니다.',
        goals: ['완성된 AI 도입 제안서 HTML 파일 1개 완성', '앞서 만든 3개 차트가 보고서 안에 통합됨', '인쇄 가능한 PDF 출력 스타일 적용'],
        guide: ['Claude Code에서 이 프로젝트 디렉토리를 열고 시작합니다', '아래 프롬프트로 보고서 레이아웃을 먼저 생성합니다', '생성된 파일에 앞서 만든 차트 코드를 삽입합니다', '"인쇄 버튼을 추가하고 PDF로 출력해도 깔끔하게 보이도록 해줘"라고 추가 요청합니다'],
        prompt: `site/artifacts/ 폴더에 정부 AI 도입 제안서 보고서를 만들어줘.
파일명: report-ai-adoption.html

섹션 구성:
1. 표지 (부처명, 보고서 제목, 날짜)
2. 요약 (핵심 수치 3개 카드)
3. 현황 분석 (차트 삽입 영역)
4. 기대 효과 (도입 전/후 비교)
5. 추진 계획 (타임라인)
6. 예산 개요

요구사항:
- 다크 테마 전문 보고서 스타일
- Noto Sans KR 폰트
- 인쇄 시 깔끔한 @media print 스타일
- 각 섹션에 차트 삽입 주석 표시`
      },
      {
        id: 'p1-s5',
        title: '완성 & 회고',
        desc: '최종 결과물을 검토하고, Artifacts 학습을 정리한 후 Notion에 기록합니다',
        concept: '<strong>메타 학습</strong>은 "무엇을 만들었나"가 아니라 "무엇을 배웠나"를 묻습니다. 이번 프로젝트에서 가장 시간을 절약해준 Artifacts 기능은 무엇인지, 반복 피드백에서 어떤 패턴이 효과적이었는지를 정리하면 다음 프로젝트에서 더 빠르게 활용할 수 있습니다.',
        goals: ['완성된 보고서 최종 확인 (브라우저에서 열기)', 'Artifacts 학습 3가지 핵심 인사이트 정리', 'Notion 학습 일지 업데이트', '다음 프로젝트(교육 랜딩페이지) 미리보기'],
        guide: ['site/artifacts/report-ai-adoption.html을 브라우저에서 열어 최종 확인합니다', '아래 회고 프롬프트로 학습 정리를 Claude와 함께 합니다', 'Notion에 오늘 날짜로 학습 일지 레코드를 추가합니다', '"claude-design-master" 스킬을 실행해 Notion 자동 동기화를 진행합니다'],
        prompt: `이번 프로젝트(정부 AI 도입 제안서)에서 Claude Artifacts를 사용한 경험을 바탕으로:

1. 가장 효과적이었던 프롬프트 패턴 3가지
2. 처음엔 어색했지만 익숙해진 워크플로우
3. 다음에 더 잘 활용할 수 있는 방법
4. nextcw.com 컨설팅에 즉시 적용 가능한 Quick Win

간결하게 정리해줘. Notion 학습 일지에 넣을 형식으로.`
      }
    ]
  },
  {
    id: 'p2',
    title: '공무원 AI 교육 랜딩페이지',
    feature: 'Figma MCP · Web Builder',
    featureClass: 'fb-teal',
    heroTagColor: '#2dd4bf',
    desc: 'Figma 디자인을 Claude가 읽고 코드로 변환하는 디자인-코드 통합 워크플로우를 마스터합니다.',
    steps: [
      {
        id: 'p2-s1',
        title: '브리핑 & 사례 분석',
        desc: '랜딩페이지 구조를 이해하고, 레퍼런스 사례를 Claude와 함께 분석합니다',
        concept: '교육 랜딩페이지의 목표는 <strong>신청 전환율</strong>입니다. 공무원 독자를 대상으로 한 교육 사이트는 신뢰감(공신력)과 명확성(간결한 혜택 설명)이 가장 중요합니다. Figma MCP를 사용하면 디자인 시안을 Claude에게 공유하는 것만으로 코드 생성이 시작됩니다.',
        goals: ['랜딩페이지 필수 섹션 목록 작성 (히어로·커리큘럼·신청폼 등)', '레퍼런스 사이트 2개 분석 (구조, 색상, 폰트)', 'Figma MCP 연결 확인'],
        guide: ['마음에 드는 교육 사이트 스크린샷을 찍어두세요', '아래 분석 프롬프트로 Claude와 구조를 분석합니다', 'Claude Code에서 Figma MCP가 연결되어 있는지 확인합니다 (사이드바에 Figma MCP 항목 확인)', 'Figma가 없다면 스크린샷 기반으로 진행합니다'],
        prompt: `공무원 AI 역량 교육 과정을 위한 랜딩페이지를 만들 예정이야.

대상: 지방정부 행정직 공무원 (30-50대, IT 비전문가)
목표: 교육 신청 전환율 극대화

이 랜딩페이지에 필요한:
1. 필수 섹션 목록과 순서 (이유 포함)
2. 신뢰감을 높이는 디자인 요소 5가지
3. 전환율 높이는 CTA 문구 3가지 후보

공무원 대상 정부 사이트 레퍼런스 기반으로 제안해줘.`
      },
      {
        id: 'p2-s2',
        title: 'Figma MCP로 디자인 읽기',
        desc: 'Figma URL 하나로 Claude가 디자인을 분석하고 코드를 생성하는 과정을 체험합니다',
        concept: 'Figma MCP의 <strong>get_design_context</strong>는 Figma 파일의 레이아웃·색상·타이포·간격을 Claude가 직접 읽습니다. 이를 통해 "이 디자인을 HTML로 만들어줘"라는 지시만으로 디자인 시스템을 자동 추출합니다. Figma가 없다면 스크린샷을 이미지로 공유해도 동일하게 작동합니다.',
        goals: ['Figma URL 또는 스크린샷으로 디자인 분석 완료', '색상 팔레트 5개 이상 추출', '폰트·간격 시스템 파악', 'CSS 변수 파일 초안 작성'],
        guide: ['Figma 디자인이 있다면: Figma 파일을 열고 URL을 복사합니다', 'Claude Code에서 Figma URL을 붙여넣고 아래 프롬프트를 실행합니다', 'Figma가 없다면: 마음에 드는 교육 사이트 스크린샷을 Claude에게 첨부합니다', '추출된 색상·폰트 정보를 CSS 변수 파일로 저장합니다'],
        prompt: `[Figma URL 또는 스크린샷 첨부]

이 디자인을 분석해서:
1. 주요 색상 팔레트 (hex 코드 포함)
2. 폰트 시스템 (크기, 굵기, 줄간격)
3. 간격 시스템 (패딩, 마진 패턴)
4. 주요 컴포넌트 목록

분석 결과를 CSS 변수 선언부로 변환해줘.
공무원 대상 교육 사이트에 어울리게 조정이 필요하면 제안도 해줘.`
      },
      {
        id: 'p2-s3',
        title: '컴포넌트 빌드',
        desc: '히어로 섹션, 커리큘럼 카드, 신청 폼을 Claude Code로 차례로 만듭니다',
        concept: 'Claude Code의 Web Builder는 <strong>컴포넌트 단위</strong>로 작업합니다. 전체 페이지를 한 번에 만들기보다 히어로→커리큘럼→폼 순서로 하나씩 완성하고 조립합니다. 각 컴포넌트가 완성될 때마다 브라우저에서 확인하는 습관이 중요합니다.',
        goals: ['히어로 섹션 완성 (헤드라인, 서브헤드, CTA 버튼)', '커리큘럼 카드 3개 완성 (과정 정보, 일정, 대상)', '신청 폼 완성 (이름, 부서, 이메일, 제출 버튼)'],
        guide: ['새 디렉토리 site/landing/ 를 만들고 시작합니다', '히어로 섹션 프롬프트를 실행해 첫 컴포넌트를 만듭니다', '브라우저에서 확인하고 "글자가 너무 크다", "버튼 색을 바꿔줘" 등으로 수정합니다', '같은 방식으로 커리큘럼 카드, 신청 폼을 순서대로 완성합니다'],
        prompt: `공무원 AI 교육 랜딩페이지의 히어로 섹션을 HTML/CSS로 만들어줘.
파일: site/landing/index.html (새 파일 생성)

히어로 섹션 내용:
- 메인 헤드라인: "공직자를 위한 AI 실무 역량 교육"
- 서브헤드: "행정 업무에 AI를 바로 적용하는 4주 과정"
- 수강 혜택 아이콘 3개: 실무 중심 / 수료증 발급 / 비용 지원
- CTA 버튼: "수강 신청하기" (눈에 띄는 색상)

스타일:
- 신뢰감 있는 공공기관 톤 (딱딱하지 않게)
- 네이비/화이트 계열 컬러
- Noto Sans KR 폰트
- 모바일 반응형`
      },
      {
        id: 'p2-s4',
        title: '인터랙션 & 반응형 완성',
        desc: '스크롤 애니메이션, 폼 유효성 검사, 모바일 최적화로 완성도를 높입니다',
        concept: '인터랙션은 <strong>사용자의 신뢰도</strong>를 높입니다. 부드러운 스크롤 애니메이션, 명확한 폼 피드백, 모바일에서도 잘 보이는 레이아웃은 공무원 사용자에게 "이 기관은 전문적이다"라는 인상을 줍니다. Claude에게 "UX를 개선해줘"보다 "모바일에서 버튼이 너무 작아, 44px 이상으로 해줘"처럼 구체적으로 지시하는 것이 더 효과적입니다.',
        goals: ['섹션 등장 시 fade-in 애니메이션 적용', '신청 폼 유효성 검사 (빈 필드 체크, 이메일 형식)', '모바일(375px) 레이아웃 최종 확인', '페이지 로드 성능 체크'],
        guide: ['아래 프롬프트로 전체 인터랙션을 한 번에 추가합니다', 'Chrome DevTools에서 모바일 시뮬레이터(iPhone SE)로 확인합니다', '폼을 실제로 제출해보며 유효성 검사가 작동하는지 확인합니다', '"Lighthouse 점수를 높이려면 어떻게 해야 해?"라고 Claude에게 물어봅니다'],
        prompt: `site/landing/index.html에 다음 인터랙션을 추가해줘:

1. 스크롤 애니메이션: Intersection Observer로 각 섹션이 뷰포트에 들어올 때 fade-in + 위에서 아래로 슬라이드
2. 폼 유효성: 제출 시 빈 필드와 잘못된 이메일 형식을 빨간 테두리 + 오류 메시지로 표시
3. 모바일 최적화: 햄버거 메뉴, 버튼 최소 44px, 폰트 최소 16px
4. 부드러운 스크롤: nav 링크 클릭 시 해당 섹션으로 smooth scroll

기존 스타일은 최대한 유지하고 JS만 추가해줘.`
      },
      {
        id: 'p2-s5',
        title: '완성 & 회고',
        desc: 'Figma MCP와 Web Builder 워크플로우를 정리하고 재사용 템플릿을 만듭니다',
        concept: '이번 프로젝트의 핵심 가치는 <strong>재사용 가능한 워크플로우</strong>입니다. Figma → Claude MCP → 코드 생성 → 수정 피드백 사이클을 한 번 체험했으면, 다음엔 같은 방식으로 더 빠르게 만들 수 있습니다. 완성된 랜딩페이지를 템플릿으로 저장해두면 다음 교육 과정에 재활용할 수 있습니다.',
        goals: ['site/landing/index.html 최종 완성 확인', 'Figma MCP 워크플로우 정리 문서 작성', '재사용 가능한 컴포넌트 CSS 클래스 목록 정리', 'Notion 업데이트'],
        guide: ['완성된 랜딩페이지를 브라우저에서 전체 스크롤하며 확인합니다', '아래 회고 프롬프트로 학습 내용을 정리합니다', '가장 재사용하기 좋은 CSS 컴포넌트를 별도 파일로 추출합니다', 'Notion에 이번 프로젝트의 Quick Wins를 기록합니다'],
        prompt: `이번 프로젝트(공무원 AI 교육 랜딩페이지)에서 Figma MCP와 Web Builder를 사용한 경험을 정리해줘:

1. Figma MCP로 가장 시간을 절약한 작업
2. Web Builder에서 효과적인 컴포넌트 분리 방법
3. 다음 랜딩페이지 프로젝트에서 바로 재사용할 프롬프트 템플릿
4. nextcw.com 실제 프로젝트에 적용하면 좋을 시나리오 2가지

Notion Quick Wins 형식으로 정리해줘.`
      }
    ]
  },
  {
    id: 'p3',
    title: '정책 브리핑 대시보드',
    feature: '디자인 시스템 · 프로토타이핑',
    featureClass: 'fb-amber',
    heroTagColor: '#fbbf24',
    desc: 'KPI 카드·차트·타임라인이 통합된 실시간 느낌의 정책 대시보드로 Claude Design 마스터리를 완성합니다.',
    steps: [
      {
        id: 'p3-s1',
        title: '브리핑 & 레퍼런스 분석',
        desc: '대시보드 설계 원칙을 이해하고, 정부 대시보드 사례를 분석합니다',
        concept: '좋은 대시보드는 <strong>3초 안에 핵심을 파악</strong>할 수 있어야 합니다. 의사결정권자는 대시보드를 천천히 읽지 않습니다. KPI 카드 → 트렌드 차트 → 세부 데이터 순서로 정보 밀도를 높여가는 계층 구조가 중요합니다. 이 프로젝트에서는 Claude의 디자인 시스템 분석과 비주얼 프로토타이핑 기능을 동시에 활용합니다.',
        goals: ['정책 대시보드에 필요한 위젯 목록 확정 (KPI·차트·지도·타임라인 중)', '색상 시스템 방향 결정 (정부 느낌 vs 현대적 느낌)', '데이터 구조 설계 (어떤 지표를 보여줄지)'],
        guide: ['Claude에게 "정부 AI 정책 현황 대시보드의 핵심 KPI 5가지를 제안해줘"라고 물어봅니다', '마음에 드는 대시보드 스크린샷을 찾아 Claude와 구조를 분석합니다', '보여줄 데이터와 위젯 종류를 확정하고 메모합니다', '아래 프롬프트로 전체 계획을 시각적으로 정리합니다'],
        prompt: `정책 결정권자(국장~장관급)를 위한 AI 정책 현황 대시보드를 설계하려고 해.

다음을 제안해줘:
1. 대시보드에 반드시 포함할 KPI 위젯 5가지 (지표명, 단위, 시각화 방식)
2. 상단/중단/하단 레이아웃 구성안
3. 색상 전략 (신뢰감 + 현대적 느낌 균형)
4. "3초 안에 핵심 파악" 원칙에 맞는 정보 계층 구조

실제 공공데이터 포털에서 가져올 수 있는 지표로 구성해줘.`
      },
      {
        id: 'p3-s2',
        title: '디자인 시스템 구축',
        desc: 'Claude로 대시보드 전용 디자인 시스템(토큰·컴포넌트)을 정의합니다',
        concept: '디자인 시스템은 <strong>일관성의 원천</strong>입니다. 색상 토큰, 간격 단위, 컴포넌트 스타일을 한 번 정의하면, 이후 모든 위젯을 같은 규칙으로 만들 수 있습니다. Claude의 디자인 시스템 분석 기능은 "이 CSS 파일의 패턴을 파악하고 새 컴포넌트를 같은 방식으로 만들어줘"라는 방식으로 일관성을 보장합니다.',
        goals: ['CSS 디자인 토큰 파일 완성 (색상·간격·그림자·반경)', 'KPI 카드 베이스 컴포넌트 1개 완성', '재사용 가능한 차트 컨테이너 스타일 완성'],
        guide: ['site/dashboard/ 디렉토리를 만들고 tokens.css 파일을 먼저 작성합니다', '아래 프롬프트로 토큰 시스템을 Claude와 함께 정의합니다', '정의한 토큰을 사용해 KPI 카드 컴포넌트를 만들어봅니다', '"이 KPI 카드 스타일을 기반으로 차트 카드도 동일한 패턴으로 만들어줘"라고 확장합니다'],
        prompt: `정책 AI 대시보드용 디자인 토큰 시스템을 CSS 파일로 만들어줘.
파일: site/dashboard/tokens.css

포함할 토큰:
- 색상: 배경(3단계), 텍스트(3단계), 강조색(파랑 계열), 상태색(성공/경고/위험)
- 간격: 4px 기반 단계 시스템 (4, 8, 12, 16, 24, 32, 48, 64)
- 그림자: 카드용 2단계
- 반경: 소/중/대 3단계
- 트랜지션: 기본 duration/easing

그리고 이 토큰을 사용해 KPI 카드 컴포넌트 HTML+CSS 예시도 만들어줘.`
      },
      {
        id: 'p3-s3',
        title: '위젯 빌드',
        desc: 'KPI 카드, 라인 차트, 도넛 차트, 타임라인 4개 위젯을 완성합니다',
        concept: '비주얼 프로토타이핑의 핵심은 <strong>빠른 반복</strong>입니다. 30분 안에 클릭 가능한 프로토타입을 만들고, 실제 의사결정권자에게 보여주고, 피드백을 받아 수정하는 사이클이 가능합니다. "오전에 아이디어가 생기면 오후 미팅에서 시연"이 실현됩니다.',
        goals: ['KPI 카드 4개 완성 (숫자, 트렌드 화살표, 증감률)', '라인 차트 완성 (월별 AI 도입 기관 수 추이)', '도넛 차트 완성 (부처별 예산 배분)', '타임라인 위젯 완성 (정책 추진 단계)'],
        guide: ['KPI 카드부터 시작합니다. 아래 프롬프트를 실행합니다', '브라우저에서 확인하고 디자인 시스템 토큰이 일관되게 적용되었는지 확인합니다', '"이 스타일을 유지하면서 라인 차트 위젯도 만들어줘"라고 확장합니다', '4개 위젯이 모두 완성되면 각각 독립 파일로 저장합니다'],
        prompt: `site/dashboard/widgets.html에 다음 4개 대시보드 위젯을 만들어줘.
tokens.css의 토큰 시스템을 반드시 사용할 것.

1. KPI 카드 (4개 나란히)
   - AI 도입 기관: 247개 (+23 ↑)
   - 교육 수료 인원: 12,450명 (+1,200 ↑)
   - 정책 이행률: 78.3% (+5.2%p ↑)
   - 예산 집행률: 64.8% (목표: 70%)

2. 월별 AI 도입 기관 수 라인 차트 (12개월)

3. 부처별 예산 배분 도넛 차트

4. 2024-2026 정책 추진 타임라인 (완료/진행/예정 상태 구분)

데이터는 현실적인 샘플로 채워줘.`
      },
      {
        id: 'p3-s4',
        title: '대시보드 통합 완성',
        desc: '모든 위젯을 하나의 대시보드로 조립하고 인터랙션을 추가합니다',
        concept: '통합 단계는 <strong>공간 설계</strong>가 핵심입니다. 개별 위젯이 아무리 잘 만들어졌어도, 배치가 어색하면 전체 대시보드의 가독성이 떨어집니다. CSS Grid로 반응형 레이아웃을 설계하고, 필터 기능을 추가해 의사결정권자가 원하는 데이터만 볼 수 있게 합니다.',
        goals: ['site/dashboard/index.html 완성 (모든 위젯 통합)', '상단 네비게이션 + 날짜 필터 완성', 'CSS Grid 기반 반응형 레이아웃', '다크/라이트 모드 전환 버튼'],
        guide: ['site/dashboard/index.html을 새로 만들고 위젯들을 조립합니다', '아래 프롬프트로 전체 레이아웃을 설계합니다', '"필터 기능을 추가해줘. 부처별로 필터링이 가능하게"라고 인터랙션을 추가합니다', '모바일에서도 스택 레이아웃으로 잘 보이는지 확인합니다'],
        prompt: `site/dashboard/index.html에 완성된 AI 정책 대시보드를 만들어줘.
widgets.html의 4개 위젯을 통합하고 다음을 추가해줘:

레이아웃:
- 상단: 로고 + 대시보드 제목 + 날짜 필터 (오늘/이번달/올해)
- 메인: KPI 카드 4개 (전체 너비)
- 중단: 라인차트 (2/3) + 도넛차트 (1/3)
- 하단: 타임라인 (전체 너비)

추가 기능:
- 부처 선택 드롭다운 필터
- 다크/라이트 모드 토글
- "PDF 내보내기" 버튼 (window.print 사용)

CSS Grid 반응형 (데스크탑/태블릿/모바일 3단계)`
      },
      {
        id: 'p3-s5',
        title: '마스터리 완성 & 전체 회고',
        desc: '3개 프로젝트를 완성한 Claude Design 마스터로서 전체 학습을 정리합니다',
        concept: '이제 당신은 Claude Artifacts, Figma MCP, Web Builder, 디자인 시스템, 비주얼 프로토타이핑을 실제 프로젝트로 마스터했습니다. <strong>다음 단계</strong>는 이 기술들을 nextcw.com의 실제 클라이언트 프로젝트에 적용하는 것입니다. 오늘 배운 것을 내일 클라이언트 미팅에서 바로 사용해보세요.',
        goals: ['site/dashboard/index.html 최종 완성 확인', '3개 프로젝트 통합 회고 문서 작성', 'nextcw.com 즉시 적용 액션 플랜 3개 작성', '전체 Notion 학습 DB 업데이트'],
        guide: ['대시보드를 브라우저에서 열어 모든 인터랙션을 테스트합니다', 'PDF 내보내기 버튼을 눌러 출력 품질을 확인합니다', '아래 전체 회고 프롬프트를 실행합니다', '"claude-design-master 전체 학습 완료, Notion 전체 동기화해줘"라고 하네스를 실행합니다'],
        prompt: `3개 프로젝트(AI 도입 제안서, 교육 랜딩페이지, 정책 브리핑 대시보드)를 모두 완성했어.

다음을 정리해줘:

1. 마스터한 Claude Design 기능 목록과 각각의 핵심 활용법
2. nextcw.com AX 컨설팅에서 다음 달 바로 사용할 수 있는 구체적 시나리오 3개
3. 더 깊이 탐구하고 싶은 기능과 학습 방향
4. 이 학습 경험을 팀/클라이언트와 공유하는 방법

Notion 마스터리 완성 기록 형식으로 작성해줘.`
      }
    ]
  }
];
```

---

## Task 4: app.js — 헤더·홈·프로젝트 뷰 렌더러

**Files:**
- Modify: `site/app.js` (DATA 아래에 VIEWS 섹션 추가)

- [ ] **Step 1: renderHeader 함수 작성**

```js
// ─── VIEWS ─────────────────────────────────────────────────────────────────
function renderHeader(pct, done, total) {
  const isHome = currentView.name === 'home';
  const progressSection = `
    <div class="header-progress">
      <span class="header-prog-label">${done}/${total} 완료</span>
      <div class="header-prog-bar">
        <div class="header-prog-fill" style="width:${pct}%"></div>
      </div>
      <span class="header-prog-text">${pct}%</span>
    </div>`;

  let breadcrumb = '';
  if (currentView.name === 'project') {
    const p = PROJECTS[currentView.projectIdx];
    breadcrumb = `<div class="header-breadcrumb">
      <span class="bc-link" data-action="home">홈</span>
      <span class="bc-sep">›</span>
      <span>${p.title}</span>
    </div>`;
  } else if (currentView.name === 'step') {
    const p = PROJECTS[currentView.projectIdx];
    const s = p.steps[currentView.stepIdx];
    breadcrumb = `<div class="header-breadcrumb">
      <span class="bc-link" data-action="home">홈</span>
      <span class="bc-sep">›</span>
      <span class="bc-link" data-action="project" data-pidx="${currentView.projectIdx}">${p.title}</span>
      <span class="bc-sep">›</span>
      <span>Step ${currentView.stepIdx + 1}</span>
    </div>`;
  }

  return `<header class="app-header">
    <div class="header-logo" data-action="home">
      <span class="header-logo-badge">⚡ nextcw</span>
      Claude Design 마스터
    </div>
    ${isHome ? progressSection : breadcrumb}
    ${!isHome ? progressSection : ''}
  </header>`;
}
```

- [ ] **Step 2: renderHome 함수 작성**

```js
function renderHome() {
  const state = getState();
  let resumeBanner = '';
  if (state.lastVisited) {
    for (let pi = 0; pi < PROJECTS.length; pi++) {
      for (let si = 0; si < PROJECTS[pi].steps.length; si++) {
        if (PROJECTS[pi].steps[si].id === state.lastVisited) {
          const p = PROJECTS[pi];
          const s = p.steps[si];
          resumeBanner = `<div class="resume-banner" data-action="step" data-pidx="${pi}" data-sidx="${si}">
            <div>
              <div class="resume-label">▶ 이어서 학습하기</div>
              <div class="resume-title">Project ${pi + 1} · Step ${si + 1} — ${s.title}</div>
              <div class="resume-sub">${p.title}</div>
            </div>
            <button class="resume-btn">계속하기 →</button>
          </div>`;
          break;
        }
      }
    }
  }

  const cardsHtml = PROJECTS.map((p, pi) => {
    const unlocked = isProjectUnlocked(pi);
    const completedSteps = p.steps.filter(s => isStepCompleted(s.id)).length;
    const allDone = completedSteps === p.steps.length;
    const cardClass = !unlocked ? 'p-locked' : allDone ? 'p-done' : completedSteps > 0 ? 'p-active' : '';
    const action = unlocked ? `data-action="project" data-pidx="${pi}"` : '';

    const dots = p.steps.map((s, si) => {
      const done = isStepCompleted(s.id);
      const active = !done && isStepUnlocked(pi, si);
      return `<div class="p-dot ${done ? 'done' : active ? 'active' : ''}"></div>`;
    }).join('');

    const progressLabel = allDone
      ? '<span style="color:var(--success);font-size:11px;">✓ 완료</span>'
      : `<span style="color:var(--text-3);font-size:11px;">${completedSteps}/${p.steps.length} 완료</span>`;

    const ctaText = !unlocked ? '🔒 이전 프로젝트 완료 후 해제'
      : allDone ? '복습하기'
      : completedSteps > 0 ? '이어하기 →'
      : '시작하기 →';
    const ctaClass = !unlocked ? 'cta-locked' : allDone ? 'cta-done' : completedSteps > 0 ? 'cta-continue' : 'cta-start';

    return `<div class="proj-card ${cardClass}" ${action}>
      <div class="proj-num">PROJECT 0${pi + 1}</div>
      <div class="proj-feature-badge ${p.featureClass}">${p.feature}</div>
      <div class="proj-title">${p.title}</div>
      <div class="proj-desc">${p.desc}</div>
      <div class="proj-progress">
        <div class="proj-dots">${dots}</div>
        ${progressLabel}
      </div>
      <button class="proj-cta ${ctaClass}">${ctaText}</button>
    </div>`;
  }).join('');

  return `
    <div class="home-hero">
      <h1>Claude Design<br>마스터 과정</h1>
      <p>실제 AX 컨설팅 프로젝트 3개를 완성하면서<br>Claude Design의 핵심 기능을 체험으로 마스터합니다.</p>
    </div>
    ${resumeBanner}
    <div class="projects-grid">${cardsHtml}</div>`;
}
```

- [ ] **Step 3: renderProject 함수 작성**

```js
function renderProject(pi) {
  const p = PROJECTS[pi];
  const completedSteps = p.steps.filter(s => isStepCompleted(s.id)).length;

  const stepsHtml = p.steps.map((s, si) => {
    const done = isStepCompleted(s.id);
    const unlocked = isStepUnlocked(pi, si);
    const active = unlocked && !done;
    const itemClass = done ? 's-done' : active ? 's-active' : 's-locked';
    const circleClass = done ? 'sc-done' : active ? 'sc-active' : 'sc-locked';
    const circleContent = done ? '✓' : si + 1;
    const badgeClass = done ? 'ssb-done' : active ? 'ssb-active' : 'ssb-locked';
    const badgeText = done ? '완료' : active ? '학습 가능' : '🔒 잠금';
    const action = (done || active) ? `data-action="step" data-pidx="${pi}" data-sidx="${si}"` : '';

    return `<div class="step-item ${itemClass}" ${action}>
      <div class="step-circle ${circleClass}">${circleContent}</div>
      <div class="step-info">
        <div class="step-title">Step ${si + 1} — ${s.title}</div>
        <div class="step-desc">${s.desc}</div>
        <span class="step-status-badge ${badgeClass}">${badgeText}</span>
      </div>
    </div>`;
  }).join('');

  const tagStyle = `color:${p.heroTagColor}`;
  return `
    <div class="proj-hero-card">
      <div class="proj-hero-tag" style="${tagStyle}">PROJECT 0${pi + 1} · ${p.feature}</div>
      <div class="proj-hero-title">${p.title}</div>
      <div class="proj-hero-desc">${p.desc}<br><br>
        <span style="color:var(--text-3);font-size:12px;">${completedSteps}/${p.steps.length} 스텝 완료</span>
      </div>
    </div>
    <div class="steps-timeline">${stepsHtml}</div>`;
}
```

---

## Task 5: app.js — 스텝 뷰 렌더러

**Files:**
- Modify: `site/app.js`

- [ ] **Step 1: renderStep 함수 작성**

```js
function renderStep(pi, si) {
  const p = PROJECTS[pi];
  const s = p.steps[si];
  const done = isStepCompleted(s.id);

  const goalsHtml = s.goals.map(g => `<li>${g}</li>`).join('');
  const guideHtml = s.guide.map(g => `<li>${g}</li>`).join('');

  const prevBtn = si > 0
    ? `<button class="btn-prev" data-action="step" data-pidx="${pi}" data-sidx="${si - 1}">← 이전 스텝</button>`
    : `<button class="btn-prev" data-action="project" data-pidx="${pi}">← 프로젝트로</button>`;

  const completeBtn = done
    ? `<button class="btn-complete already-done" data-action="already-done">✓ 완료됨 — 다음 스텝 →</button>`
    : `<button class="btn-complete" data-action="complete" data-pidx="${pi}" data-sidx="${si}">완료 ✓ → 다음으로</button>`;

  return `
    <div class="step-view-header">
      <div class="svh-eyebrow">Step ${si + 1} of ${p.steps.length} · ${p.feature}</div>
      <div class="svh-title">${s.title}</div>
      <div class="svh-desc">${s.desc}</div>
    </div>

    <div class="content-block">
      <div class="cb-header"><span class="cb-icon">📖</span><span class="cb-concept">개념 — Why & What</span></div>
      <div class="cb-body">${s.concept}</div>
    </div>

    <div class="content-block">
      <div class="cb-header"><span class="cb-icon">🎯</span><span class="cb-goal">이번 스텝 목표</span></div>
      <ul class="goal-list">${goalsHtml}</ul>
    </div>

    <div class="content-block">
      <div class="cb-header"><span class="cb-icon">📋</span><span class="cb-guide">실습 가이드</span></div>
      <ol class="guide-list">${guideHtml}</ol>
    </div>

    <div class="content-block">
      <div class="cb-header"><span class="cb-icon">💬</span><span class="cb-prompt">실습 프롬프트</span></div>
      <div class="prompt-block">
        <div class="prompt-text" id="prompt-text-${s.id}">${escHtml(s.prompt)}</div>
        <button class="prompt-copy-btn" data-action="copy" data-target="prompt-text-${s.id}">📋 클립보드에 복사</button>
      </div>
    </div>

    <div class="step-footer">
      ${prevBtn}
      ${completeBtn}
    </div>`;
}
```

---

## Task 6: app.js — 유틸리티 + 이벤트 핸들러 + 초기화

**Files:**
- Modify: `site/app.js` (파일 끝에 추가)

- [ ] **Step 1: escHtml + 이벤트 핸들러 작성**

```js
// ─── UTILS ─────────────────────────────────────────────────────────────────
function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function attachEventListeners() {
  document.querySelectorAll('[data-action]').forEach(el => {
    el.addEventListener('click', handleAction);
  });
}

function handleAction(e) {
  const el = e.currentTarget;
  const action = el.dataset.action;
  const pi = parseInt(el.dataset.pidx);
  const si = parseInt(el.dataset.sidx);

  if (action === 'home') {
    navigate('home');
  } else if (action === 'project') {
    navigate('project', pi);
  } else if (action === 'step') {
    if (isStepUnlocked(pi, si) || isStepCompleted(PROJECTS[pi].steps[si].id)) {
      navigate('step', pi, si);
    }
  } else if (action === 'complete') {
    completeStep(PROJECTS[pi].steps[si].id);
    const nextSi = si + 1;
    if (nextSi < PROJECTS[pi].steps.length) {
      navigate('step', pi, nextSi);
    } else {
      navigate('project', pi);
    }
  } else if (action === 'already-done') {
    const nextSi = currentView.stepIdx + 1;
    if (nextSi < PROJECTS[currentView.projectIdx].steps.length) {
      navigate('step', currentView.projectIdx, nextSi);
    } else {
      navigate('project', currentView.projectIdx);
    }
  } else if (action === 'copy') {
    const target = document.getElementById(el.dataset.target);
    if (target) {
      navigator.clipboard.writeText(target.textContent).then(() => {
        el.textContent = '✓ 복사됨!';
        el.classList.add('copied');
        setTimeout(() => {
          el.textContent = '📋 클립보드에 복사';
          el.classList.remove('copied');
        }, 2000);
      });
    }
  }
}
```

- [ ] **Step 2: 초기화 코드 작성 (파일 맨 끝)**

```js
// ─── INIT ──────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  navigate('home');
});
```

- [ ] **Step 3: 브라우저에서 전체 동작 확인**

```bash
open /Users/chance/Documents/Claude/Harness/claude-design-master/site/index.html
```

확인 항목:
- 홈 화면에 3개 프로젝트 카드 표시 (P2, P3는 잠금 상태)
- Project 1 카드 클릭 → 5개 스텝 타임라인
- Step 1 클릭 → 개념/목표/가이드/프롬프트 표시
- 프롬프트 복사 버튼 클릭 → "복사됨!" 피드백
- "완료" 버튼 → Step 2로 이동, 진행률 1/15로 업데이트
- 새로고침 후 진행 상태 유지 (localStorage)

---

## Self-Review

**Spec 커버리지 체크:**
- [x] 3개 프로젝트 × 5스텝 = 15개 콘텐츠 → Task 3에서 전체 작성
- [x] 홈 허브 (프로젝트 카드 + 이어하기 배너) → Task 4
- [x] 프로젝트 상세 (타임라인 + 잠금) → Task 4
- [x] 스텝 뷰 (개념·목표·가이드·프롬프트) → Task 5
- [x] 진행 상태 localStorage → Task 2
- [x] 프롬프트 복사 버튼 → Task 6
- [x] 순서 잠금 (이전 스텝 완료 후 해제) → Task 2 `isStepUnlocked`
- [x] 다크 테마 전체 → Task 1 CSS

**타입 일관성 체크:**
- `isStepCompleted(stepId: string)` → Task 2에서 정의, Task 4·5에서 사용 ✓
- `isProjectUnlocked(projectIdx: number)` → Task 2, Task 4 사용 ✓
- `isStepUnlocked(projectIdx, stepIdx)` → Task 2, Task 4·6 사용 ✓
- `navigate(view, projectIdx, stepIdx)` → Task 2, Task 6 사용 ✓
- `data-action`, `data-pidx`, `data-sidx` 속성명 전체 일관 ✓
- `prompt-text-${s.id}` ID → renderStep에서 생성, handleAction에서 참조 ✓

**플레이스홀더 없음 확인:** 전체 태스크에 실제 코드 포함 ✓
