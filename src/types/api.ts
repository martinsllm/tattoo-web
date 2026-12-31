export type ApiSuccess<T> = {
  data: T
  message: string
}

export type ApiErrorBody = {
  message: string
  errors?: Record<string, string[]>
}

export type PaginationLink = {
  url: string | null
  label: string
  page: number | null
  active: boolean
}

export type PaginationMeta = {
  current_page: number
  from: number | null
  last_page: number
  links: PaginationLink[]
  path: string
  per_page: number
  to: number | null
  total: number
}

export type PaginationLinks = {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

export type ApiPaginated<T> = {
  data: T[]
  links: PaginationLinks
  meta: PaginationMeta
  message: string
}

export type Style = {
  id: number
  name: string
}

export type Tag = {
  id: number
  name: string
}

export type ArtistImage = {
  id: number
  url: string
  thumbnail_url: string
  is_main: boolean
  created_at: string
}

export type ArtistUser = {
  id: number
  name: string
}

export type ArtistContact = {
  phone?: string | null
  instagram: string | null
  address?: string | null
}

export type ArtistLocation = {
  latitude: number | null
  longitude: number | null
  distance?: number
}

export type Artist = {
  id: number
  studio_name: string
  starting_price?: number
  bio: string | null
  city: string
  state: string
  contact: ArtistContact
  location: ArtistLocation
  rating?: number
  favorites_count?: number
  is_favorited?: boolean
  user?: ArtistUser
  styles?: string[]
  tags?: string[]
  images?: ArtistImage[]
  main_image?: ArtistImage | null
  created_at: string
  is_active: boolean
}

export type UserRole = 'client' | 'artist' | 'admin'

export type User = {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  created_at: string
  roles?: UserRole[]
}

export type AuthSession = {
  user: User
  token: string
  expires_at: string
}
