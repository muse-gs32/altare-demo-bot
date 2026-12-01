# altare-demo-bot

Demo landing + health API for a Telegram/Discord bot service, hosted free on Altare Always Free (Stockholm).

Zero dependencies, plain Node.js. Listens on `SERVER_PORT` / `PORT` (Altare's allocated port), falling back to 26458.

## Run

```sh
node server.js
```

## Endpoints

- `GET /` — demo landing page
- `GET /health` — `{"status":"ok", ...}` JSON
- `GET /api/demo` — what this demo proves

## Deploy on Altare

In the server's web console:

```sh
git clone https://github.com/muse-gs32/altare-demo-bot.git
cd altare-demo-bot
node server.js
```

The app must listen on the port Altare allocated to the server (exposed as `SERVER_PORT`/`PORT`).

## License

MIT
