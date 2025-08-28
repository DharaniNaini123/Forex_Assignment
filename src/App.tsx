import '@mantine/core/styles.css';
import { MantineProvider } from "@mantine/core";
import Layout from "./views/Layout";
import { useTheme } from './components/theme-context';
import ThemeProvider from './context/ThemeContext';
import { ForexProvider } from './context/ForexProvider';


function AppWrapper() {
  const { colorScheme } = useTheme();
  return (
    <MantineProvider defaultColorScheme={colorScheme}>
      <ForexProvider>
      <Layout />
      </ForexProvider>
    </MantineProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppWrapper />
    </ThemeProvider>
  );
}

export default App;
