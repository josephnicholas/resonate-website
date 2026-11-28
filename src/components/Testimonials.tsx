import { useLayoutEffect, useRef, useState, type TouchEvent } from 'react'
import { testimonials, type Testimonial } from '../site/testimonials'
import { ToConfirm } from './ToConfirm'

/** How far a swipe must travel, in pixels, to change review. */
const SWIPE_THRESHOLD = 50

/**
 * The family testimonials from `src/site/testimonials.ts`, one at a time.
 *
 * The current review sits centred and in focus; the one before and the one
 * after peek in either side, smaller, blurred, and faded, as a cue that there
 * is more. Previous/next buttons, a dot per review, and a swipe change it, and
 * it wraps round at either end. It never advances on its own: long quotes need
 * reading time. Under `prefers-reduced-motion` reviews swap without sliding.
 *
 * Only the current review is exposed to assistive tech and the tab order; the
 * peeking ones are decoration. A slot with no quote yet renders a marked
 * placeholder instead. The stage is as tall as the current review, so a short
 * one leaves no gap; taller neighbours are cropped to match. Needs a wide
 * container for the neighbours to show (they peek in from `lg`).
 */
export function Testimonials() {
  const count = testimonials.length
  const [current, setCurrent] = useState(0)
  const [previous, setPrevious] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const [height, setHeight] = useState<number | undefined>(undefined)

  useLayoutEffect(() => {
    const slide = slideRefs.current[current]
    if (!slide) return
    const measure = () => setHeight(slide.offsetHeight)
    measure()
    if (typeof ResizeObserver !== 'function') return
    const observer = new ResizeObserver(measure)
    observer.observe(slide)
    return () => observer.disconnect()
  }, [current])

  const goTo = (index: number) => {
    setPrevious(current)
    setCurrent(((index % count) + count) % count)
  }

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0].clientX
  }
  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(distance) >= SWIPE_THRESHOLD) goTo(current + (distance < 0 ? 1 : -1))
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Family testimonials" className="mt-8">
      <div
        aria-live="polite"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        style={{ height }}
        className="box-content grid items-center justify-items-center overflow-x-clip py-4 transition-[height] duration-500 ease-out motion-reduce:transition-none lg:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        {testimonials.map((testimonial, index) => {
          const offset = relativeOffset(index, current, count)
          // Only a review visible both before and after the change slides; one
          // coming into or out of view fades in place, so none crosses the stage.
          const slides = Math.abs(offset) <= 1 && Math.abs(relativeOffset(index, previous, count)) <= 1
          return (
            <Slide
              key={index}
              ref={(element) => {
                slideRefs.current[index] = element
              }}
              maxHeight={offset === 0 ? undefined : height}
              testimonial={testimonial}
              offset={offset}
              slides={slides}
              label={`${index + 1} of ${count}`}
            />
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <ArrowButton direction="previous" onClick={() => goTo(current - 1)} />
        <ol className="flex gap-1">
          {testimonials.map((_, index) => (
            <li key={index}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show review ${index + 1} of ${count}`}
                aria-current={index === current ? 'true' : undefined}
                className="group flex h-11 min-w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
              >
                {/* The dot is drawn small; the button around it is finger-sized. */}
                <span
                  className={`block h-3 rounded-full transition-all motion-reduce:transition-none ${
                    index === current ? 'w-8 bg-primary-700' : 'w-3 bg-primary-400 group-hover:bg-primary-600'
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
        <ArrowButton direction="next" onClick={() => goTo(current + 1)} />
      </div>
    </div>
  )
}

/** Where `index` sits relative to `current`, the shorter way round: 0 is centre, ±1 the neighbours. */
function relativeOffset(index: number, current: number, count: number) {
  const offset = (((index - current) % count) + count) % count
  return offset > count / 2 ? offset - count : offset
}

function Slide({
  ref,
  maxHeight,
  testimonial,
  offset,
  slides,
  label,
}: {
  ref: (element: HTMLDivElement | null) => void
  /** Crops a neighbour to the current review's height. */
  maxHeight: number | undefined
  testimonial: Testimonial
  offset: number
  slides: boolean
  label: string
}) {
  const active = offset === 0
  const visible = Math.abs(offset) <= 1

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      aria-hidden={!active}
      inert={!active}
      style={{ transform: `translateX(${Math.sign(offset) * 82}%) scale(${active ? 1 : 0.88})`, maxHeight }}
      className={`col-start-1 row-start-1 w-full max-w-2xl overflow-hidden rounded-xl bg-neutral-50 p-6 text-left shadow-md sm:p-8 motion-reduce:transition-none ${
        slides ? 'transition-[transform,opacity,filter] duration-500 ease-out' : 'transition-opacity duration-300'
      } ${active ? 'z-10' : visible ? 'opacity-0 lg:opacity-60 lg:blur-xs' : 'opacity-0'}`}
    >
      <figure>
        <blockquote className="space-y-4 font-body text-base leading-relaxed">
          {testimonial.quote ? (
            testimonial.quote.map((paragraph, paragraphIndex, paragraphs) => (
              <p key={paragraphIndex}>
                {paragraphIndex === 0 && <>&ldquo;</>}
                {paragraph}
                {paragraphIndex === paragraphs.length - 1 && <>&rdquo;</>}
              </p>
            ))
          ) : (
            <ToConfirm>a family&rsquo;s own words, with their consent to appear on the website</ToConfirm>
          )}
        </blockquote>
        <figcaption className="mt-4 font-body text-sm text-neutral-600">
          &mdash; {testimonial.attribution ?? <ToConfirm>how the family wishes to be credited</ToConfirm>}
        </figcaption>
      </figure>
    </div>
  )
}

function ArrowButton({ direction, onClick }: { direction: 'previous' | 'next'; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'previous' ? 'Previous review' : 'Next review'}
      className="inline-flex size-11 items-center justify-center rounded-full border-2 border-primary-600 text-primary-700 transition-[color,background-color,scale] hover:bg-primary-600 hover:text-white active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 motion-reduce:transition-none"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-2">
        <path d={direction === 'previous' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
