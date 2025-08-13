import { allPosts } from '.contentlayer/generated'
import { notFound } from 'next/navigation'
import MdxContent from '../../../../components/MdxContent'
import AIFixButton from '../../../../components/AIFixButton'

export const dynamic = 'force-static'

export async function generateStaticParams() {
  // 静的生成時は “生の” slug を返す（Nextが自動でURLエンコード）
  return allPosts.map(p => ({ locale: p.locale, slug: p.slug }))
}

function fmtDateTime(dateISO: string, locale: 'en' | 'ja') {
  const fmt = new Intl.DateTimeFormat(
    locale === 'ja' ? 'ja-JP' : 'en-US',
    {
      timeZone: 'UTC',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }
  )
  return fmt.format(new Date(dateISO))
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: 'en' | 'ja'; slug: string }>
}) {
  const { locale, slug } = await params
  // ブラウザのURLはエンコード済みなので decode してから照合
  const decoded = decodeURIComponent(slug)

  const post = allPosts.find(p => p.locale === locale && p.slug === decoded)
  if (!post) notFound()

  const dateStr = fmtDateTime(post.date, locale)

  return (
    <article className="prose prose-zinc max-w-none">
      <h1>{post.title}</h1>
      <p className="text-sm opacity-70">{dateStr}</p>
      <MdxContent code={post.body.code} />
      <div className="mt-6">
        <AIFixButton locale={locale} />
      </div>
    </article>
  )
}
