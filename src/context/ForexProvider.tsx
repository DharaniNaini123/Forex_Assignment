import React, {  useState, useMemo, useCallback } from "react";
import type {  Portfolio, Trade } from "../components/types";

import { ForexContext } from "./ForexContext";
import { useWebSocketSimulation } from "../components/useWebSocketSimulation";

export const ForexProvider = ({ children }: { children: React.ReactNode }) => {
  const { pairs, priceHistory } = useWebSocketSimulation();
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");
  const [portfolio, setPortfolio] = useState<Portfolio>({
    balance: 10000,
    totalPnL: 0,
    trades: [],
    positions: {},
  });

  const toggleColorScheme = useCallback(() => {
    setColorScheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const addTrade = useCallback(
    (symbol: string, type: "buy" | "sell", amount: number) => {
      const currentPrice = pairs[symbol]?.price || 0;
      if (currentPrice === 0 || amount <= 0) return;

      const trade: Trade = {
        id: Date.now().toString(),
        symbol,
        type,
        amount,
        price: currentPrice,
        timestamp: Date.now(),
      };

      setPortfolio((prev) => {
        const newBalance = prev.balance - (type === "buy" ? amount : -amount);
        if (newBalance < 0 && type === "buy") return prev; // Insufficient funds

        const newTrades = [...prev.trades, trade];
        const newPositions = { ...prev.positions };

        if (!newPositions[symbol]) {
          newPositions[symbol] = { amount: 0, averagePrice: 0 };
        }

        const currentPosition = newPositions[symbol];
        if (type === "buy") {
          const totalValue = currentPosition.amount * currentPosition.averagePrice + amount;
          const totalAmount = currentPosition.amount + amount;
          newPositions[symbol] = {
            amount: totalAmount,
            averagePrice: totalAmount > 0 ? totalValue / totalAmount : 0,
          };
        } else {
          newPositions[symbol] = {
            amount: Math.max(0, currentPosition.amount - amount),
            averagePrice: currentPosition.averagePrice,
          };
        }

        let totalPnL = 0;
        Object.entries(newPositions).forEach(([sym, position]) => {
          const currentSymbolPrice = pairs[sym]?.price || 0;
          if (position.amount > 0 && currentSymbolPrice > 0) {
            totalPnL += (currentSymbolPrice - position.averagePrice) * position.amount;
          }
        });

        return {
          balance: newBalance,
          totalPnL,
          trades: newTrades,
          positions: newPositions,
        };
      });
    },
    [pairs]
  );

  const contextValue = useMemo(
    () => ({
      pairs,
      portfolio,
      priceHistory,
      addTrade,
      colorScheme,
      toggleColorScheme,
    }),
    [pairs, portfolio, priceHistory, addTrade, colorScheme, toggleColorScheme]
  );

  return <ForexContext.Provider value={contextValue}>{children}</ForexContext.Provider>;
};
