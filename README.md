# Stock Span Visualizer

A small React application that displays daily candlestick charts for selected stock tickers and annotates the candles with their stock-span values.

## Features

- Choose IBM or MSFT from the ticker selector.
- Load daily stock data from Alpha Vantage.
- View open, high, low, and close prices in a candlestick chart.
- See stock-span values on rising and falling candles.
- Match the chart appearance to the operating system's light or dark theme.

## Getting started

Install the dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Type-check the project and create a production build in `dist`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run Oxlint. |
| `npm run format:check` | Check formatting with Prettier. |

## Data source

The app currently uses Alpha Vantage's daily time-series endpoint with its demo API key. The available tickers are restricted to IBM and MSFT in the app, and data availability is subject to the provider's demo access and rate limits. For reliable use, configure an Alpha Vantage API key in `src/config/environment.config.ts`.

## Project layout

- `src/view/` — main application view.
- `src/component/` — ticker selector and candlestick chart.
- `src/service/` — stock data service.
- `src/util/` — query construction, stack, and stock-span calculation.
- `src/model/` — data models and service response types.