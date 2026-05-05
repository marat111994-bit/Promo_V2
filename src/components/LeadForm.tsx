"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const truckOptions = [
  "КАМАЗ",
  "SCANIA",
  "MAN",
  "VOLVO",
  "Shacman / Sitrak",
  "FAW",
  "Другой / Самодел",
];

type Intent = "requests" | "smartlogistics" | "savings" | "protection" | "premium";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [truck, setTruck] = useState("");
  const [intents, setIntents] = useState<Intent[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  function toggleIntent(intent: Intent) {
    setIntents((prev) =>
      prev.includes(intent)
        ? prev.filter((i) => i !== intent)
        : [...prev, intent]
    );
  }

  function validatePhone(p: string): boolean {
    const digits = p.replace(/\D/g, "");
    return digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg("Введите имя");
      return;
    }
    if (!validatePhone(phone)) {
      setErrorMsg("Введите корректный российский номер телефона");
      return;
    }
    if (!truck) {
      setErrorMsg("Выберите марку самосвала");
      return;
    }
    if (intents.length === 0) {
      setErrorMsg("Выберите хотя бы один вариант");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          truck,
          intents,
        }),
      });

      if (!res.ok) {
        throw new Error("Ошибка сервера");
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Не удалось отправить. Попробуйте позже.");
    }
  }

  if (status === "success") {
    return (
      <section id="form" className="bg-background px-4 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-xl text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-100 to-emerald-100 text-green-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          </div>
          <h2 className="mt-6 text-2xl font-bold">Ты в списке первых!</h2>
          <p className="mt-3 text-muted">
            Приложение будет анонсировано скоро. За неделю до старта пришлём письмо с инструкцией по входу. 
            Следи за почтой — анонс уже близко.
          </p>
          <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <p className="text-sm text-orange-700 font-medium">
              Расскажи коллегам — чем больше нас с самого старта, 
              тем выгоднее условия у поставщиков и больше обратных грузов.
            </p>
          </div>
          <button
            onClick={() => {
              const text =
                "Ребят, скоро запускается Kronos — объединение перевозчиков: прямые заявки без посредников + умная логистика с обратными рейсами + корпзакупки. Записываемся в список первых: " +
                window.location.href;
              window.open(
                `https://t.me/share/url?url=${encodeURIComponent(
                  window.location.href
                )}&text=${encodeURIComponent(text)}`,
                "_blank"
              );
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
            Поделиться в Telegram
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="form" ref={sectionRef} className="bg-background px-4 py-20 sm:py-28 relative overflow-hidden">
      <div className="relative mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 mb-4">
            Запуск: лето 2026 · Москва и МО
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Записаться в список{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              первых участников
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Собираем ранних пользователей. Летом 2026 запускаем в Москве и Московской области. 
            Оставь номер — пришлём доступ в первых рядах, как только платформа откроется. 
            Базовый функционал — бесплатно.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="mt-10 space-y-6"
        >
          <div>
            <label className="block text-sm font-medium">Как тебя зовут</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Иван"
              className="mt-2 block w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Телефон</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (999) 000-00-00"
              className="mt-2 block w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Марка самосвала</label>
            <select
              value={truck}
              onChange={(e) => setTruck(e.target.value)}
              className="mt-2 block w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
            >
              <option value="">Выберите...</option>
              {truckOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Что важнее всего?</label>
            <div className="mt-3 space-y-3">
              <label className="group flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-orange-300 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 has-[:checked]:shadow-sm">
                <input
                  type="checkbox"
                  checked={intents.includes("requests")}
                  onChange={() => toggleIntent("requests")}
                  className="mt-0.5 h-5 w-5 accent-orange-500"
                />
                <div>
                  <span className="font-semibold group-hover:text-orange-700 transition-colors">
                    🔥 Прямые заявки без диспетчерской дельты
                  </span>
                  <p className="mt-1 text-xs text-muted">
                    Сквозные заявки от заказчика напрямую — без посредников и скрытых комиссий
                  </p>
                </div>
              </label>

              <label className="group flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-orange-300 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 has-[:checked]:shadow-sm">
                <input
                  type="checkbox"
                  checked={intents.includes("smartlogistics")}
                  onChange={() => toggleIntent("smartlogistics")}
                  className="mt-0.5 h-5 w-5 accent-orange-500"
                />
                <div>
                  <span className="font-semibold group-hover:text-orange-700 transition-colors">
                    🚛 Умная логистика — обратные рейсы с грузом
                  </span>
                  <p className="mt-1 text-xs text-muted">
                    Не ехать пустым обратно. Платформа найдёт груз на возврат — зарабатывай в обе стороны
                  </p>
                </div>
              </label>

              <label className="group flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-orange-300 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 has-[:checked]:shadow-sm">
                <input
                  type="checkbox"
                  checked={intents.includes("savings")}
                  onChange={() => toggleIntent("savings")}
                  className="mt-0.5 h-5 w-5 accent-orange-500"
                />
                <div>
                  <span className="font-semibold group-hover:text-orange-700 transition-colors">
                    ⛽ Экономить на топливе и запчастях
                  </span>
                  <p className="mt-1 text-xs text-muted">
                    Корпоративные закупки со скидками 15–20%
                  </p>
                </div>
              </label>

              <label className="group flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-orange-300 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 has-[:checked]:shadow-sm">
                <input
                  type="checkbox"
                  checked={intents.includes("protection")}
                  onChange={() => toggleIntent("protection")}
                  className="mt-0.5 h-5 w-5 accent-orange-500"
                />
                <div>
                  <span className="font-semibold group-hover:text-orange-700 transition-colors">
                    🛡️ Работать с проверенными заказчиками
                  </span>
                  <p className="mt-1 text-xs text-muted">
                    Комментарии перевозчиков и рейтинги заказчиков — уходи от неплательщиков
                  </p>
                </div>
              </label>

              <label className="group flex cursor-pointer items-start gap-3 rounded-xl border border-orange-300 bg-gradient-to-r from-orange-50 to-amber-50 p-4 transition-all hover:border-orange-500 has-[:checked]:border-orange-600 has-[:checked]:bg-orange-100 has-[:checked]:shadow-md">
                <input
                  type="checkbox"
                  checked={intents.includes("premium")}
                  onChange={() => toggleIntent("premium")}
                  className="mt-0.5 h-5 w-5 accent-orange-600"
                />
                <div>
                  <span className="font-semibold text-orange-800 group-hover:text-orange-900 transition-colors">
                    ⭐ Премиум — AI-ассистент, приоритет на заявках, расширенная аналитика
                  </span>
                  <p className="mt-1 text-xs text-orange-700">
                    Все функции базового тарифа + персональный AI по парку, приоритетный доступ к новым заявкам, детальная аналитика доходности. От 1 000 ₽/мес.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:shadow-xl hover:shadow-orange-500/40 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
          >
            <span className="relative z-10">
              {status === "loading" ? "Отправляем..." : "Записаться в список первых"}
            </span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </button>

          <p className="text-center text-xs text-muted">
            Нажимая кнопку, ты записываешься в список ожидания первых участников. 
            Базовый доступ — бесплатно навсегда. Премиум — от 1 000 ₽/мес. 
            Приложение будет анонсировано скоро.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
