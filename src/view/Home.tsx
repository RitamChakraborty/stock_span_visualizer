import SearchStock from "../component/SearchStock.component.tsx";
import {useQuery} from "@tanstack/react-query";
import {useState} from "react";
import {tickerService} from "../service/service-provider.ts";
import type TickerServiceResponse from "../model/ticker-service-response.ts";

function Home() {
  const [query, setQuery] = useState("");

  const {data, status, error, isFetching} = useQuery<TickerServiceResponse>({
    queryKey: ["searchStock", query],
    queryFn: () => tickerService.getQuote(query),
    enabled: query.trim().length > 0,
    staleTime: 60_000,
  });

  function handleSearch(ticker: string) {
    setQuery(ticker);
  }

  return (
    <section>
      <SearchStock disable={isFetching} onSearch={handleSearch}/>

      {status === "pending" && query && <p>Searching {query}...</p>}
      {status === "error" && <p>{error.message}</p>}

      {JSON.stringify(data?.data["Time Series (Daily)"])}
    </section>
  );
}

export default Home;
