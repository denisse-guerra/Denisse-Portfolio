"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type SpringOptions,
} from "motion/react";

import { cn } from "@/lib/utils";

type BubbleColors = {
  first: string;
  second: string;
  third: string;
  fourth: string;
  fifth: string;
  sixth: string;
};

type BubbleBackgroundProps = React.ComponentProps<"div"> & {
  interactive?: boolean;
  /**
   * Follow the pointer anywhere on the page instead of only over this element.
   * Needed when the background sits behind other content (fixed page backdrop),
   * because the content would otherwise swallow the mouse events.
   */
  trackWindow?: boolean;
  transition?: SpringOptions;
  colors?: BubbleColors;
};

/** Dark Miami palette: flamingo, neon violet, Biscayne teal, sunset orange, peach, cursor pink. */
const DARK_MIAMI_BUBBLES: BubbleColors = {
  first: "255,94,158",
  second: "176,86,255",
  third: "40,214,200",
  fourth: "255,128,82",
  fifth: "255,170,120",
  sixth: "255,140,205",
};

function BubbleBackground({
  ref,
  className,
  children,
  interactive = false,
  trackWindow = false,
  transition = { stiffness: 100, damping: 20 },
  colors = DARK_MIAMI_BUBBLES,
  style,
  ...props
}: BubbleBackgroundProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

  const reduceMotion = useReducedMotion();
  const isInteractive = interactive && !reduceMotion;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, transition);
  const springY = useSpring(mouseY, transition);

  const rectRef = React.useRef<DOMRect | null>(null);
  const rafIdRef = React.useRef<number | null>(null);

  React.useLayoutEffect(() => {
    const updateRect = () => {
      if (containerRef.current) {
        rectRef.current = containerRef.current.getBoundingClientRect();
      }
    };

    updateRect();

    const el = containerRef.current;
    const ro = new ResizeObserver(updateRect);
    if (el) ro.observe(el);

    window.addEventListener("resize", updateRect);
    window.addEventListener("scroll", updateRect, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateRect);
      window.removeEventListener("scroll", updateRect);
    };
  }, []);

  React.useEffect(() => {
    if (!isInteractive) return;

    const target: HTMLElement | Window | null = trackWindow ? window : containerRef.current;
    if (!target) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = rectRef.current;
      if (!rect) return;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(() => {
        mouseX.set(e.clientX - centerX);
        mouseY.set(e.clientY - centerY);
      });
    };

    target.addEventListener("mousemove", handleMouseMove as EventListener, {
      passive: true,
    });
    return () => {
      target.removeEventListener("mousemove", handleMouseMove as EventListener);
      if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current);
    };
  }, [isInteractive, trackWindow, mouseX, mouseY]);

  // Reduced motion: keep the colors, stop the drifting.
  const loop = (values: Record<string, number[] | number>, duration: number, ease: "easeInOut" | "linear") =>
    reduceMotion
      ? {}
      : { animate: values, transition: { duration, ease, repeat: Infinity } };

  const cssVars = {
    "--first-color": colors.first,
    "--second-color": colors.second,
    "--third-color": colors.third,
    "--fourth-color": colors.fourth,
    "--fifth-color": colors.fifth,
    "--sixth-color": colors.sixth,
  } as React.CSSProperties;

  return (
    <div
      ref={containerRef}
      data-slot="bubble-background"
      className={cn(
        "relative size-full overflow-hidden bg-gradient-to-br from-[#35122D] via-[#2B0E25] to-[#1F081A]",
        className,
      )}
      style={{ ...cssVars, ...style }}
      {...props}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-0 left-0 w-0 h-0"
        aria-hidden="true"
      >
        <defs>
          <filter id="bubble-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div
        className="absolute inset-0"
        style={{ filter: "url(#bubble-goo) blur(40px)" }}
      >
        <motion.div
          className="absolute rounded-full size-[80%] top-[10%] left-[10%] mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--first-color),0.8)_0%,rgba(var(--first-color),0)_50%)]"
          {...loop({ y: [-50, 50, -50] }, 30, "easeInOut")}
          style={{ transform: "translateZ(0)", willChange: "transform" }}
        />

        <motion.div
          className="absolute inset-0 flex justify-center items-center origin-[calc(50%-400px)]"
          {...loop({ rotate: 360 }, 20, "linear")}
          style={{ transform: "translateZ(0)", willChange: "transform" }}
        >
          <div className="rounded-full size-[80%] top-[10%] left-[10%] mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--second-color),0.8)_0%,rgba(var(--second-color),0)_50%)]" />
        </motion.div>

        <motion.div
          className="absolute inset-0 flex justify-center items-center origin-[calc(50%+400px)]"
          {...loop({ rotate: 360 }, 40, "linear")}
          style={{ transform: "translateZ(0)", willChange: "transform" }}
        >
          <div className="absolute rounded-full size-[80%] bg-[radial-gradient(circle_at_center,rgba(var(--third-color),0.8)_0%,rgba(var(--third-color),0)_50%)] mix-blend-hard-light top-[calc(50%+200px)] left-[calc(50%-500px)]" />
        </motion.div>

        <motion.div
          className="absolute rounded-full size-[80%] top-[10%] left-[10%] mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--fourth-color),0.8)_0%,rgba(var(--fourth-color),0)_50%)] opacity-70"
          {...loop({ x: [-50, 50, -50] }, 40, "easeInOut")}
          style={{ transform: "translateZ(0)", willChange: "transform" }}
        />

        <motion.div
          className="absolute inset-0 flex justify-center items-center origin-[calc(50%_-_800px)_calc(50%_+_200px)]"
          {...loop({ rotate: 360 }, 20, "linear")}
          style={{ transform: "translateZ(0)", willChange: "transform" }}
        >
          <div className="absolute rounded-full size-[160%] mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--fifth-color),0.8)_0%,rgba(var(--fifth-color),0)_50%)] top-[calc(50%-80%)] left-[calc(50%-80%)]" />
        </motion.div>

        {isInteractive && (
          <motion.div
            className="absolute rounded-full size-full mix-blend-hard-light bg-[radial-gradient(circle_at_center,rgba(var(--sixth-color),0.8)_0%,rgba(var(--sixth-color),0)_50%)] opacity-70"
            style={{
              x: springX,
              y: springY,
              transform: "translateZ(0)",
              willChange: "transform",
            }}
          />
        )}
      </div>

      {children}
    </div>
  );
}

export { BubbleBackground, DARK_MIAMI_BUBBLES, type BubbleBackgroundProps, type BubbleColors };

export default BubbleBackground;
