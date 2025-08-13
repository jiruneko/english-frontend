import Link from 'next/link'
import { allPosts } from '.contentlayer/generated'

export const dynamic = 'force-static'

// UTC固定で文字列化（hydration対策）
function fmt(dateISO: string, locale: 'en' | 'ja') {
  const f = new Intl.DateTimeFormat(
    locale === 'ja' ? 'ja-JP' : 'en-US',
    { timeZone: 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' }
  )
  return f.format(new Date(dateISO))
}

export default function HomePage() {
  // 最新記事（各言語3件）
  const latestEn = allPosts
    .filter(p => p.locale === 'en')
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 3)

  const latestJa = allPosts
    .filter(p => p.locale === 'ja')
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 3)

  return (
    <div className="space-y-10">
      {/* HERO */}
      <section className="card">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Englog<span className="text-brand-500">.ai</span>
        </h1>
        <p className="mt-2 text-[15px] opacity-90">
          英会話の学習ログと <span className="font-medium">AI 添削</span> を記録する二言語ブログ。
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/en/blog" className="bg-brand-500 text-white px-4 py-2 rounded-xl">
            Read Blog (EN)
          </Link>
          <Link href="/ja/blog" className="px-4 py-2 rounded-xl border border-black/10 hover:bg-black/5 transition">
            ブログを読む（JA）
          </Link>
        </div>
      </section>

      {/* クイックリンク */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link href="/en" className="card hover:-translate-y-0.5 transition">
          <h2 className="text-lg font-semibold">/en</h2>
          <p className="text-sm opacity-70 mt-1">English landing</p>
        </Link>
        <Link href="/ja" className="card hover:-translate-y-0.5 transition">
          <h2 className="text-lg font-semibold">/ja</h2>
          <p className="text-sm opacity-70 mt-1">日本語ランディング</p>
        </Link>
      </section>

      {/* 最新記事 */}
      <section className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide opacity-70">Latest (EN)</h3>
          <ul className="mt-3 space-y-3">
            {latestEn.map(p => (
              <li key={p._id} className="card">
                <h4 className="font-semibold">
                  <Link href={`/en/blog/${encodeURIComponent(p.slug)}`} className="hover:text-brand-500 transition">
                    {p.title}
                  </Link>
                </h4>
                <p className="text-xs opacity-60 mt-1">{fmt(p.date, 'en')}</p>
                <p className="text-[15px] opacity-90 mt-2">{p.description}</p>
              </li>
            ))}
            {latestEn.length === 0 && <li className="text-sm opacity-70">No posts yet.</li>}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide opacity-70">最新（JA）</h3>
          <ul className="mt-3 space-y-3">
            {latestJa.map(p => (
              <li key={p._id} className="card">
                <h4 className="font-semibold">
                  <Link href={`/ja/blog/${encodeURIComponent(p.slug)}`} className="hover:text-brand-500 transition">
                    {p.title}
                  </Link>
                </h4>
                <p className="text-xs opacity-60 mt-1">{fmt(p.date, 'ja')}</p>
                <p className="text-[15px] opacity-90 mt-2">{p.description}</p>
              </li>
            ))}
            {latestJa.length === 0 && <li className="text-sm opacity-70">まだ投稿がありません。</li>}
          </ul>
        </div>
      </section>
    </div>
  )
}
