import type { Metadata } from "next";
import Link from "next/link";
import { termsSections } from "@/lib/site";

export const metadata: Metadata = {
  title: "利用規約 | SERILUD TOKYO Founder Program",
  description: "SERILUD TOKYO Founder Programの利用規約です。",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-linen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-graphite hover:text-ink">
          ← Founder募集ページへ戻る
        </Link>
        <h1 className="mt-8 text-3xl font-semibold text-ink sm:text-4xl">利用規約</h1>
        <p className="mt-4 text-sm leading-7 text-graphite/80">
          本ページはFounder Program向けの簡易規約です。公開前に正式な内容へ調整してください。
        </p>
        <div className="mt-8 space-y-4">
          {termsSections.map((section) => (
            <section key={section.title} className="rounded-lg border border-ink/10 bg-white p-5">
              <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
              {section.body ? (
                <p className="mt-3 text-sm leading-7 text-graphite/85 sm:text-base">
                  {section.body}
                </p>
              ) : null}
              {section.items ? (
                <ul className="mt-3 space-y-2 text-sm leading-7 text-graphite/85 sm:text-base">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[0.75em] h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
