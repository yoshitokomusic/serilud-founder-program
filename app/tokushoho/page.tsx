import type { Metadata } from "next";
import Link from "next/link";
import { legalRows } from "@/lib/site";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | SERILUD TOKYO Founder Program",
  description: "SERILUD TOKYO Founder Programの特定商取引法に基づく表記です。",
};

export default function TokushohoPage() {
  return (
    <main className="min-h-screen bg-linen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-semibold text-graphite hover:text-ink">
          ← Founder募集ページへ戻る
        </Link>
        <h1 className="mt-8 text-3xl font-semibold text-ink sm:text-4xl">
          特定商取引法に基づく表記
        </h1>
        <p className="mt-4 text-sm leading-7 text-graphite/80">
          TODOの項目は公開前に正式な情報へ差し替えてください。
        </p>
        <dl className="mt-8 overflow-hidden rounded-lg border border-ink/10 bg-white">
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
      </div>
    </main>
  );
}
