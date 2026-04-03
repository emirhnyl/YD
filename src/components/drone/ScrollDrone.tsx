"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function ScrollDrone() {
  const droneRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!droneRef.current || !pathRef.current) return;

    const ctx = gsap.context(() => {
      // Ana drone hareketi — scroll ile path üzerinde
      gsap.to(droneRef.current, {
        motionPath: {
          path: pathRef.current!,
          align: pathRef.current!,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
        },
        ease: "none",
        scrollTrigger: {
          trigger: "#main-content",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      // Glow trail drone'u takip eder
      ScrollTrigger.create({
        trigger: "#main-content",
        start: "top top",
        end: "bottom bottom",
        scrub: 2,
        onUpdate: () => {
          if (!droneRef.current || !glowRef.current) return;
          const rect = droneRef.current.getBoundingClientRect();
          gsap.set(glowRef.current, {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          });
        },
      });

      // Hafif sallanma animasyonu
      gsap.to(droneRef.current, {
        y: "+=8",
        duration: 1.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Görünmez uçuş rotası */}
      <svg
        className="fixed inset-0 w-full pointer-events-none z-30"
        style={{ height: "100vh" }}
        aria-hidden
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          id="drone-flight-path"
          d="
            M 1300 100
            C 1200 200, 900 180, 800 350
            C 700 500, 1100 480, 1000 650
            C 900 800, 500 760, 400 850
            C 300 920, 200 880, 140 800
          "
          fill="none"
          stroke="rgba(0,212,255,0.06)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Drone görseli */}
      <div
        ref={droneRef}
        className="fixed z-40 pointer-events-none"
        style={{
          top: 0,
          left: 0,
          width: 140,
          height: 140,
          marginLeft: -70,
          marginTop: -70,
          /*
           * invert(1)        → beyaz arka plan siyaha, koyu drone açık renge döner
           * mix-blend-mode: screen → siyah (eski beyaz) arka plan arka planla birleşip
           *                          tamamen yok olur, açık drone pikselleri görünür kalır
           * drop-shadow      → elektrik mavi glow
           */
          filter: "invert(1)",
          mixBlendMode: "screen",
        }}
        aria-hidden
      >
        <Image
          src="/images/drone.svg"
          alt="Yıldırım Defence Drone"
          width={140}
          height={140}
          style={{ objectFit: "contain", width: "100%", height: "100%" }}
          priority
          unoptimized
        />
      </div>

      {/* Glow trail */}
      <div
        ref={glowRef}
        className="fixed pointer-events-none rounded-full"
        style={{
          zIndex: 39,
          width: 180,
          height: 180,
          marginLeft: -90,
          marginTop: -90,
          background:
            "radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)",
          filter: "blur(16px)",
        }}
        aria-hidden
      />
    </>
  );
}
