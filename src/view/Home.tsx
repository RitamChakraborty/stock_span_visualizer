import {useMemo, useState} from "react";
import {useQuery} from "@tanstack/react-query";
import type {CandlestickData, Time} from "lightweight-charts";
import SearchStock from "../component/SearchStock.component.tsx";
import {tickerService} from "../service/service-provider.ts";
import type TickerServiceResponse from "../model/ticker-service-response.ts";
import TickerChart from "../component/TickerChart.component.tsx";

function Home() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toUpperCase();

  const {data, status, error, isFetching} = useQuery<TickerServiceResponse>({
    queryKey: ["searchStock", normalizedQuery],
    queryFn: () => tickerService.getQuote(normalizedQuery),
    enabled: normalizedQuery.length > 0,
    staleTime: 60_000,
  });

  const candles = useMemo<CandlestickData<Time>[]>(() => {
    const series = data?.data?.["Time Series (Daily)"];
    if (!series) return [];

    return Object.entries(series)
      .map(([date, bar]) => ({
        time: date as Time,
        open: Number(bar["1. open"]),
        high: Number(bar["2. high"]),
        low: Number(bar["3. low"]),
        close: Number(bar["4. close"]),
      }))
      .filter(
        (point) =>
          Number.isFinite(point.open) &&
          Number.isFinite(point.high) &&
          Number.isFinite(point.low) &&
          Number.isFinite(point.close)
      )
      .sort((a, b) => String(a.time).localeCompare(String(b.time)));
  }, [data]);

  function handleSearch(ticker: string) {
    setQuery(ticker);
  }

  return (
    <section>
      <SearchStock disable={isFetching} onSearch={handleSearch}/>

      {status === "pending" && normalizedQuery && (
        <p>Searching {normalizedQuery}...</p>
      )}
      {status === "error" && <p>{error.message}</p>}

      {candles.length > 0 && <TickerChart data={candles}/>}
    </section>
  );
}

export default Home;
