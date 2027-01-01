import { Logo } from '@/components/logo'
import { ThemeImage } from '@/components/theme-image'
import { timeAgo } from '@/lib/api-utils'
import clsx from 'clsx'

type NoteMeta = {
  date: string
  image?: {
    src: string
    width?: number
    height?: number
  }
  imageDark?: {
    src: string
    width?: number
    height?: number
  }
}

type NoteCardProps = {
  meta: NoteMeta
  className?: string
  children: React.ReactNode
}

export function NoteCard({ meta, className, children }: NoteCardProps) {
  return (
    <div className={clsx('h-fit rounded-3xl bg-white p-4 dark:bg-zinc-900', className)}>
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
          <Logo className="size-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-zinc-950 dark:text-white">Jasper Gorchov</p>
          <p className="font-mono text-xs/5 font-semibold tracking-widest text-zinc-400 uppercase">
            {timeAgo(meta.date)}
          </p>
        </div>
      </div>
      <div className="prose prose-blog mt-4 max-w-none">{children}</div>
      {meta.image ? (
        <div className="not-prose relative mt-6 overflow-hidden rounded-lg">
          <div className="pointer-events-none absolute inset-0 z-10 rounded-lg ring-1 ring-zinc-950/10 ring-inset dark:ring-white/10" />
          <ThemeImage
            quality={90}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            src={meta.image.src}
            darkSrc={meta.imageDark}
            width={meta.image.width!}
            height={meta.image.height!}
            alt=""
            className="aspect-auto h-auto w-full"
          />
        </div>
      ) : null}
    </div>
  )
}
