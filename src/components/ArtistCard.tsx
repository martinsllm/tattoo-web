import type { Artist } from '../types/api'

type ArtistCardProps = {
  artist: Artist
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  const imageUrl = artist.main_image?.thumbnail_url
  const location = `${artist.city} · ${artist.state}`

  return (
    <article className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
      <div className="aspect-[4/3] bg-zinc-800">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`Portfólio de ${artist.studio_name}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-500">
            Sem imagem
          </div>
        )}
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-medium tracking-tight">{artist.studio_name}</h2>
          {artist.rating !== undefined ? (
            <span className="shrink-0 text-sm text-zinc-300">{artist.rating.toFixed(1)}</span>
          ) : null}
        </div>
        <p className="text-sm text-zinc-400">{location}</p>
        {artist.styles && artist.styles.length > 0 ? (
          <p className="text-sm text-zinc-500">{artist.styles.join(' · ')}</p>
        ) : null}
      </div>
    </article>
  )
}
