"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BoltIcon } from "@/components/icons";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "flash" | "done">("loading");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          setTimeout(() => setPhase("flash"), 200);
          setTimeout(() => {
            setPhase("done");
            onComplete();
          }, 800);
          return 100;
        }
        return p + Math.random() * 8 + 2;
      });
    }, 60);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="loading-screen"
        >
          {/* Lightning flash overlay */}
          <AnimatePresence>
            {phase === "flash" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.8, 0] }}
                transition={{ duration: 0.6, times: [0, 0.2, 0.5, 1] }}
                className="absolute inset-0 bg-primary/20 z-10"
              />
            )}
          </AnimatePresence>

          {/* Grid background */}
          <div className="absolute inset-0 bg-grid opacity-30" />

          {/* Radial glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)" }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Animated bolt */}
            <motion.div
              animate={{
                filter: [
                  "drop-shadow(0 0 8px rgba(0,212,255,0.5))",
                  "drop-shadow(0 0 30px rgba(0,212,255,1))",
                  "drop-shadow(0 0 8px rgba(0,212,255,0.5))",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <BoltIcon size={64} color="#00D4FF" />
            </motion.div>

            {/* Title */}
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, letterSpacing: "0.8em" }}
                animate={{ opacity: 1, letterSpacing: "0.3em" }}
                transition={{ duration: 1, delay: 0.3 }}
                className="font-display text-3xl font-bold text-white tracking-[0.3em] mb-1"
              >
                YILDIRIM
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="section-label tracking-[0.6em]"
              >
                DEFENCE
              </motion.p>
            </div>

            {/* Progress bar */}
            <div className="w-64 flex flex-col gap-2">
              <div className="w-full h-px bg-primary/10 relative overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-primary absolute left-0 top-0"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: "easeOut" }}
                />
                {/* Shimmer */}
                <div
                  className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  style={{
                    left: `${Math.min(progress, 100)}%`,
                    transform: "translateX(-50%)",
                    filter: "blur(2px)",
                  }}
                />
              </div>
              <div className="flex justify-between">
                <span className="font-mono-custom text-[10px] text-primary/60 tracking-widest">
                  SİSTEM BAŞLATILIYOR
                </span>
                <span className="font-mono-custom text-[10px] text-primary tracking-wider">
                  {Math.min(Math.floor(progress), 100)}%
                </span>
              </div>
            </div>

            {/* Status text */}
            <motion.p
              key={Math.floor(progress / 25)}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono-custom text-[10px] text-muted tracking-widest"
            >
              {progress < 30 && "// navigasyon sistemi yükleniyor..."}
              {progress >= 30 && progress < 60 && "// güvenlik protokolleri aktif..."}
              {progress >= 60 && progress < 85 && "// şifreleme katmanı hazırlanıyor..."}
              {progress >= 85 && "// sistem hazır. hoş geldiniz."}
            </motion.p>
          </div>

          {/* Corner decorations */}
          {[
            "top-4 left-4 border-l border-t",
            "top-4 right-4 border-r border-t",
            "bottom-4 left-4 border-l border-b",
            "bottom-4 right-4 border-r border-b",
          ].map((cls, i) => (
            <div
              key={i}
              className={`absolute w-8 h-8 border-primary/30 ${cls}`}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
