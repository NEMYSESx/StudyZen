import { useEffect, useRef, useState } from 'react';

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const targetRef = useRef<HTMLElement>(null);

  const { threshold = 0, root = null, rootMargin = '0%', freezeOnceVisible = false } = options;

  useEffect(() => {
    const node = targetRef.current;
    
    if (!node || typeof IntersectionObserver !== 'function') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isElementIntersecting = entry.isIntersecting;
        
        if (!hasBeenVisible && isElementIntersecting) {
          setHasBeenVisible(true);
        }

        if (!freezeOnceVisible || !hasBeenVisible) {
          setIsIntersecting(isElementIntersecting);
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.unobserve(node);
    };
  }, [threshold, root, rootMargin, freezeOnceVisible, hasBeenVisible]);

  return {
    ref: targetRef,
    isIntersecting,
    hasBeenVisible,
  };
}
