import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type Proxy = { name: string; proxy: string; note: string };
const proxies: Record<string, Proxy> = JSON.parse(readFileSync("config/proxies.json", "utf8"));
const catalog = JSON.parse(readFileSync("public/data/catalog.json", "utf8")) as { etfs: { ticker: string }[] };
const tickers = new Set(catalog.etfs.map((e) => e.ticker));

describe("config/proxies.json", () => {
  it("points every proxied fund at an ETF that has holdings", () => {
    for (const [ticker, p] of Object.entries(proxies)) {
      expect(tickers.has(p.proxy), `${ticker} → ${p.proxy}`).toBe(true);
      expect(tickers.has(ticker), `${ticker} has its own holdings now; drop the proxy`).toBe(false);
      expect(p.name && p.note).toBeTruthy();
    }
  });
});
