import Image from 'next/image'
import { Heart, Sparkles, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-accent-foreground">
            <Sparkles className="size-4" />
            For girls ages 8&ndash;13
          </span>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl md:text-6xl">
            Where every girl gets to be{' '}
            <span className="text-primary">exactly who she is</span>.
          </h1>

          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            beYOUtiful Girls is a bright, welcoming social club where tweens make
            real friends, try new things, and grow their confidence &mdash; together.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href="#join" />}
              size="lg"
              className="rounded-full font-bold"
            >
              Join the Club
            </Button>
            <Button
              render={<a href="#activities" />}
              size="lg"
              variant="outline"
              className="rounded-full border-2 font-bold"
            >
              See What We Do
            </Button>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-muted-foreground">
            <span className="flex items-center gap-2">
              <Heart className="size-4 text-primary" /> Safe &amp; supportive
            </span>
            <span className="flex items-center gap-2">
              <Star className="size-4 text-teal" /> Led by caring mentors
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 -top-6 hidden size-24 rounded-full bg-sunny/60 blur-2xl md:block" />
          <div className="absolute -bottom-6 -right-4 hidden size-28 rounded-full bg-teal/40 blur-2xl md:block" />
          <div className="relative overflow-hidden rounded-4xl border-4 border-card shadow-xl">
            <Image
              src="/images/hero-girls.png"
              alt="A joyful group of tween girls laughing and doing crafts together"
              width={720}
              height={720}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-lg">
            <span className="flex size-10 items-center justify-center rounded-full bg-teal text-teal-foreground">
              <Heart className="size-5" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-lg font-bold">300+ girls</p>
              <p className="text-xs font-semibold text-muted-foreground">
                and making friends
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
