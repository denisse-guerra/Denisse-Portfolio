import * as React from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const GLYPHS = "!<>-_\\/[]{}=+*^?#";

type ScrambleTextProps = {
  text: string;
  className?: string;
  /** ms between letters starting to resolve */
  stagger?: number;
  /** random glyphs shown per letter before it settles */
  scrambles?: number;
};

/**
 * The "Hi, I'm Denisse" intro from the first portfolio: each letter flickers
 * through code glyphs, then settles, left to right. Plays once on mount.
 * Screen readers get the plain text; reduced motion shows it settled.
 */
function ScrambleText({ text, className, stagger = 70, scrambles = 9 }: ScrambleTextProps) {
  const reduceMotion = useReducedMotion();
  const letters = React.useMemo(() => text.split(""), [text]);
  const [frame, setFrame] = React.useState<string[] | null>(() =>
    reduceMotion ? null : letters.map(() => ""),
  );

  React.useEffect(() => {
    if (reduceMotion) {
      setFrame(null);
      return;
    }
    const start = performance.now();
    const tick = 50;
    const id = window.setInterval(() => {
      const elapsed = performance.now() - start;
      let done = true;
      const next = letters.map((ch, i) => {
        const t = elapsed - i * stagger;
        if (t < 0) {
          done = false;
          return "";
        }
        if (ch === " " || t >= scrambles * tick) return ch;
        done = false;
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      });
      setFrame(done ? null : next);
      if (done) window.clearInterval(id);
    }, tick);
    return () => window.clearInterval(id);
  }, [letters, reduceMotion, stagger, scrambles]);

  return (
    <span className={cn("dm-scramble", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {frame === null
          ? text
          : frame.map((ch, i) => (
              <span key={i} className={ch !== letters[i] ? "dm-scramble-glyph" : undefined}>
                {ch === "" ? "\u00a0" : ch}
              </span>
            ))}
      </span>
    </span>
  );
}

export { ScrambleText };
export default ScrambleText;
