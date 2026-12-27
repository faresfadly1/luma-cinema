import test from 'node:test';
import assert from 'node:assert/strict';
import {cinemaFilms} from './films';
import {halls} from './geometry';
import {listingDate,seedMovies,showsFor} from './schedule';

test('every film on the page has the same times in the shared schedule',()=>{
  const shows=showsFor('2027-01-05');
  for(const film of cinemaFilms){
    const own=shows.filter(show=>show.movieId===film.id);
    assert.deepEqual(own.map(show=>show.time),film.showtimes,film.id);
    assert.ok(own.every(show=>show.date==='2027-01-05'));
  }
  assert.equal(shows.length,cinemaFilms.reduce((sum,film)=>sum+film.showtimes.length,0));
});
test('showtime ids are unique, also between two days',()=>{
  const ids=[...showsFor('2027-01-05'),...showsFor('2027-01-06')].map(show=>show.id);
  assert.equal(new Set(ids).size,ids.length);
});
test('the browser demo keeps the ids and date of the original listing',()=>{
  const first=showsFor(listingDate)[0]!;
  assert.deepEqual(first,{id:'aclik-oyunlari-hasatta-gundogumu-20261126-1100',movieId:'aclik-oyunlari-hasatta-gundogumu',date:'2026-11-26',time:'11:00',hallId:'standard',price:240});
});
test('every showtime belongs to a known hall',()=>{
  assert.ok(showsFor(listingDate).every(show=>show.hallId in halls));
});
test('the seed contains exactly the films of the page, with a valid runtime',()=>{
  const movies=seedMovies();
  assert.deepEqual(movies.map(movie=>movie.id),cinemaFilms.map(film=>film.id));
  assert.equal(movies.find(movie=>movie.id==='ben-rocky')!.runtimeMinutes,128);
  assert.ok(movies.every(movie=>Number.isInteger(movie.runtimeMinutes)&&movie.runtimeMinutes>0));
});
