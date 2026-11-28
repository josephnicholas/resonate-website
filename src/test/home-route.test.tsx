import { fireEvent, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderRoute } from './render-route'

describe('/ route', () => {
  it('renders the home page', async () => {
    const page = await renderRoute('/')

    expect(
      page.getByRole('heading', { name: 'Music Therapy and Child Enrichment Services' }),
    ).toBeInTheDocument()
    expect(page.getByRole('heading', { name: 'What Is Music Therapy?' })).toBeInTheDocument()
    expect(page.getByText(/World Federation of Music Therapy/)).toBeInTheDocument()
    expect(page.getByRole('heading', { name: 'Our Services' })).toBeInTheDocument()
    expect(page.getByRole('link', { name: 'Individual Therapy' })).toBeInTheDocument()
    expect(page.getByRole('link', { name: 'Group Therapy' })).toBeInTheDocument()
    expect(page.getByRole('link', { name: 'Adaptive Music Lessons' })).toBeInTheDocument()
    expect(page.getByText('Regular Music Lessons')).toBeInTheDocument()
    expect(page.getByText('Company Team Building Activities')).toBeInTheDocument()
    expect(page.getByAltText('Tempo Tune')).toBeInTheDocument()
    expect(page.getByLabelText(/introduction film/)).toBeInTheDocument()
    expect(page.getAllByRole('link', { name: 'Get in touch' })[0]).toHaveAttribute('href', '/contact')
    expect(page.getByRole('link', { name: 'Watch our story (2 min)' })).toHaveAttribute('href', '#our-story')
    expect(page.getByRole('heading', { name: 'Tempo Tune', level: 2 })).toBeInTheDocument()
    expect(page.getByRole('link', { name: 'About Tempo Tune' })).toHaveAttribute('href', '/tempo-tune')
    expect(page.getByRole('heading', { name: 'Meet Our Team', level: 2 })).toBeInTheDocument()
    expect(page.getByText(/our two music therapists/)).toBeInTheDocument()
    expect(page.getByRole('img', { name: /Portrait of the studio’s two music therapists/ })).toBeInTheDocument()
    expect(page.getByRole('link', { name: 'Meet the team' })).toHaveAttribute('href', '/about')
    expect(page.getByRole('heading', { name: 'What Families Say', level: 2 })).toBeInTheDocument()
  })

  it('shows one family’s words at a time, credited, and steps through them all', async () => {
    const page = await renderRoute('/')

    const carousel = page.getByRole('region', { name: 'Family testimonials' })
    const shown = () => within(carousel).getAllByRole('figure')
    expect(shown()).toHaveLength(1)
    expect(shown()[0]).toHaveTextContent(/enroll my son, who is on the autism spectrum/)
    expect(shown()[0]).toHaveTextContent(/Tessa Joy Tanedo/)

    const next = within(carousel).getByRole('button', { name: 'Next review' })
    for (const family of [/Fin and Sig Caliso/, /Rhea Alo/, /Mommy Susan Abing/, /Tessa Joy Tanedo/]) {
      fireEvent.click(next)
      expect(shown()).toHaveLength(1)
      expect(shown()[0]).toHaveTextContent(family)
      expect(shown()[0]).not.toHaveTextContent(/To confirm/)
    }

    fireEvent.click(within(carousel).getByRole('button', { name: 'Previous review' }))
    expect(shown()[0]).toHaveTextContent(/Mommy Susan Abing/)

    const third = within(carousel).getByRole('button', { name: 'Show review 3 of 4' })
    fireEvent.click(third)
    expect(shown()[0]).toHaveTextContent(/Rhea Alo/)
    expect(third).toHaveAttribute('aria-current', 'true')
  })

  it('shows the film still in the hero and puts no photo behind any section', async () => {
    const page = await renderRoute('/')

    const hero = page.getByRole('heading', { level: 1 }).closest('section')!
    expect(within(hero).getByRole('img', { name: /playing piano side by side/ })).toBeInTheDocument()

    const main = hero.closest('main')!
    expect(main.querySelectorAll('[style*="background-image"]')).toHaveLength(0)
  })
})
