import {type FC, useEffect, useRef, useState} from "react";
import {
  createChart,
  createSeriesMarkers,
  CandlestickSeries,
  type CandlestickData,
  type SeriesMarker,
  type Time, ColorType,
} from "lightweight-charts";

interface TickerChartData {
  data: CandlestickData[];
}

const themes = {
  lightThemeConfig: {
    autoSize: true,
    height: 360,
    layout: {
      background: {color: "#ffffff"},
      textColor: "#1f2937",
    },
    grid: {
      vertLines: {color: "#f1f5f9"},
      horzLines: {color: "#f1f5f9"},
    },
  },
  darkThemeConfig: {
    autoSize: true,
    layout: {
      background: {type: ColorType.Solid, color: "#05070f"},
      textColor: "#e0f2fe",
    },
    grid: {
      vertLines: {color: "#111b33"},
      horzLines: {color: "#111b33"},
    },
    rightPriceScale: {
      borderColor: "#00f0ff",
    },
    timeScale: {
      borderColor: "#00f0ff",
    },
    crosshair: {
      vertLine: {color: "#ff2a85", labelBackgroundColor: "#3b0724"},
      horzLine: {color: "#00f0ff", labelBackgroundColor: "#062c3a"},
    },
  }
}

const TickerChart: FC<TickerChartData> = ({data}: TickerChartData) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [theme] = useState(themes.lightThemeConfig);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chart = createChart(container, theme);

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#16a34a",
      downColor: "#dc2626",
      borderVisible: false,
      wickUpColor: "#16a34a",
      wickDownColor: "#dc2626",
    });

    series.setData(data);

    // Build markers only for bars with a non-zero open-to-close move
    const markers: SeriesMarker<Time>[] = data.flatMap((bar): SeriesMarker<Time>[] => {
      if (bar.close > bar.open) {
        return [{
          time: bar.time,
          position: "aboveBar",
          shape: "arrowUp",
          color: "#16a34a",
          text: "⬆️",
        }];
      }
      if (bar.close < bar.open) {
        return [{
          time: bar.time,
          position: "belowBar",
          shape: "arrowDown",
          color: "#dc2626",
          text: "⬇️",
        }];
      }
      return [];
    });

    createSeriesMarkers(series, markers);
    chart.timeScale().fitContent();

    const handleResize = () => {
      chart.applyOptions({width: container.clientWidth});
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, [data]);

  return <div ref={containerRef} className="w-full h-full min-h-0"/>;
};

export default TickerChart;
