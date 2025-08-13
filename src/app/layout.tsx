import './globals.css'
import type { ReactNode } from 'react'
import Link from 'next/link'

export const dynamic = 'force-static'

export default function RootLayout({ children }: { children: ReactNode }) {
  const year = new Date().getUTCFullYear()

  return (
    <html lang="ja">
      <body className="min-h-screen text-zinc-900">
        {/* ヘッダー */}
        <header className="sticky top-0 z-40 backdrop-blur bg-white/60 border-b border-black/10">
          <div className="mx-auto max-w-4xl px-4 h-14 flex items-center gap-6">
            <Link href="/" className="font-semibold tracking-tight">
              Englog<span className="text-brand-500">.ai</span>
            </Link>
            <nav className="text-sm flex gap-4">
              <Link className="hover:text-brand-500 transition" href="/en">EN</Link>
              <span className="opacity-30">/</span>
              <Link className="hover:text-brand-500 transition" href="/ja">JA</Link>
              <Link className="hover:text-brand-500 transition" href="/ja/blog">Blog</Link>
            </nav>
          </div>
        </header>

        {/* コンテンツ */}
        <main className="mx-auto max-w-4xl px-4 py-8 md:py-10">{children}</main>

        {/* フッター */}
        <footer className="mx-auto max-w-4xl px-4 py-10 text-sm opacity-70">
          © {year} Your Name — English Conversation Blog
        </footer>
      </body>
    </html>
  )
}
