# Luma Cinema

**See the screen from your seat before you book.**

Luma Cinema is an interactive 3D cinema booking demo set in Ankara. Choose a movie and a showtime, pick a seat, and follow the camera from the overhead map down to eye level. You can compare the view from the front corner with one from the back row before deciding where to sit.

**[Try the live demo](https://faresfadly1.github.io/luma-cinema/) · [Explore the booking experience](https://faresfadly1.github.io/luma-cinema/#/book)**

## Try it in a minute

1. Choose one of the 15 films and select a showtime.
2. Pick an available seat near the front and to one side. Press **Continue** to see the auditorium from that seat.
3. Choose **Change seat** and try a central seat farther back. Watch how the screen takes up less of your field of view and how more rows appear in front of you.
4. Book the seat you prefer. You can reopen your demo ticket under **My tickets**.

The catalog shows 15 films with the titles, scores, showtimes and posters of Paribu Cineverse ANKAmall's listing for 26 November 2026. It is a fixed snapshot, not a live schedule. Showtimes use Istanbul local time, prices are demo values in Turkish lira, and bookings are free to try. No real ticket is sold.

## How the seat preview works

The seat map, camera, and measurements all use the same [auditorium geometry](config/auditoriums.json). Each hall defines its screen dimensions and orientation, seat positions, and row elevations. When you select a seat, the camera moves to its calculated eye point. That same point determines the three measurements beneath the preview.

| **Measurement**              | **What it means**                                                                                                                         |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Distance to screen**       | The straight-line distance from your eye point to the center of the screen, in meters.                                                    |
| **Horizontal viewing angle** | The angle between the left and right edges of the screen as seen from your seat. A larger angle means the screen fills more of your view. |
| **Lateral offset**           | How far your seat sits to the left or right of the screen’s centerline, in meters.                                                        |

The Standard and IMAX demo halls have separate configurations. The browser demo currently uses the Standard hall for every showtime. Both use **simulated dimensions**, with one 3D unit equal to one meter and an assumed eye height of 1.15 m above the seat position. Devices without WebGL can display a simplified perspective preview.

## Booking modes

| **Mode**            | **How it works**                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Browser demo**    | Bookings stay in local browser storage. You can reload the page and reopen your tickets in the same browser. |
| **Shared bookings** | The optional Express API stores bookings in PostgreSQL and shares seat availability across visitors.         |

The public demo runs in browser mode. In shared mode the database allows each seat only once per showtime, so a second booking of the same seat is refused with a `409` response.

Both modes use the same 15 films and times from `src/films.ts`. The listing is for 26 November 2026, and the API only returns future showtimes, so `db:seed` adds the same times for the next four days. Run it again when those days are over. Older databases may still contain the three fictional films of the first version; the page does not show them.

## Run it locally

You need Node.js 22.

```bash
npm ci
npm run dev
```

Vite prints the local address, normally http://localhost:5173. Without further settings this is the browser demo.

For the optional API you also need PostgreSQL:

1. Copy `.env.example` to `.env`. Set `DATABASE_URL` to an empty database, and `VITE_API_URL` to `http://localhost:8787`.
2. Create the tables and the sample data, then start the API:

   ```bash
   npm run db:migrate
   npm run db:seed
   npm run api:dev
   ```

3. Start the site with `npm run dev` in a second terminal.

| **Variable**     | **Used by** | **Meaning**                                           |
| ---------------- | ----------- | ----------------------------------------------------- |
| `VITE_API_URL`   | Site        | Address of the API. Empty means browser demo.         |
| `PORT`           | API         | Port of the API, `8787` by default.                   |
| `DATABASE_URL`   | API         | PostgreSQL connection.                                |
| `DATABASE_SSL`   | API         | `true` only when the database provider requires TLS.  |
| `ALLOWED_ORIGIN` | API         | Address of the site that may call the API.            |

## Testing

```bash
npm run test:geometry
npm run test:schedule
npm run build
npm run api:build
```

The seven geometry tests check distances, viewing angles, lateral offset, mirrored seats and rotated screens. The five schedule tests check that shared mode has the same films and times as the page. On 28 December 2026 all twelve passed and both builds succeeded. The 3D scene, the booking flow and the API have no automated tests, and the GitHub workflow builds and deploys the site without running the tests.

## Explore the code

- [Auditorium configuration](config/auditoriums.json) — screen dimensions, row elevations, and seat layouts.
- [Seat geometry](src/geometry.ts) — calculations behind the distance, viewing angle, and offset.
- [3D preview](src/CinemaPreview.tsx) — the auditorium scene and the camera transition from map to seat.
- [Geometry tests](src/geometry.test.ts) — checks for known distances, mirrored seats, and screen orientation.
- [Booking API](server/) — server-side booking and persistence.

## Credits and limitations

- Luma Cinema is a student demo. It is **not connected to Paribu Cineverse** or to any film studio. Film titles and posters belong to their owners and are shown here only to make the demo realistic.
- Hall dimensions are simulated and do not describe a real auditorium.
- Browser bookings disappear when the browser data is cleared. There is no account and no payment.
- No license has been chosen for this repository yet.
