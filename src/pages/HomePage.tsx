import { useQuery } from '@tanstack/react-query'
import { fetchArtists } from '../api/artists'
import ArtistCard from '../components/ArtistCard'

export default function HomePage() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['artists'],
    queryFn: fetchArtists,
  })

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Catálogo</h1>
        <p className="text-sm text-zinc-400">Artistas disponíveis na API tattoo.</p>
      </div>

      {isPending ? <p className="text-sm text-zinc-400">Carregando artistas...</p> : null}

      {isError ? (
        <p className="text-sm text-zinc-400">Não foi possível carregar os artistas.</p>
      ) : null}

      {data && data.data.length === 0 ? (
        <p className="text-sm text-zinc-400">Nenhum artista encontrado.</p>
      ) : null}

      {data && data.data.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.data.map((artist) => (
            <li key={artist.id}>
              <ArtistCard artist={artist} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
