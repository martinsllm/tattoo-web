import { api } from '../lib/api'
import type { ApiPaginated, Artist } from '../types/api'

export function fetchArtists() {
  return api<ApiPaginated<Artist>>('/artists')
}
