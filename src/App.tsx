import { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function AppContent() {
  const [view, setView] = useState<'home' | 'product' | 'cart' | 'favorites'>('home');
  const { theme } = useTheme();

  return (
    <div 
      className="min-h-screen flex flex-col transition-colors duration-700 overflow-x-hidden" 
      style={{ color: theme.textPrimary }}
    >
      {/* O Header agora gerencia internamente o botão de Atmosfera */}
      <Header currentView={view} setView={setView} />
      
      {/* Container principal limpo */}
      <main className="flex-grow w-full">
        {view === 'home' && <Home setView={setView} />}
        {view === 'product' && <ProductDetail setView={setView} />}
        {view === 'favorites' && <Favorites setView={setView} />}
        {view === 'cart' && <Cart setView={setView} />}
      </main>

      {/* Rodapé dinâmico que se adapta à cor da seção inferior do tema */}
      <footer 
        className="text-center py-10 text-[10px] uppercase tracking-[4px] opacity-40 border-t transition-colors duration-1000" 
        style={{ 
          backgroundColor: theme.queimaBg,
          borderColor: theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
        }}
      >
        © 2026 Shopee
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}