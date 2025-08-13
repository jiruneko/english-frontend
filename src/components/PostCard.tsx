import Link from 'next/link'

type Props = {
  href: string
  title: string
  date: string
  description: string
  tags?: string[]
  featured?: boolean
}

function Thumb({ title }: { title: string }) {
  // タイトルから色を決める簡易ハッシュ（毎回同じ色味に）
  const seed = Array.from(title).reduce((a, c) => a + c.charCodeAt(0), 0)
  const hue = seed % 360
  return (
    <div
      className="h-28 w-full rounded-xl bg-gradient-to-tr from-black/5 to-black/0 dark:from-white/10 dark:to-white/0
                 ring-1 ring-black/10 dark:ring-white/10"
      style={{
        backgroundImage: `linear-gradient(135deg, hsl(${hue} 85% 55% / .22), hsl(${(hue + 40) % 360} 85% 55% / .12))`,
      }}
    />
  )
}

export default function PostCard({
  href,
  title,
  date,
  description,
  tags = [],
  featured = false,
}: Props) {
  return (
    <article
      className={[
        'group relative rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5',
        'backdrop-blur shadow-sm hover:shadow-md transition-all',
        featured ? 'p-5 md:p-6 grid gap-4' : 'p-4 grid gap-3',
      ].join(' ')}
    >
      <Thumb title={title} />
      <div className="space-y-2">
        <h2 className={featured ? 'text-xl md:text-2xl font-semibold' : 'text-lg font-semibold'}>
          <Link
            href={href as `/${string}`}
            className="inline-block hover:text-brand-500 transition"
          >
            {title}
          </Link>
        </h2>
        <p className="text-xs opacity-60">{date}</p>
        <p className="text-[15px] leading-6 opacity-90 line-clamp-3">{description}</p>
        {tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="text-[11px] px-2 py-[3px] rounded-full border border-black/10 dark:border-white/15
                           bg-black/5 dark:bg-white/5 tracking-wide"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ホバーの薄いグロー */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-brand-500/0 group-hover:ring-2 group-hover:ring-brand-500/25 transition" />
    </article>
  )
}
