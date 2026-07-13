import { ThemeProvider } from './context/ThemeContext';
import ComponentShowcase from './pages/ComponentShowcase';
import './App.css';

function App() {
  return (
    <ThemeProvider defaultMode="light" defaultFocus="hiit">
      <ComponentShowcase />
    </ThemeProvider>
  );
}

export default App;
