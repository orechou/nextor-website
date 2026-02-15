import { useEffect, useRef, useState } from 'react';

interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
}

interface IntersectionObserverResult {
  isIntersecting: boolean;
  entry: IntersectionObserverEntry | null;
}

type RefCallback = (node: HTMLElement | null) => void;
type Ref = HTMLElement | null;

/**
 * Hook to observe when an element enters the viewport
 */
export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): [{ current: Ref }, IntersectionObserverResult] {
  const { threshold = 0.1, root = null, rootMargin = '0px', triggerOnce = false } = options;

  const ref = useRef<HTMLElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setEntry(entry);

        if (entry.isIntersecting) {
          setIsIntersecting(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsIntersecting(false);
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, triggerOnce]);

  return [ref, { isIntersecting, entry }];
}

/**
 * Simpler hook that just returns a boolean for viewport visibility
 */
export function useInView(options: UseIntersectionObserverOptions = {}): [{ current: Ref }, boolean] {
  const [ref, result] = useIntersectionObserver(options);
  return [ref, result.isIntersecting];
}
