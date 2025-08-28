import { memo, useCallback, useState } from "react";
import { Badge, Button, Card, Flex, Group, NumberInput, Text } from "@mantine/core";

import { MdTrendingDown, MdTrendingUp } from "react-icons/md";
import { useForex } from "../context/useForex";
import { useTheme } from "../components/theme-context";

const TradingPanel = memo(({ symbol, currentPrice }: { symbol: string; currentPrice: number }) => {
  const { addTrade } = useForex();

  const { colorScheme } = useTheme();
  const [amount, setAmount] = useState(100);

  const handleTrade = useCallback((type: 'buy' | 'sell') => {
    if (amount > 0) {
      addTrade(symbol, type, amount);
    }
  }, [addTrade, symbol, amount]);

  return (
    <Card p="md" style={{ backgroundColor: colorScheme === "dark" ? "#374151" : "white" }}>
      <Flex direction="column" gap="md">
        <Text fw={600} c={colorScheme === "dark" ? "white" : "black"}>
          Trade {symbol}
        </Text>
        <Group>
          <Text c={colorScheme === "dark" ? "white" : "black"}>Current Price:</Text>
          <Badge variant="light" color="blue">
            {currentPrice.toFixed(symbol === 'XAUUSD' ? 2 : 5)}
          </Badge>
        </Group>
        <NumberInput
          label="Amount ($)"
          placeholder="Enter amount"
          value={amount}
          onChange={(value) => setAmount(Number(value) || 0)}
          min={1}
          max={10000}
          prefix="$"
          styles={{ input: { backgroundColor: colorScheme === "dark" ? "#374151" : "white", color: colorScheme === "dark" ? "white" : "black" } , label: { color: colorScheme === "dark" ? "white" : "black" }, control: { backgroundColor: colorScheme === "dark" ? "#374151" : "white", color: colorScheme === "dark" ? "white" : "black" } }}
        />
        <Group grow>
          <Button 
            color="green" 
            onClick={() => handleTrade('buy')}
            leftSection={<MdTrendingUp />}
          >
            Buy
          </Button>
          <Button 
            color="red" 
            onClick={() => handleTrade('sell')}
            leftSection={<MdTrendingDown />}
          >
            Sell
          </Button>
        </Group>
      </Flex>
    </Card>
  );
});

export default TradingPanel;