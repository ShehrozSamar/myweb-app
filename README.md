# myweb-app

A small Node.js web application, containerized with Docker. Built as a DevOps practice project.

## Contents

- `index.js` — application entry point
- `package.json` / `package-lock.json` — Node.js dependencies
- `Dockerfile` — container image definition

## Run locally

```bash
npm install
node index.js
```

## Run with Docker

```bash
docker build -t myweb-app .
docker run --rm -p 3000:3000 myweb-app
```

Adjust the port mapping if the app is configured to listen on a different port.

## Tech

- Node.js
- Docker
