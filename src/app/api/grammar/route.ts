// src/app/api/grammar/route.ts
import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs' // Edge だと localhost に届かない

type Payload = { text: string; locale?: 'en' | 'ja' }

function isPayload(x: unknown): x is Payload {
  if (!x || typeof x !== 'object') return false
  const o = x as Record<string, unknown>
  return typeof o.text === 'string' && (!o.locale || o.locale === 'en' || o.locale === 'ja')
}

// 7秒タイムアウト付き fetch
async function fetchWithTimeout(url: string, body: Payload) {
  const ac = new AbortController()
  const tid = setTimeout(() => ac.abort(), 7000)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ac.signal,
    })
    const text = await res.text()
    let data: unknown
    try { data = JSON.parse(text) } catch { /* noop */ }

    return { ok: res.ok, status: res.status, data, raw: text }
  } finally {
    clearTimeout(tid)
  }
}

export async function POST(req: NextRequest) {
  // 優先順：.env → 127.0.0.1 → localhost
  const candidates = [
    process.env.NEXT_PUBLIC_AI_API_URL?.trim(),
    'http://127.0.0.1:8000/grammar',
    'http://localhost:8000/grammar',
  ].filter(Boolean) as string[]

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  if (!isPayload(body) || !body.text.trim()) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const errors: Array<{ url: string; reason: string }> = []

  for (const url of candidates) {
    try {
      const r = await fetchWithTimeout(url, body)
      if (r.ok) {
        return NextResponse.json(
          typeof r.data === 'object' && r.data !== null ? r.data : { ok: true, raw: r.raw }
        )
      } else {
        // 上流は返ってきたがエラー（422/500 など）→ そのまま返す
        return NextResponse.json(
          typeof r.data === 'object' && r.data !== null ? r.data : { error: r.raw || `Upstream ${r.status}` },
          { status: r.status }
        )
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      errors.push({ url, reason: msg })
    }
  }

  // どれも失敗（接続できなかった）
  return NextResponse.json(
    { error: 'Proxy fetch failed', tried: errors },
    { status: 502 }
  )
}
