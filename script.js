'use strict';

const GH = 'https://github.com/JHY0259/portfolio/tree/main/docs/';
const A = 'assets/projects/';

/* cat: web | ai | iot | mobile, award: true → also listed under 수상 */
const projects = [
  {
    id: 'foodguard', cat: ['web'], label: '웹', badge: 'Capstone',
    title: 'FoodGuard', team: '캡스톤 · 팀',
    summary: '외식업 식자재·발주 및 AI 수요예측 통합 관리 시스템',
    url: 'github.com/Food-G/FoodGuard',
    tags: ['React', 'TypeScript', 'Spring Boot', 'REST API', 'Git/GitHub'],
    images: [
      [A + 'foodguard/home.jpg', 'FoodGuard 홈 대시보드'],
      [A + 'foodguard/forecast.jpg', 'AI 수요예측 화면'],
      [A + 'foodguard/alerts.jpg', '발주·알림 UI'],
    ],
    sections: [
      ['프로젝트', '판매·재고·식자재 발주와 AI 수요 예측을 하나의 서비스에서 관리하는 팀 프로젝트입니다.'],
      ['담당 기능', ['식자재 발주 신청 UI 구현', '발주 승인·발송 단계 알림 로직 연동', '미읽음 알림 뱃지 및 주기적 조회 기능 구현', '읽음/삭제 UX 분리 및 재오픈 오류 수정', '발주 신청자 본인에게 발생하던 불필요 알림 제거']],
    ],
    links: [['jhy 브랜치 코드', 'https://github.com/Food-G/FoodGuard/tree/jhy']],
  },
  {
    id: 'gyeongnam', cat: ['ai', 'web'], award: true, label: 'AI Agent', badge: '🏅 입선',
    title: '경남 이주자 맞춤형 생활권 탐색 AI', team: '3인 팀 · 2026.10',
    summary: '공공데이터로 경남 22개 지역을 비교하고 실제 위치 주변 시설까지 확인하는 AI Agent',
    url: 'github.com/asdqw1234561-cmyk/…team_goyogoyo',
    tags: ['Python', 'Streamlit', 'Folium', 'Ollama', 'MCP', '공공데이터 API'],
    images: [
      [A + 'gyeongnam-ai/region-compare.jpg', '시 지역 7곳 비교 · 최적·균형·대안 후보 지도'],
      [A + 'gyeongnam-ai/location-search.jpg', '반경 내 버스정류장·편의점 탐색'],
      [A + 'gyeongnam-ai/agent-architecture.png', 'Agent 구조: AI는 해석·계획, 계산은 Python'],
      [A + 'gyeongnam-ai/feedback-critic.png', '자연어 피드백 재평가와 Critic 검증'],
      [A + 'gyeongnam-ai/flow.png', '시스템 처리 흐름'],
    ],
    sections: [
      ['프로젝트', '제4회 경남 AI·SW 경진대회 대학부 입선작입니다. 구·시·군을 같은 행정유형끼리 나누고, 교통·의료·생활편의 시설을 인구 1만 명당으로 환산·정규화해 사용자가 승인한 가중치로 비교합니다. 8일 동안 개발했고, 팀 저장소 커밋 100건 중 85건을 작성했습니다.'],
      ['구현 내용', ['AI 요청 해석 → 사용자 승인 → Planner → Python 검증으로 이어지는 Agent 흐름', '최적·균형·대안 후보 선정과 Critic 검증(근소차, 한 축 의존, 설명 사실 대조)', '자연어 피드백을 축·방향으로만 추출해 Python 규칙으로 재평가', 'MCP 기반 위치 탐색 Agent와 답변 수치 대조(최대 3회 재작성)']],
    ],
    result: '자동화 테스트 539건 통과 · 대표 시나리오 5건 모두 기대 결과와 일치',
    links: [['소스 코드', 'https://github.com/asdqw1234561-cmyk/Gyeongnam-AI-SW-Competition-team_goyogoyo'], ['프로젝트 문서', GH + 'gyeongnam-ai'], ['발표자료 PDF', 'docs/gyeongnam-ai/slides.pdf'], ['기술설명서 PDF', 'docs/gyeongnam-ai/tech-spec.pdf']],
  },
  {
    id: 'recycling', cat: ['ai'], label: 'AI · Vision', badge: '2인 팀',
    title: 'YOLOv8 실시간 재활용 폐기물 분류', team: '2인 팀 · 2025.12',
    summary: '웹캠 영상을 분석해 재활용품을 탐지·분류하고 결과를 기록하는 「분리수거 판독기」',
    url: 'localhost:5000 · 분리수거 판독기', pos: 'center 70%',
    tags: ['Python', 'YOLOv8n', 'OpenCV', 'Flask', 'Roboflow'],
    images: [
      [A + 'recycling/detection.jpg', '실시간 탐지 (glass 0.74 · metal 0.74)'],
      [A + 'recycling/architecture.jpg', '전체 시스템 아키텍처'],
      [A + 'recycling/training-curves.png', '학습 곡선 (loss · precision · recall · mAP)'],
      [A + 'recycling/confusion-matrix.png', '혼동 행렬'],
      [A + 'recycling/result-chart.png', '누적 분류 결과 175건 시각화'],
    ],
    sections: [
      ['구현 내용', ['약 9,000장의 Roboflow 데이터셋으로 YOLOv8n 학습', 'OpenCV 기반 실시간 웹캠 프레임 처리', '탐지 클래스·Bounding Box·신뢰도 표시', 'Flask로 AI 모델과 웹 화면 연동', '탐지 결과 CSV 저장 및 누적 분류 결과 시각화']],
    ],
    result: '실시간 탐지·분류, CSV 저장, 누적 시각화 구현 (모니터링 화면 목표 대비 80%) · Jetson Nano 이식은 용량 문제로 다음 과제로 남김',
    links: [['프로젝트 문서', GH + 'recycling'], ['발표자료 PDF', 'docs/recycling/slides.pdf']],
  },
  {
    id: 'iot', cat: ['iot'], label: 'IoT', badge: '팀장',
    title: 'IoT 온도 모니터링 시스템', team: '3인 팀 · 팀장 · 2025.06',
    summary: '멀티탭 과열을 미리 감지하기 위해 센서 데이터를 수집·저장·시각화하고 경고하는 시스템',
    url: 'grafana · node-red',
    tags: ['ESP32', 'MQTT', 'Node-RED', 'InfluxDB', 'Grafana'],
    images: [
      [A + 'iot/architecture.png', '시스템 구조도'],
      [A + 'iot/node-red-flow.png', 'Node-RED → InfluxDB 저장 플로우'],
      [A + 'iot/grafana-temperature.png', 'Grafana 온도 그래프'],
      [A + 'iot/grafana-warning.png', 'Grafana 경고 구간 그래프'],
    ],
    contain: true,
    sections: [
      ['시스템', ['ESP32 센서로 1~2초 간격 온도 수집', 'MQTT 기반 실시간 전송', '임계 온도 도달 시 Buzzer 경고', 'Node-RED → InfluxDB → Grafana 파이프라인']],
      ['담당 (팀장)', ['프로젝트 일정 계획·진행 관리', '데이터 수집 및 모니터링', '데이터 시각화 및 예측', 'Grok API 기반 AI 예측 연동']],
    ],
    result: '센서·DB·Grafana 경보 기능은 완료했습니다. AI 예측은 Node-RED에서 데이터가 <code>[object]</code> 형식으로 넘어가는 문제로 미완성입니다.',
    caution: true,
    links: [['프로젝트 문서', GH + 'iot'], ['발표자료 PDF', 'docs/iot/slides.pdf']],
  },
  {
    id: 'dobot', cat: ['iot'], label: '로봇 자동화', badge: '2인 팀',
    title: 'OCR 기반 Dobot 로봇 자동화', team: '2인 팀 · 2026.06',
    summary: '문자를 인식해 조건에 따라 로봇 팔 동작을 자동 전환하는 「철거대장」 프로젝트',
    url: 'DobotLab · Magician Lite', pos: 'center',
    tags: ['Dobot Magician Lite', 'DobotLab', 'OCR', 'Block Coding'],
    images: [
      [A + 'dobot/pass-destroy-setup.jpg', 'PASS / Destroy 표식 인식'],
      [A + 'dobot/destroy-detect.jpg', 'Destroy 표식 인식'],
      [A + 'dobot/destroy-remove.jpg', 'Destroy 인식 → 블록 제거'],
      [A + 'dobot/pass-keep.jpg', 'PASS 인식 → 블록 보존'],
      [A + 'dobot/block-code.png', '인식 → 판단 → 행동 블록코딩 루틴'],
    ],
    sections: [
      ['구현 내용', ['pass / destroy 문자 OCR 인식', '인식 결과에 따른 조건 분기 로직 설계', 'Dobot 암 위치 제어 및 블록 제거 동작 구현', '인식 → 판단 → 행동 반복 루틴 통합', '조명·문자 크기에 따른 인식률 문제 테스트 및 조건 조정']],
    ],
    result: '조건 분기·블록 제거 동작 100%, OCR 문자 인식 목표 대비 80%',
    links: [['프로젝트 문서', GH + 'dobot']],
  },
  {
    id: 'pixel', cat: ['web', 'mobile'], label: '웹 · 모바일', badge: 'Live Demo',
    title: '픽셀아트 에디터 → Pixel Atelier', team: '개인 · 2025.06 → 2026.10',
    summary: 'Flutter 픽셀아트 앱을 레이어·보호 영역·AI 수정안을 지원하는 웹 에디터로 확장',
    url: 'jhy0259.github.io/pixel-atelier',
    tags: ['JavaScript', 'Canvas API', 'Pointer Events', 'LLM JSON', 'Flutter', 'Dart'],
    images: [
      [A + 'pixel-atelier/editor.png', '편집 화면 · 페이지·레이어·보호 마스크(보라색)'],
      [A + 'pixel-atelier/ai-preview.png', 'AI 수정안 미리보기 · 보호 영역 자동 제외'],
      [A + 'pixel-atelier/welcome.png', '시작 화면 · 새로 만들기 / 불러오기'],
    ],
    sections: [
      ['1차 · Flutter 앱', ['펜·지우개·BFS 채우기(Flood Fill)', '히스토리 스택 실행 취소·다시 실행', '작품 JSON 저장·불러오기, PNG 내보내기', '밑그림 이미지 삽입·투명도 조절']],
      ['2차 · Pixel Atelier (웹)', ['원본 배경 + 덧칠 2레이어로 원본 RGB 보존', '여러 페이지(최대 32개)와 페이지별 실행 취소 기록', '보호 마스크: 칠한 도트는 연필·지우개·AI 수정에서 제외', '선택 영역을 JSON으로 LLM에 보내고, 응답을 검증해 미리본 뒤 적용', 'Bresenham 직선 보간, 좌표별 RGBA·프로젝트 JSON 내보내기']],
    ],
    result: '외부 라이브러리 없이 HTML 파일 하나로 동작하며, 데모 링크에서 바로 실행해 볼 수 있습니다.',
    links: [['▶ 데모 실행', 'https://jhy0259.github.io/pixel-atelier/'], ['Pixel Atelier 코드', 'https://github.com/JHY0259/pixel-atelier'], ['Flutter 앱 코드', 'https://github.com/JHY0259/pixel-art-app']],
  },
];

const $ = (id) => document.getElementById(id);
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ext = (href) => /^https?:/.test(href);

/* ---------- cards ---------- */
const cardsEl = $('cards');
projects.forEach((p) => {
  const card = el('button', 'card');
  card.type = 'button';
  card.dataset.id = p.id;
  card.dataset.cat = [...p.cat, p.award ? 'award' : ''].join(' ');
  card.setAttribute('aria-label', `${p.title} 자세히 보기`);
  const main = p.cat[0];
  card.innerHTML = `
    <div class="card-thumb${p.contain ? ' contain' : ''}"${p.pos ? ` style="--pos:${p.pos}"` : ''}>
      <img src="${p.images[0][0]}" alt="" loading="lazy">
      <span class="badge${p.award ? ' award' : ''}">${esc(p.badge)}</span>
    </div>
    <div class="card-body">
      <span class="card-cat cat-${main}">${esc(p.label)}</span>
      <h3 class="card-title">${esc(p.title)}</h3>
      <p class="card-desc">${esc(p.summary)}</p>
      <div class="card-foot"><span>${esc(p.team)}</span><b>자세히 →</b></div>
    </div>`;
  card.addEventListener('click', () => openProject(p.id));
  cardsEl.append(card);
});

/* ---------- filters ---------- */
const filters = [...document.querySelectorAll('.filter')];
filters.forEach((f) => {
  const key = f.dataset.filter;
  const n = key === 'all' ? projects.length : cardsEl.querySelectorAll(`.card[data-cat~="${key}"]`).length;
  f.insertAdjacentHTML('beforeend', ` <small>${n}</small>`);
  f.addEventListener('click', () => {
    filters.forEach((b) => { b.classList.toggle('active', b === f); b.setAttribute('aria-selected', b === f); });
    cardsEl.querySelectorAll('.card').forEach((c) => { c.hidden = key !== 'all' && !c.dataset.cat.split(' ').includes(key); });
  });
});

/* ---------- modal ---------- */
const modal = $('modal');
function showImage(p, i) {
  const [src, cap] = p.images[i];
  $('m-main').src = src; $('m-main').alt = cap; $('m-main-link').href = src; $('m-caption').textContent = cap;
  $('m-thumbs').querySelectorAll('button').forEach((b, j) => b.classList.toggle('active', i === j));
}
function openProject(id, push = true) {
  const p = projects.find((x) => x.id === id);
  if (!p) return;
  $('m-url').textContent = p.url;
  $('m-meta').innerHTML = [p.award ? `<span class="award">${esc(p.badge)} · 경남 AI·SW 경진대회</span>` : '', `<span>${esc(p.label)}</span>`, `<span>${esc(p.team)}</span>`].join('');
  $('m-title').textContent = p.title;
  $('m-sub').textContent = p.summary;
  $('m-tags').innerHTML = p.tags.map((t) => `<span>${esc(t)}</span>`).join('');
  $('m-sections').innerHTML = p.sections.map(([h, body]) => `<div class="m-section"><h3>${esc(h)}</h3>${Array.isArray(body) ? `<ul>${body.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : `<p>${esc(body)}</p>`}</div>`).join('');
  const r = $('m-result'); r.innerHTML = p.result ? `<strong>${p.caution ? '개발 범위' : '구현 결과'}</strong> ${p.result}` : ''; r.className = 'result' + (p.caution ? ' caution' : '');
  $('m-links').innerHTML = p.links.map(([t, h]) => `<a href="${h}"${ext(h) || h.endsWith('.pdf') ? ' target="_blank" rel="noreferrer"' : ''}>${esc(t)} ↗</a>`).join('');
  const thumbs = $('m-thumbs'); thumbs.replaceChildren();
  p.images.forEach(([src, cap], i) => {
    const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', cap);
    b.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
    b.addEventListener('click', () => showImage(p, i));
    thumbs.append(b);
  });
  thumbs.hidden = p.images.length < 2;
  showImage(p, 0);
  if (!modal.open) modal.showModal();
  modal.querySelector('.modal-body').scrollTop = 0; modal.querySelector('.modal-inner').scrollTop = 0;
  if (push && location.hash !== '#' + p.id) history.pushState(null, '', '#' + p.id);
}
function closeModal() {
  if (modal.open) modal.close();
}
modal.addEventListener('close', () => {
  if (projects.some((p) => '#' + p.id === location.hash)) history.pushState(null, '', location.pathname + location.search);
});
modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openProject(b.dataset.open)));
function fromHash() {
  const id = location.hash.slice(1);
  if (projects.some((p) => p.id === id)) openProject(id, false); else closeModal();
}
window.addEventListener('popstate', fromHash);
fromHash();

/* ---------- top bar + nav ---------- */
const topbar = $('topbar');
const onScroll = () => topbar.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const links = [...document.querySelectorAll('.nav a')];
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });

$('year').textContent = new Date().getFullYear();
