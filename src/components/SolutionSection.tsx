"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const solutions = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/></svg>
    ),
    title: "Все заявки рынка — в одном окне",
    desc: "Telegram, Авито, сайты, частные каналы. AI собирает и фильтрует заявки по гео, типу груза, ставке. Не пропускаешь ни одного заказа.",
    highlight: "+2–3 заказа в неделю",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 6.1H3"/><path d="M21 12.1H3"/><path d="M15.1 18H3"/></svg>
    ),
    title: "Комментарии тех, кто уже работал",
    desc: '"Катал тут в марте — платили с задержкой 2 недели". "Полигон переполнен, ждать 3 часа". Реальные цены, реальные условия. Видишь риски ДО того, как отправил технику.',
    highlight: "Защита от неплательщиков",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
    ),
    title: "AI-ассистент, который знает твой парк",
    desc: "Загружаешь технику — ассистент подбирает заявки, считает рентабельность, отвечает на вопросы в 3 часа ночи. Как диспетчер, только без зарплаты.",
    highlight: "Диспетчер за 0 ₽",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
    ),
    title: "Корпоративные закупки для всех",
    desc: "Топливо, запчасти, шины, масла — по ценам крупного холдинга. Экономия за счёт объёма всего комьюнити, а не скидок за красивые глаза.",
    highlight: "Экономия до 20% на ТО",
  },
];

function SolutionCard({ sol, index }: { sol: typeof solutions[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-orange-300 hover:-translate-y-1"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-orange-500/0 via-orange-500/0 to-orange-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:from-orange-500/10 group-hover:via-orange-500/5 group-hover:to-orange-500/10" />
      
      <div className="relative flex gap-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-orange-600 transition-transform duration-300 group-hover:scale-110">
          {sol.icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-semibold">{sol.title}</h3>
            <span className="inline-block rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600">
              {sol.highlight}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {sol.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SolutionSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-50px" });

  return (
    <section className="relative bg-zinc-50 px-4 py-20 sm:py-28 overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #f97316 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green-600 mb-4">
            Как это работает
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Kronos — инструмент,{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              который возвращает деньги и время
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            Четыре функции. Конкретная выгода в каждой. Никакой воды — только цифры.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {solutions.map((sol, i) => (
            <SolutionCard key={sol.title} sol={sol} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
