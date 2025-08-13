import type { ReactNode } from 'react'
import Link from 'next/link'

export const dynamic = 'force-static'

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: 'en' | 'ja' }>
}) {
  const { locale } = await params

  return (
    <div className="space-y-6">
      <section className="card">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              {locale === 'ja' ? '英会話ブログ（AIで学ぶ）' : 'English Conversation Blog (AI-assisted)'}
            </h1>
            <p className="text-sm opacity-70 mt-1">
              {locale === 'ja' ? '学習ログ、気づき、AI添削の差分を記録。' : 'Learning logs, notes, and AI-assisted diffs.'}
            </p>
          </div>
          <div className="text-sm shrink-0">
            <Link className="hover:text-brand-500 transition" href="/en">EN</Link>
            <span className="opacity-30 mx-1.5">/</span>
            <Link className="hover:text-brand-500 transition" href="/ja">JA</Link>
          </div>
        </div>
      </section>

      {children}
    </div>
  )
}
