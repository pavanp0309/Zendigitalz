import { useEffect, useRef, useState } from "react";

// Cubic easing function for smooth, natural motion
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (start: number, end: number, factor: number) =>
  start + (end - start) * factor;

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  
  const pos = useRef({ x: 0, y: 0 });
  const dest = useRef({ x: 0, y: 0 });
  const state = useRef({
    isHovering: false,
    isInteracting: false,
    enabled: false,
  });

  const frameRef = useRef<number>();

  // Disable on touch devices
  useEffect(() => {
    if (typeof window !== "undefined") {
      const touch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      state.current.enabled = !touch;
      
      // Hide native cursor if custom cursor is enabled
      if (!touch) {
        document.documentElement.style.cursor = "none";
      }
    }

    return () => {
      document.documentElement.style.cursor = "auto";
    };
  }, []);

  // Unified animation loop - single RAF for 60fps performance
  useEffect(() => {
    if (!state.current.enabled) return;

    const onMouseMove = (e: MouseEvent) => {
      dest.current.x = e.clientX;
      dest.current.y = e.clientY;
    };

    const animate = () => {
      // Smooth trailing with cubic easing (0.16 = 1 - 0.84 decay factor)
      pos.current.x = lerp(pos.current.x, dest.current.x, 0.16);
      pos.current.y = lerp(pos.current.y, dest.current.y, 0.16);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  // Hover detection with optimized event delegation
  useEffect(() => {
    if (!state.current.enabled) return;

    const handleEvent = (e: MouseEvent, isHovering: boolean) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest(
        "a, button, input, textarea, select, [role='button'], [data-hover]"
      );

      if (isInteractive && state.current.isHovering !== isHovering) {
        state.current.isHovering = isHovering;
        if (ringRef.current) {
          ringRef.current.style.setProperty(
            "--ring-scale",
            isHovering ? "1.18" : "1"
          );
          ringRef.current.style.setProperty(
            "--ring-color",
            isHovering ? "hsl(var(--accent))" : "hsl(var(--foreground) / 0.55)"
          );
          ringRef.current.style.setProperty(
            "--ring-border",
            isHovering ? "1.5px" : "1px"
          );
        }
      } else if (!isInteractive && state.current.isHovering) {
        state.current.isHovering = false;
        if (ringRef.current) {
          ringRef.current.style.setProperty("--ring-scale", "1");
          ringRef.current.style.setProperty(
            "--ring-color",
            "hsl(var(--foreground) / 0.55)"
          );
          ringRef.current.style.setProperty("--ring-border", "1px");
        }
      }
    };

    window.addEventListener("mouseover", (e) => handleEvent(e, true), {
      passive: true,
    });
    window.addEventListener("mouseout", (e) => handleEvent(e, false), {
      passive: true,
    });

    return () => {
      window.removeEventListener("mouseover", (e) => handleEvent(e, true));
      window.removeEventListener("mouseout", (e) => handleEvent(e, false));
    };
  }, []);

  // Click feedback - subtle scale animation
  useEffect(() => {
    if (!state.current.enabled) return;

    const handleMouseDown = () => {
      state.current.isInteracting = true;
      if (ringRef.current) {
        ringRef.current.style.setProperty("--interact-scale", "0.88");
      }
    };

    const handleMouseUp = () => {
      state.current.isInteracting = false;
      if (ringRef.current) {
        ringRef.current.style.setProperty(
          "--interact-scale",
          state.current.isHovering ? "1.18" : "1"
        );
      }
    };

    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  if (!state.current.enabled) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[10001] pointer-events-none"
      style={{ willChange: "transform" }}
    >
      {/* Inner solid dot - 7px, high contrast */}
      <div
        className="absolute rounded-full"
        style={{
          width: "7px",
          height: "7px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "hsl(var(--foreground))",
          zIndex: 2,
          willChange: "transform",
        }}
      />

      {/* Outer ring - premium minimal design */}
      <div
        ref={ringRef}
        className="absolute rounded-full transition-all"
        style={{
          width: "32px",
          height: "32px",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(var(--ring-scale, 1)) scale(var(--interact-scale, 1))`,
          border: "var(--ring-border, 1px) solid var(--ring-color, hsl(var(--foreground) / 0.55))",
          zIndex: 1,
          willChange: "transform",
          "--ring-scale": "1",
          "--ring-color": "hsl(var(--foreground) / 0.55)",
          "--ring-border": "1px",
          "--interact-scale": "1",
          transitionProperty: "width, height, border-color, border-width",
          transitionDuration: "0.3s",
          transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        } as React.CSSProperties}
      />
    </div>
  );
};

export default CustomCursor;
