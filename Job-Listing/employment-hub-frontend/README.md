# Employment Hub frontend

A React and Vite frontend for your Spring Boot Job Listing backend.

## Run locally

1. Start your existing backend on port 8080. Use your configured MongoDB database.
2. Open a second terminal in this folder with Node.js 22 or newer installed.
3. Run `npm ci`, then `npm run dev`.
4. Open http://localhost:5173.

Vite forwards `/api` requests to `http://localhost:8080`. If Spring Boot runs on a different host or port, create `.env.local` with `JOB_API_TARGET=http://localhost:8081` (use your actual URL), then restart Vite.

## API integration

| Action | Spring Boot route |
| --- | --- |
| Browse listings | `GET /posts` |
| Search titles, descriptions and skills | `GET /posts/{text}` |
| Publish a listing | `POST /post` |

The form sends `profile`, `desc`, `exp` (an integer), and `techs` (an array of strings). The backend's search route uses MongoDB Atlas Search with the `default` index. If the route fails or the query contains a slash, the frontend searches the retrieved listings for case-insensitive matches across the same fields.

## Build and deploy

Run `npm run build` to generate `dist/`. Use `npm run preview` to check the build locally. On a production host, serve `dist/` and configure the reverse proxy to forward `/api/*` to Spring Boot, stripping the `/api` prefix.

The supplied backend has no recruiter authentication. To restrict who can publish on a public deployment, add server-side authorization for `POST /post`.
