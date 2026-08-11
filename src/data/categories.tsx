import type { ReactNode } from 'react'

export type Category = {
  id: string
  title: string
  icon: ReactNode
}

export const categories: Category[] = [
  {
    id: 'tiles',
    title: 'سيراميك وبورسلان',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="12" y="12" width="24" height="24" rx="2" />
        <rect x="44" y="12" width="24" height="24" rx="2" />
        <rect x="12" y="44" width="24" height="24" rx="2" />
        <rect x="44" y="44" width="24" height="24" rx="2" fill="currentColor" opacity=".14" />
        <path d="m44 44 24 24M52 44l16 16" strokeWidth=".6" opacity=".5" />
      </svg>
    ),
  },
  {
    id: 'basins',
    title: 'أحواض ومغاسل',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M14 32h52l-7 24a5 5 0 0 1-5 4H26a5 5 0 0 1-5-4l-7-24Z" />
        <path d="M20 40h40" strokeWidth=".7" opacity=".5" />
        <path d="M40 24v-6M40 18h10M31 32h18M40 60v6" />
      </svg>
    ),
  },
  {
    id: 'faucets',
    title: 'خلاطات',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M30 64V34a10 10 0 0 1 20 0M50 34v10" />
        <rect x="22" y="64" width="16" height="6" rx="2" />
        <path d="M30 34h-8M30 42h-6" strokeWidth="1" />
        <path d="M50 48c0 3 2 4 2 7" strokeWidth=".7" strokeDasharray="3 4" />
      </svg>
    ),
  },
  {
    id: 'accessories',
    title: 'إكسسوارات',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="28" cy="30" r="12" />
        <path d="M28 18v-6h-8M46 52h22M46 48v8M68 48v8" strokeWidth="1.2" />
        <path d="M52 20c0 6 8 6 8 12a4 4 0 0 1-8 0" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: 'building-materials',
    title: 'مواد بناء',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M24 24h32l6 40a4 4 0 0 1-4 5H22a4 4 0 0 1-4-5l6-40Z" />
        <path d="m24 24 4-10h24l4 10" strokeWidth="1.2" />
        <path d="M22 46h36" strokeWidth=".7" opacity=".55" />
        <path d="m28 56 6-6m6 6 6-6m6 6 4-4" strokeWidth=".6" opacity=".55" />
      </svg>
    ),
  },
  {
    id: 'plumbing',
    title: 'مستلزمات سباكة',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 30h30a10 10 0 0 1 10 10v28M12 42h30" />
        <rect x="10" y="26" width="6" height="20" rx="1" />
        <rect x="44" y="64" width="16" height="6" rx="1" />
        <path d="M52 40h8" strokeWidth=".8" strokeDasharray="3 3" />
      </svg>
    ),
  },
]
