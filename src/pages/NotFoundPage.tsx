import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="space-y-2">
      <h1 className="text-2xl font-semibold tracking-tight">Página não encontrada</h1>
      <p className="text-sm text-zinc-400">
        <Link to="/" className="text-zinc-100 underline underline-offset-4">
          Voltar ao início
        </Link>
      </p>
    </section>
  )
}
