import { HandHeart, Rainbow, Users, Wand2 } from 'lucide-react'

const values = [
  {
    icon: Users,
    title: 'Real Friendships',
    body: 'A judgment-free space to meet girls who get you and build friendships that last.',
    color: 'bg-primary text-primary-foreground',
  },
  {
    icon: Wand2,
    title: 'Confidence to Shine',
    body: 'Fun challenges and encouragement that help every girl believe in herself.',
    color: 'bg-teal text-teal-foreground',
  },
  {
    icon: Rainbow,
    title: 'Be Unapologetically You',
    body: 'We celebrate what makes each girl different, quirky, and wonderful.',
    color: 'bg-sunny text-sunny-foreground',
  },
  {
    icon: HandHeart,
    title: 'Kindness First',
    body: 'Every meetup is rooted in empathy, respect, and cheering each other on.',
    color: 'bg-primary text-primary-foreground',
  },
]

export function MissionSection() {
  return (
    <section id="mission" className="scroll-mt-16 bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wide text-teal">
            Our Vibe
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Building a community where girls lift each other up
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            The tween years are a big deal. We give girls a warm, welcoming
            place to belong &mdash; and the confidence to carry with them everywhere.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1"
            >
              <span
                className={`flex size-12 items-center justify-center rounded-2xl ${value.color}`}
              >
                <value.icon className="size-6" />
              </span>
              <h3 className="font-display text-xl font-bold">{value.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{value.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
