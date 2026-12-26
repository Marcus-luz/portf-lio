import { useEffect, useRef, useState } from 'react';

const SPRITE = ['x.....x', '.x...x.', '..xxx..', 'xxoxoxx', '..xxx..', 'xxxxxxx', '..xxx..', 'x.x.x.x'];
const W = 640, H = 320, S = 6;
const speed = () => (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random() * 1.5);
const spawn = () => ({ x: Math.random() * (W - 7 * S), y: Math.random() * (H - 8 * S), vx: speed(), vy: speed() });

const readBest = () => { try { return Number(localStorage.getItem('bugs')) || 0; } catch { return 0; } };

export function BugHunt() {
  const ref = useRef<HTMLCanvasElement>(null);
  const bugs = useRef(Array.from({ length: 4 }, spawn));
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(readBest);
  const playing = time > 0;

  useEffect(() => {
    const ctx = ref.current!.getContext('2d')!;
    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const b of bugs.current) {
        if (playing) {
          b.x += b.vx; b.y += b.vy;
          if (b.x < 0 || b.x > W - 7 * S) b.vx *= -1;
          if (b.y < 0 || b.y > H - 8 * S) b.vy *= -1;
        }
        SPRITE.forEach((row, y) => [...row].forEach((c, x) => {
          if (c === '.') return;
          ctx.fillStyle = c === 'o' ? '#fff' : '#ff715b';
          ctx.fillRect(Math.round(b.x) + x * S, Math.round(b.y) + y * S, S, S);
        }));
      }
      if (playing) frame = requestAnimationFrame(draw);
    };
    draw();
    const clock = playing ? setInterval(() => setTime(t => t - 1), 1000) : undefined;
    return () => { cancelAnimationFrame(frame); clearInterval(clock); };
  }, [playing]);

  const hit = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    const i = bugs.current.findIndex(b => x > b.x - 12 && x < b.x + 54 && y > b.y - 12 && y < b.y + 60);
    if (!playing || i < 0) return;
    bugs.current[i] = spawn();
    const n = score + 1;
    setScore(n);
    if (n > best) {
      setBest(n);
      try { localStorage.setItem('bugs', String(n)); } catch { /* sem armazenamento */ }
    }
  };

  return (
    <>
      <div className="game">
        <canvas ref={ref} width={W} height={H} onPointerDown={hit} aria-label="Jogo de caçar bugs" />
        {!playing && (
          <button type="button" className="btn" onClick={() => { setScore(0); setTime(20); }}>
            {score ? 'Jogar de novo' : 'Começar'}
          </button>
        )}
      </div>
      <p aria-live="polite">Tempo: {time}s, bugs: {score}, recorde: {best}</p>
    </>
  );
}
