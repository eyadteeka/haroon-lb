import type { ReactNode } from 'react'

export type Advantage = {
  title: string
  description: string
  icon: ReactNode
}

export const advantages: Advantage[] = [
  {
    title: 'تجهيز كامل',
    description: 'السيراميك، والحوض، والخلاط، والإكسسوارات، والأنابيب وملحقاتها — قائمة كاملة من مكان واحد.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="1.5" />
        <rect x="22" y="6" width="12" height="12" rx="1.5" />
        <rect x="6" y="22" width="12" height="12" rx="1.5" />
        <rect x="22" y="22" width="12" height="12" rx="1.5" />
      </svg>
    ),
  },
  {
    title: 'استبدال بعد التركيب',
    description: 'ما عجبكش اللون أو المقاس؟ رجّعه أو استبدله، بشرط تكون القطعة سليمة وغير مركّبة ومعها الفاتورة.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M32 20a12 12 0 1 1-4-9M28 4v8h-8" />
      </svg>
    ),
  },
  {
    title: 'سعر مكتوب',
    description: 'نعطوك عرض سعر مكتوب قبل ما تقرر. للمقاولين والمهندسين: فاتورة منظّمة وحساب واضح.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="8" y="4" width="24" height="32" rx="2" />
        <path d="M14 13h12M14 20h12M14 27h7" />
      </svg>
    ),
  },
  {
    title: 'نرشّح لك فني',
    description: 'ما عندكش فني تثق فيه؟ نرشحولك فني نتعاملوا معاه ونعرفوا شغله.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="m25 6 9 9-17 17-9 3 3-9L25 6ZM22 9l9 9" />
      </svg>
    ),
  },
]
