import { type RefObject, useEffect } from "react";

export type ParallaxLayer = {
  ref: RefObject<HTMLElement | null>;
  mouseX: number;
  mouseY: number;
  scrollY: number;
  lerp?: number;
};

const DEFAULT_LERP = 0.08;
const EPSILON = 0.0005;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function useParallaxLayers(
  containerRef: RefObject<HTMLElement | null>,
  layers: ParallaxLayer[],
  interactionRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const interactionZone = interactionRef?.current ?? container;
    if (!interactionZone) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollProgress = 0;
    let rafId = 0;
    let pending = false;

    const layerCurrents = layers.map(() => ({ x: 0, y: 0 }));

    const getScrollAnchor = () =>
      container.closest(".hero-section") ?? container;

    const updateScrollProgress = () => {
      const anchor = getScrollAnchor();
      const rect = anchor.getBoundingClientRect();
      const progress =
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      scrollProgress = clamp(progress, 0, 1);
    };

    const applyTransforms = () => {
      let stillMoving = false;

      for (let i = 0; i < layers.length; i++) {
        const layer = layers[i];
        const el = layer.ref.current;
        if (!el) continue;

        const current = layerCurrents[i];
        const lerp = layer.lerp ?? DEFAULT_LERP;

        if (!coarsePointer) {
          current.x += (targetMouseX - current.x) * lerp;
          current.y += (targetMouseY - current.y) * lerp;

          if (
            Math.abs(targetMouseX - current.x) > EPSILON ||
            Math.abs(targetMouseY - current.y) > EPSILON
          ) {
            stillMoving = true;
          }
        }

        const mx = coarsePointer ? 0 : current.x;
        const my = coarsePointer ? 0 : current.y;
        const tx = mx * layer.mouseX;
        const ty = my * layer.mouseY + scrollProgress * layer.scrollY;

        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }

      if (stillMoving) {
        rafId = requestAnimationFrame(applyTransforms);
      } else {
        pending = false;
      }
    };

    const scheduleUpdate = () => {
      if (pending) return;
      pending = true;
      rafId = requestAnimationFrame(applyTransforms);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (coarsePointer) return;

      const rect = interactionZone.getBoundingClientRect();
      targetMouseX =
        (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      targetMouseY =
        (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      scheduleUpdate();
    };

    const handleMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
      scheduleUpdate();
    };

    const handleScroll = () => {
      updateScrollProgress();
      scheduleUpdate();
    };

    interactionZone.addEventListener("mousemove", handleMouseMove);
    interactionZone.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });

    updateScrollProgress();
    applyTransforms();

    return () => {
      interactionZone.removeEventListener("mousemove", handleMouseMove);
      interactionZone.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);

      for (const layer of layers) {
        const el = layer.ref.current;
        if (el) el.style.transform = "";
      }
    };
  }, [containerRef, interactionRef, layers]);
}
