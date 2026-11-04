"use client";

import { useEffect, useRef, useState } from "react";

export default function Counter({ target, duration = 500,className="" }) {
  const [count, setCount] = useState(1);
  const ref = useRef(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    let animationFrame;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted.current) {
        hasStarted.current = true;
        observer.disconnect();

        const startTime = performance.now();

        const animate = (currentTime) => {
          const progress = Math.min(
            (currentTime - startTime) / duration,
            1
          );

          const currentCount = Math.floor(
            1 + (target - 1) * progress
          );

          setCount(currentCount);

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        animationFrame = requestAnimationFrame(animate);
      }
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [target, duration]);

  return <span ref={ref} className={className}>{count.toLocaleString("en-US")}+</span>;
}