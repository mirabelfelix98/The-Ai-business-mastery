import { useState, useEffect, useRef } from 'react';
import { useInView } from 'motion/react';

function easeOutQuart(t: number) { return 1 - Math.pow(1 - t, 4); }

export function useCountUp(target: number, duration = 2200) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (!isInView) return;

    let start: number;
    let animationFrame: number;

    function update(now: number) {
      if (!start) start = now;
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    }

    animationFrame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration, isInView]);

  return { count, ref };
}
