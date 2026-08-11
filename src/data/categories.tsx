import { BathtubIcon } from '@phosphor-icons/react/Bathtub'
import { PipeIcon } from '@phosphor-icons/react/Pipe'
import { ShowerIcon } from '@phosphor-icons/react/Shower'
import { SquaresFourIcon } from '@phosphor-icons/react/SquaresFour'
import { WallIcon } from '@phosphor-icons/react/Wall'
import { WrenchIcon } from '@phosphor-icons/react/Wrench'
import type { Icon } from '@phosphor-icons/react'

export type Category = {
  id: string
  title: string
  icon: Icon
}

export const categories: Category[] = [
  { id: 'tiles', title: 'سيراميك وبورسلان', icon: SquaresFourIcon },
  { id: 'basins', title: 'أحواض ومغاسل', icon: BathtubIcon },
  { id: 'faucets', title: 'خلاطات', icon: ShowerIcon },
  { id: 'accessories', title: 'إكسسوارات', icon: WrenchIcon },
  { id: 'building-materials', title: 'مواد بناء', icon: WallIcon },
  { id: 'plumbing', title: 'مستلزمات سباكة', icon: PipeIcon },
]
