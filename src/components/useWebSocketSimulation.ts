import { useState, useEffect } from "react";
import type { ForexPair, PriceData } from "../components/types";


export const useWebSocketSimulation = () => {
  const [pairs, setPairs] = useState<{ [key: string]: ForexPair }>({
    EURUSD: { symbol: "EURUSD", price: 1.0765, previousPrice: 1.0765, timestamp: Date.now(), trend: "neutral" },
    GBPUSD: { symbol: "GBPUSD", price: 1.2632, previousPrice: 1.2632, timestamp: Date.now(), trend: "neutral" },
    XAUUSD: { symbol: "XAUUSD", price: 2651.25, previousPrice: 2651.25, timestamp: Date.now(), trend: "neutral" },
  });

  const [priceHistory, setPriceHistory] = useState<{ [key: string]: PriceData[] }>({});

  useEffect(() => {
    const initialHistory: { [key: string]: PriceData[] } = {};
    Object.keys(pairs).forEach((symbol) => {
      initialHistory[symbol] = [];
    });
    setPriceHistory(initialHistory);

    const interval = setInterval(() => {
      const now = Date.now();
      const timestamp = Math.floor(now / 1000);

      setPairs((prevPairs) => {
        const newPairs = { ...prevPairs };
        Object.keys(newPairs).forEach((symbol) => {
          const currentPrice = newPairs[symbol].price;
          const variation = (Math.random() - 0.5) * 0.001 * currentPrice;
          const newPrice = Math.max(0.1, currentPrice + variation);
          newPairs[symbol] = {
            ...newPairs[symbol],
            previousPrice: currentPrice,
            price: newPrice,
            timestamp: now,
            trend: newPrice > currentPrice ? "up" : newPrice < currentPrice ? "down" : "neutral",
          };
        });
        return newPairs;
      });

      setPriceHistory((prevHistory) => {
        const newHistory = { ...prevHistory };
        Object.keys(pairs).forEach((symbol) => {
          const newDataPoint: PriceData = {
            time: timestamp,
            value: pairs[symbol].price,
          };
          newHistory[symbol] = [...(newHistory[symbol] || []), newDataPoint].slice(-200);
        });
        return newHistory;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [pairs]);

  return { pairs, priceHistory };
};
