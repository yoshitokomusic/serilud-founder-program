import type { Metadata } from "next";
import Link from "next/link";
import { privacySections } from "@/lib/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー | SERILUD TOKYO Founder Program",
  description: "SERILUD TOKYO Founder Programの簡易プライバシーポリシーです。",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-linen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-graphite hover:text-ink">
          ← Founder募集ページへ戻る
        </Link>
        <h1 className="mt-8 text-3xl font-semibold text-ink sm:text-4xl">
          プライバシーポリシー
        </h1>
        <p className="mt-4 text-sm leading-7 text-graphite/80">
          本ページは公開前に法務確認を行い、必要に応じて正式版へ差し替えてください。
        </p>
        <div className="mt-8 space-y-4">
          {privacySections.map((section) => (
            <section key={section.title} className="rounded-lg border border-ink/10 bg-white p-5">
              <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-graphite/85 sm:text-base">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
