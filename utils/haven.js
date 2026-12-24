// SPDX-License-Identifier: GPL-2.0-or-later
//
// What Haven's inputs mean, as Tailwind and daisyUI classes. Haven's
// components share these names, so the wrappers in
// components/druxt/canvas/sdc/haven-theme/ share these maps. Tailwind reads
// this file for the classes it writes.

/** A surface's background and the text colour that reads on it. */
export const SURFACE = {
  primary: 'bg-primary text-primary-content',
  secondary: 'bg-secondary text-secondary-content',
  accent: 'bg-accent text-accent-content',
  muted: 'bg-base-200 text-base-content',
  white: 'bg-base-100 text-base-content',
}

/** How round a corner is, by either of the two sets of names Haven uses. */
export const RADIUS = {
  small: 'rounded-lg',
  medium: 'rounded-box',
  large: 'rounded-3xl',
  'extra-large': 'rounded-[2rem]',
  sm: 'rounded-lg',
  md: 'rounded-box',
  lg: 'rounded-3xl',
  xl: 'rounded-[2rem]',
}

/** An image's shape. */
export const RATIO = {
  '1:1': 'aspect-square',
  '4:3': 'aspect-[4/3]',
  '3:2': 'aspect-[3/2]',
  '16:9': 'aspect-video',
  '2:1': 'aspect-[2/1]',
}

/** An icon's size. */
export const ICON_SIZE = {
  'extra-small': 'h-4 w-4',
  small: 'h-6 w-6',
  medium: 'h-8 w-8',
  large: 'h-12 w-12',
  'extra-large': 'h-20 w-20',
}

/** The columns of a section or a grid, from the width of a tablet up. */
export const COLUMNS = {
  '1 column': 'md:grid-cols-1',
  '2 columns': 'md:grid-cols-2',
  '3 columns': 'md:grid-cols-3',
  '4 columns': 'sm:grid-cols-2 lg:grid-cols-4',
  '5 columns': 'sm:grid-cols-3 lg:grid-cols-5',
  '6 columns': 'sm:grid-cols-3 lg:grid-cols-6',
  '2 columns 75-25': 'md:grid-cols-[3fr_1fr]',
  '2 columns 25-75': 'md:grid-cols-[1fr_3fr]',
  '2 columns 67-33': 'md:grid-cols-[2fr_1fr]',
  '2 columns 33-67': 'md:grid-cols-[1fr_2fr]',
  '3 columns 50-25-25': 'md:grid-cols-[2fr_1fr_1fr]',
  '3 columns 25-25-50': 'md:grid-cols-[1fr_1fr_2fr]',
}

/** The columns on a phone. */
export const MOBILE_COLUMNS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' }

/** How wide a section's or a grid's content is, on a wide screen. */
export const WIDTH = {
  '100%': '',
  '90%': 'lg:max-w-[90%]',
  '80%': 'lg:max-w-[80%]',
  '70%': 'lg:max-w-[70%]',
  '60%': 'lg:max-w-[60%]',
  '50%': 'lg:max-w-[50%]',
}

/**
 * The classes for a number of columns. A grid writes its uneven columns with
 * a percent sign, "2 columns 67%-33%", and a section without.
 *
 * @param {string} columns - The input's value.
 * @returns {string} The classes, or those of one column.
 */
export const columnsOf = (columns) =>
  COLUMNS[String(columns || '').replace(/%/g, '')] || COLUMNS['1 column']

/**
 * A length Haven gives in pixels, such as a section's "64" or "-20", in rem.
 *
 * @param {string|number} pixels - The amount.
 * @returns {string|undefined} The length, or nothing for none.
 */
export const length = (pixels) => {
  const amount = Number(pixels)
  return Number.isFinite(amount) && amount !== 0 ? `${amount / 16}rem` : undefined
}

/**
 * Where a media input's file is. Canvas adds a query to an image's address
 * that describes its other widths, which the file's own address does not need.
 *
 * @param {{ src?: string }} [media] - The input.
 * @returns {string} The address, or nothing.
 */
export const source = (media) => String((media || {}).src || '').split('?')[0]

/**
 * Whether an address is a page of this site, for a link that changes the page
 * without a reload.
 *
 * @param {string} href - The address.
 * @returns {boolean} True for a path, false for a fragment or another site.
 */
export const internal = (href) => /^\/(?!\/)/.test(String(href || ''))

/**
 * Whether an address can be a link: a path, a fragment, or a web, mail or
 * phone address. A browser runs a `javascript:` address, and skips the spaces
 * and control characters in one.
 *
 * @param {string} href - The address.
 * @returns {boolean} False for nothing and for any other scheme.
 */
export const linkable = (href) => {
  const address = String(href || '').replace(/[^\x21-\uffff]/g, '')
  const [, scheme] = /^([a-z][a-z\d+.-]*):/i.exec(address) || []
  return Boolean(address) && (!scheme || /^(?:https?|mailto|tel)$/i.test(scheme))
}

/** The columns a view's rows sit in, by the section's "Views grid". */
export const VIEW_COLUMNS = {
  '2 columns': 'md:grid-cols-2',
  '3 columns': 'md:grid-cols-2 lg:grid-cols-3',
  '4 columns': 'sm:grid-cols-2 lg:grid-cols-4',
  '5 columns': 'sm:grid-cols-3 lg:grid-cols-5',
  '6 columns': 'sm:grid-cols-3 lg:grid-cols-6',
}
