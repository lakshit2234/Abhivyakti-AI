import { Children, isValidElement, cloneElement, useEffect, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from "react";

/** Adds `is-in` once the element scrolls into view (IntersectionObserver). */
export function useInView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

interface Props {
  children: ReactNode;
  className?: string;
}

/**
 * Wraps its direct children: each one fades + slides up, staggered, when the group enters
 * the viewport. Reduced-motion users see everything immediately (see index.css).
 */
export function Reveal({ children, className = "" }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();
  let i = 0;
  return (
    <div ref={ref} className={`${className} ${inView ? "is-in" : ""}`}>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<{ className?: string; style?: CSSProperties }>;
        const idx = i++;
        return cloneElement(el, {
          className: `${el.props.className ?? ""} reveal-item`,
          style: { ...el.props.style, ["--i" as string]: idx } as CSSProperties,
        });
      })}
    </div>
  );
}
