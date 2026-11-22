import { Activity, Blocks, ShieldCheck } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";

const cards = [
  {
    color: "blue" as const,
    icon: ShieldCheck,
    label: "Autonomous defense",
    title: "Contain threats at machine speed.",
    detail: "ACIS detects, prioritizes, and responds across your environment.",
  },
  {
    color: "purple" as const,
    icon: Activity,
    label: "Live intelligence",
    title: "See risk as it develops.",
    detail: "Bring signals from your security stack into one clear operating picture.",
  },
  {
    color: "orange" as const,
    icon: Blocks,
    label: "Connected protection",
    title: "Make every control work together.",
    detail: "Coordinate policy, telemetry, and response across the enterprise.",
  },
];

export function SpotlightCardDemo() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
          ACIS platform
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Spotlight cards
        </h1>
        <p className="mt-4 text-base leading-7 text-foreground-secondary sm:text-lg">
          Move your pointer over a card to reveal its color-shifting edge light.
        </p>
      </header>

      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ color, icon: Icon, label, title, detail }) => (
          <GlowCard
            key={label}
            glowColor={color}
            customSize
            className="min-h-[310px] w-full"
          >
            <div className="relative z-10 flex h-full flex-col rounded-xl bg-white/90 p-5 text-foreground shadow-sm dark:bg-zinc-950/90">
              <div className="mb-8 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-muted">
                  {label}
                </span>
              </div>
              <h2 className="max-w-xs text-2xl font-semibold leading-tight tracking-tight">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-foreground-secondary">
                {detail}
              </p>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
