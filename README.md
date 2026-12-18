# CineFlix — Catálogo de Filmes

Catálogo de filmes com estética inspirada na Netflix. Exibe capas, sinopses, notas (TMDB + IMDb), trailers oficiais do YouTube e uma seção de filmes de domínio público do Internet Archive.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- TMDB API (metadados em pt-BR)
- OMDb API (nota IMDb)
- Internet Archive (domínio público)

## Rodando localmente

```bash
npm install
cp .env.local.example .env.local
# edite .env.local com suas credenciais
npm run dev
```

Abra http://localhost:3000

## Variáveis de ambiente

| Variável | Descrição | Onde obter |
|---|---|---|
| TMDB_ACCESS_TOKEN | Token de leitura da API TMDB (Bearer) | https://www.themoviedb.org/settings/api |
| TMDB_API_KEY | Chave v3 do TMDB (alternativa ao token Bearer) | https://www.themoviedb.org/settings/api |
| OMDB_API_KEY | Chave OMDb | https://www.omdbapi.com/apikey.aspx |

O TMDB usa `TMDB_ACCESS_TOKEN` quando configurado. Caso contrário, usa `TMDB_API_KEY`. As credenciais são lidas exclusivamente no servidor e não devem receber prefixo `NEXT_PUBLIC_`.

## Configuração na Vercel

Em **Project Settings → Environment Variables**, adicione `TMDB_ACCESS_TOKEN` (ou, como alternativa, `TMDB_API_KEY`). Adicione também `OMDB_API_KEY` para exibir a nota do IMDb. Depois, faça um novo deploy para aplicar as variáveis.

## Aviso legal

Este projeto NÃO hospeda nem distribui filmes protegidos por direitos autorais. Trailers são embedados do YouTube e filmes completos são apenas de domínio público via Internet Archive.
