import { Group, Select, Space, SimpleGrid ,Text} from "@mantine/core";
import { useTheme } from "../components/theme-context";
import { useForex } from "../context/useForex";
import { useCallback, useMemo, useState } from "react";
import PriceCard from "./PriceCard";
import ForexChart from "./ForexChart";
import TradingPanel from "./TradingPanel";
import PortfolioCard from "./PortfolioCard";

const Dashboard = () => {
  const { colorScheme } = useTheme();
  const { pairs, priceHistory } = useForex();
  const [chartType, setChartType] = useState<'line' | 'candlestick'>('line');

  const pairsArray = useMemo(() => Object.values(pairs), [pairs]);
  

  const chartSymbols = useMemo(() => {
    return Object.keys(pairs).slice(0, 3);
  }, [pairs]);

  const handleTradeClick = useCallback((symbol: string) => {
    console.log(`Trade clicked for ${symbol}`);
  }, []);

  return (
    <>
      <Group grow mb="md">
        {pairsArray.map((pair) => (
          <PriceCard
            key={pair.symbol}
            pair={pair}
            onTradeClick={handleTradeClick}
          />
        ))}
      </Group>

      <Group justify="space-between">
        <Text fw={600} c={colorScheme === "dark" ? "white" : "black"}>Trading Charts</Text>
        <Select
          styles={{ input: { backgroundColor: colorScheme === "dark" ? "#374151" : "white", color: colorScheme === "dark" ? "white" : "black" } }}
          style={{ color: colorScheme === "dark" ? "white" : "black" }}
          value={chartType}
          onChange={(value) => setChartType(value as 'line' | 'candlestick' || 'line')}
          data={[
            { value: 'line', label: 'Line Chart' },
            { value: 'candlestick', label: 'Candlestick' }
          ]}
          w={200}
        />
      </Group>

      <Space h="md" />

      <SimpleGrid cols={3} spacing="md" mb="md">
        {chartSymbols.map((symbol) => (
          <ForexChart
            key={symbol}
            symbol={symbol}
            data={priceHistory[symbol] || []}
            currentPrice={pairs[symbol]?.price || 0}
            chartType={chartType}
          />
        ))}
      </SimpleGrid>

      <Space h="md" />
      
      <Group grow>
        {pairsArray.map((pair) => (
          <TradingPanel
            key={pair.symbol}
            symbol={pair.symbol}
            currentPrice={pair.price}
          />
        ))}
      </Group>

      <Space h="md" />

      <PortfolioCard />
    </>
  );
};

export default Dashboard;