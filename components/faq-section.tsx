const faqs = [
  {
    q: 'What ages is the club for?',
    a: 'beYOUtiful Girls is designed for tween girls ages 8 to 13. Meetups are grouped by age so everyone feels comfortable.',
  },
  {
    q: 'Is it safe and supervised?',
    a: 'Absolutely. Every meetup is led by trained, background-checked mentors, and parents are always kept informed about activities and locations.',
  },
  {
    q: 'How often do you meet?',
    a: 'Most chapters meet weekly, with occasional special events and outings. We share the full schedule once you join.',
  },
  {
    q: 'What does it cost?',
    a: 'New members get a free intro session. After that, membership is affordable and financial assistance is available &mdash; just ask.',
  },
  {
    q: 'My daughter is shy. Will she fit in?',
    a: 'Yes! Our whole vibe is about making every girl feel welcome. Mentors gently help newcomers settle in and make friends at their own pace.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-16 bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wide text-primary">
            Good to know
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Questions parents ask us
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-3xl border border-border bg-card p-5 shadow-sm [&_summary]:cursor-pointer"
            >
              <summary className="flex items-center justify-between gap-4 font-display text-lg font-bold marker:content-['']">
                {faq.q}
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p
                className="mt-3 leading-relaxed text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: faq.a }}
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
