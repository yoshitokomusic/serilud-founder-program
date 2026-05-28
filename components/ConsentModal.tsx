"use client";

import { useEffect, useId, useState } from "react";
import type { FounderPlan } from "@/lib/site";
import { isStripeReady } from "@/lib/site";

type ConsentModalProps = {
  plan: FounderPlan | null;
  onClose: () => void;
};

export function ConsentModal({ plan, onClose }: ConsentModalProps) {
  const [agreed, setAgreed] = useState(false);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    setAgreed(false);
  }, [plan]);

  useEffect(() => {
    if (!plan) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, plan]);

  if (!plan) return null;

  const ready = isStripeReady(plan.stripeLink);

  const proceed = () => {
    if (!agreed || !ready) return;
    window.open(plan.stripeLink, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/72 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="確認モーダルを閉じる"
        onClick={onClose}
      />
      <div className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-lg bg-linen shadow-soft">
        <div className="border-b border-ink/10 px-5 py-4 sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                申込内容の確認
              </p>
              <h2 id={titleId} className="mt-2 text-2xl font-semibold text-ink">
                {plan.name}
              </h2>
              <p id={descriptionId} className="mt-1 text-lg font-semibold text-graphite">
                {plan.price}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-xl text-ink transition hover:bg-white"
              aria-label="閉じる"
            >
              ×
            </button>
          </div>
        </div>

        <div className="space-y-6 px-5 py-6 sm:px-7">
          <section>
            <h3 className="text-sm font-semibold text-ink">主な提供内容</h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-graphite/85">
              {plan.modalHighlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-ink/10 bg-white p-4">
            <h3 className="text-sm font-semibold text-ink">返金条件の要約</h3>
            <p className="mt-2 text-sm leading-7 text-graphite/85">
              決済後7日以内、かつβプログラム・内覧・プレオープン体験利用等に未参加の場合は返金可能です。1回でも対象プログラムに参加した場合、原則として返金対象外となります。
            </p>
          </section>

          <section className="rounded-lg border border-ink/10 bg-white p-4">
            <h3 className="text-sm font-semibold text-ink">注意事項の要約</h3>
            <p className="mt-2 text-sm leading-7 text-graphite/85">
              SERILUD TOKYOは正式オープンに向けて準備中のプロジェクトです。本プログラムは出資、寄付、株式、社債、利益分配、投資商品、金券、プリペイド残高ではありません。時期や内容は準備状況により変更となる場合があります。
            </p>
          </section>

          <label className="flex cursor-pointer gap-3 rounded-lg border border-ink/15 bg-white p-4 text-sm leading-6 text-graphite">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-brass"
            />
            <span>
              共通条件・返金条件・注意事項・特定商取引法に基づく表記を確認し、同意します
            </span>
          </label>

          <button
            type="button"
            onClick={proceed}
            disabled={!agreed || !ready}
            className="w-full rounded-md bg-ink px-5 py-4 text-sm font-semibold text-linen transition hover:bg-deep focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-graphite/25 disabled:text-graphite/60"
          >
            {ready ? "同意してStripe決済へ進む" : "Stripeリンク準備中"}
          </button>
        </div>
      </div>
    </div>
  );
}
