import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import { Typewriter } from "@/components/typewriter";
import { NetworkBackdrop } from "@/components/network-backdrop";

export function Hero() {
  const { profile } = useSiteContent();
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-20"
    >
      <div className="dot-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <NetworkBackdrop className="opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          backgroundImage:
            "linear-gradient(120deg, var(--accent-blue), var(--accent-violet))",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-[11px] tracking-wide text-muted-foreground backdrop-blur"
        >
          <MapPin className="size-3" aria-hidden="true" />
          {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-6 text-5xl font-semibold tracking-[-0.03em] text-balance sm:text-7xl lg:text-8xl"
        >
          {profile.name}<span className="accent-gradient-text">.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-5 text-lg sm:text-2xl"
        >
          <Typewriter words={profile.taglines} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-7 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base"
        >
          {profile.positioning}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#research"
            className="accent-gradient-bg inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-white shadow-lg shadow-[var(--accent-violet)]/20 transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            View Research
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/50 px-5 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-[var(--accent-blue)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Get in Touch
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4"
        >
          {profile.stats.map((stat) => (
            <div key={stat.label} className="bg-background/60 px-4 py-5 backdrop-blur">
              <dt className="font-mono text-[11px] tracking-wide text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="mt-1 text-xl font-semibold tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
