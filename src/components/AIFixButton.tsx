'use client'
import React, { useState } from 'react'

type Locale = 'en' | 'ja'
type GrammarRes = { before: string; after: string }

export default function AIFixButton({ locale }: { locale: Locale }) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<GrammarRes | null>(null)

  async function onSubmit() {
    setError(null)
    setResult(null)
    const text = input.trim()
    if (!text) {
      setError(locale === 'ja' ? 'テキストを入力してください' : 'Please enter text.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/grammar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, locale }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: GrammarRes = await res.json()
      setResult(data)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Request failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  // 差分描画（React.ReactNode[] を返す）
  function renderDiff(before: string, after: string): React.ReactNode {
    const b = before.split(/\s+/)
    const a = after.split(/\s+/)
    const out: React.ReactNode[] = []
    let i = 0, j = 0
    while (i < b.length || j < a.length) {
      if (b[i] === a[j]) {
        out.push(<span key={`eq-${i}-${j}`}>{a[j]} </span>)
        i++; j++; continue
      }
      if (a[j] && !b.includes(a[j])) {
        out.push(<span key={`add-${i}-${j}`} className="bg-green-200/60 px-0.5 rounded">{a[j]} </span>)
        j++; continue
      }
      if (b[i] && !a.includes(b[i])) {
        out.push(<del key={`del-${i}-${j}`} className="bg-red-200/60 px-0.5 rounded">{b[i]} </del>)
        i++; continue
      }
      out.push(<span key={`eq2-${i}-${j}`}>{a[j] ?? ''} </span>)
      i++; j++
    }
    return <p className="leading-7">{out}</p>
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <button
          onClick={onSubmit}
          disabled={loading}
          className="px-3 py-1.5 rounded-lg border border-black/10 hover:bg-black/5 disabled:opacity-50"
        >
          {loading ? (locale === 'ja' ? '送信中…' : 'Sending…') : (locale === 'ja' ? 'AI添削' : 'AI Fix')}
        </button>
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>

      <label className="block text-sm font-medium">
        {locale === 'ja' ? 'テキスト' : 'Enter text'}
      </label>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={4}
        className="w-full rounded-lg border border-black/10 p-2 font-mono text-sm"
        placeholder={locale === 'ja' ? 'ここに英文/和文を貼り付け' : 'Paste your text here'}
      />

      {result && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold opacity-70">Diff</h3>
          <div className="rounded-xl border border-black/10 p-3">
            {renderDiff(result.before, result.after)}
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold opacity-60">Before</h4>
              <pre className="mt-1 rounded-lg border border-black/10 p-2 text-sm overflow-auto">{result.before}</pre>
            </div>
            <div>
              <h4 className="text-xs font-semibold opacity-60">After</h4>
              <pre className="mt-1 rounded-lg border border-black/10 p-2 text-sm overflow-auto">{result.after}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
