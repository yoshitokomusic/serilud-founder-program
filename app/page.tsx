"use client";

import { useState } from "react";
import { Accordion } from "@/components/Accordion";
import { ConsentModal } from "@/components/ConsentModal";
import { PlanCard } from "@/components/PlanCard";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import {
  cautions,
  commonConditions,
  comparisonRows,
  faqItems,
  isStripeReady,
  legalRows,
  plans,
  programPillars,
  refundPolicy,
  site,
  type FounderPlan,
} from "@/lib/site";

function PrimaryCta({
  plan,
  onSelect,
  label,
}: {
  plan: FounderPlan;
  onSelect: (plan: FounderPlan) => void;
  label?: string;
}) {
  const ready = isStripeReady(plan.stripeLink);

  return (
    <button
      type="button"
      onClick={() => ready && onSelect(plan)}
      disabled={!ready}
      className="rounded-md bg-linen px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink disabled:cursor-not-allowed disabled:bg-linen/20 disabled:text-linen/50"
    >
      {ready ? label || plan.ctaLabel : "申込準備中"}
    </button>
  );
}

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<FounderPlan | null>(null);
  const founderPass = plans[0];

  return (
    <main className="min-h-screen overflow-x-hidden">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/88 text-linen backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="text-sm font-semibold tracking-[0.18em]">
            SERILUD TOKYO
          </a>
          <nav className="hidden items-center gap-6 text-xs font-semibold text-linen/76 md:flex">
            <a className="transition hover:text-white" href="#concept">
              Concept
            </a>
            <a className="transition hover:text-white" href="#program">
              Program
            </a>
            <a className="transition hover:text-white" href="#plans">
              Plans
            </a>
            <a className="transition hover:text-white" href="#terms">
              Terms
            </a>
          </nav>
          <PrimaryCta plan={founderPass} onSelect={setSelectedPlan} label="申し込む" />
        </div>
      </header>

      <section
        id="top"
        className="relative flex min-h-[86svh] items-end overflow-hidden bg-ink pt-24 text-linen"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(247,243,236,0.13)_0%,transparent_32%),linear-gradient(90deg,#151515_0%,#1b2430_55%,#2b3036_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brass">
                {site.name}
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight text-balance sm:text-6xl lg:text-7xl">
                ただ空間を借りるのではない。事業が動き出す環境に入る。
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-linen/82 sm:text-lg">
                {site.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta plan={founderPass} onSelect={setSelectedPlan} />
                <a
                  href="#plans"
                  className="rounded-md border border-linen/35 px-6 py-3 text-center text-sm font-semibold text-linen transition hover:border-linen hover:bg-white/10"
                >
                  3つのプランを見る
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-white/12 bg-white/[0.06] p-4 backdrop-blur">
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-md bg-linen p-3 text-ink">
                  <span className="block text-lg font-semibold">30名</span>
                  Founder Pass
                </div>
                <div className="rounded-md bg-linen p-3 text-ink">
                  <span className="block text-lg font-semibold">20名</span>
                  Founder Plus
                </div>
                <div className="rounded-md bg-linen p-3 text-ink">
                  <span className="block text-lg font-semibold">3社</span>
                  Corporate
                </div>
              </div>
              <div className="mt-4 rounded-md border border-white/10 p-5">
                <p className="text-sm font-semibold text-brass">Serious + Ludus</p>
                <p className="mt-3 text-2xl font-semibold leading-tight">
                  本気で遊ぶ。遊びを事業にする。
                </p>
                <p className="mt-4 text-sm leading-7 text-linen/72">
                  仕事と遊びの境界を壊し、知と行動と発信が交差する場所をつくる。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section id="concept" className="bg-linen">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <SectionHeader
            eyebrow="Concept"
            title="港区の上質感と、実験拠点の軽やかさを両立するワークラウンジ。"
            description="SERILUD TOKYOは、東京・港区で立ち上げを進めている、メディア型・実験型ワークラウンジです。単なるシェアオフィスではありません。"
          />
          <div className="space-y-6 text-base leading-8 text-graphite/85">
            <p>
              空気環境を整え、AIで制作を加速し、事業や企画を磨き、メンバーの挑戦を外に発信していく場所です。
            </p>
            <p>
              ここに集まるのは、経営者、士業、クリエイター、AI活用者、法人チーム、プロジェクトを前に進めたい人たちです。
            </p>
            <p>
              仕事をするだけではなく、企画をつくる。人と出会う。事業を磨く。発信する。次の一歩を進める。
            </p>
            <p className="rounded-lg border border-ink/10 bg-white p-5 text-lg font-semibold text-ink">
              SERILUD TOKYOは、そんな「事業が動き出す環境」をつくるためのプロジェクトです。
            </p>
          </div>
        </div>
      </Section>

      <Section id="program" className="bg-white">
        <SectionHeader
          eyebrow="Founder Program"
          title="正式オープン前から、場所ができていく過程に参加する。"
          description="Founder Programは、SERILUD TOKYOの正式オープン前に、立ち上げ期から応援・参加してくださる方のための先行プログラムです。"
          align="center"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {programPillars.map((pillar) => (
            <article key={pillar.label} className="rounded-lg border border-ink/10 bg-bone p-5">
              <h3 className="text-lg font-semibold text-ink">{pillar.label}</h3>
              <p className="mt-3 text-sm leading-7 text-graphite/80">{pillar.text}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-4xl text-center text-base leading-8 text-graphite/85">
          このFounder Programは、単なる前売り券ではありません。SERILUD TOKYOの構想に共感し、立ち上げ期から関わり、正式オープン前の実験に参加し、場所ができていく過程を一緒に見届けるためのプログラムです。
        </p>
      </Section>

      <Section id="plans" className="bg-bone">
        <SectionHeader
          eyebrow="Plans"
          title="3つのFounderプラン"
          description="価格、対象、含まれる内容、注意事項がひと目で分かるように整理しました。法人プランは決済と相談の両方に対応できる設計です。"
          align="center"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onSelect={setSelectedPlan} />
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-lg border border-ink/10 bg-white">
          <div className="border-b border-ink/10 px-5 py-4">
            <h3 className="text-xl font-semibold text-ink">プラン比較</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="bg-ink text-linen">
                <tr>
                  <th className="w-[21%] px-5 py-4 font-semibold">項目</th>
                  <th className="px-5 py-4 font-semibold">Founder Pass</th>
                  <th className="px-5 py-4 font-semibold">Founder Plus</th>
                  <th className="px-5 py-4 font-semibold">Corporate Founder Trial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="align-top">
                    <th className="bg-bone px-5 py-4 font-semibold text-ink">{row.label}</th>
                    <td className="px-5 py-4 text-graphite/85">{row.founderPass}</td>
                    <td className="px-5 py-4 text-graphite/85">{row.founderPlus}</td>
                    <td className="px-5 py-4 text-graphite/85">
                      {row.corporateFounderTrial}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section id="terms" className="bg-white">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionHeader
            eyebrow="Terms"
            title="共通条件・返金条件・注意事項"
            description="申込前に必ず確認していただく内容です。CTAを押すと確認モーダルが開き、同意後のみStripe決済リンクへ進めます。"
          />
          <div className="space-y-8">
            <div>
              <h3 className="mb-3 text-xl font-semibold text-ink">共通条件</h3>
              <Accordion sections={commonConditions} defaultOpenFirst />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold text-ink">返金条件</h3>
              <Accordion sections={refundPolicy} defaultOpenFirst />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold text-ink">注意事項</h3>
              <Accordion sections={cautions} defaultOpenFirst />
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-linen">
        <SectionHeader
          eyebrow="FAQ"
          title="よくある質問"
          description="決済前に確認しておきたいポイントをまとめています。"
          align="center"
        />
        <div className="mx-auto mt-10 max-w-5xl divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white">
          {faqItems.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-5 transition hover:bg-bone/70">
                <span className="font-semibold text-ink">{item.question}</span>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 text-xl leading-none text-ink transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-6 text-sm leading-7 text-graphite/85 sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="legal" className="bg-white">
        <SectionHeader
          eyebrow="Legal"
          title="特定商取引法に基づく表記"
          description="TODOの項目は公開前に正式な情報へ差し替えてください。"
        />
        <dl
          id="legal-contact"
          className="mt-10 overflow-hidden rounded-lg border border-ink/10 bg-linen"
        >
          {legalRows.map(([label, value]) => (
            <div
              key={label}
              className="grid gap-2 border-b border-ink/10 px-5 py-4 last:border-b-0 md:grid-cols-[240px_1fr]"
            >
              <dt className="font-semibold text-ink">{label}</dt>
              <dd className="whitespace-pre-line text-sm leading-7 text-graphite/85 sm:text-base">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <section className="bg-ink px-4 py-16 text-linen sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-3xl font-semibold leading-tight text-balance sm:text-5xl">
            SERILUD TOKYOは、まだ完成した場所ではありません。
          </p>
          <div className="mx-auto mt-8 max-w-3xl space-y-5 text-base leading-8 text-linen/82 sm:text-lg">
            <p>これから立ち上がるプロジェクトです。</p>
            <p>
              だからこそ、Founderの皆さまと一緒に、場所の使い方、空気、イベント、発信、法人利用、正式会員制度を磨いていきます。
            </p>
            <p>
              ただ空間を借りるのではない。
              <br />
              事業が動き出す環境に入る。
            </p>
            <p>
              SERILUD TOKYOの立ち上げに、Founderとして参加してくださる方をお待ちしています。
            </p>
          </div>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <PrimaryCta plan={founderPass} onSelect={setSelectedPlan} />
            <a
              href="#plans"
              className="rounded-md border border-linen/35 px-6 py-3 text-sm font-semibold text-linen transition hover:border-linen hover:bg-white/10"
            >
              プランを比較する
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-ink px-4 pb-8 text-center text-xs text-linen/55 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap justify-center gap-4">
          <a className="hover:text-linen" href="/tokushoho">
            特定商取引法に基づく表記
          </a>
          <a className="hover:text-linen" href="/privacy">
            プライバシーポリシー
          </a>
          <a className="hover:text-linen" href="/terms">
            利用規約
          </a>
        </div>
        <p>© 株式会社NOVILIEU / SERILUD TOKYO Founder Program</p>
      </footer>

      <ConsentModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
    </main>
  );
}
