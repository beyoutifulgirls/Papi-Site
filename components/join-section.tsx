'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { CheckCircle2, PartyPopper } from 'lucide-react'
import { joinClub, type JoinState } from '@/app/actions/join'
import { Button } from '@/components/ui/button'

const initialState: JoinState = { status: 'idle', message: '' }

const inputClass =
  'w-full rounded-2xl border-2 border-border bg-background px-4 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary'
const labelClass = 'mb-1.5 block text-sm font-bold'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending}
      className="w-full rounded-full font-bold"
    >
      {pending ? 'Sending...' : 'Join beYOUtiful Girls'}
    </Button>
  )
}

export function JoinSection() {
  const [state, formAction] = useActionState(joinClub, initialState)

  return (
    <section id="join" className="scroll-mt-16 py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-4xl border border-border bg-card shadow-lg md:grid md:grid-cols-2">
          <div className="flex flex-col justify-center gap-5 bg-primary p-8 text-primary-foreground md:p-10">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-bold">
              <PartyPopper className="size-4" />
              Come join us!
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight text-balance sm:text-4xl">
              Ready to find your people?
            </h2>
            <p className="leading-relaxed text-primary-foreground/85">
              Fill out the form and we&apos;ll reach out with your nearest chapter,
              upcoming meetups, and everything you need to get started.
            </p>
            <ul className="mt-2 flex flex-col gap-3">
              {[
                'No experience needed &mdash; just come as you are',
                'Free intro session for new members',
                'Parents always kept in the loop',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
                  <span
                    className="font-semibold"
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 md:p-10">
            {state.status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-teal text-teal-foreground">
                  <PartyPopper className="size-8" />
                </span>
                <h3 className="font-display text-2xl font-bold">You&apos;re in!</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {state.message}
                </p>
              </div>
            ) : (
              <form action={formAction} className="flex flex-col gap-4">
                <div>
                  <label htmlFor="girlName" className={labelClass}>
                    Girl&apos;s first name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="girlName"
                    name="girlName"
                    required
                    placeholder="e.g. Maya"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="age" className={labelClass}>
                    Age <span className="text-primary">*</span>
                  </label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    min={8}
                    max={13}
                    required
                    placeholder="8 to 13"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="parentName" className={labelClass}>
                    Parent / guardian name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="parentName"
                    name="parentName"
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="parentEmail" className={labelClass}>
                    Parent email <span className="text-primary">*</span>
                  </label>
                  <input
                    id="parentEmail"
                    name="parentEmail"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="city" className={labelClass}>
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    placeholder="Where are you based?"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="interests" className={labelClass}>
                    What is she most excited about?
                  </label>
                  <textarea
                    id="interests"
                    name="interests"
                    rows={3}
                    placeholder="Crafts, games, making friends..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {state.status === 'error' && (
                  <p
                    role="alert"
                    className="rounded-2xl bg-destructive/10 px-4 py-2.5 text-sm font-semibold text-destructive"
                  >
                    {state.message}
                  </p>
                )}

                <SubmitButton />
                <p className="text-center text-xs text-muted-foreground">
                  We only use your details to welcome you to the club.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
