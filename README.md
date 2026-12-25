# myweb-app

A small Node.js + Express web app, containerized with Docker. It serves "Hello from my app" on port 9090.

## Files

- `server.js` - Express server (port 9090)
- `package.json` / `package-lock.json` - dependencies
- `dockerfile` - Docker image definition

## Run locally

```bash
npm install
node server.js
```

Then open http://localhost:9090

## Run with Docker

```bash
docker build -t myweb-app .
docker run -p 9090:9090 myweb-app
```

> Note: `node_modules/` is gitignored - run `npm install` after cloning.
