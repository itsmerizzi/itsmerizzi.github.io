export type PhotoData = { name: string; widths: number[]; width: number; height: number; alt: string }

/** A self-hosted photo from public/photos/, one WebP per width. */
export function Photo({ photo, sizes, className }: { photo: PhotoData; sizes: string; className?: string }) {
  const src = (width: number) => `/photos/${photo.name}-${width}.webp`
  return (
    <img
      src={src(photo.widths.at(-1)!)}
      srcSet={photo.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading="lazy"
      className={`h-auto w-full ${className ?? ''}`}
    />
  )
}
