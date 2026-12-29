import { AppStateProvider } from './context/AppStateContext';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import './App.css';

export default function App() {
  return (
    <ThemeProvider>
      <AppStateProvider>
        <Home />
      </AppStateProvider>
    </ThemeProvider>
  );
}
