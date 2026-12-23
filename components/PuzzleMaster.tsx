"use client";
import { useEffect, useState } from "react";

const levels = { Easy: { size: 3, par: 3, base: 1000 }, Medium: { size: 4, par: 6, base: 2000 }, Hard: { size: 5, par: 9, base: 3000 } };
type Level = keyof typeof levels;

// Tapping a tile flips it and its direct neighbours
function flip(grid: boolean[], i: number, size: number) {
  return grid.map((on, j) => {
    const dist = Math.abs((i % size) - (j % size)) + Math.abs(Math.floor(i / size) - Math.floor(j / size));
    return dist <= 1 ? !on : on;
  });
}
// Scrambling from a solved board guarantees every puzzle can be solved
function scramble(size: number, par: number) {
  let grid: boolean[];
  do {
    grid = Array(size * size).fill(true);
    const taps = new Set<number>();
    while (taps.size < par) taps.add(Math.floor(Math.random() * size * size));
    taps.forEach(i => { grid = flip(grid, i, size); });
  } while (grid.every(Boolean));
  return grid;
}

export default function PuzzleMaster() {
  const [level, setLevel] = useState<Level>("Easy");
  const [screen, setScreen] = useState<"intro" | "play" | "result">("intro");
  const [grid, setGrid] = useState<boolean[]>([]);
  const [start, setStart] = useState<boolean[]>([]);
  const [moves, setMoves] = useState(0);
  const [began, setBegan] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const { size, par, base } = levels[level];

  useEffect(() => {
    try { setBest(Number(localStorage.getItem(`pm-${level}`)) || 0); } catch { setBest(0); }
  }, [level]);
  useEffect(() => {
    if (screen !== "play") return;
    const t = setInterval(() => setSeconds(Math.floor((Date.now() - began) / 1000)), 250);
    return () => clearInterval(t);
  }, [screen, began]);

  function begin(board = scramble(size, par)) {
    setGrid(board); setStart(board); setMoves(0); setSeconds(0); setBegan(Date.now()); setScreen("play");
  }
  function tap(i: number) {
    const next = flip(grid, i, size);
    setGrid(next); setMoves(moves + 1);
    if (!next.every(Boolean)) return;
    const time = Math.floor((Date.now() - began) / 1000);
    const total = Math.max(100, base - Math.max(0, moves + 1 - par) * 20 - time * 2);
    setSeconds(time); setScore(total); setScreen("result");
    if (total > best) { setBest(total); try { localStorage.setItem(`pm-${level}`, String(total)); } catch {} }
  }

  if (screen === "intro") return <>
    <h1>Puzzle <span className="text-gold">Master</span></h1>
    <p className="card my-4">Light up every tile. Tapping a tile flips it and the tiles above, below, left and right. Fewer moves and faster times score higher.</p>
    <div className="flex gap-2">{(Object.keys(levels) as Level[]).map(l =>
      <button key={l} onClick={() => setLevel(l)} aria-pressed={l === level} className={`btn flex-1 ${l === level ? "btn-primary" : "btn-ghost"}`}>{l}</button>)}</div>
    <p className="my-3 text-silver">Your best on this phone: {best || "none yet"}</p>
    <button className="btn btn-primary w-full" onClick={() => begin()}>Start practice</button>
  </>;

  if (screen === "result") return <div className="card text-center">
    <h1 className="text-gold">Solved!</h1>
    <p className="my-3 text-4xl font-black">{score}</p>
    <p>{level} · {moves} moves · {seconds}s</p>
    <p className="text-silver my-2">Best: {best}. Practice scores are not verified or ranked.</p>
    <button className="btn btn-primary w-full mt-3" onClick={() => begin()}>New puzzle</button>
    <button className="btn btn-ghost w-full mt-3" onClick={() => setScreen("intro")}>Change level</button>
  </div>;

  return <div className="mx-auto max-w-sm">
    <p className="flex justify-between font-bold mb-3"><span>{level}</span><span>Moves: {moves}</span><span>Time: {seconds}s</span></p>
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>{grid.map((on, i) =>
      <button key={i} onClick={() => tap(i)} aria-label={`Tile ${i + 1}, ${on ? "on" : "off"}`}
        className={`aspect-square touch-manipulation rounded-xl border ${on ? "bg-electric border-sky shadow-[0_0_14px_#1e7bff]" : "bg-panel border-silver/30"}`} />)}</div>
    <div className="flex gap-2 mt-4">
      <button className="btn btn-ghost flex-1" onClick={() => begin(start)}>Restart</button>
      <button className="btn btn-ghost flex-1" onClick={() => setScreen("intro")}>Quit</button>
    </div>
  </div>;
}
