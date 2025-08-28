import { memo, useEffect, useRef, useCallback } from "react";
import type { PriceData } from "../components/types";

import {
  createChart,
  CrosshairMode,
  ColorType,
  LineStyle,
  CandlestickSeries,
  LineSeries,
  type IChartApi,
  type ISeriesApi,
  type CandlestickData,
  type UTCTimestamp,
  type LineData,
} from "lightweight-charts";
import { Badge, Card, Group, Text } from "@mantine/core";
import { useTheme } from "../components/theme-context";

const ForexChart = memo(
  ({
    symbol,
    data,
    currentPrice,
    chartType = "line",
  }: {
    symbol: string;
    data: PriceData[];
    currentPrice: number;
    chartType?: "line" | "candlestick";
  }) => {
    const { colorScheme } = useTheme();
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<IChartApi | null>(null);
    const seriesRef = useRef<ISeriesApi<"Line"> | ISeriesApi<"Candlestick"> | null>(null);
    const isDisposedRef = useRef(false);

    const safeCleanup = useCallback(() => {
      if (chartRef.current && !isDisposedRef.current) {
        try {
          isDisposedRef.current = true;
          chartRef.current.remove();
        } catch (e) {
        
          console.error(`Error disposing chart for ${symbol}:`, e);
        }
        chartRef.current = null;
        seriesRef.current = null;
      }
    }, [symbol]);

    const createNewChart = useCallback(() => {
      if (!chartContainerRef.current || !data || data.length === 0) return;

      safeCleanup();
      isDisposedRef.current = false;

      const isDark = colorScheme === "dark";

      try {
        const chart = createChart(chartContainerRef.current, {
          width: chartContainerRef.current.clientWidth,
          height: 300,
          layout: {
            background: {
              type: ColorType.Solid,
              color: isDark ? "#374151" : "#ffffff",
            },
            textColor: isDark ? "#ffffff" : "#000000",
          },
          grid: {
            vertLines: { color: isDark ? "#4b5563" : "#e5e7eb" },
            horzLines: { color: isDark ? "#4b5563" : "#e5e7eb" },
          },
          crosshair: {
            mode: CrosshairMode.Normal,
            vertLine: {
              width: 1,
              color: isDark ? "#6b7280" : "#9ca3af",
              style: LineStyle.Dashed,
            },
            horzLine: {
              width: 1,
              color: isDark ? "#6b7280" : "#9ca3af",
              style: LineStyle.Dashed,
            },
          },
          timeScale: {
            timeVisible: true,
            secondsVisible: false,
            borderColor: isDark ? "#4b5563" : "#d1d5db",
          },
          rightPriceScale: {
            borderColor: isDark ? "#4b5563" : "#d1d5db",
            scaleMargins: {
              top: 0.1,
              bottom: 0.1,
            },
          },
        });

        let series;
        if (chartType === "candlestick") {
          series = chart.addSeries(CandlestickSeries, {
            upColor: "#10b981",
            downColor: "#ef4444",
            borderDownColor: "#ef4444",
            borderUpColor: "#10b981",
            wickDownColor: "#ef4444",
            wickUpColor: "#10b981",
          });

          const candlestickData: CandlestickData[] = data.map((d) => ({
            time: d.time as UTCTimestamp,
            open: d.open || d.value,
            high: d.high || d.value * 1.001,
            low: d.low || d.value * 0.999,
            close: d.close || d.value,
          }));

          series.setData(candlestickData);
        } else {
          series = chart.addSeries(LineSeries, {
            color: "#3b82f6",
            lineWidth: 2,
            crosshairMarkerVisible: true,
            crosshairMarkerRadius: 6,
          });

          const lineData: LineData[] = data.map((d) => ({
            time: d.time as UTCTimestamp,
            value: d.value,
          }));

          series.setData(lineData);
        }

        chart.timeScale().fitContent();
        
        chartRef.current = chart;
        seriesRef.current = series;

      } catch (error) {
        console.error(`Error creating chart for ${symbol}:`, error);
      }
    }, [data, chartType, colorScheme, symbol, safeCleanup]);

   
    useEffect(() => {
      createNewChart();
    }, [createNewChart]);


    useEffect(() => {
      const handleResize = () => {
        if (chartContainerRef.current && chartRef.current && !isDisposedRef.current) {
          try {
            chartRef.current.applyOptions({
              width: chartContainerRef.current.clientWidth,
            });
          } catch (e) {
     
            console.error(`Error resizing chart for ${symbol}:`, e);
          }
        }
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, [symbol]);

   
    useEffect(() => {
      return () => {
        safeCleanup();
      };
    }, [safeCleanup]);

    return (
      <Card
        p="md"
        style={{
          backgroundColor: colorScheme === "dark" ? "#374151" : "white",
        }}
      >
        <Group justify="space-between" mb="md">
          <Text fw={600} c={colorScheme === "dark" ? "white" : "black"}>
            {symbol} Chart
          </Text>
          <Badge color="blue" variant="light">
            {currentPrice ? currentPrice.toFixed(symbol === "XAUUSD" ? 2 : 5) : "N/A"}
          </Badge>
        </Group>
        <div
          ref={chartContainerRef}
          style={{ position: "relative", width: "100%", height: "300px" }}
        />
       
      </Card>
    );
  }
);

ForexChart.displayName = "ForexChart";

export default ForexChart;