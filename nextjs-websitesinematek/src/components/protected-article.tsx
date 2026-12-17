'use client'

import { useEffect, useRef } from 'react'

type ProtectedArticleProps = {
  children: React.ReactNode
  title: string
  canonicalUrl: string
  typeLabel: string
  updatedAt?: string
  verificationCode: string
}

export function ProtectedArticle({
  children,
  title,
  canonicalUrl,
  typeLabel,
  updatedAt,
  verificationCode,
}: ProtectedArticleProps) {
  const articleRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const article = articleRef.current
    if (!article) return

    const preventCopy = (event: Event) => event.preventDefault()
    const preventContextMenu = (event: Event) => event.preventDefault()
    const preventDrag = (event: DragEvent) => event.preventDefault()
    const preventCopyKeys = (event: KeyboardEvent) => {
      if (
        ((event.ctrlKey || event.metaKey) && ['c', 'x', 'a'].includes(event.key.toLowerCase())) ||
        (event.key === 'PrintScreen')
      ) {
        event.preventDefault()
      }
    }

    article.addEventListener('copy', preventCopy)
    article.addEventListener('cut', preventCopy)
    article.addEventListener('contextmenu', preventContextMenu)
    article.addEventListener('dragstart', preventDrag)
    article.addEventListener('keydown', preventCopyKeys)

    return () => {
      article.removeEventListener('copy', preventCopy)
      article.removeEventListener('cut', preventCopy)
      article.removeEventListener('contextmenu', preventContextMenu)
      article.removeEventListener('dragstart', preventDrag)
      article.removeEventListener('keydown', preventCopyKeys)
    }
  }, [])

  const printArticle = () => window.print()

  return (
    <article ref={articleRef} className="protected-article">
      <div className="protected-article-actions">
        <button type="button" onClick={printArticle} className="print-button">
          Cetak / Simpan PDF
        </button>
      </div>
      {children}
      <div className="print-watermark" aria-hidden="true">
        Sinematek - pusatperfilman.com
      </div>
      <footer className="print-footer" aria-label="Informasi cetak">
        <span>{typeLabel}: {title}</span>
        <span>{canonicalUrl}</span>
        <span>Terakhir diperbarui: {updatedAt ? new Date(updatedAt).toLocaleDateString('id-ID') : '-'}</span>
        <span>Hak cipta YPPHUI</span>
        <span>{verificationCode}</span>
      </footer>
    </article>
  )
}
