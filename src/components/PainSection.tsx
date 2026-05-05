"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const pains = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
    ),
    title: "Заявки разбросаны по десяткам каналов",
    desc: "WhatsApp, Telegram, Авито, рации и личные знакомые. Пока ищешь груз, удобный рейс забирает тот, кто быстрее ответил. Упущенный заказ — это 15–30 тыс. ₽ в день, которые ушли мимо.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
    ),
    title: "Неплательщики оставляют без денег",
    desc: "Каждый третий заказчик затягивает оплату. Один обманутый рейс — минус 25–50 тыс. ₽. Плюс машина заморожена, а водитель без работы.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
    ),
    title: "Топливо и запчасти съедают до 40% выручки",
    desc: "Ты закупаешься врозь — по розничным ценам. Сосед на тех же запчастях и солярке тратит на 15–20% меньше. Разница — 80–120 тыс. ₽ в месяц уходящей прибыли.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
    ),
    title: "Простои стоят дороже, чем кажется",
    desc: "Один день простоя самосвала — 8–15 тыс. ₽ убытка. За неделю без загрузки сгорает стоимость нового рейса, который ты так и не нашёл.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/><path d="M16 8l-4-4-4 4"/><path d="M8 16l4 4 4-4"/></svg>
    ),
    title: "Обратный рейс — потерянная прибыль",
    desc: "Отгрузил щебень — едешь пустым. Платишь за дизель в обе стороны, зарабатываешь — только в одну. Холостой пробег сжигает до 20 тыс. ₽ в день чистого убытка.",
  },
];

function PainCard({ pain, index }: { pain: typeof pains[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-orange-300 hover:-translate-y-1"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-orange-500/0 via-orange-500/0 to-orange-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:from-orange-500/10 group-hover:via-orange-500/5 group-hover:to-orange-500/10" />
      
      <div className="relative">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-orange-600 transition-transform duration-300 group-hover:scale-110">
          {pain.icon}
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">{pain.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {pain.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function PainSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-50px" });

  return (
    <section className="relative bg-background px-4 py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-500 mb-4">
            Где утекает прибыль
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            В самосвальном бизнесе есть скрытые потери.{" "}
            <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Вот куда уходит прибыль.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            Системные проблемы строительной логистики снижают доход каждый день. 
            Пять главных изъянов в экономике — и сколько они стоят в рублях.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pains.map((pain, i) => (
            <PainCard key={pain.title} pain={pain} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
