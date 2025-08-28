import { createContext } from "react";
import type { ForexPair, Portfolio, PriceData } from "../components/types";

interface ForexContextType {
  pairs: { [key: string]: ForexPair };
  portfolio: Portfolio;
  priceHistory: { [key: string]: PriceData[] };
  addTrade: (symbol: string, type: "buy" | "sell", amount: number) => void;
  colorScheme: "light" | "dark";
  toggleColorScheme: () => void;
}

export const  ForexContext = createContext<ForexContextType | null>(null);

