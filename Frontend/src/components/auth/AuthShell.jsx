import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const WORDS = ["Movies", "Series", "Originals", "Stories"];

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(function () {
    const timer = setInterval(function () {
      setIndex(function (current) {
        return (current + 1) % WORDS.length;
      });
    }, 2600);

    return function () {
      clearInterval(timer);
    };
  }, []);

  return (
    <span className="block h-[1.2em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="block text-accent"
        >
          {WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  return (
    <div className="hidden lg:block">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-white/60"
      >
        Entertainment, reimagined
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="text-6xl font-bold leading-[1.1] tracking-tight text-white xl:text-7xl"
      >
        <span className="block">Unlimited</span>
        <RotatingWord />
        <span className="block">in one place.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-6 max-w-md text-lg text-white/70"
      >
        Movies and series in every language, with a profile for everyone in the
        family.
      </motion.p>
    </div>
  );
}

export default function AuthShell({ children, wide }) {
  let cardWidth = "max-w-md";
  if (wide) {
    cardWidth = "max-w-xl";
  }

  return (
    <main className="relative min-h-screen overflow-hidden lg:h-screen">
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.06 }}
        transition={{ duration: 30, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/login-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/50" />

      <span className="absolute left-6 top-5 z-20 text-2xl font-black tracking-[0.3em] text-accent md:left-14">
        LOOP
      </span>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-8 pt-20 sm:px-6 lg:h-screen lg:grid-cols-2 lg:px-14 lg:py-0">
        <Hero />

        <div className="flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={
              "relative w-full rounded-3xl border border-white/20 bg-white/10 p-7 shadow-2xl shadow-black/50 backdrop-blur-2xl backdrop-saturate-150 sm:p-9 " +
              cardWidth
            }
          >
            <span className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            {children}
          </motion.div>
        </div>
      </div>
    </main>
  );
}