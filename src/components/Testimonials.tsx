import { testimonials } from '../site/testimonials'
import { ToConfirm } from './ToConfirm'

/**
 * The family testimonials from `src/site/testimonials.ts`, as a row of quote
 * cards. A slot with no quote yet renders a marked placeholder instead.
 * Two-across from `md`, so keep the count even.
 */
export function Testimonials() {
  return (
    <ul className="mt-8 grid gap-6 text-left md:grid-cols-2">
      {testimonials.map((testimonial, index) => (
        <li key={index} className="rounded-xl bg-neutral-50 p-6 shadow-md">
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
        </li>
      ))}
    </ul>
  )
}
