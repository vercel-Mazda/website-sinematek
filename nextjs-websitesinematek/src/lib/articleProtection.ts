import { createHmac, randomBytes } from 'node:crypto'

export function createArticleVerificationCode(
  slug: string,
  updatedAt?: string,
) {
  const nonce = randomBytes(6).toString('hex')
  const secret = process.env.PDF_CODE_SECRET

  if (!secret) {
    return `SK-${nonce}-UNSIGNED`
  }

  const signature = createHmac('sha256', secret)
    .update(`${slug}|${updatedAt ?? ''}|${nonce}`)
    .digest('hex')
    .slice(0, 16)
    .toUpperCase()

  return `SK-${nonce}-${signature}`
}
