# CineFlix — Catálogo de Filmes

Catálogo de filmes com estética inspirada na Netflix. Exibe capas, sinopses, notas (TMDB + IMDb), trailers oficiais do YouTube e uma seção de filmes de domínio público do Internet Archive.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- TMDB API (metadados em pt-BR)
- OMDb API (nota IMDb)
- Internet Archive (domínio público)

## Rodando localmente

npm install
cp .env.local.example .env.local
# edite .env.local com suas chaves
npm run dev

Abra http://localhost:3000

## Variáveis de ambiente

| Variável | Descrição | Onde obter |
|---|---|---|
| TMDB_API_KEY | Chave v3 do TMDB | https://www.themoviedb.org/settings/api |
| OMDB_API_KEY | Chave OMDb | https://www.omdbapi.com/apikey.aspx |

## Aviso legal

Este projeto NÃO hospeda nem distribui filmes protegidos por direitos autorais. Trailers são embedados do YouTube e filmes completos são apenas de domínio público via Internet Archive.
