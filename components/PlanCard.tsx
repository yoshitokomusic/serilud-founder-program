"use client";

import type { FounderPlan } from "@/lib/site";
import { isStripeReady } from "@/lib/site";

type PlanCardProps = {
  plan: FounderPlan;
  onSelect: (plan: FounderPlan) => void;
};

const toneStyles: Record<FounderPlan["tone"], string> = {
  standard: "border-ink/10 bg-white",
  plus: "border-brass/40 bg-linen shadow-soft",
  corporate: "border-slate/20 bg-[#f2f0eb]",
};

export function PlanCard({ plan, onSelect }: PlanCardProps) {
  const ready = isStripeReady(plan.stripeLink);

  return (
    <article className={`flex h-full flex-col rounded-lg border p-6 ${toneStyles[plan.tone]}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-linen">
          {plan.limited}
        </span>
        <span className="rounded-full border border-ink/15 px-3 py-1 text-xs font-semibold text-graphite">
          {plan.audience}
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-semibold text-ink">{plan.name}</h3>
      <p className="mt-3 text-3xl font-semibold tracking-normal text-ink">{plan.price}</p>
      <p className="mt-4 min-h-24 text-sm leading-7 text-graphite/80">
        {plan.description}
      </p>

      <ul className="mt-6 flex-1 space-y-3 text-sm leading-6 text-graphite/90">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brass" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 space-y-3">
        <button
          type="button"
          onClick={() => ready && onSelect(plan)}
          disabled={!ready}
          className="w-full rounded-md bg-ink px-5 py-3 text-sm font-semibold text-linen transition hover:bg-deep focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-graphite/20 disabled:text-graphite/60"
        >
          <span className="block">{ready ? plan.ctaLabel : "準備中"}</span>
          <span className="mt-0.5 block text-xs font-medium opacity-80">
            {ready ? plan.price : "Stripeリンク設定後に受付開始"}
          </span>
        </button>
        {plan.consultationHref ? (
          <a
            href={plan.consultationHref}
            className="block w-full rounded-md border border-ink/20 px-5 py-3 text-center text-sm font-semibold text-ink transition hover:border-ink hover:bg-white"
          >
            Corporate Founder Trialについて相談する
          </a>
        ) : null}
      </div>
    </article>
  );
}
