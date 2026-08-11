import type { HTMLAttributes, ReactNode } from 'react'

type BlueprintFrameProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
}

export function BlueprintFrame({ children, className = '', ...props }: BlueprintFrameProps) {
  return (
    <div className={`blueprint-frame ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}
