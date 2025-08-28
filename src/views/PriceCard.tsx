import { memo, useCallback } from "react";
import type { ForexPair } from "../components/types";

import { Card, Group, Text, ActionIcon } from "@mantine/core";
import { MdArrowDropDown, MdArrowDropUp, MdTrendingUp } from "react-icons/md";
import { useTheme } from "../components/theme-context";

const PriceCard = memo(({ pair, onTradeClick }: { pair: ForexPair; onTradeClick: (symbol: string) => void }) => {

   const { colorScheme } = useTheme();
  const formatPrice = useCallback((price: number, symbol: string) => {
    if (symbol === 'XAUUSD') return price.toFixed(2);
    return price.toFixed(5);
  }, []);

  const formatTime = useCallback((timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  }, []);

  return (
    <Card
      p="md"
      style={{ 
        backgroundColor: colorScheme === "dark" ? "#374151" : "white",
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
      }}
      onClick={() => onTradeClick(pair.symbol)}
    >
      <Group justify="space-between">
        <Text c={colorScheme === "dark" ? "white" : "black"} fw={600}>
          {pair.symbol}
        </Text>
        <ActionIcon
          variant="light"
          style={{ color: pair.trend === "up" ? "#10b981" : pair.trend === "down" ? "#ef4444" : "#6b7280" }}
        >
          {pair.trend === "up" ? (
            <MdArrowDropUp size={26} />
          ) : pair.trend === "down" ? (
            <MdArrowDropDown size={26} />
          ) : (
            <MdTrendingUp size={20} />
          )}
        </ActionIcon>
      </Group>
      <Text
        style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          color: pair.trend === "up" ? "#10b981" : pair.trend === "down" ? "#ef4444" : "#6b7280"
        }}
      >
        {formatPrice(pair.price, pair.symbol)}
      </Text>
      <Text c={colorScheme === "dark" ? "#9ca3af" : "#6b7280"} size="sm">
        {formatTime(pair.timestamp)}
      </Text>
    </Card>
  );
});

export default PriceCard;