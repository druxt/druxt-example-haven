// What the wrappers for Drupal's content share: the nodes that DruxtEntity
// draws through components/druxt/entity/. Nothing here is Haven's theme's.

/**
 * The picture a piece of content names in a media field, from the resources
 * JSON:API included with it: the media item, then its file.
 *
 * @param {object} entity - The JSON:API resource, with `included`.
 * @param {string} [field] - The media field.
 * @returns {{ src?: string, alt?: string, width?: number, height?: number }}
 *   The picture as a media input has it, or nothing.
 */
export const picture = (entity, field = 'field_featured_image') => {
  const { included = [], relationships = {} } = entity || {}
  const find = (ref) => ref && included.find((item) => item.type === ref.type && item.id === ref.id)
  const media = find((relationships[field] || {}).data)
  const ref = (((media || {}).relationships || {}).field_media_image || {}).data
  const { url } = ((find(ref) || {}).attributes || {}).uri || {}
  if (!url) return {}
  const { alt = '', height, width } = ref.meta || {}
  return { src: url, alt, width, height }
}

/**
 * A date as a reader writes it, the same on the server and in the browser.
 *
 * @param {string} iso - The date as JSON:API sends it.
 * @returns {string} Such as "14 November 2026", or nothing.
 */
export const day = (iso) => {
  const date = new Date(iso)
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      })
}

/**
 * The page's title and meta tags, from the `metatag` field Drupal's Metatag
 * module adds to a piece of content. Druxt Router titles a page by its label
 * alone. A Canvas page gets the same from @druxt-contrib/canvas.
 *
 * @param {Array<{ tag: string, attributes: object }>} metatag - The field.
 * @returns {{ title?: string, meta: object[] }} What Nuxt's `head` takes.
 */
export const head = (metatag) => {
  const tags = (Array.isArray(metatag) ? metatag : []).filter(
    (item) => item && item.tag === 'meta' && item.attributes
  )
  const title = tags.find(({ attributes }) => attributes.name === 'title')
  return {
    ...(title ? { title: title.attributes.content } : {}),
    meta: tags
      .filter((item) => item !== title)
      .map(({ attributes }) => ({ hid: attributes.name || attributes.property, ...attributes })),
  }
}

/** The pictures every wrapper for a node asks JSON:API to include. */
export const NODE_QUERY = {
  include: ['field_featured_image', 'field_featured_image.field_media_image'],
}

/**
 * The file an image style's address was made from. Drupal writes a picture
 * in a body as one of its image styles, and the mock serves originals only.
 *
 * @param {string} url - An image's address.
 * @returns {string} The original's address, or nothing when the address is
 *   not an image style's.
 */
export const original = (url) => {
  const match = /^(.*\/files)\/styles\/[^/]+\/[^/]+\/([^?#]+)/.exec(String(url || ''))
  // A style that converts to WebP adds its extension after the file's own.
  return match ? `${match[1]}/${match[2].replace(/(\.(?:avif|gif|jpe?g|png))\.webp$/i, '$1')}` : ''
}
