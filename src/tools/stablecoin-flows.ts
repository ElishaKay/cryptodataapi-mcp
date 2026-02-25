import { z } from "zod";
import { apiGet } from "../client.js";

export const name = "get_stablecoin_flows";

export const description =
  "Get stablecoin market cap and flow data — a proxy for capital entering or leaving crypto. " +
  "Rising stablecoin market cap signals new capital inflows (bullish). Declining market cap " +
  "signals capital outflows (bearish). Returns total market cap, 14-day and 90-day flow data, " +
  "and per-stablecoin breakdown (USDT, USDC, DAI, etc.).";

export const schema = z.object({});

export async function handler(_args: z.infer<typeof schema>) {
  return apiGet("/api/v1/sentiment/stablecoins");
}
