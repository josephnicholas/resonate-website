import { Band } from './Band'
import { SectionHeading } from './SectionHeading'

/**
 * The "What Is Music Therapy?" band: the World Federation of Music Therapy's
 * definition, quoted in full and attributed. A quotation, so never reword or
 * trim it.
 */
export function MusicTherapyDefinition() {
  return (
    <Band>
      <SectionHeading>What Is Music Therapy?</SectionHeading>
      {/* A three-paragraph quotation reads left-aligned, set off by a rule, even where the heading is centred. */}
      <figure className="mx-auto mt-6 max-w-2xl border-l-4 border-secondary-400 pl-5 text-left sm:pl-8">
        <blockquote className="space-y-4 font-body text-lg italic leading-relaxed">
          <p>
            &ldquo;Music therapy is a professional discipline that uses music-based experiences, such as
            listening, singing, playing instruments or improvisation, to promote health, well-being, capacity
            and development at a personal and social level.
          </p>
          <p>
            It is delivered by trained professionals within a therapeutic relationship and is an adaptable,
            inclusive, therapeutic modality that serves individuals, groups and communities across clinical,
            educational, cultural and virtual settings.
          </p>
          <p>
            Music therapy practice is research-based, shaped by professional education and clinical training,
            guided by ethical responsibility and informed by social, cultural and political context.&rdquo;
          </p>
        </blockquote>
        <figcaption className="mt-4 font-body text-sm not-italic text-neutral-600">
          &mdash; World Federation of Music Therapy (2026)
        </figcaption>
      </figure>
    </Band>
  )
}
