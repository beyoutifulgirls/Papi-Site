import { Quote } from 'lucide-react'

const stats = [
  { value: '300+', label: 'Girls in the club' },
  { value: '25+', label: 'Cities & chapters' },
  { value: '4.9/5', label: 'Parent rating' },
]

const testimonials = [
  {
    quote:
      'My daughter used to be shy about new places. Now she counts down the days to club nights and has a whole crew of friends.',
    name: 'Priya',
    role: 'Mom of Anaya, 10',
  },
  {
    quote:
      'I made my best friends here! We do crafts, play games, and everyone is really nice and includes you.',
    name: 'Sofia',
    role: 'Member, age 11',
  },
  {
    quote:
      'It is so reassuring to have a safe, well-run space where the girls can just be kids and build confidence.',
    name: 'Marcus',
    role: 'Dad of Zoe, 9',
  },
]

export function CommunitySection() {
  return (
    <section id="community" className="scroll-mt-16 bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <p className="font-display text-4xl font-bold text-primary">
                {stat.value}
              </p>
              <p className="mt-1 font-semibold text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <span className="text-sm font-bold uppercase tracking-wide text-teal">
            Loved by families
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Girls feel it. Parents trust it.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm"
            >
              <Quote className="size-8 text-primary/40" />
              <blockquote className="leading-relaxed text-foreground/90">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto">
                <p className="font-display font-bold">{t.name}</p>
                <p className="text-sm font-semibold text-muted-foreground">
                  {t.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
