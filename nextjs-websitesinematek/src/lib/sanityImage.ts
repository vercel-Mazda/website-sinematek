import { createImageUrlBuilder } from '@sanity/image-url'

import { client } from '@/sanity/client'

const builder = createImageUrlBuilder(client)

function emptyImageUrlBuilder() {
  return {
    auto: () => emptyImageUrlBuilder(),
    width: () => ({ url: () => '' }),
  }
}

export function urlFor(source: any): any {
  if (!source || typeof source !== 'object') {
    return emptyImageUrlBuilder()
  }

  const hasAssetReference = Boolean(source.asset?._ref || source.asset?._id || source._ref)

  if (!hasAssetReference) {
    return emptyImageUrlBuilder()
  }

  try {
    return builder.image(source).auto('format')
  } catch {
    return emptyImageUrlBuilder()
  }
}
