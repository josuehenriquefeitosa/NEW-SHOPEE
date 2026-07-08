import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer'; // Importação do nosso novo componente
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

      {/* Mega Rodapé importado e isolado no seu próprio componente */}
      <Footer />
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