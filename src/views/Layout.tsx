import {  AppShell, Group, Switch, Text } from "@mantine/core";
import { IconSun, IconMoonStars } from '@tabler/icons-react';
import { useTheme } from "../components/theme-context";
import Dashboard from "./Dashboard";


function Layout() {
  const { colorScheme, toggleColorScheme } = useTheme();
  return (
      <AppShell
      style={{backgroundColor: colorScheme === "dark" ? "black" : "#F2F2F2"}}
      padding="md"
      header={{ height: 60}}>
      <AppShell.Header style={{ alignContent: "center", backgroundColor: colorScheme === "dark" ? "black" : "white", justifyContent: "space-between", paddingLeft: "1rem", paddingRight: "1rem", border:"none"}}>
        <Group justify="space-between">
        <Text style={{ fontSize: "1.5rem", fontWeight: "bold", color: colorScheme === "dark" ? "white" : "black" }}>Forex Trading Dashboard</Text>
        <Switch
            size="md"
            color="dark.4"
            checked={colorScheme === "dark"}
            onChange={toggleColorScheme}
            onLabel={<IconSun size={16} stroke={2.5} color="var(--mantine-color-yellow-4)" />}
            offLabel={<IconMoonStars size={16} stroke={2.5} color="var(--mantine-color-blue-6)" />}
          />
        </Group>
      </AppShell.Header>

      <AppShell.Main >
        <Dashboard />
      </AppShell.Main>
    </AppShell>
  );
}

export default Layout;


