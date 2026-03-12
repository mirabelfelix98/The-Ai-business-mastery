import { useState, useEffect } from 'react';

const DURATION = 48 * 60 * 60;
const STORAGE_KEY = 'aibm_timer_end';

export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({ h: '48', m: '00', s: '00', pct: 0 });

  useEffect(() => {
    function getEndTime() {
      let end = localStorage.getItem(STORAGE_KEY);
      const now = Math.floor(Date.now() / 1000);
      if (!end || parseInt(end) <= now) {
        end = (now + DURATION).toString();
        localStorage.setItem(STORAGE_KEY, end);
      }
      return parseInt(end);
    }

    function pad(n: number) { return String(n).padStart(2, '0'); }

    function tick() {
      const now = Math.floor(Date.now() / 1000);
      let end = getEndTime();
      let remaining = end - now;

      if (remaining <= 0) {
        localStorage.removeItem(STORAGE_KEY);
        end = getEndTime();
        remaining = DURATION;
      }

      const h = Math.floor(remaining / 3600);
      const m = Math.floor((remaining % 3600) / 60);
      const s = remaining % 60;

      setTimeLeft({
        h: pad(h),
        m: pad(m),
        s: pad(s),
        pct: ((DURATION - remaining) / DURATION) * 100
      });
    }

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return timeLeft;
}
