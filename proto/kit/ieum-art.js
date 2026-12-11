// 이음 그림 재료 v5 · 2026-11-28
// 기기(ieum-home.html): 유리 · 그라데이션 (레퍼런스: RonDesignLab SuperPower). 앱(app.html)은 v4 도형 · 색면을 그대로 쓴다.
// 이음의 얼굴: 평소엔 주황 그라데이션 구슬이 바탕에 떠 있다가, 부르거나 기능을 켜면 모여서 그 구슬 자체가 눈이 된다.
// ieum-home.html · app.html · system.html이 같이 쓴다. 아이콘은 _kit/sign-icons.js.

const PAL = {
  // 주인공
  orange: '#EE7A1E', orangeDeep: '#C95A08', orangeSoft: '#FFE9D8',
  // 주황과 어울리는 색 (앱 색면 타일 · 도형)
  butter: '#FFD166', butterSoft: '#FFF3D1', lilac: '#C9A8F5', lilacSoft: '#F1E9FD', sky: '#A9C9F2', skySoft: '#E7F0FC',
  pink: '#F6BCD9', pinkSoft: '#FCEAF3', mint: '#86CFAE', mintSoft: '#E3F5EC', coral: '#F2553C', peach: '#FFC49A',
  // 무채색
  ink: '#121212', ink2: '#3A3A3A', muted: '#5C5C5C', line: '#E3E3E3', fill: '#F0F0F0', surface: '#FFFFFF', bg: '#FAFAFA',
};
const INKC = PAL.ink;
const ink = s => s;
const F1 = n => +n.toFixed(1);

// ── 기본 도형 (viewBox 100) ──
const wavy = (n, R, a, cx = 50, cy = 50) => 'M' + [...Array(144)].map((_, i) => { const t = i / 144 * Math.PI * 2, r = R + a * Math.cos(n * t); return `${F1(cx + r * Math.cos(t))} ${F1(cy + r * Math.sin(t))}`; }).join('L') + 'Z';
const rpoly = (n, R, rot = -90, k = .16, cx = 50, cy = 50) => { const pt = i => { const a = (rot + i * 360 / n) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
  let d = ''; for (let i = 0; i < n; i++) { const [x, y] = pt(i), [px, py] = pt(i - 1), [nx, ny] = pt(i + 1); const a = [x + (px - x) * k, y + (py - y) * k], b = [x + (nx - x) * k, y + (ny - y) * k]; d += `${i ? 'L' : 'M'}${F1(a[0])} ${F1(a[1])}Q${F1(x)} ${F1(y)} ${F1(b[0])} ${F1(b[1])}`; } return d + 'Z'; };
const starPts = (n, R, r, cx = 50, cy = 50) => [...Array(n * 2)].map((_, i) => { const a = i * Math.PI / n - Math.PI / 2, k = i % 2 ? r : R; return `${F1(cx + k * Math.cos(a))},${F1(cy + k * Math.sin(a))}`; }).join(' ');
const SHAPE = {
  star: `<polygon points="${starPts(8, 47, 24)}" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>`,
  oct: `<path d="${rpoly(8, 47, -67.5, .14)}"/>`,
  cog: `<path d="${wavy(12, 42, 5)}"/>`,
  flower: `<path d="${wavy(8, 40, 8)}"/>`,
  round: `<circle cx="50" cy="50" r="46"/>`,
  half: `<path d="M4 54a46 46 0 0 1 92 0z"/>`,
  pill: `<rect x="4" y="27" width="92" height="46" rx="23"/>`,
  diamond: `<path d="${rpoly(4, 48, -90, .12)}"/>`,
  tri: `<path d="${rpoly(3, 50, -90, .1, 50, 58)}"/>`,
  square: `<rect x="8" y="8" width="84" height="84" rx="18"/>`,
};
const GEO = Object.fromEntries(Object.entries(SHAPE).map(([k, v]) => [k, `<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${v}</svg>`]));
const inS = (shape, color, x, y, s, op = 1) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100" fill="${color}" color="${color}" overflow="visible"${op < 1 ? ` opacity="${op}"` : ''}>${SHAPE[shape] || shape}</svg>`;

// ── 그라데이션 · 흐림 정의는 한 곳에 (숨은 화면 안의 정의를 가리키면 그려지지 않는다) ──
const eyeGrad = id => `<radialGradient id="${id}" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#FFB37A"/><stop offset=".45" stop-color="#F58C34"/><stop offset=".8" stop-color="#EE7A1E"/><stop offset="1" stop-color="#E0601A"/></radialGradient>`;
// 사람 구슬 색: [밝은 곳, 가운데, 깊은 곳]
const SPH = {t: ['#FFE7C7', '#FFAE5C', '#E9711C'], j: ['#ECEBFF', '#A9ACF7', '#5E62DB'], s: ['#E2F7F4', '#83D0D6', '#2C8EB4'], c: ['#A3A3AB', '#4A4A52', '#141416'],
  o: ['#FFE6F1', '#F59AC3', '#D9478C'], m: ['#E4F7DF', '#93D59A', '#2E9A58'], h: ['#FFF1D6', '#FFCB6B', '#E39A12'], e: ['#FFFFFF', '#FBF7F3', '#EDE6DF']};
const sphGrad = (k, [a, b, c]) => `<radialGradient id="sp-${k}" cx=".36" cy=".3" r=".82"><stop offset="0" stop-color="${a}"/><stop offset=".52" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
(document.body || document.documentElement).insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs>${eyeGrad('eyeG')}
<radialGradient id="avGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD9B8"/><stop offset="1" stop-color="#FFFFFF"/></radialGradient>
<radialGradient id="orbG" cx=".46" cy=".56" r=".64" fx=".36" fy=".66"><stop offset="0" stop-color="#FF420A"/><stop offset=".42" stop-color="#F8641C"/><stop offset=".78" stop-color="#FA8536"/><stop offset="1" stop-color="#FC9E55"/></radialGradient>
<radialGradient id="spHi" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
${Object.entries(SPH).map(([k, v]) => sphGrad(k, v)).join('')}
<filter id="soft2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter></defs></svg>`);

// ── 사람 (앱 v4): 이름 첫 글자(모노그램). 실제로는 가족이 올린 사진 자리 ──
const CH = (bg, inner) => `<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="${bg}"/>${inner}</svg>`;
const mono = (t, fs = 54) => `<text x="60" y="63" text-anchor="middle" dominant-baseline="central" font-size="${fs}" font-weight="700" letter-spacing="-1.5" fill="${PAL.ink}">${t}</text>`;
const FACE = {
  e: CH('#FFFFFF', `<circle cx="60" cy="60" r="60" fill="url(#avGlow)"/><rect x="34" y="40" width="17" height="40" rx="8.5" fill="url(#eyeG)"/><rect x="69" y="40" width="17" height="40" rx="8.5" fill="url(#eyeG)"/>`),
  t: CH(PAL.butter, mono('영')),
  j: CH(PAL.lilac, mono('지')),
  s: CH(PAL.sky, mono('세')),
  c: CH(PAL.ink, `<svg x="30" y="28" width="60" height="60" viewBox="0 0 24 24" fill="#FFFFFF"><use href="#i-building"/></svg>`),
  o: CH(PAL.pink, mono('순')),
  m: CH(PAL.mint, mono('아')),
  h: CH(PAL.peach, mono('손')),
  n: CH(PAL.fill, `<circle cx="60" cy="60" r="34" fill="none" stroke="#9A9A9A" stroke-width="3" stroke-dasharray="7 8"/>`),
};

// ── 사람 (기기 v5): 빛을 머금은 유리 구슬 + 이름 첫 글자 (레퍼런스: RonDesignLab 영양제 구슬) ──
const ini = t => `<text x="60" y="61" text-anchor="middle" dominant-baseline="central" font-family="Pretendard Variable,Pretendard,sans-serif" font-size="46" font-weight="600" letter-spacing="-1" fill="#fff">${t}</text>`;
const sphere = (k, inner) => `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="60" fill="url(#sp-${k})"/><ellipse cx="46" cy="32" rx="30" ry="18" fill="url(#spHi)"/>${inner}</svg>`;
const GLOBE = {
  e: sphere('e', `<g filter="url(#soft2)"><circle cx="43" cy="60" r="13" fill="url(#orbG)"/><circle cx="77" cy="60" r="13" fill="url(#orbG)"/></g>`),
  t: sphere('t', ini('영')), j: sphere('j', ini('지')), s: sphere('s', ini('세')), o: sphere('o', ini('순')), m: sphere('m', ini('아')), h: sphere('h', ini('손')),
  c: `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="60" fill="#E8E6F2"/><svg x="33" y="31" width="54" height="54" fill="#3E3957"><use href="#i-building"/></svg></svg>`,
  n: `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="57" fill="#ffffff80" stroke="#AFAFB6" stroke-width="3" stroke-dasharray="8 8"/></svg>`,
};

// ── 숫자: 얇은 숫자 글꼴 (레퍼런스: 둥근 탁상시계의 ‘12 : 33’, Helvetica Neue UltraLight 결).
// Pretendard Thin~ExtraLight의 숫자(Inter와 같은 꼴) + 고정폭 숫자 + 쌍점은 숫자 가운데 높이로, 둘레를 띄운다
const num = s => `<span class="num" aria-label="${s}">${String(s).replace(':', '<i>:</i>')}</span>`;

// ── 이음 얼굴 v7: 눈 둘만으로 표정을 짓는다 (덧 구슬 · 볼 없음) ──
// 눈 = 기초 도형의 그라데이션 구슬. 레퍼런스(맞닿은 두 주황 구슬)처럼 진한 곳이 한쪽에 몰려 있고 반대쪽은 바탕으로 사라진다.
// 진한 곳이 시선 · 눈꺼풀 역할을 한다: 진한 곳이 위로 가면 위 테두리만 또렷해져 웃는 눈, 아래로 가면 내리깐 눈, 옆으로 가면 그쪽을 본다.
// 그 위에 모양(원 · 타원 · 반달 · 크기 차이) · 색 · 안쪽 빛 고리 · 움직이는 빛을 얹는다. 수치는 모두 home.css의 .iface[data-x=…], 여기에는 이름만.
const EXPR = {
  idle: {name: '기본'}, listen: {name: '듣고 있어요'}, lookL: {name: '왼쪽 보기'}, lookR: {name: '오른쪽 보기'},
  hello: {name: '반가워요'}, smile: {name: '웃음'}, shy: {name: '수줍어요'}, love: {name: '고마워요'},
  sparkle: {name: '신나요'}, wow: {name: '놀랐어요'}, speak: {name: '말하는 중'}, calm: {name: '차분해요'},
  think: {name: '생각 중'}, sleepy: {name: '쉬는 중'}, worry: {name: '걱정돼요'}, sad: {name: '시무룩'}, wink: {name: '찡긋'},
  curious: {name: '궁금해요'}, glad: {name: '뿌듯해요'},
  // 교감 모드(D-40)에서 더한 마음
  comfort: {name: '위로해요'}, reassure: {name: '안심하세요'}, empathy: {name: '공감해요'}, bashful: {name: '쑥스러워요'},
  angry: {name: '화났어요'}, sulky: {name: '삐졌어요'}, laugh: {name: '깔깔'}, touched: {name: '뭉클해요'}, miss: {name: '그리워요'},
  scared: {name: '무서워요'}, fluster: {name: '당황했어요'}, bored: {name: '심심해요'}, peek: {name: '빼꼼'}, sleep: {name: '자는 중'}, pet: {name: '간지러워요'},
  heart: {name: '하트 눈'}, starry: {name: '반짝반짝'}, wince: {name: '찡그려요'}, chase: {name: '반짝이 쫓기'}, drift: {name: '흩어진 빛'},
};
// seq: 'listen:2400,lookL:1100,…' 이면 화면에 있는 동안 표정을 이어서 바꾼다 (facePlay)
// 덧 요소(교감 모드에서 더함): 볼터치 둘 · 연기 셋 · 눈물 둘 · 땀 · Z 셋 · 하트 셋 · 반짝이 넷. 평소에는 보이지 않고 표정이 부를 때만 나타난다
const FX = `<i class="fx" aria-hidden="true">${["ck l", "ck r", "pf a", "pf b", "pf c", "dr l", "dr r", "swt", "zz a", "zz b", "zz c", "ht a", "ht b", "ht c", "sp a", "sp b", "sp c", "sp d"].map(c => `<i class="${c}"></i>`).join("")}</i>`;
const iface = (x, cls = '', seq = '') => `<div class="iface ${cls}" data-x="${x}"${seq ? ` data-seq="${seq}"` : ''} role="img" aria-label="이음 얼굴: ${(EXPR[x] || EXPR.idle).name}"><i class="glow"></i><div class="pair"><i class="eye l"></i><i class="eye r"></i>${FX}</div></div>`;
// 화면 읽기용 이름. 언어를 바꾸는 화면이면 window.IEUM_LABEL로 옮긴다
const faceTo = (el, x) => { if (!el || !EXPR[x]) return; el.dataset.x = x; const k = '이음 얼굴: ' + EXPR[x].name; el.setAttribute('aria-label', window.IEUM_LABEL ? IEUM_LABEL(k) : k); };
// 표정 잇기: 첫 표정은 wait(구슬이 모이는 시간) 동안 그대로, 그 뒤로 차례대로. 멈출 함수를 돌려준다
const facePlay = (el, seq, wait = 1000) => { const st = seq.split(',').map(s => { const [x, ms] = s.split(':'); return [x, +ms || 1600]; }); let i = 0, t;
  faceTo(el, st[0][0]); if (st.length < 2) return () => {};
  const go = () => { i = (i + 1) % st.length; faceTo(el, st[i][0]); t = setTimeout(go, st[i][1]); };
  t = setTimeout(go, st[0][1] + wait); return () => clearTimeout(t); };
// 평소: 바탕에 떠 있는 구슬 (얼굴이 되기 전)
const orbs = (cls = '') => `<div class="orbs ${cls}" aria-hidden="true"><i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i></div>`;

// ── 도형 구성 (앱 v4) ──
const ring = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#D6D6D6" stroke-width="1.6"/>`;
const ART = {
  burst: `<svg viewBox="0 0 400 400" aria-hidden="true">${ring(150, 160, 150)}${ring(250, 120, 170)}${inS('star', PAL.orange, 60, 110, 150)}${inS('oct', PAL.lilac, 250, 40, 84)}${inS('cog', PAL.butter, 232, 268, 64)}</svg>`,
  rings: `<svg viewBox="0 0 400 400" aria-hidden="true">${ring(200, 200, 150)}${ring(250, 160, 190)}</svg>`,
  star: GEO.star, oct: GEO.oct, cog: GEO.cog, flower: GEO.flower, round: GEO.round, half: GEO.half, pill: GEO.pill, diamond: GEO.diamond, tri: GEO.tri, square: GEO.square,
  pairRound: `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="82" cy="92" r="58" fill="${PAL.coral}" opacity=".45"/><circle cx="122" cy="112" r="58" fill="${PAL.coral}" opacity=".7"/></svg>`,
  pairPill: `<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="22" y="60" width="140" height="64" rx="32" fill="#4E8FE8" opacity=".45"/><rect x="40" y="80" width="140" height="64" rx="32" fill="#4E8FE8" opacity=".75"/></svg>`,
  pairHalf: `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M30 120a70 70 0 0 1 140 0z" fill="${PAL.mint}" opacity=".6"/><path d="M30 150a70 70 0 0 1 140 0z" fill="#2E9D76" opacity=".7"/></svg>`,
};

// ── 그림 자리 (앱 v4): 색면 squircle + 굵은 사인물 아이콘 ──
const TONE = {orange: [PAL.orange, PAL.orangeSoft], yellow: [PAL.butter, PAL.butterSoft], green: [PAL.mint, PAL.mintSoft], blue: [PAL.sky, PAL.skySoft], purple: [PAL.lilac, PAL.lilacSoft], pink: [PAL.pink, PAL.pinkSoft], gray: ['#DADADA', PAL.fill], ink: [PAL.ink, PAL.fill]};
const ICONNAME = n => n.replace(/^i-/, '');
const SPOT = (n, tone = 'orange') => { const [c] = TONE[tone] || TONE.orange; return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="30" fill="${c}"/><svg x="25" y="25" width="50" height="50" viewBox="0 0 24 24" fill="${tone === 'ink' ? '#fff' : PAL.ink}" color="${tone === 'ink' ? '#fff' : PAL.ink}"><use href="#i-${ICONNAME(n)}"/></svg></svg>`; };
const MINI = n => `<svg class="inl ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${ICONNAME(n)}"/></svg>`;
// 목걸이: 줄 + 주황 펜던트
const NECKIN = `<path d="M46 14C48 82 76 114 100 120C124 114 152 82 154 14" fill="none" stroke="${PAL.ink}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="152" r="34" fill="${PAL.orange}"/><circle cx="100" cy="152" r="12" fill="#FFF3E8"/>`;
const NECK = `<svg viewBox="0 0 200 200" aria-hidden="true">${NECKIN}</svg>`;
// 빈 화면은 이음 얼굴로 (지웠어요 = 차분 → 쉬는 중, 모아 둔 말 없음 = 웃음 → 수줍음)
const LINE = {calm: iface('calm', 'mid', 'calm:2400,sleepy:2200'), talk: iface('smile', 'mid', 'smile:2200,shy:1600')};

// 그림을 화면에 놓기: [조각, x, y, 너비, 회전, 색]
const scene = (...items) => `<div class="gfx" aria-hidden="true">${items.map(([k, x, y, w, r = 0, c = '']) => `<span style="left:${x}px;top:${y}px;width:${w}px;${r ? `rotate:${r}deg;` : ''}${c ? `color:${PAL[c] || c};` : ''}">${ART[k]}</span>`).join('')}</div>`;
