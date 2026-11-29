import type { ReactNode } from 'react'
import { proseChildren } from './prose'
import { useReveal } from './useReveal'

type SectionProps = {
  /** Body copy alignment. `center` (and headings) start from `sm`; phones read left-aligned. */
  align?: 'center' | 'left'
  /** Widen the column for card grids that go four-across. */
  wide?: boolean
  children: ReactNode
}

/**
 * A page section on the plain page ground. Direct `<p>` children are styled as body copy.
 * Straight after another plain-ground section (a `Section` or `Split`) it drops its top
 * padding, so two neighbours share one gap instead of stacking two.
 */
export function Section({ align = 'center', wide = false, children }: SectionProps) {
  const ref = useReveal<HTMLElement>()
  return (
    <section
      ref={ref}
      data-ground="plain"
      className={`mx-auto px-4 md:px-8 py-12 lg:py-16 [[data-ground=plain]+&]:pt-0 ${wide ? 'max-w-6xl' : 'max-w-3xl'} ${
        align === 'center' ? 'sm:text-center' : ''
      } ${proseChildren}`}
    >
      {children}
    </section>
  )
}
