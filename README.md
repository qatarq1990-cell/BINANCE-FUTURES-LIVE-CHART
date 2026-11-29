# BINANCE-FUTURES-LIVE-CHART

A browser-based live chart for Binance USDⓈ-M Futures USDT perpetual contracts.

## Included in the first implementation
- Live Binance Futures klines and ticker updates over WebSocket
- Search/select USDT perpetual contracts and remember the last symbol
- 1m, 3m, 5m, 15m, 30m, 1h, 4h and 1d timeframes
- Candlestick/line chart, volume and EMA 9/21/50
- Initial rule-based SMC overlays: swing levels, BOS/CHoCH checks, equal highs/lows, basic order-block and FVG detection, premium/discount midpoint
- Browser-local favourites, drawings, price alerts and chart settings
- Responsive dark/gold interface

## Run
Open `index.html` in a modern browser. The page uses the Lightweight Charts CDN and Binance public market-data endpoints; internet access is required. No API key is needed for public market data.

## Deploy
The GitHub Actions workflow in `.github/workflows/deploy.yml` deploys the repository root to GitHub Pages after pushes to `main` or a manual workflow run. In the repository, ensure Pages is configured to use **GitHub Actions** as its build and deployment source.

## Important limitations
- Favourites, drawings, settings and alerts are stored in the current browser only; they do not sync across devices.
- Price alerts run only while the page is open and connected.
- SMC detections are heuristic chart annotations, not institutional order-flow data or financial advice.
- Binance public API availability, rate limits, browser connectivity and CDN availability can affect live data.
