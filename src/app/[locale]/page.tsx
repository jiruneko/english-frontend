export const dynamic = 'force-static'

export default async function Page({
  params,
}: {
  params: Promise<{ locale: 'en' | 'ja' }>
}) {
  const { locale } = await params

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">
        {locale === 'ja' ? '英会話ブログ（AIで学ぶ）' : 'English Conversation Blog (AI-assisted)'}
      </h1>
      <p className="text-gray-700">
        {locale === 'ja'
          ? '学習ログ、気づき、AI添削の差分を記録。'
          : 'Learning logs, notes, and AI-assisted diffs.'}
      </p>
    </div>
  )
}
