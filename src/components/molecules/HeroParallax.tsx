import { type RefObject, useMemo, useRef } from "react";
import heroCloud from "../../assets/images/hero_cloud.webp";
import heroClouds from "../../assets/images/hero_clouds.webp";
import { useParallaxLayers } from "../../hooks/useParallaxLayers";
import "./HeroParallax.css";

type HeroParallaxProps = {
  interactionRef: RefObject<HTMLElement | null>;
};

function HeroParallax({ interactionRef }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLImageElement>(null);
  const cloudRef = useRef<HTMLImageElement>(null);

  const layers = useMemo(
    () => [
      { ref: cloudsRef, mouseX: 12, mouseY: 10, scrollY: 30, lerp: 0.06 },
      { ref: cloudRef, mouseX: 28, mouseY: 20, scrollY: 70, lerp: 0.1 },
    ],
    [],
  );

  useParallaxLayers(containerRef, layers, interactionRef);

  return (
    <div className="hero-parallax" ref={containerRef}>
      <img
        ref={cloudsRef}
        className="hero-parallax__layer hero-parallax__layer--clouds"
        src={heroClouds}
        alt=""
        aria-hidden="true"
        width={800}
        height={640}
        draggable={false}
      />
      <img
        ref={cloudRef}
        className="hero-parallax__layer hero-parallax__layer--cloud"
        src={heroCloud}
        alt="Illustration d'un nuage stylisé en circuit électronique"
        width={800}
        height={640}
        fetchPriority="high"
        draggable={false}
      />
    </div>
  );
}

export default HeroParallax;
