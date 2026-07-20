import Image from 'next/image'

const activities = [
  {
    image: '/images/activity-craft.png',
    alt: 'Two girls painting and making friendship bracelets together',
    tag: 'Create',
    title: 'Arts, Crafts & DIY',
    body: 'Paint, make friendship bracelets, and get gloriously messy with hands-on projects.',
  },
  {
    image: '/images/activity-outdoor.png',
    alt: 'A group of girls playing teamwork games outdoors in a park',
    tag: 'Adventure',
    title: 'Outdoor Team Games',
    body: 'Scavenger hunts, teamwork challenges, and plenty of fresh-air fun.',
  },
  {
    image: '/images/activity-confidence.png',
    alt: 'A confident girl being cheered on by her friends',
    tag: 'Grow',
    title: 'Confidence Workshops',
    body: 'Playful workshops on kindness, self-belief, and speaking up with a smile.',
  },
]

export function ActivitiesSection() {
  return (
    <section id="activities" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wide text-primary">
            What We Do
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Something new to look forward to every week
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            From creative afternoons to outdoor adventures, there&apos;s always a
            reason to show up and be yourself.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {activities.map((activity) => (
            <article
              key={activity.title}
              className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={activity.image || '/placeholder.svg'}
                  alt={activity.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                  {activity.tag}
                </span>
              </div>
              <div className="flex flex-col gap-2 p-6">
                <h3 className="font-display text-xl font-bold">{activity.title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {activity.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
