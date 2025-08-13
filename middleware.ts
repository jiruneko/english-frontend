import { NextRequest, NextResponse } from 'next/server'

const PUBLIC_FILES = [
  /\.(.*)\.(.*)$/, // 静的ファイル（例: .png, .jpg, .css）
]

const LOCALES = ['en', 'ja'] as const
type Locale = typeof LOCALES[number]

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // 1) ルートは素通り（トップページを表示）
  if (pathname === '/') return NextResponse.next()

  // 2) Nextの内部・API・静的ファイルは素通り
  if (PUBLIC_FILES.some((r) => r.test(pathname))) {
    return NextResponse.next()
  }

  // 3) 既に /en or /ja 配下なら素通り
  const seg = pathname.split('/')[1]
  if (LOCALES.includes(seg as Locale)) {
    return NextResponse.next()
  }

  // 4) デフォルトは /en にリダイレクト
  const url = req.nextUrl.clone()
  url.pathname = `/en${pathname}`
  return NextResponse.redirect(url)
}
