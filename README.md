# 📡 CMC Live Radar

A minimal, zero-dependency live crypto market dashboard powered by the **CoinMarketCap API**, built for **Build with CMC: API Hackathon Round 2**.

## What it does

- **Global market snapshot** — total market cap, 24h volume, BTC dominance, active cryptocurrencies
- **Top 25 listings** — live price, 1h/24h/7d % change, and market cap, ranked by CoinMarketCap
- **Symbol lookup** — type any symbol (e.g. `SOL`) for an instant live quote

Every number on the page comes from a real CoinMarketCap API call at load time — no static or mocked data.

## CoinMarketCap API endpoints used

| Endpoint | Used for |
|---|---|
| `GET /v1/cryptocurrency/listings/latest` | Top-25 table (price, % changes, market cap) |
| `GET /v1/global-metrics/quotes/latest` | Global snapshot cards |
| `GET /v1/cryptocurrency/quotes/latest` | Symbol lookup |

## Run it

Requires Node.js 18+ (uses built-in `fetch`). No `npm install` needed.

```bash
export CMC_API_KEY=your_key_here
npm start
# open http://localhost:8080
```

Get a free key at https://coinmarketcap.com/api/ (hackathon participants receive a free Startup-tier plan).

## Evidence of a real API call

```bash
CMC_API_KEY=your_key_here npm run evidence
```

Prints the request, HTTP status, the top-5 live response, and credits used.

## What the API made possible — and where it got in the way

Made possible: one key and three REST endpoints were enough for a live, ranked market view with global context — the listings endpoint's batched quote data keeps credit usage at 1 credit per page load.

Got in the way: the browser can't call the API directly (CORS + key exposure), so the demo needs a tiny proxy server; and free-tier rate limits mean the page fetches on load rather than polling every few seconds.

## Track

Dashboard / data-visualization track (final track selection made in the submission form).

## License

MIT
