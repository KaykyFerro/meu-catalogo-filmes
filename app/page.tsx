import {
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
} from "@/lib/tmdb";
import MovieRow from "@/components/MovieRow";

export const revalidate = 3600;

export default async function HomePage() {
  const [popular, topRated, nowPlaying, upcoming] = await Promise.all([
    getPopularMovies(),
    getTopRatedMovies(),
    getNowPlayingMovies(),
    getUpcomingMovies(),
  ]);

  return (
    <div className="pt-24 pb-12">
      <MovieRow title="Populares" movies={popular.results} />
      <MovieRow title="Melhores Notas" movies={topRated.results} />
      <MovieRow title="Em Cartaz" movies={nowPlaying.results} />
      <MovieRow title="Em Breve" movies={upcoming.results} />
    </div>
  );
}
