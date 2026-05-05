"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const marqueeLine1 = "ЗАЯВКИ • ГРУНТ • ЩЕБЕНЬ • ШЛАМ • ПЕСОК • ОБРАТНЫЕ РЕЙСЫ • УМНАЯ ЛОГИСТИКА • КОРПЗАКУПКИ • ";
const marqueeLine2 = "КАМАЗ • SCANIA • MAN • VOLVO • SHACMAN • FAW • САМОСВАЛ • ПРЯМЫЕ ЗАЯВКИ • БЕЗ ПОСРЕДНИКОВ • ";

function Particles() {
  const [particles, setParticles] = useState<{ id: number; left: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    const p = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 10 + Math.random() * 10,
      size: 2 + Math.random() * 3,
    }));
    setParticles(p);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-orange-400/30"
          style={{
            left: `${p.left}%`,
            bottom: `-10px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `float ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.07]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          animation: 'grid-move 20s linear infinite',
        }}
      />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 px-4 py-24 text-center text-white sm:py-32 min-h-[90vh]">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Grid background */}
      <GridBackground />

      {/* Glowing orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-[10%] top-[20%] h-64 w-64 rounded-full bg-orange-600/20 blur-[100px] animate-orb-1" />
        <div className="absolute right-[15%] bottom-[25%] h-80 w-80 rounded-full bg-amber-600/15 blur-[120px] animate-orb-2" />
        <div className="absolute left-[40%] top-[60%] h-48 w-48 rounded-full bg-red-600/10 blur-[80px] animate-glow-pulse" />
      </div>

      {/* Floating particles */}
      <Particles />

      {/* Marquee lines behind text */}
      <div className="absolute inset-0 flex flex-col justify-center overflow-hidden pointer-events-none opacity-[0.18]">
        <div className="whitespace-nowrap animate-marquee-left text-6xl sm:text-8xl font-black tracking-tighter text-orange-500/60 leading-[1.2]">
          {marqueeLine1.repeat(4)}
        </div>
        <div className="whitespace-nowrap animate-marquee-right text-6xl sm:text-8xl font-black tracking-tighter text-zinc-500/50 leading-[1.2] mt-2">
          {marqueeLine2.repeat(4)}
        </div>
        <div className="whitespace-nowrap animate-marquee-left text-6xl sm:text-8xl font-black tracking-tighter text-orange-500/40 leading-[1.2] mt-2">
          {marqueeLine1.repeat(4)}
        </div>
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 max-w-5xl"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-400 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
          </span>
          Приоритетный список первых · Уже 500+ владельцев · Запуск лето 2026
        </motion.div>

        {/* Headline */}
        <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
          <span className="block text-zinc-100">Объединение перевозчиков, где заявки идут напрямую — без наценки посредника,</span>
          <span className="mt-3 block bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent animate-text-shine">
            а техника зарабатывает и туда, и обратно
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-zinc-400 sm:text-xl"
        >
          Мы создаём сообщество, в котором крупные заказы, оптовые цены и загруженные обратные рейсы — это стандарт. 
          Заказчик работает с перевозчиком напрямую: никаких посредников и скрытых комиссий. 
          Сейчас формируем приоритетный список участников для запуска платформы летом 2026 в Москве и Московской области.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">0% комиссии</div>
            <div className="text-sm text-zinc-500 max-w-[220px]">Прямые заявки от заказчика — без диспетчерской дельты</div>
          </div>
          <div className="hidden sm:block h-10 w-px bg-zinc-700" />
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">Обратные рейсы</div>
            <div className="text-sm text-zinc-500 max-w-[220px]">Умная логистика — груз на возврате вместо холостого пробега</div>
          </div>
          <div className="hidden sm:block h-10 w-px bg-zinc-700" />
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">Бесплатно</div>
            <div className="text-sm text-zinc-500 max-w-[220px]">Базовый доступ без ограничений и скрытых платежей</div>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#form"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:shadow-xl hover:shadow-orange-500/40 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
          >
            <span className="relative z-10">Записаться в список первых</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <a
            href="#form"
            className="inline-flex items-center justify-center rounded-xl border-2 border-zinc-600 px-8 py-4 text-base font-semibold text-white transition-all hover:border-orange-500 hover:text-orange-400 hover:scale-105"
          >
            Как это работает
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-zinc-500">
          <span className="text-xs uppercase tracking-widest">Листай ниже</span>
          <div className="h-8 w-5 rounded-full border-2 border-zinc-600 p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-full rounded-full bg-orange-500"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
