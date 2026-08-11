export type WorkIllustration = 'bathroom' | 'kitchen' | 'patio'

export type WorkItem = {
  title: string
  description: string
  illustration: WorkIllustration
}

export const workItems: WorkItem[] = [
  {
    title: 'مسقط حمام',
    description: 'أعطينا المقاسات، ونجهزولك القائمة: سيراميك، حوض، مرحاض، خلاط، وإكسسوارات.',
    illustration: 'bathroom',
  },
  {
    title: 'واجهة مطبخ',
    description: 'حوض ستانلس أو جرانيت، وخلاط مناسب للضغط، وسيراميك للجدران سهل التنظيف.',
    illustration: 'kitchen',
  },
  {
    title: 'فناء المنزل',
    description: 'سيراميك خارجي يتحمّل الشمس والماء، مع الميول والمصارف المناسبة.',
    illustration: 'patio',
  },
]
