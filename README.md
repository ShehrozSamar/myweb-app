# myweb-app

A small Node.js + Express web app, containerized with Docker. It serves "Hello from my app" on port 9090 by default.

## Files

- `server.js` - Express server
- `package.json` / `package-lock.json` - dependencies
- `dockerfile` - Docker image definition (note the lowercase filename)
- `.github/workflows/docker.yml` - CI that builds the image and smoke-tests the health endpoint

## Endpoints

- `GET /` - returns `Hello from my app`
- `GET /health` - returns `{"status":"ok"}` as JSON, for container and load-balancer health checks

## Run locally

```bash
npm install
node server.js
```

Then open http://localhost:9090 (health check: http://localhost:9090/health).

To use a different port, set the `PORT` environment variable:

```bash
PORT=3000 node server.js
```

## Run with Docker

The image definition is named `dockerfile` (lowercase), so pass it explicitly with `-f` - a plain `docker build .` only looks for `Dockerfile` on case-sensitive filesystems:

```bash
docker build -f dockerfile -t myweb-app .
docker run -p 9090:9090 myweb-app
```

> Note: `node_modules/` is gitignored - run `npm install` after cloning.
