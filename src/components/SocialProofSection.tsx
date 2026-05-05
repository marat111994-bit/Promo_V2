"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function SocialProofSection() {
  const [count, setCount] = useState(347);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  useEffect(() => {
    async function fetchCount() {
      try {
        const res = await fetch("/api/leads-count");
        if (res.ok) {
          const data = await res.json();
          setCount(data.count);
        }
      } catch {
        // Fallback to static count
      }
    }
    fetchCount();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-zinc-900 px-4 py-20 text-white sm:py-28">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute left-[20%] top-[30%] h-64 w-64 rounded-full bg-orange-600/10 blur-[100px]" />
        <div className="absolute right-[20%] bottom-[20%] h-48 w-48 rounded-full bg-amber-600/10 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
        >
          {/* Animated counter badge */}
          <div className="inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-6 py-3 animate-border-glow">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
            </span>
            <span className="text-sm font-medium">
              Уже <strong className="text-xl text-orange-400">{count}</strong> владельцев самосвалов записались на запуск
            </span>
          </div>

          {/* Quote */}
          <div className="mt-10 mx-auto max-w-2xl">
            <svg className="mx-auto h-10 w-10 text-orange-500/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <p className="text-xl sm:text-2xl font-medium leading-relaxed text-zinc-300 italic">
              «Я всегда считал, что успех перевозчика зависит только от него самого. 
              Но когда мы объединили закупки топлива, разница составила 18%. 
              На шести машинах это почти <span className="text-orange-400">четверть миллиона в год</span> — 
              деньги, которые я просто оставлял на столе.»
            </p>
          </div>

          {/* Mini stats */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">Бесплатно</div>
              <div className="text-sm text-zinc-500 mt-1">базовый доступ навсегда</div>
            </div>
            <div className="hidden sm:block h-10 w-px bg-zinc-700" />
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">15–20%</div>
              <div className="text-sm text-zinc-500 mt-1">экономия на топливе и запчастях</div>
            </div>
            <div className="hidden sm:block h-10 w-px bg-zinc-700" />
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">2–3 часа</div>
              <div className="text-sm text-zinc-500 mt-1">экономия времени ежедневно</div>
            </div>
          </div>

          <p className="mx-auto mt-10 max-w-xl text-lg leading-relaxed text-zinc-400">
            Это не теория. Это цифры от тех, кто уже пересчитал свою экономику. 
            Чем больше нас — тем выгоднее условия у поставщиков.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
