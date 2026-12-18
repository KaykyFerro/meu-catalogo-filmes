# CineFlix

Catálogo estático de filmes publicado pelo **GitHub Pages**. O projeto não precisa de servidor Node.js em produção.

## Site

https://KaykyFerro.github.io/meu-catalogo-filmes/

## Recursos

- Filmes populares, mais bem avaliados, em cartaz e próximos lançamentos.
- Busca de filmes e detalhes com sinopse, gêneros, elenco e nota TMDB.
- Trailers oficiais do YouTube.
- Clássicos consultados no Internet Archive, com reprodução na própria página.
- Layout responsivo para computador e celular.

## Publicação

O workflow \`.github/workflows/deploy-pages.yml\` publica a pasta \`site/\` no GitHub Pages sempre que houver push na branch \`main\`.

Em **Settings → Pages**, a origem do site deve estar configurada como **GitHub Actions**. O workflow usa \`actions/configure-pages\` para preparar a configuração do Pages e faz o deploy do conteúdo estático.

## API do TMDB

O site chama a API v3 do TMDB diretamente pelo navegador. Por isso, a chave v3 fica visível no JavaScript público do site. Não coloque o Token de Leitura (Bearer) nesse repositório: ele é uma credencial privada e não é usado pela versão GitHub Pages.

Este produto utiliza a API do TMDB, mas não é endossado nem certificado pelo TMDB.

## Conteúdo de vídeo

O site não hospeda nem distribui filmes protegidos por direitos autorais. Os trailers são incorporados do YouTube e a seção de clássicos aponta para obras disponibilizadas pelo Internet Archive.
