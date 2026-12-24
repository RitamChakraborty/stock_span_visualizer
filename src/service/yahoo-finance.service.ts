import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance();

async function getPricesForLastDays(ticker: string, days: number) {
  const period2 = new Date();
  const period1 = new Date(period2.getTime() - days * 24 * 60 * 60 * 1000);

  const result = await yahooFinance.chart(ticker, {
    period1,
    period2,
    interval: '1d', // '1d', '1wk', '1mo', etc.
  });

  return result.quotes.map((row) => ({
    date: row.date,
    open: row.open,
    high: row.high,
    low: row.low,
    close: row.close,
    adjClose: row.adjclose,
    volume: row.volume,
  }));
}

// Examples:
// US ticker: 'AAPL'
// NSE (India) ticker: 'RELIANCE.NS' | BSE: 'RELIANCE.BO'
const prices = await getPricesForLastDays('RELIANCE.NS', 30);
console.log(prices);
