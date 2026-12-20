import * as React from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type RotatingHeadlineProps = {
  /** The part that always leads, e.g. "I build sensitive technology" */
  lead: string;
  /** Endings typed out one after another, on a loop */
  endings: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
};

/**
 * Headline with a fixed lead and a typewriter ending that cycles, adapted from
 * the first portfolio's "I am a trusted partner…" carousel. The ending line
 * reserves room for the longest option, so the page never jumps.
 * Screen readers and reduced-motion visitors get the first ending as static text.
 */
function RotatingHeadline({
  lead,
  endings,
  className,
  typingSpeed = 70,
  deletingSpeed = 35,
  pauseDuration = 2600,
}: RotatingHeadlineProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [text, setText] = React.useState(endings[0]);
  const [phase, setPhase] = React.useState<"pause" | "delete" | "type">("pause");

  React.useEffect(() => {
    if (reduceMotion) return;
    const target = endings[index];
    let t: number;
    if (phase === "pause") {
      t = window.setTimeout(() => setPhase("delete"), pauseDuration);
    } else if (phase === "delete") {
      if (text.length > 0) t = window.setTimeout(() => setText(text.slice(0, -1)), deletingSpeed);
      else {
        setIndex((i) => (i + 1) % endings.length);
        setPhase("type");
        return;
      }
    } else {
      if (text.length < target.length) t = window.setTimeout(() => setText(target.slice(0, text.length + 1)), typingSpeed);
      else {
        setPhase("pause");
        return;
      }
    }
    return () => window.clearTimeout(t);
  }, [text, phase, index, endings, reduceMotion, typingSpeed, deletingSpeed, pauseDuration]);

  const longest = endings.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <h1 id="hero-heading" className={cn("dm-rotating", className)}>
      <span className="sr-only">
        {lead} {endings[0]}
      </span>
      <span aria-hidden="true">
        <span className="dm-rotating-lead">{lead}</span>{" "}
        <span className="dm-rotating-slot">
          {/* invisible copy of the longest ending holds the height */}
          <span className="dm-rotating-ghost">{longest}</span>
          <span className="dm-rotating-live">
            {reduceMotion ? endings[0] : text}
            {!reduceMotion && <span className="dm-rotating-cursor" />}
          </span>
        </span>
      </span>
    </h1>
  );
}

export { RotatingHeadline };
export default RotatingHeadline;
