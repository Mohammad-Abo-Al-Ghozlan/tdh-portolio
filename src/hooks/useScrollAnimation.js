import { useEffect, useRef, useState } from 'react';

/**
 * Hook to trigger animations when elements enter the viewport
 * Usage: const { ref, isVisible } = useScrollAnimation();
 * Then add ref to element and apply CSS class when isVisible is true
 */
export function useScrollAnimation(threshold = 0.15) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stop observing after animation is triggered
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    const currentElement = ref.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [threshold]);

  return { ref, isVisible };
}
