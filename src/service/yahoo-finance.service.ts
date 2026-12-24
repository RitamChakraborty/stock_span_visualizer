import YahooFinance from "yahoo-finance2";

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

async function searchStocks(query: string) {
  try {
    const result = await yahooFinance.search(query, {
      quotesCount: 5, // max ticker matches
      newsCount: 0, // skip news articles if you only want symbols
    });

    // result.quotes contains matching symbols (stocks, ETFs, indices, etc.)
    const symbols = result.quotes.map((item) => ({
      symbol: item.symbol,
      name: 'shortname' in item ? item.shortname : item.longname,
      exchange: 'exchange' in item ? item.exchange : undefined,
      type: item.quoteType,
    }));

    console.log(symbols);
    return symbols;
  } catch (error) {
    console.error(`Search failed for "${query}":`, error);
    return [];
  }
}

export {getPricesForLastDays, searchStocks};
