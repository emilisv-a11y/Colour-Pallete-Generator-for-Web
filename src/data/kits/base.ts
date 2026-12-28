/* Shared pieces of the starter kits with scroll effects. A kit file holds its sections (Divi modules, so text,
   pictures and links stay editable) plus the CSS and script Divi has no setting for. */

import type { Col, FormItem, Item, LayoutGroup, Row, SectionSpec, TextItem } from '../../lib/diviLayouts'

export type KitId = 'bistro' | 'law' | 'saas' | 'led' | 'club' | 'putos' | 'lentyna' | 'rida' | 'budi' | 'desimt' | 'svoris'
export type Kit = { id: KitId; group: LayoutGroup; page: { id: string; label: string; sections: string[] }; sections: SectionSpec[]; css: string; js?: string }

/** Space above and below a normal kit section. */
export const AIR: [string, string] = ['clamp(5.5rem, 12vw, 12rem)', 'clamp(5.5rem, 12vw, 12rem)']
export const NO_AIR: [string, string] = ['0px', '0px']
export const LEAD = { size: 'clamp(1.125rem, 1.5vw, 1.375rem)', lineHeight: '1.5em' }

export const col = (width: string, items: Item[], extra: Partial<Col> = {}): Col => ({ width, items, ...extra })
export const wide = (cols: Col[], extra: Partial<Row> = {}): Row => ({ span: 'wide', cols, ...extra })
export const full = (items: Item[], extra: Partial<Row> = {}): Row => ({ span: 'full', cols: [col('4_4', items)], ...extra })
export const h = (level: 1 | 2 | 3 | 4, text: string, size?: string, more: { lineHeight?: string; tracking?: string; cls?: string; look?: 1 | 2 | 3 | 4 | 5 } = {}): Item => ({ type: 'heading', level, text, ...(size ? { size } : {}), ...more })
export const t = (html: string, more: Partial<TextItem> = {}): Item => ({ type: 'text', html: html.startsWith('<') ? html : `<p>${html}</p>`, ...more })
export const pic = (photo: string, label: string, cls: string, ratio = 1.5): Item => ({ type: 'image', kind: 'photo', ratio, label, photo, cls })
export const btn = (text: string, url: string, variant: 'primary' | 'secondary' | 'outline' | 'light' = 'primary'): Item => ({ type: 'button', text, url, variant })
export const form = (button: string, success: string, fields: FormItem['fields']): Item => ({ type: 'form', button, success, fields })
/** Wordmark in the header, centred menu, and what sits on the right. */
export const header = (id: string, label: string, name: string, menu: string[], right: string, kind: SectionSpec['kind'], kit: KitId): SectionSpec => ({
  id,
  label,
  kind,
  kit,
  part: 'header',
  cls: 'k-head',
  air: ['1rem', '1rem'],
  rows: [
    wide(
      [
        col('1_4', [t(`<p><a href="/">${name}</a></p>`, { cls: 'd5-wordmark' })], { phone: '3_4' }),
        col('1_2', [{ type: 'menu', sample: menu, right: true }], { phone: '1_4' }),
        col('1_4', [t(right, { cls: 'd5-end d5-menu-end k-cta' })], { hidePhone: true }),
      ],
      { middle: true },
    ),
  ],
})
