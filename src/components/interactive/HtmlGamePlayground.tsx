import { useMemo, useState } from 'react';
import { Check, Copy, Download, Gamepad2, Sparkles } from 'lucide-react';

type GameStage = 'base' | 'sfx' | 'bgm' | '3d';

interface StageMeta {
  id: GameStage;
  label: string;
  badge: string;
  filename: string;
  summary: string;
  prompt: string;
}

const STAGE_META: StageMeta[] = [
  {
    id: 'base',
    label: '기본 (2D)',
    badge: '처음 만든 버전',
    filename: 'star-catcher-v1-base.html',
    summary: 'HTML·CSS·JS 파일 하나로 바로 실행되는 기본 별똥별 잡기 2D 게임입니다.',
    prompt: `초보자가 웹 브라우저에서 바로 열어서 해볼 수 있도록 HTML, CSS, JavaScript를 파일 하나에 모두 담은 "별똥별 잡기" 미니 게임을 만들어줘.

조건:
1. 밝고 상쾌한 하늘색 배경 테마를 사용해줘.
2. 마우스 움직임 또는 키보드 좌우 화살표(모바일은 터치 드래그)로 아래쪽 바구니를 움직일 수 있게 해줘.
3. 위에서 떨어지는 금빛 별을 받으면 +10점, 먹구름에 닿으면 목숨(하트 3개)이 1개 줄어들게 해줘.
4. 화면 위쪽에 점수와 남은 목숨을 크고 선명한 글씨(14px 이상)로 보여주고, 게임이 끝나면 "다시 시작" 버튼을 띄워줘.
5. 복사해서 game.html로 저장하면 바로 실행되도록 <!DOCTYPE html>부터 완성된 코드 한 덩어리로 작성해줘.
6. 소스코드를 바로 다운로드할 수 있도록 HTML 파일로 만들어 줘.`
  },
  {
    id: 'sfx',
    label: '업데이트 1 · +효과음',
    badge: '1단계 업데이트',
    filename: 'star-catcher-v2-sfx.html',
    summary:
      '별을 잡을 때, 먹구름에 부딪힐 때, 게임 시작·종료 시 상황에 맞는 Web Audio 효과음이 추가된 버전입니다. ("게임 시작"을 눌러 소리를 들어보세요!)',
    prompt: `방금 만든 "별똥별 잡기" HTML 게임을 1단계로 업그레이드해 줘!

추가 요청 (업데이트 1단계 - 효과음):
1. 외부 MP3 파일 없이 브라우저 내장 Web Audio API만 사용해서 상황에 맞는 효과음을 만들어 줘.
   - 게임 시작 버튼 클릭 시: 경쾌한 시작음
   - 금빛 별을 잡았을 때: 맑고 기분 좋은 딩동(코인) 효과음
   - 먹구름에 닿았을 때: 짧고 낮은 경고 효과음
   - 목숨이 모두 끝나 게임 오버될 때: 내려가는 종료 효과음
2. 화면 위 점수판 오른쪽에 "🔊 효과음 ON/OFF" 토글 버튼을 추가해서 언제든 소리를 켜고 끌 수 있게 해줘.
3. 수정이 끝나면 소스코드를 바로 다운로드할 수 있도록 완성된 단일 HTML 파일로 만들어 줘.`
  },
  {
    id: 'bgm',
    label: '업데이트 2 · +배경음악',
    badge: '2단계 업데이트',
    filename: 'star-catcher-v3-bgm.html',
    summary:
      '효과음에 더해, "게임 시작"을 누르면 경쾌한 아케이드 배경음악(BGM)이 반복 재생되고 ON/OFF 버튼으로 조절할 수 있는 버전입니다.',
    prompt: `방금 효과음을 추가한 게임을 2단계로 업그레이드해 줘!

추가 요청 (업데이트 2단계 - 배경음악 BGM):
1. 외부 음원 파일 없이 Web Audio API로 밝고 경쾌한 아케이드 멜로디 배경음악(BGM)을 반복 재생해 줘.
2. 브라우저 자동 재생 제한에 걸리지 않도록 사용자가 "게임 시작" 버튼을 눌렀을 때 BGM이 시작되게 하고, 게임이 끝나면 BGM이 자동으로 멈추게 해줘.
3. 상단 바에 "🎵 BGM ON/OFF" 버튼을 따로 추가해 효과음과 별개로 배경음악을 켜고 끌 수 있게 해줘.
4. 수정이 끝나면 소스코드를 바로 다운로드할 수 있도록 완성된 단일 HTML 파일로 만들어 줘.`
  },
  {
    id: '3d',
    label: '업데이트 3 · 3D 그래픽',
    badge: '3단계 3D 업그레이드',
    filename: 'star-catcher-v4-3d.html',
    summary:
      '기존 2D 게임을 원근감 있는 3D 하늘 트랙, 입체 금빛 별·먹구름, 바닥 그림자, 3D 빛나는 파티클 효과로 업그레이드한 버전입니다!',
    prompt: `지금까지 만든 게임을 3단계로 멋지게 3D 그래픽 형태로 업그레이드해 줘!

추가 요청 (업데이트 3단계 - 3D 그래픽 변경):
1. 기존 2D 평면 화면을 입체적인 3D 원근감 화면(멀리 지평선에서 플레이어 쪽으로 별과 먹구름이 크기가 커지며 날아오는 3D 깊이감 트랙)으로 바꿔 줘.
2. 입체 별(명암·반짝임)과 입체 먹구름(번개·입체 덩어리), 바닥에 맺히는 원근 그림자, 바구니(3D 캡슐형 패드)의 좌우 기울기 애니메이션을 넣어 줘.
3. 별을 잡거나 먹구름에 부딪힐 때 3D 파티클(불꽃·별빛 조각)이 사방으로 퍼지는 효과를 추가하고, 기존 마우스/터치/키보드 조작과 효과음·BGM은 그대로 유지해 줘.
4. 수정이 끝나면 소스코드를 바로 다운로드할 수 있도록 완성된 단일 HTML 파일로 만들어 줘.`
  }
];

function buildGameHtml(stage: GameStage): string {
  const hasSfx = stage !== 'base';
  const hasBgm = stage === 'bgm' || stage === '3d';
  const is3D = stage === '3d';
  const titleText =
    stage === 'base'
      ? '별똥별 잡기 미니게임'
      : stage === 'sfx'
      ? '별똥별 잡기 (+효과음)'
      : stage === 'bgm'
      ? '별똥별 잡기 (+효과음·BGM)'
      : '별똥별 잡기 3D 에디션';

  const hudButtons = [
    hasSfx
      ? '<button id="sfxBtn" class="hud-toggle" type="button">🔊 효과음 ON</button>'
      : '',
    hasBgm
      ? '<button id="bgmBtn" class="hud-toggle" type="button">🎵 BGM ON</button>'
      : ''
  ]
    .filter(Boolean)
    .join('\n      ');

  const overlayTitle = is3D ? '별똥별 잡기 3D ✨' : '별똥별 잡기';
  const overlaySub = is3D
    ? '3D 하늘 트랙을 따라 다가오는 별을 받고 먹구름을 피하세요!'
    : '금빛 별을 받고 먹구름은 피하세요! (마우스 또는 방향키 ← →)';

  const audioScript = !hasSfx
    ? `    function playSfx() {}
    function startBgm() {}
    function stopBgm() {}`
    : `    let audioCtx = null;
    let sfxEnabled = true;
    let bgmEnabled = ${hasBgm ? 'true' : 'false'};
    let bgmTimer = null;
    let bgmStep = 0;

    function getAudioCtx() {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function() {});
      }
      return audioCtx;
    }

    function playTone(freq, duration, type, volume, delaySec, endFreq) {
      try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const now = ctx.currentTime + (delaySec || 0);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) {
          osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
        }
        gain.gain.setValueAtTime(volume || 0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (e) {}
    }

    function playSfx(kind) {
      if (!sfxEnabled) return;
      if (kind === 'start') {
        playTone(523.25, 0.1, 'triangle', 0.14, 0);
        playTone(659.25, 0.1, 'triangle', 0.14, 0.08);
        playTone(783.99, 0.16, 'triangle', 0.16, 0.16);
      } else if (kind === 'star') {
        playTone(880, 0.09, 'sine', 0.14, 0, 1174.66);
        playTone(1318.5, 0.14, 'triangle', 0.12, 0.06);
      } else if (kind === 'hit') {
        playTone(210, 0.18, 'sawtooth', 0.11, 0, 105);
      } else if (kind === 'gameover') {
        playTone(440, 0.14, 'triangle', 0.12, 0);
        playTone(349.23, 0.14, 'triangle', 0.12, 0.14);
        playTone(261.63, 0.28, 'triangle', 0.14, 0.28);
      }
    }
${
  !hasBgm
    ? `    function startBgm() {}
    function stopBgm() {}`
    : `    const MELODY = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 659.25, 783.99, 1046.5, 880, 783.99, 659.25, 587.33];

    function stopBgm() {
      if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
      }
    }

    function startBgm() {
      stopBgm();
      if (!bgmEnabled || !running) return;
      getAudioCtx();
      bgmStep = 0;
      bgmTimer = setInterval(function() {
        if (!running || !bgmEnabled) return;
        const note = MELODY[bgmStep % MELODY.length];
        playTone(note, 0.16, 'triangle', 0.055, 0);
        if (bgmStep % 4 === 0) {
          playTone(note / 2, 0.24, 'sine', 0.045, 0);
        }
        bgmStep++;
      }, 210);
    }`
}

    const sfxBtn = document.getElementById('sfxBtn');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', function() {
        sfxEnabled = !sfxEnabled;
        sfxBtn.textContent = sfxEnabled ? '🔊 효과음 ON' : '🔇 효과음 OFF';
        sfxBtn.classList.toggle('is-off', !sfxEnabled);
        if (sfxEnabled) playSfx('star');
      });
    }
${
  hasBgm
    ? `    const bgmBtn = document.getElementById('bgmBtn');
    if (bgmBtn) {
      bgmBtn.addEventListener('click', function() {
        bgmEnabled = !bgmEnabled;
        bgmBtn.textContent = bgmEnabled ? '🎵 BGM ON' : '🎵 BGM OFF';
        bgmBtn.classList.toggle('is-off', !bgmEnabled);
        if (bgmEnabled && running) {
          startBgm();
        } else {
          stopBgm();
        }
      });
    }`
    : ''
}`;

  const gameLoopScript = !is3D
    ? `    let score = 0;
    let lives = 3;
    let running = false;
    let items = [];
    let frame = 0;
    const basket = { x: 240, y: 262, w: 84, h: 18, speed: 6 };
    const keys = { left: false, right: false };

    function updateHud() {
      scoreEl.textContent = String(score);
      livesEl.textContent = lives > 0 ? '❤️'.repeat(lives) : '0';
    }

    function resetGame() {
      score = 0;
      lives = 3;
      items = [];
      frame = 0;
      basket.x = (canvas.width - basket.w) / 2;
      updateHud();
      overlay.style.display = 'none';
      running = true;
      playSfx('start');
      startBgm();
      requestAnimationFrame(loop);
    }

    function spawnItem() {
      const isBad = Math.random() < 0.28;
      items.push({
        x: 24 + Math.random() * (canvas.width - 48),
        y: -16,
        vy: 2.3 + Math.random() * 1.8 + Math.min(score / 120, 2.2),
        type: isBad ? 'cloud' : 'star'
      });
    }

    function loop() {
      if (!running) return;
      frame++;
      if (keys.left) basket.x -= basket.speed;
      if (keys.right) basket.x += basket.speed;
      basket.x = Math.max(0, Math.min(canvas.width - basket.w, basket.x));

      if (frame % 38 === 0) spawnItem();

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.roundRect(basket.x, basket.y, basket.w, basket.h, 8);
      ctx.fill();

      ctx.font = '24px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.vy;
        ctx.fillText(it.type === 'star' ? '⭐' : '🌩️', it.x, it.y);

        const hitX = it.x >= basket.x - 10 && it.x <= basket.x + basket.w + 10;
        const hitY = it.y >= basket.y - 10 && it.y <= basket.y + basket.h + 8;

        if (hitX && hitY) {
          if (it.type === 'star') {
            score += 10;
            playSfx('star');
          } else {
            lives -= 1;
            playSfx('hit');
          }
          items.splice(i, 1);
          updateHud();
          if (lives <= 0) {
            running = false;
            stopBgm();
            playSfx('gameover');
            overlay.querySelector('h2').textContent = '게임 종료!';
            overlay.querySelector('p').textContent = '최종 점수: ' + score + '점 — 아주 잘했어요!';
            startBtn.textContent = '다시 시작';
            overlay.style.display = 'flex';
            return;
          }
        } else if (it.y > canvas.height + 24) {
          items.splice(i, 1);
        }
      }

      requestAnimationFrame(loop);
    }

    function moveBasketByClientX(clientX) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const x = (clientX - rect.left) * scaleX - basket.w / 2;
      basket.x = Math.max(0, Math.min(canvas.width - basket.w, x));
    }`
    : `    let score = 0;
    let lives = 3;
    let running = false;
    let items = [];
    let particles = [];
    let frame = 0;
    let playerX = 0; // Normalized 3D lane [-1, 1]
    let targetX = 0;
    let tilt = 0;
    const keys = { left: false, right: false };
    const horizonY = 82;
    const groundBottomY = canvas.height;
    const catcherY = 260;

    function updateHud() {
      scoreEl.textContent = String(score);
      livesEl.textContent = lives > 0 ? '❤️'.repeat(lives) : '0';
    }

    function resetGame() {
      score = 0;
      lives = 3;
      items = [];
      particles = [];
      frame = 0;
      playerX = 0;
      targetX = 0;
      tilt = 0;
      updateHud();
      overlay.style.display = 'none';
      running = true;
      playSfx('start');
      startBgm();
      requestAnimationFrame(loop);
    }

    function spawnItem() {
      const isBad = Math.random() < 0.28;
      items.push({
        wx: (Math.random() * 2 - 1) * 0.92,
        z: 1.0,
        vz: 0.011 + Math.random() * 0.005 + Math.min(score / 6000, 0.009),
        spin: Math.random() * Math.PI * 2,
        type: isBad ? 'cloud' : 'star'
      });
    }

    function spawnBurst(x, y, color) {
      for (let p = 0; p < 12; p++) {
        const ang = (Math.PI * 2 * p) / 12 + Math.random() * 0.3;
        const spd = 2 + Math.random() * 3.2;
        particles.push({
          x: x,
          y: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.2,
          r: 2.5 + Math.random() * 2.5,
          life: 24,
          color: color
        });
      }
    }

    function project3D(wx, z) {
      const depth = Math.max(0.06, 1 - z); // 0 = far horizon, 1 = near camera
      const persp = 0.22 + depth * 0.78;
      const sx = canvas.width / 2 + wx * (canvas.width * 0.42) * persp;
      const groundY = horizonY + depth * (catcherY + 12 - horizonY);
      const arcLift = Math.sin(depth * Math.PI) * 34 + (1 - depth) * 14;
      return { x: sx, y: groundY - arcLift, groundY: groundY, scale: persp };
    }

    function drawBackground3D() {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#bae6fd');
      skyGrad.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvas.width, horizonY);

      const floorGrad = ctx.createLinearGradient(0, horizonY, 0, groundBottomY);
      floorGrad.addColorStop(0, '#dbeafe');
      floorGrad.addColorStop(1, '#eff6ff');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, horizonY, canvas.width, groundBottomY - horizonY);

      // Perspective lanes converging to vanishing point
      const cx = canvas.width / 2;
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.22)';
      ctx.lineWidth = 1.4;
      for (let i = -4; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 26, horizonY);
        ctx.lineTo(cx + i * 115, groundBottomY);
        ctx.stroke();
      }

      // Scrolling horizontal depth lines
      const offset = (frame * 0.018) % 1;
      for (let k = 0; k < 8; k++) {
        const t = ((k + offset) / 8);
        const eased = t * t;
        const y = horizonY + eased * (groundBottomY - horizonY);
        ctx.strokeStyle = 'rgba(37, 99, 235, ' + (0.08 + eased * 0.16).toFixed(2) + ')';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    }

    function draw3DStar(x, y, radius, spin) {
      ctx.save();
      ctx.translate(x, y);
      const squash = 0.72 + Math.abs(Math.cos(spin)) * 0.28;
      ctx.scale(squash, 1);

      const g = ctx.createRadialGradient(-radius * 0.25, -radius * 0.25, radius * 0.15, 0, 0, radius);
      g.addColorStop(0, '#fef08a');
      g.addColorStop(0.55, '#facc15');
      g.addColorStop(1, '#d97706');
      ctx.fillStyle = g;
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = Math.max(1.2, radius * 0.1);

      ctx.beginPath();
      for (let p = 0; p < 10; p++) {
        const rad = p % 2 === 0 ? radius : radius * 0.46;
        const ang = (p * Math.PI) / 5 - Math.PI / 2;
        const px = Math.cos(ang) * rad;
        const py = Math.sin(ang) * rad;
        if (p === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function draw3DCloud(x, y, radius) {
      ctx.save();
      ctx.translate(x, y);
      const grad = ctx.createLinearGradient(0, -radius, 0, radius);
      grad.addColorStop(0, '#94a3b8');
      grad.addColorStop(1, '#334155');
      ctx.fillStyle = grad;
      const puffs = [
        [-radius * 0.52, radius * 0.1, radius * 0.56],
        [radius * 0.52, radius * 0.1, radius * 0.56],
        [0, -radius * 0.2, radius * 0.72],
        [0, radius * 0.18, radius * 0.62]
      ];
      ctx.beginPath();
      for (let i = 0; i < puffs.length; i++) {
        const pf = puffs[i];
        ctx.moveTo(pf[0] + pf[2], pf[1]);
        ctx.arc(pf[0], pf[1], pf[2], 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(0, radius * 0.15);
      ctx.lineTo(-radius * 0.2, radius * 0.65);
      ctx.lineTo(radius * 0.05, radius * 0.65);
      ctx.lineTo(-radius * 0.12, radius * 1.08);
      ctx.lineTo(radius * 0.24, radius * 0.52);
      ctx.lineTo(0, radius * 0.52);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function draw3DCatcher() {
      const cx = canvas.width / 2 + playerX * (canvas.width * 0.42);
      const w = 96;
      const h = 24;

      ctx.save();
      ctx.fillStyle = 'rgba(30, 58, 138, 0.18)';
      ctx.beginPath();
      ctx.ellipse(cx, catcherY + 18, w * 0.5, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(cx, catcherY);
      ctx.rotate(tilt * 0.18);

      const bodyGrad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
      bodyGrad.addColorStop(0, '#60a5fa');
      bodyGrad.addColorStop(0.5, '#2563eb');
      bodyGrad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(0, 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#bfdbfe';
      ctx.beginPath();
      ctx.ellipse(0, -3, w * 0.38, h * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      if (!running) return;
      frame++;

      if (keys.left) targetX -= 0.045;
      if (keys.right) targetX += 0.045;
      targetX = Math.max(-0.96, Math.min(0.96, targetX));
      const prevX = playerX;
      playerX += (targetX - playerX) * 0.35;
      tilt = Math.max(-1, Math.min(1, (playerX - prevX) * 14));

      if (frame % 36 === 0) spawnItem();

      drawBackground3D();

      // Sort farthest to nearest so closer 3D objects render cleanly in front
      items.sort(function(a, b) { return b.z - a.z; });

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.z -= it.vz;
        it.spin += 0.12;

        const proj = project3D(it.wx, it.z);
        const radius = 8 + proj.scale * 16;

        ctx.fillStyle = 'rgba(15, 23, 42, ' + (0.08 + proj.scale * 0.14).toFixed(2) + ')';
        ctx.beginPath();
        ctx.ellipse(proj.x, proj.groundY + 4, radius * 0.85, radius * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();

        if (it.type === 'star') {
          draw3DStar(proj.x, proj.y, radius, it.spin);
        } else {
          draw3DCloud(proj.x, proj.y, radius * 0.92);
        }

        if (it.z <= 0.12 && it.z >= -0.06) {
          if (Math.abs(it.wx - playerX) <= 0.25) {
            if (it.type === 'star') {
              score += 10;
              playSfx('star');
              spawnBurst(proj.x, catcherY - 4, '#facc15');
            } else {
              lives -= 1;
              playSfx('hit');
              spawnBurst(proj.x, catcherY - 4, '#ef4444');
            }
            items.splice(i, 1);
            updateHud();
            if (lives <= 0) {
              running = false;
              stopBgm();
              playSfx('gameover');
              overlay.querySelector('h2').textContent = '게임 종료!';
              overlay.querySelector('p').textContent = '최종 점수: ' + score + '점 — 3D 버전도 멋지죠!';
              startBtn.textContent = '다시 시작';
              overlay.style.display = 'flex';
              return;
            }
            continue;
          }
        }
        if (it.z < -0.14) {
          items.splice(i, 1);
        }
      }

      draw3DCatcher();

      for (let j = particles.length - 1; j >= 0; j--) {
        const pt = particles[j];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.12;
        pt.life--;
        ctx.globalAlpha = Math.max(0, pt.life / 24);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
        if (pt.life <= 0) particles.splice(j, 1);
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(loop);
    }

    function moveBasketByClientX(clientX) {
      const rect = canvas.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      targetX = Math.max(-0.96, Math.min(0.96, nx * 1.15));
    }`;

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${titleText}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif;
      background: linear-gradient(180deg, #e0f2fe 0%, #f8fafc 100%);
      color: #0f172a;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 12px;
      font-size: 14px;
    }
    .hud {
      width: 100%;
      max-width: 560px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      background: #ffffff;
      border: 1px solid #bae6fd;
      border-radius: 12px;
      padding: 10px 14px;
      margin-bottom: 10px;
      font-weight: 700;
      font-size: 14px;
    }
    .hud-group {
      display: inline-flex;
      align-items: center;
      gap: 12px;
    }
    .hud-toggle {
      border: 1px solid #bfdbfe;
      background: #eff6ff;
      color: #1d4ed8;
      border-radius: 8px;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .hud-toggle.is-off {
      background: #f1f5f9;
      border-color: #cbd5e1;
      color: #64748b;
    }
    .canvas-wrap {
      position: relative;
      width: 100%;
      max-width: 560px;
    }
    canvas {
      display: block;
      width: 100%;
      height: auto;
      background: linear-gradient(180deg, #eff6ff 0%, #ffffff 100%);
      border: 2px solid #93c5fd;
      border-radius: 14px;
      touch-action: none;
    }
    .overlay {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 14px;
      text-align: center;
      padding: 20px;
    }
    .overlay h2 {
      margin: 0;
      font-size: 22px;
      color: #1e3a8a;
    }
    .overlay p {
      margin: 0;
      font-size: 14px;
      color: #475569;
    }
    .btn {
      padding: 10px 22px;
      border: none;
      border-radius: 10px;
      background: #2563eb;
      color: #ffffff;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }
    .btn:hover { background: #1d4ed8; }
    .hint {
      margin-top: 8px;
      font-size: 13px;
      color: #475569;
    }
  </style>
</head>
<body>
  <div class="hud">
    <div class="hud-group">
      <span>점수: <strong id="score">0</strong>점</span>
      <span>목숨: <strong id="lives">❤️❤️❤️</strong></span>
    </div>
${
  hudButtons
    ? `    <div class="hud-group">\n      ${hudButtons}\n    </div>`
    : ''
}
  </div>
  <div class="canvas-wrap">
    <canvas id="game" width="560" height="300"></canvas>
    <div id="overlay" class="overlay">
      <h2>${overlayTitle}</h2>
      <p>${overlaySub}</p>
      <button id="startBtn" class="btn">게임 시작</button>
    </div>
  </div>
  <div class="hint">Tip: 마우스/터치로 움직이거나 키보드 ← → 키를 눌러 조종하세요.</div>

  <script>
    const canvas = document.getElementById('game');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('score');
    const livesEl = document.getElementById('lives');
    const overlay = document.getElementById('overlay');
    const startBtn = document.getElementById('startBtn');

${audioScript}

${gameLoopScript}

    canvas.addEventListener('mousemove', (e) => moveBasketByClientX(e.clientX));
    canvas.addEventListener('touchmove', (e) => {
      if (e.touches[0]) moveBasketByClientX(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') keys.left = true;
      if (e.key === 'ArrowRight') keys.right = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft') keys.left = false;
      if (e.key === 'ArrowRight') keys.right = false;
    });

    startBtn.addEventListener('click', resetGame);
  </script>
</body>
</html>`;
}

export function HtmlGamePlayground() {
  const [stage, setStage] = useState<GameStage>('base');
  const [tab, setTab] = useState<'play' | 'prompt' | 'code'>('play');
  const [copied, setCopied] = useState<string | null>(null);

  const currentMeta = STAGE_META.find((item) => item.id === stage) ?? STAGE_META[0];
  const activeHtml = useMemo(() => buildGameHtml(stage), [stage]);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([activeHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentMeta.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title">
          <Gamepad2 size={20} color="#2563eb" />
          <span>HTML 미니게임 실습실: 별똥별 잡기 (4단계 진화 체험)</span>
        </div>
        <span className="widget-badge">{currentMeta.badge}</span>
      </div>

      <div className="game-stage-bar" role="group" aria-label="게임 업그레이드 단계 선택">
        {STAGE_META.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`game-stage-btn ${stage === item.id ? 'is-active' : ''}`}
            onClick={() => setStage(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="game-stage-desc">
        <Sparkles size={15} color="#2563eb" style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>{currentMeta.summary}</span>
      </div>

      <div className="tab-row" role="tablist">
        <button
          type="button"
          className={`tab-btn ${tab === 'play' ? 'is-active' : ''}`}
          onClick={() => setTab('play')}
        >
          1. 직접 플레이
        </button>
        <button
          type="button"
          className={`tab-btn ${tab === 'prompt' ? 'is-active' : ''}`}
          onClick={() => setTab('prompt')}
        >
          2. 이 단계 프롬프트
        </button>
        <button
          type="button"
          className={`tab-btn ${tab === 'code' ? 'is-active' : ''}`}
          onClick={() => setTab('code')}
        >
          3. 완성된 HTML 코드
        </button>
      </div>

      {tab === 'play' && (
        <div>
          <iframe
            key={stage}
            title={`별똥별 잡기 HTML 미니게임 - ${currentMeta.label}`}
            className="game-iframe"
            srcDoc={activeHtml}
            sandbox="allow-scripts"
          />
        </div>
      )}

      {tab === 'prompt' && (
        <div className="code-block-wrap">
          <div className="code-block-header">
            <span className="code-block-label">
              {currentMeta.label} — ChatGPT에 이어서 요청해 보세요
            </span>
            <button
              type="button"
              className="copy-btn"
              onClick={() => handleCopy(currentMeta.prompt, `prompt-${stage}`)}
            >
              {copied === `prompt-${stage}` ? <Check size={14} /> : <Copy size={14} />}
              {copied === `prompt-${stage}` ? '복사됨!' : '프롬프트 복사'}
            </button>
          </div>
          <pre className="code-pre">{currentMeta.prompt}</pre>
        </div>
      )}

      {tab === 'code' && (
        <div className="code-block-wrap">
          <div className="code-block-header">
            <span className="code-block-label">{currentMeta.filename} (단일 파일)</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(activeHtml, `html-${stage}`)}
              >
                {copied === `html-${stage}` ? <Check size={14} /> : <Copy size={14} />}
                {copied === `html-${stage}` ? '복사됨!' : '코드 복사'}
              </button>
              <button type="button" className="copy-btn" onClick={handleDownload}>
                <Download size={14} />
                HTML 파일 다운로드
              </button>
            </div>
          </div>
          <pre className="code-pre" style={{ maxHeight: '320px', overflowY: 'auto' }}>
            {activeHtml}
          </pre>
        </div>
      )}
    </div>
  );
}
