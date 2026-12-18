(function () {
  "use strict";

  // Chave v3 do TMDB: identificador público usado pelo cliente web.
  // Não coloque o Token de Leitura (Bearer) neste arquivo.
  var TMDB_API_KEY = "aaad3ecaf74b4139a405b422faf5b6b5";
  var TMDB = "https://api.themoviedb.org/3";
  var IMAGE = "https://image.tmdb.org/t/p/";
  var main = document.getElementById("app-main");
  var searchForm = document.getElementById("search-form");
  var searchInput = document.getElementById("search-input");

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function poster(path, size) {
    return path ? IMAGE + (size || "w342") + path : "https://placehold.co/342x513/171e2a/8b97a8?text=Sem+poster";
  }
  function backdrop(path) {
    return path ? IMAGE + "w1280" + path : "";
  }
  function api(path, params) {
    var query = new URLSearchParams(params || {});
    query.set("api_key", TMDB_API_KEY);
    query.set("language", "pt-BR");
    return fetch(TMDB + path + "?" + query.toString()).then(function (response) {
      if (!response.ok) throw new Error("TMDB respondeu HTTP " + response.status);
      return response.json();
    });
  }
  function loading(message) {
    main.innerHTML = '<div class="loading-screen"><div class="spinner"></div><p>' + esc(message || "Carregando...") + "</p></div>";
  }
  function errorState(message, retry) {
    main.innerHTML = '<section class="state-message"><h2>Não foi possível carregar</h2><p>' + esc(message) + '</p><button class="btn btn-secondary" data-action="retry">Tentar novamente</button></section>';
    main.setAttribute("data-retry", retry || "home");
  }
  function movieCard(movie) {
    var title = esc(movie.title || movie.name || "Sem título");
    var year = (movie.release_date || movie.first_air_date || "").slice(0, 4);
    return '<article class="movie-card" role="button" tabindex="0" data-movie="' + esc(movie.id) + '" aria-label="Ver ' + title + '">' +
      '<div class="poster-wrap"><img loading="lazy" src="' + esc(poster(movie.poster_path)) + '" alt="Pôster de ' + title + '">' +
      '<span class="poster-rating">★ ' + Number(movie.vote_average || 0).toFixed(1) + "</span></div>" +
      '<p class="movie-title">' + title + "</p>" + (year ? '<p class="movie-year">' + esc(year) + "</p>" : "") + "</article>";
  }
  function movieRow(title, movies, subtitle) {
    if (!movies || !movies.length) return "";
    var id = "row-" + Math.random().toString(36).slice(2, 8);
    return '<section class="movie-section"><div class="section-heading"><h2>' + esc(title) + '</h2>' +
      (subtitle ? "<span>" + esc(subtitle) + "</span>" : "") + '</div><div class="carousel">' +
      '<button class="carousel-arrow left" data-scroll="' + id + '" data-dir="-1" aria-label="Rolar para esquerda">‹</button>' +
      '<div class="movie-track" id="' + id + '">' + movies.map(movieCard).join("") + "</div>" +
      '<button class="carousel-arrow right" data-scroll="' + id + '" data-dir="1" aria-label="Rolar para direita">›</button></div></section>';
  }
  function hero(movie) {
    var title = esc(movie.title || "Descubra seu próximo filme");
    var year = (movie.release_date || "").slice(0, 4);
    var bg = backdrop(movie.backdrop_path);
    return '<section class="hero" style="' + (bg ? "background-image:url('" + esc(bg) + "')" : "") + '">' +
      '<div class="hero-content"><span class="eyebrow">● Destaque do catálogo</span><h1>' + title + "</h1>" +
      '<div class="hero-meta"><span class="rating">★ ' + Number(movie.vote_average || 0).toFixed(1) + "</span>" +
      (year ? "<span>" + esc(year) + "</span>" : "") + "<span>TMDB</span></div>" +
      "<p>" + esc(movie.overview || "Explore novidades, clássicos e grandes histórias.") + '</p><div class="hero-actions">' +
      '<button class="btn btn-primary" data-movie="' + esc(movie.id) + '">Mais informações</button>' +
      '<a class="btn btn-secondary" href="#/classicos">Explorar clássicos</a></div></div></section>';
  }
  function renderHome() {
    loading("Buscando os filmes do momento...");
    Promise.all([
      api("/movie/popular", { page: "1" }),
      api("/movie/top_rated", { page: "1" }),
      api("/movie/now_playing", { page: "1" }),
      api("/movie/upcoming", { page: "1" })
    ]).then(function (data) {
      var popular = data[0].results || [];
      main.innerHTML = (popular[0] ? hero(popular[0]) : "") +
        '<div class="content-wrap">' +
        movieRow("Populares", popular, "Os filmes que estão chamando atenção") +
        movieRow("Melhores avaliações", data[1].results, "Favoritos do público") +
        movieRow("Em cartaz", data[2].results, "Nos cinemas") +
        movieRow("Em breve", data[3].results, "Prepare a lista") +
        "</div>";
      main.removeAttribute("data-retry");
    }).catch(function (err) {
      errorState("Verifique a conexão com a internet e a chave v3 do TMDB. " + err.message, "home");
    });
  }
  function renderSearch(query) {
    loading("Procurando por " + query + "...");
    api("/search/movie", { query: query, page: "1", include_adult: "false" }).then(function (data) {
      var results = data.results || [];
      main.innerHTML = '<section class="page-shell"><h1 class="page-title">Resultados da busca</h1>' +
        '<p class="page-subtitle">Encontramos ' + results.length + ' resultado(s) para "' + esc(query) + '".</p>' +
        (results.length ? '<div class="movie-grid">' + results.map(movieCard).join("") + "</div>" :
          '<div class="state-message"><h2>Nenhum filme encontrado</h2><p>Tente outro título ou confira a seção de clássicos.</p></div>') + "</section>";
    }).catch(function (err) {
      errorState("Não foi possível consultar o TMDB. " + err.message, "buscar/" + encodeURIComponent(query));
    });
  }
  function renderMovie(id) {
    loading("Carregando detalhes do filme...");
    api("/movie/" + encodeURIComponent(id), { append_to_response: "videos,credits,recommendations" }).then(function (movie) {
      var year = (movie.release_date || "").slice(0, 4);
      var trailer = (movie.videos && movie.videos.results || []).find(function (v) {
        return v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser");
      });
      var cast = movie.credits && movie.credits.cast || [];
      var genres = movie.genres || [];
      main.innerHTML = '<section class="detail-hero" style="' + (movie.backdrop_path ? "background-image:url('" + esc(backdrop(movie.backdrop_path)) + "')" : "") + '">' +
        '<div class="detail-content"><span class="eyebrow">Detalhes do filme</span><h1>' + esc(movie.title) + "</h1>" +
        '<div class="hero-meta"><span class="rating">★ ' + Number(movie.vote_average || 0).toFixed(1) + "</span>" +
        (year ? "<span>" + esc(year) + "</span>" : "") +
        (movie.runtime ? "<span>" + esc(movie.runtime) + " min</span>" : "") +
        "<span>TMDB</span></div><p>" + esc(movie.overview || "Sinopse não disponível.") + "</p>" +
        '<div class="hero-actions">' + (trailer ? '<button class="btn btn-primary" data-trailer="' + esc(trailer.key) + '" data-title="' + esc(movie.title) + '">▶ Assistir trailer</button>' : "") +
        '<a class="btn btn-secondary" href="#/">Voltar ao início</a></div></div></section>' +
        '<section class="detail-body">' +
        (genres.length ? '<div class="chips">' + genres.map(function (g) { return '<span class="chip">' + esc(g.name) + "</span>"; }).join("") + "</div>" : "") +
        (cast.length ? '<h2>Elenco</h2><div class="cast-grid">' + cast.slice(0, 16).map(function (person) {
          return '<div class="cast-card">' + (person.profile_path ? '<img loading="lazy" src="' + esc(poster(person.profile_path, "w185")) + '" alt="' + esc(person.name) + '">' : '<div class="cast-fallback"></div>') +
            "<strong>" + esc(person.name) + "</strong><small>" + esc(person.character || "") + "</small></div>";
        }).join("") + "</div>" : "") +
        movieRow("Você também pode gostar", movie.recommendations && movie.recommendations.results || []) +
        "</section>";
    }).catch(function (err) {
      errorState("Não foi possível carregar os detalhes. " + err.message, "filme/" + id);
    });
  }
  function renderClassics() {
    loading("Procurando clássicos no Internet Archive...");
    var params = new URLSearchParams();
    params.set("q", "mediatype:movies AND collection:(feature_films)");
    ["identifier", "title", "year", "downloads"].forEach(function (field) { params.append("fl[]", field); });
    params.set("sort[]", "downloads desc");
    params.set("rows", "36");
    params.set("output", "json");
    fetch("https://archive.org/advancedsearch.php?" + params.toString()).then(function (response) {
      if (!response.ok) throw new Error("Internet Archive respondeu HTTP " + response.status);
      return response.json();
    }).then(function (data) {
      var movies = data.response && data.response.docs || [];
      main.innerHTML = '<section class="page-shell"><h1 class="page-title">Clássicos de domínio público</h1>' +
        '<p class="page-subtitle">Obras disponibilizadas pelo Internet Archive. A reprodução acontece na página de origem.</p>' +
        (movies.length ? '<div class="classic-grid">' + movies.map(function (movie) {
          return '<article class="classic-card" role="button" tabindex="0" data-classic="' + esc(movie.identifier) + '">' +
            '<img loading="lazy" src="https://archive.org/services/img/' + encodeURIComponent(movie.identifier) + '" alt="Capa de ' + esc(movie.title) + '">' +
            "<div><strong>" + esc(movie.title) + "</strong><small>" + esc(movie.year || "Ano não informado") + " · " + Number(movie.downloads || 0).toLocaleString("pt-BR") + " acessos</small></div></article>";
        }).join("") + "</div>" : '<div class="state-message"><h2>Nenhum clássico encontrado</h2></div>') + "</section>";
    }).catch(function (err) {
      errorState("Não foi possível consultar o Internet Archive. " + err.message, "classicos");
    });
  }
  function renderPlayer(identifier) {
    main.innerHTML = '<section class="page-shell"><h1 class="page-title">Reprodutor de clássico</h1>' +
      '<p class="page-subtitle">O vídeo é reproduzido pelo player do Internet Archive.</p>' +
      '<div class="player-frame"><iframe src="https://archive.org/embed/' + encodeURIComponent(identifier) +
      '" title="Player do Internet Archive" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>' +
      '<div class="hero-actions"><a class="btn btn-secondary" href="#/classicos">Voltar aos clássicos</a>' +
      '<a class="btn btn-secondary" href="https://archive.org/details/' + encodeURIComponent(identifier) + '" target="_blank" rel="noopener">Abrir no Internet Archive ↗</a></div></section>';
  }
  function route() {
    var raw = (location.hash || "#/").replace(/^#\/?/, "");
    var parts = raw.split("/");
    var name = parts.shift() || "";
    var value = parts.join("/");
    document.querySelectorAll(".main-nav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-route") === (name === "" ? "/" : "/" + name));
    });
    if (!name) renderHome();
    else if (name === "buscar") renderSearch(decodeURIComponent(value || ""));
    else if (name === "filme") renderMovie(value);
    else if (name === "classicos") renderClassics();
    else if (name === "assistir") renderPlayer(decodeURIComponent(value));
    else renderHome();
    main.focus({ preventScroll: true });
  }

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var query = searchInput.value.trim();
    if (query) location.hash = "#/buscar/" + encodeURIComponent(query);
  });
  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-movie], [data-classic], [data-trailer], [data-scroll], [data-action]");
    if (!target) return;
    if (target.hasAttribute("data-movie")) location.hash = "#/filme/" + target.getAttribute("data-movie");
    else if (target.hasAttribute("data-classic")) location.hash = "#/assistir/" + encodeURIComponent(target.getAttribute("data-classic"));
    else if (target.hasAttribute("data-trailer")) openTrailer(target.getAttribute("data-trailer"), target.getAttribute("data-title"));
    else if (target.hasAttribute("data-scroll")) {
      var track = document.getElementById(target.getAttribute("data-scroll"));
      if (track) track.scrollBy({ left: Number(target.getAttribute("data-dir")) * track.clientWidth * .8, behavior: "smooth" });
    } else if (target.getAttribute("data-action") === "retry") {
      var retry = main.getAttribute("data-retry") || "home";
      location.hash = "#/" + retry;
      if (location.hash === "#/" + retry) route();
    }
  });
  document.addEventListener("keydown", function (event) {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-movie], [data-classic]")) {
      event.preventDefault();
      event.target.click();
    }
  });
  function openTrailer(key, title) {
    var root = document.getElementById("modal-root");
    root.innerHTML = '<div class="modal-backdrop" data-close-modal><div class="modal-box"><button class="modal-close" aria-label="Fechar" data-close-modal>×</button>' +
      '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(key) +
      '?autoplay=1" title="Trailer de ' + esc(title) + '" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div></div>';
  }
  document.getElementById("modal-root").addEventListener("click", function (event) {
    if (event.target.closest("[data-close-modal]")) this.innerHTML = "";
  });
  window.addEventListener("hashchange", route);
  route();
})();