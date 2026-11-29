/**
 * Family testimonials shown on Home.
 *
 * The quotes are the families' own words as the studio owner supplied them for
 * the website (November 2026), lightly trimmed of greetings only. A quote goes
 * in only with the family's consent for the website (consent given for the ad
 * does not automatically extend here). An empty slot renders as a marked
 * placeholder — never write a quote on a family's behalf.
 *
 * Kept free of React and asset imports, like the rest of `src/site/`.
 */
export type Testimonial = {
  /**
   * The family's own words, or `null` while the slot is still waiting for one.
   * Separate paragraphs are separate entries.
   */
  quote: readonly string[] | null
  /** How the family agreed to be credited, e.g. "Parent of a Group Therapy client". */
  attribution: string | null
}

export const testimonials: readonly Testimonial[] = [
  {
    quote: [
      'I will always be grateful that I came across Resonate Music Therapy Center and decided to enroll my son, who is on the autism spectrum. For more than two years, this center has been a big help in developing his God-given talent and building his confidence. Watching his love for music - singing and playing the piano grow has been such a blessing. Highly recommended to parents looking for a supportive environment!',
    ],
    attribution: 'Tessa Joy Tanedo',
  },
  {
    quote: [
      'Resonate has been such a wonderful part of Mazi’s life and has contributed so much to her overall well-being. Through her voice and piano lessons, she has learned not only to appreciate music but also to express herself through it.',
      'Ms. Dani and her team are truly exceptional. They are patient, empathetic, encouraging, and excellent in their respective fields of music. Their dedication and genuine care make every learning experience meaningful for the kids and their family.',
      'Thank you so much, Dani, Ms Jel, and Ms Hershey, for being part of Mazi’s musical journey.',
    ],
    attribution: 'Fin and Sig Caliso (Mazi’s parents)',
  },
  {
    quote: [
      'A wonderful and supportive place for our children:',
      'My son Alonzo, who is neurodivergent, first joined Resonate Music Therapy Studio three years ago for music therapy. Since then, he has continued to grow through piano lessons and is now exploring singing. The sessions have been engaging, patient, and tailored to his needs, and he has truly enjoyed every part of his musical journey.',
      'A few years later, my daughter Amihan also joined and enrolled in piano and ukulele lessons. She looks forward to her classes and enjoys learning in such a warm and encouraging environment.',
      'I am grateful to the Resonate team for creating a space where both children feel comfortable, supported, and excited to learn. They always look forward to their next sessions. Highly recommended for families looking for music therapy and adaptive music lessons in Dumaguete.',
    ],
    attribution: 'Rhea Alo',
  },
  {
    quote: [
      'Music Therapy with Resonate helped her in building her self confidence knowing she can perform solo in front of many people 🥰. Through singing, her speech articulation, and memory improved a lot. She’s also learning vocal expression through singing.',
      'Her piano lessons helped her improve her fine motor skills specifically her point fingers. Constant ticking on the piano keys strengthens her fingers. Also, her piano lessons helped her to manage focus and memory retention. Most importantly, she likes music. She loves her activities and therapists in her music therapy. Praise God for leading us to you, Resonate Music Therapy Center. God bless you! ❤️',
    ],
    attribution: 'Mommy Susan Abing',
  },
]
