'use client';
import React, { useEffect, useRef, useState } from 'react';

export default function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(null);
  const rafRef = useRef(null);

  const start = () => {
    if (running) return;
    startRef.current = performance.now() - elapsed;
    setRunning(true);
  };

  const pause = () => {
    if (!running) return;
    setRunning(false);
  };

  const reset = () => {
    setRunning(false);
    setElapsed(0);
    startRef.current = null;
  };

  useEffect(() => {
    const tick = () => {
      if (running && startRef.current != null) {
        const now = performance.now();
        setElapsed(now - startRef.current);
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    if (running) {
      rafRef.current = requestAnimationFrame(tick);
    }
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [running]);

  useEffect(() => {
    const handler = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        running ? pause() : start();
      } else if (e.key.toLowerCase() === 'r') {
        reset();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [running, elapsed]);

  const formatTime = (ms) => {
    const total = Math.max(0, Math.floor(ms));
    const msPart = total % 1000;
    const secondsTotal = Math.floor(total / 1000);
    const seconds = secondsTotal % 60;
    const minutes = Math.floor(secondsTotal / 60);
    const pad = (n, z = 2) => n.toString().padStart(z, '0');
    return `${pad(minutes)}:${pad(seconds)}.${msPart.toString().padStart(3, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-8">⏱ Stopwatch</h1>
      <div className="text-6xl font-mono mb-6">{formatTime(elapsed)}</div>

      <div className="flex gap-4 mb-8">
        {!running ? (
          <button
            onClick={start}
            className="bg-green-500 px-6 py-2 rounded-lg text-lg hover:bg-green-600"
          >
            Start
          </button>
        ) : (
          <button
            onClick={pause}
            className="bg-yellow-500 px-6 py-2 rounded-lg text-lg hover:bg-yellow-600"
          >
            Pause
          </button>
        )}
        <button
          onClick={reset}
          className="bg-red-500 px-6 py-2 rounded-lg text-lg hover:bg-red-600"
        >
          Reset
        </button>
      </div>

      <p className="text-gray-400 text-sm">
        Press <span className="text-white font-semibold">Space</span> to Start/Pause,{' '}
        <span className="text-white font-semibold">R</span> to Reset.
      </p>
    </div>
  );
}