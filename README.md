# BINANCE-FUTURES-LIVE-CHART

A browser-based live chart for Binance USDⓈ-M Futures USDT perpetual contracts.

## Chart and market data
- TradingView Lightweight Charts for responsive candlestick/line rendering
- Binance Futures REST klines and 24-hour ticker data
- Binance Futures WebSocket live kline and ticker streams
- Search/select USDT perpetual contracts and remember the last viewed symbol
- 1m, 3m, 5m, 15m, 30m, 1h, 4h and 1d timeframes
- Volume and EMA 9/21/50

## Smart Money Concepts engine
The browser loads `smc-engine.js`, a standalone JavaScript SMC calculation module informed by the documented indicator definitions in the public `smart-money-concepts` Python project. It calculates:
- Confirmed swing highs and lows (5 candles left + 5 candles right by default)
- BOS / CHoCH structure-break checks
- Bullish and bearish Fair Value Gaps, including mitigation status
- Basic Order Blocks associated with a detected structure break
- Equal highs / equal lows as potential buy-side / sell-side liquidity
- Premium / Discount / Equilibrium using the latest confirmed swing range

The Python package itself is not executed in the browser. The SMC calculations are implemented in JavaScript. Swing points are only confirmed after the right-side candles have formed, so they intentionally appear with a delay. SMC outputs are heuristic chart analysis, not exchange order-flow data and not a guarantee of future price movement.

To keep candles readable, the chart draws only the latest confirmed swing high, swing low and equilibrium levels. More detailed SMC results remain in the side panel.

## Local features
- Browser-local favourites, manual horizontal drawings, price alerts and saved chart settings
- Fullscreen and responsive desktop/mobile layout
- Black and Binance-gold visual theme

## Run
Open `index.html` in a modern browser. Internet access is required for Binance public market data and the chart library CDN. No Binance API key is needed for public market data.

## Deploy
The GitHub Actions workflow in `.github/workflows/deploy.yml` deploys the repository root to GitHub Pages after pushes to `main` or a manual workflow run. Configure repository Pages to use **GitHub Actions** as its deployment source.

## Limitations
- Favourites, drawings, settings and alerts are stored in the current browser only; they do not sync across devices.
- Price alerts run only while the page remains open and connected.
- Public API availability, rate limits, browser connectivity and CDN availability can affect live data.
- TradingView Lightweight Charts and the SMC source project are credited in `THIRD_PARTY_NOTICES.md`.
