"use client";

import { useEffect, useRef, useState } from "react";

interface StepItem {
  number: number;
  title: string;
  description: string;
  align: "start" | "end";
}

interface Point {
  x: number;
  y: number;
}

interface PathGeometry {
  width: number;
  height: number;
  d: string;
  nodes: Point[];
}

const STEPS: StepItem[] = [
  {
    number: 1,
    title: "Pick a Fandom",
    description:
      "Pick a movie, show, game or story you cannot stop thinking about",
    align: "start",
  },
  {
    number: 2,
    title: "Build Something for it",
    description: "Make a website, app or game about it",
    align: "end",
  },
  {
    number: 3,
    title: "Ship it",
    description:
      "Make it available for everyone to see! Under your name, of course. It's your projects!",
    align: "start",
  },
  {
    number: 4,
    title: "Spend Lollipops",
    description:
      "Trade the lollipops you earn from building your project with Funko Pops and Lego",
    align: "end",
  },
];

function computePathGeometry(
  container: HTMLDivElement,
  cards: (HTMLDivElement | null)[],
  steps: StepItem[],
): PathGeometry | null {
  if (steps.length < 2 || cards.length < steps.length) {
    return null;
  }

  const activeCards = cards.slice(0, steps.length);
  if (activeCards.some((card) => card === null)) {
    return null;
  }

  const containerRect = container.getBoundingClientRect();
  if (containerRect.width === 0 || containerRect.height === 0) {
    return null;
  }

  const rects = (activeCards as HTMLDivElement[]).map((card) => {
    const r = card.getBoundingClientRect();
    return {
      left: r.left - containerRect.left,
      right: r.right - containerRect.left,
      top: r.top - containerRect.top,
      bottom: r.bottom - containerRect.top,
      width: r.width,
      height: r.height,
      centerX: r.left - containerRect.left + r.width / 2,
      centerY: r.top - containerRect.top + r.height / 2,
    };
  });

  // Check if alternating cards have enough horizontal separation for the side-to-side S-curve
  let minOppositeGap = Infinity;
  for (let i = 0; i < rects.length - 1; i++) {
    if (steps[i].align !== steps[i + 1].align) {
      const leftCard = steps[i].align === "start" ? rects[i] : rects[i + 1];
      const rightCard = steps[i].align === "end" ? rects[i] : rects[i + 1];
      minOppositeGap = Math.min(
        minOppositeGap,
        rightCard.left - leftCard.right,
      );
    }
  }

  if (minOppositeGap >= 100 && Number.isFinite(minOppositeGap)) {
    const nodes: Point[] = rects.map((r, i) => ({
      x: steps[i].align === "start" ? r.right : r.left,
      y: r.centerY,
    }));

    const commands: string[] = [`M ${nodes[0].x} ${nodes[0].y}`];

    for (let i = 0; i < nodes.length - 1; i++) {
      const pA = nodes[i];
      const pB = nodes[i + 1];
      const dx = pB.x - pA.x;
      const dy = pB.y - pA.y;
      const outwardA = steps[i].align === "start" ? 1 : -1;
      const outwardB = steps[i + 1].align === "start" ? 1 : -1;
      const oppositeSides = steps[i].align !== steps[i + 1].align;
      const lead = Math.max(36, Math.min(52, Math.abs(dx) * 0.16));

      const c1: Point =
        i === 0 && oppositeSides
          ? { x: pA.x + outwardA * Math.abs(dx) * 0.56, y: pA.y }
          : { x: pA.x + outwardA * lead, y: pA.y + dy * 0.44 };

      const c2: Point =
        i + 1 === nodes.length - 1 && oppositeSides
          ? { x: pB.x + outwardB * Math.abs(dx) * 0.56, y: pB.y }
          : { x: pB.x + outwardB * lead, y: pB.y - dy * 0.44 };

      commands.push(`C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${pB.x} ${pB.y}`);
    }

    return {
      width: containerRect.width,
      height: containerRect.height,
      d: commands.join(" "),
      nodes,
    };
  }

  // Fallback for narrower viewports: connect bottom-center to top-center smoothly
  const nodes: Point[] = rects.map((r, i) => ({
    x: r.centerX,
    y: i === 0 ? r.bottom : r.top,
  }));

  const commands: string[] = [`M ${rects[0].centerX} ${rects[0].bottom}`];

  for (let i = 0; i < rects.length - 1; i++) {
    if (i > 0) {
      commands.push(`L ${rects[i].centerX} ${rects[i].bottom}`);
    }
    const pA: Point = { x: rects[i].centerX, y: rects[i].bottom };
    const pB: Point = { x: rects[i + 1].centerX, y: rects[i + 1].top };
    const gap = pB.y - pA.y;

    commands.push(
      `C ${pA.x} ${pA.y + gap * 0.55}, ${pB.x} ${pB.y - gap * 0.55}, ${pB.x} ${pB.y}`,
    );
  }

  return {
    width: containerRect.width,
    height: containerRect.height,
    d: commands.join(" "),
    nodes,
  };
}

export function HowItWorksSteps() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const measurePathRef = useRef<SVGPathElement | null>(null);

  const [geometry, setGeometry] = useState<PathGeometry | null>(null);
  const [pathLength, setPathLength] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [tipPoint, setTipPoint] = useState<Point | null>(null);

  // Measure card positions on resize
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frameId = 0;

    const updateGeometry = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const next = computePathGeometry(container, cardRefs.current, STEPS);
        if (next) {
          setGeometry(next);
        }
      });
    };

    const observer = new ResizeObserver(updateGeometry);
    observer.observe(container);
    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    window.addEventListener("resize", updateGeometry);
    updateGeometry();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("resize", updateGeometry);
    };
  }, []);

  // Update path length and tip position whenever geometry or progress changes
  useEffect(() => {
    const pathEl = measurePathRef.current;
    if (!pathEl || !geometry) return;

    const frameId = requestAnimationFrame(() => {
      const len = pathEl.getTotalLength();
      setPathLength(len);
      if (len > 0) {
        const pt = pathEl.getPointAtLength(len * progress);
        setTipPoint({ x: pt.x, y: pt.y });
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [geometry, progress]);

  // Track scroll progress through the steps container
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frameId = 0;

    const updateProgress = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        if (reducedMotion) {
          setProgress(1);
          return;
        }

        const rect = container.getBoundingClientRect();
        const vh = window.innerHeight;
        const focusLine = vh * 0.62;

        const travel = Math.max(1, rect.height - 140);
        const scrollProgress = Math.min(
          1,
          Math.max(0, (focusLine - (rect.top + 70)) / travel),
        );

        // Ensure the trace reaches 100% smoothly near the bottom of the page
        const remainingScroll =
          document.documentElement.scrollHeight - (window.scrollY + vh);
        const bottomBoost =
          remainingScroll < 160 ? 1 - Math.max(0, remainingScroll) / 160 : 0;

        setProgress(Math.max(scrollProgress, bottomBoost));
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const stepActive = STEPS.map((_, index) =>
    index === 0 || STEPS.length <= 1
      ? true
      : progress >= (index / (STEPS.length - 1)) * 0.96,
  );

  const showTip =
    tipPoint !== null && pathLength > 0 && progress > 0.01 && progress < 0.985;

  return (
    <div className="flex items-center justify-center">
      <div ref={containerRef} className="relative w-[80%] flex flex-col gap-20">
        {geometry && (
          <svg
            aria-hidden="true"
            width={geometry.width}
            height={geometry.height}
            viewBox={`0 0 ${geometry.width} ${geometry.height}`}
            className="pointer-events-none absolute inset-0 z-0 overflow-visible"
          >
            <defs>
              <filter
                id="step-trace-glow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feDropShadow
                  dx="0"
                  dy="3"
                  stdDeviation="2.5"
                  floodColor="#09476C"
                  floodOpacity="0.38"
                />
              </filter>
              <mask id="step-trace-reveal">
                <path
                  d={geometry.d}
                  fill="none"
                  stroke="white"
                  strokeWidth={28}
                  strokeLinecap="round"
                  strokeDasharray={pathLength > 0 ? pathLength : 9999}
                  strokeDashoffset={
                    pathLength > 0 ? pathLength * (1 - progress) : 9999
                  }
                />
              </mask>
            </defs>

            {/* Hidden path used for length and point-at-length measurements */}
            <path
              ref={measurePathRef}
              d={geometry.d}
              fill="none"
              stroke="none"
            />

            {/* Soft continuous backing shadow for contrast against Lego studs */}
            <path
              d={geometry.d}
              fill="none"
              stroke="rgba(9, 71, 108, 0.16)"
              strokeWidth={12}
              strokeLinecap="round"
            />

            {/* Unfilled guide dashed line */}
            <path
              d={geometry.d}
              fill="none"
              stroke="rgba(255, 255, 255, 0.48)"
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="10 14"
              className="tracing-dash-flow"
            />

            {/* Scroll-traced active dashed line */}
            {pathLength > 0 && (
              <path
                d={geometry.d}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray="10 14"
                filter="url(#step-trace-glow)"
                mask="url(#step-trace-reveal)"
                className="tracing-dash-flow"
              />
            )}

            {/* Traveling tracer dot at the active tip */}
            {showTip && (
              <g transform={`translate(${tipPoint.x}, ${tipPoint.y})`}>
                <circle r={11} fill="rgba(255, 79, 154, 0.32)" />
                <circle
                  r={6.5}
                  fill="#FF4F9A"
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                />
              </g>
            )}
          </svg>
        )}

        {/* Step connector badges anchored to exact curve endpoints */}
        {geometry &&
          geometry.nodes.map((node, index) => {
            const active = stepActive[index];
            return (
              <div
                key={`${STEPS[index].number}-${index}`}
                aria-hidden="true"
                style={{ left: node.x, top: node.y }}
                className={`pointer-events-none absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-black font-fredoka text-lg font-bold transition-all duration-300 ${
                  active
                    ? "scale-105 bg-secondary text-white shadow-[4px_4px_0px_#6B3FA0]"
                    : "scale-95 bg-[#F5F3F8] text-black/75 shadow-[3px_3px_0px_rgba(0,0,0,0.22)]"
                }`}
              >
                {STEPS[index].number}
              </div>
            );
          })}

        {STEPS.map((step, index) => (
          <div
            key={`${step.number}-${index}`}
            className={`flex w-full ${
              step.align === "end" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="relative z-10 rounded-[64px] bg-[#F5F3F8] shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] p-10 text-black max-w-100 space-y-2"
            >
              <h2 className="text-4xl font-fredoka font-bold">{step.title}</h2>
              <p className="text-2xl">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
