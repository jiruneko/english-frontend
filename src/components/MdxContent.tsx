'use client'

import { useMDXComponent } from 'next-contentlayer/hooks'

export default function MdxContent({ code }: { code: string }) {
  const MDXContent = useMDXComponent(code)
  return <MDXContent />
}