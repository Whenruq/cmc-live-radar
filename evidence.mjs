// Prints one real CoinMarketCap API call + response as judge evidence.
// Run: CMC_API_KEY=your_key npm run evidence

const KEY = process.env.CMC_API_KEY;
if (!KEY) { console.error("Set CMC_API_KEY first."); process.exit(1); }

const url = "https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?start=1&limit=5&convert=USD";
console.log("REQUEST  GET", url);
console.log("HEADER   X-CMC_PRO_API_KEY: <redacted>");

const res = await fetch(url, { headers: { "X-CMC_PRO_API_KEY": KEY, Accept: "application/json" } });
const body = await res.json();
console.log("STATUS   ", res.status, body.status?.error_message || "OK");
for (const c of body.data || []) {
  const q = c.quote.USD;
  console.log(`#${c.cmc_rank} ${c.symbol.padEnd(6)} $${q.price.toFixed(2)}  24h ${q.percent_change_24h.toFixed(2)}%  mcap $${(q.market_cap / 1e9).toFixed(1)}B`);
}
console.log("Credits used this call:", body.status?.credit_count);
