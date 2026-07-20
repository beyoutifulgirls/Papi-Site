import { Sparkles } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </span>
          <span className="font-display text-lg font-bold">
            <span className="text-primary">beYOU</span>tiful Girls
          </span>
        </a>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          A tween social club celebrating friendship, confidence, and being
          exactly who you are.
        </p>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} beYOUtiful Girls. Made with care for
          girls everywhere.
        </p>
      </div>
    </footer>
  )
}
