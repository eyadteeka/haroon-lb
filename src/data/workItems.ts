export type WorkIllustration = 'bathroom' | 'kitchen' | 'patio'

export type WorkItem = {
  title: string
  description: string
  illustration: WorkIllustration
}

export const workItems: WorkItem[] = [
  {
    title: 'مسقط حمام',
    description: 'جيب المقاسات، ونطلعلك القائمة: بلاط، حوض، مرحاض، خلاط، وإكسسوار.',
    illustration: 'bathroom',
  },
  {
    title: 'واجهة مطبخ',
    description: 'حوض ستانلس أو جرانيت، خلاط مناسب للضغط، وسيراميك حائط ما يتبقّع.',
    illustration: 'kitchen',
  },
  {
    title: 'فناء المنزل',
    description: 'بلاط خارجي يتحمّل الشمس والماء، مع الميول والمصارف الصحيحة.',
    illustration: 'patio',
  },
]
