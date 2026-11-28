import { useState } from 'react';
import { Check, Copy, Download, Gamepad2 } from 'lucide-react';

const CHATGPT_GAME_PROMPT = `초보자가 웹 브라우저에서 바로 열어서 해볼 수 있도록 HTML, CSS, JavaScript를 파일 하나에 모두 담은 "별똥별 잡기" 미니 게임을 만들어줘.

조건:
1. 밝고 상쾌한 하늘색 배경 테마를 사용해줘.
2. 마우스 움직임 또는 키보드 좌우 화살표(모바일은 터치 드래그)로 아래쪽 바구니를 움직일 수 있게 해줘.
3. 위에서 떨어지는 금빛 별을 받으면 +10점, 먹구름에 닿으면 목숨(하트 3개)이 1개 줄어들게 해줘.
4. 화면 위쪽에 점수와 남은 목숨을 크고 선명한 글씨(14px 이상)로 보여주고, 게임이 끝나면 "다시 시작" 버튼을 띄워줘.
5. 복사해서 game.html로 저장하면 바로 실행되도록 <!DOCTYPE html>부터 완성된 코드 한 덩어리로 작성해줘.
6. 소스코드를 바로 다운로드할 수 있도록 HTML 파일로 만들어 줘.`;

const GAME_HTML_CODE = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>별똥별 잡기 미니게임</title>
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
      justify-content: space-between;
      align-items: center;
      background: #ffffff;
      border: 1px solid #bae6fd;
      border-radius: 12px;
      padding: 10px 16px;
      margin-bottom: 10px;
      font-weight: 700;
      font-size: 15px;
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
      background: rgba(255, 255, 255, 0.88);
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
    <span>점수: <strong id="score">0</strong>점</span>
    <span>목숨: <strong id="lives">❤️❤️❤️</strong></span>
  </div>
  <div class="canvas-wrap">
    <canvas id="game" width="560" height="300"></canvas>
    <div id="overlay" class="overlay">
      <h2>별똥별 잡기</h2>
      <p>금빛 별을 받고 먹구름은 피하세요! (마우스 또는 방향키 ← →)</p>
      <button id="startBtn" class="btn">게임 시작</button>
    </div>
  </div>
  <div class="hint">Tip: 마우스/터치로 움직이거나 키보드 ← → 키를 눌러 바구니를 조종하세요.</div>

  <script>
    const canvas = document.getElementById('game');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('score');
    const livesEl = document.getElementById('lives');
    const overlay = document.getElementById('overlay');
    const startBtn = document.getElementById('startBtn');

    let score = 0;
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

      // Draw basket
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
          } else {
            lives -= 1;
          }
          items.splice(i, 1);
          updateHud();
          if (lives <= 0) {
            running = false;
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
    }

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

export function HtmlGamePlayground() {
  const [tab, setTab] = useState<'play' | 'prompt' | 'code'>('play');
  const [copied, setCopied] = useState<string | null>(null);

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
    const blob = new Blob([GAME_HTML_CODE], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'star-catcher-game.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="widget-card">
      <div className="widget-header">
        <div className="widget-title">
          <Gamepad2 size={20} color="#2563eb" />
          <span>HTML 미니게임 실습실: 별똥별 잡기</span>
        </div>
        <span className="widget-badge">단일 HTML 체험</span>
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
          2. ChatGPT 프롬프트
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
            title="별똥별 잡기 HTML 미니게임"
            className="game-iframe"
            srcDoc={GAME_HTML_CODE}
            sandbox="allow-scripts"
          />
        </div>
      )}

      {tab === 'prompt' && (
        <div className="code-block-wrap">
          <div className="code-block-header">
            <span className="code-block-label">ChatGPT에 그대로 붙여넣어 보세요</span>
            <button
              type="button"
              className="copy-btn"
              onClick={() => handleCopy(CHATGPT_GAME_PROMPT, 'prompt')}
            >
              {copied === 'prompt' ? <Check size={14} /> : <Copy size={14} />}
              {copied === 'prompt' ? '복사됨!' : '프롬프트 복사'}
            </button>
          </div>
          <pre className="code-pre">{CHATGPT_GAME_PROMPT}</pre>
        </div>
      )}

      {tab === 'code' && (
        <div className="code-block-wrap">
          <div className="code-block-header">
            <span className="code-block-label">star-catcher-game.html (단일 파일)</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(GAME_HTML_CODE, 'html')}
              >
                {copied === 'html' ? <Check size={14} /> : <Copy size={14} />}
                {copied === 'html' ? '복사됨!' : '코드 복사'}
              </button>
              <button type="button" className="copy-btn" onClick={handleDownload}>
                <Download size={14} />
                HTML 파일 다운로드
              </button>
            </div>
          </div>
          <pre className="code-pre" style={{ maxHeight: '320px', overflowY: 'auto' }}>
            {GAME_HTML_CODE}
          </pre>
        </div>
      )}
    </div>
  );
}
