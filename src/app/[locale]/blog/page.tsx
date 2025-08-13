import { allPosts } from '.contentlayer/generated'
import PostCard from '../../../components/PostCard'

export const dynamic = 'force-static'

function fmtDate(dateISO: string, locale: 'en' | 'ja') {
  const fmt = new Intl.DateTimeFormat(
    locale === 'ja' ? 'ja-JP' : 'en-US',
    { timeZone: 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' }
  )
  return fmt.format(new Date(dateISO))
}

export default async function BlogIndex({
  params,
}: { params: Promise<{ locale: 'en' | 'ja' }> }) {
  const { locale } = await params
  const posts = allPosts
    .filter(p => p.locale === locale)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))

  const [first, ...rest] = posts

  return (
    <div className="space-y-6">
      {/* ピックアップ（最新1件を大きめカード） */}
      {first && (
        <PostCard
          featured
          href={`/${locale}/blog/${encodeURIComponent(first.slug)}`}
          title={first.title}
          date={fmtDate(first.date, locale)}
          description={first.description}
          tags={first.tags ?? []}
        />
      )}

      {/* 残りはレスポンシブグリッド */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map(p => (
          <PostCard
            key={p._id}
            href={`/${locale}/blog/${encodeURIComponent(p.slug)}`}
            title={p.title}
            date={fmtDate(p.date, locale)}
            description={p.description}
            tags={p.tags ?? []}
          />
        ))}
      </div>
    </div>
  )
}
