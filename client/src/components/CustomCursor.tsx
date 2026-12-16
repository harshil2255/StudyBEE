import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isEligible, setIsEligible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400, mass: 0.2 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const eligible = !isCoarse && !prefersReduced;
    setIsEligible(eligible);

    if (!eligible) return;

    const updateMousePosition = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-testid="canvas-whiteboard"]')) {
        setIsVisible(false);
        return;
      }

      setIsVisible(true);

      if (target) {
        const computedCursor = window.getComputedStyle(target).cursor;
        const interactive = Boolean(
          computedCursor === "pointer" ||
            target.tagName?.toLowerCase() === "a" ||
            target.tagName?.toLowerCase() === "button" ||
            target.closest(
              'button, a, input, select, textarea, [role="button"], [role="tab"], [role="switch"]'
            )
        );
        setIsHovering(interactive);
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const style = document.createElement("style");
    style.setAttribute("data-studybee-cursor", "true");
    style.innerHTML = `
      *:not([data-testid="canvas-whiteboard"]) { cursor: none !important; }
      a, button, [role="button"], [role="tab"], [role="switch"] { cursor: none !important; }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, [cursorX, cursorY]);

  if (!isEligible || !isVisible) return null;

  return (
    <>
      {/* Ambient Cursor Area Glow */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: 380,
          height: 380,
          borderRadius: "9999px",
          pointerEvents: "none",
          zIndex: 1,
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(245, 158, 11, 0.05) 40%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Smooth Spring Cursor */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          x: springX,
          y: springY,
          pointerEvents: "none",
          zIndex: 2147483647,
          mixBlendMode: "difference",
          translateX: isHovering ? "-33%" : "-2px",
          translateY: isHovering ? "-4%" : "-2px",
        }}
        animate={{
          scale: isPressed ? 0.88 : isHovering ? 1.15 : 1,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        className="hidden md:block"
      >
        {isHovering ? (
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21 12.5C21 11.12 19.88 10 18.5 10C18.22 10 17.95 10.05 17.7 10.13C17.39 8.92 16.29 8 15 8C14.72 8 14.45 8.05 14.2 8.13C13.89 6.92 12.79 6 11.5 6C11.22 6 10.95 6.05 10.7 6.13V3.5C10.7 2.12 9.58 1 8.2 1C6.82 1 5.7 2.12 5.7 3.5V13.8L4.35 12.63C3.47 11.87 2.15 11.96 1.39 12.83C0.63 13.7 0.72 15.03 1.59 15.79L6.5 20.06C7.9 21.28 9.68 22 11.53 22H15C18.31 22 21 19.31 21 16V12.5Z"
              fill="white"
            />
          </svg>
        ) : (
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.23438 1.48438L8.6875 25.1094L13.3438 15.6562L22.9531 11.2344L2.23438 1.48438Z"
              fill="white"
              stroke="white"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </motion.div>
    </>
  );
};
