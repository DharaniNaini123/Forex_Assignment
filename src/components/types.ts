interface PriceData {
  time: number;
  value: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
}

interface ForexPair {
  symbol: string;
  price: number;
  previousPrice: number;
  timestamp: number;
  trend: 'up' | 'down' | 'neutral';
}

interface Trade {
  id: string;
  symbol: string;
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  timestamp: number;
}

interface Portfolio {
  balance: number;
  totalPnL: number;
  trades: Trade[];
  positions: { [symbol: string]: { amount: number; averagePrice: number } };
}

interface ForexContextType {
  pairs: { [key: string]: ForexPair };
  portfolio: Portfolio;
  priceHistory: { [key: string]: PriceData[] };
  addTrade: (symbol: string, type: 'buy' | 'sell', amount: number) => void;
  colorScheme: 'light' | 'dark';
  toggleColorScheme: () => void;
}

export type { ForexPair, Trade, Portfolio, ForexContextType, PriceData };