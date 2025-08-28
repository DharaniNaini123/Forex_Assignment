import { Card, Group, Text } from "@mantine/core";
import { memo, useMemo } from "react";
import { useForex } from "../context/useForex";
import { useTheme } from "../components/theme-context";

const PortfolioCard = memo(() => {
  const { portfolio } = useForex();
  const { colorScheme } = useTheme();
  
  const profitLossColor = useMemo(() => {
    return portfolio.totalPnL >= 0 ? '#10b981' : '#ef4444';
  }, [portfolio.totalPnL]);

  return (
    <Card p="md" style={{ backgroundColor: colorScheme === "dark" ? "#374151" : "white" }}>
      <Text c={colorScheme === "dark" ? "white" : "black"} fw={600} size="lg" mb="md">
        Portfolio Overview
      </Text>
      <Group grow>
        <Card p="md" style={{ border: "1px solid #9ca3af", backgroundColor: 'transparent' }}>
          <Text c={colorScheme === "dark" ? "#d1d5db" : "#6b7280"} size="sm">Balance</Text>
          <Text fw="bold" size="xl" c={colorScheme === "dark" ? "white" : "black"}>
            ${portfolio.balance.toLocaleString()}
          </Text>
        </Card>
        <Card p="md" style={{ border: "1px solid #9ca3af", backgroundColor: 'transparent' }}>
          <Text c={colorScheme === "dark" ? "#d1d5db" : "#6b7280"} size="sm">Total P&L</Text>
          <Text fw="bold" size="xl" style={{ color: profitLossColor }}>
            ${portfolio.totalPnL.toLocaleString(undefined, { signDisplay: 'always' })}
          </Text>
        </Card>
        <Card p="md" style={{ border: "1px solid #9ca3af", backgroundColor: 'transparent' }}>
          <Text c={colorScheme === "dark" ? "#d1d5db" : "#6b7280"} size="sm">Active Trades</Text>
          <Text fw="bold" size="xl" c={colorScheme === "dark" ? "white" : "black"}>
            {portfolio.trades.length}
          </Text>
        </Card>
      </Group>
    </Card>
  );
});

export default PortfolioCard;
