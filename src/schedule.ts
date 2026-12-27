import {cinemaFilms} from './films.js';

export type Show = { id: string; movieId: string; date: string; time: string; hallId: string; price: number };

// Day of the cinema listing in films.ts. The browser demo shows this day.
export const listingDate = '2026-11-26';

// One day of the listing. The page (browser demo) and the database seed both use
// this function, so the two booking modes always have the same films and times.
export function showsFor(date: string): Show[] {
  return cinemaFilms.flatMap((film) => film.showtimes.map((time) => ({
    id: `${film.id}-${date.replace(/-/g, '')}-${time.replace(':', '')}`,
    movieId: film.id,
    date,
    time,
    hallId: 'standard',
    price: 240,
  })));
}

export function seedMovies() {
  return cinemaFilms.map((film) => {
    const match = /^(\d+) sa (\d+) dk$/.exec(film.runtime);
    if (!match) throw new Error(`Unknown runtime for ${film.id}: ${film.runtime}`);
    return { id: film.id, title: film.title, genre: film.genre, runtimeMinutes: Number(match[1]) * 60 + Number(match[2]) };
  });
}
