import { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart'; // Importando o componente real do carrinho

export default function App() {
  const [view, setView] = useState<'home' | 'product' | 'cart' | 'favorites'>('home');

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-100">
      {/* Cabeçalho Global */}
      <Header currentView={view} setView={setView} />
      
      {/* Área de Conteúdo Dinâmico Comercial */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8">
        {view === 'home' && <Home setView={setView} />}
        {view === 'product' && <ProductDetail setView={setView} />}
        {view === 'favorites' && <Favorites setView={setView} />}
        {view === 'cart' && <Cart setView={setView} />}
      </main>
      
      {/* Rodapé Comercial Limpo */}
      <footer className="text-center py-4 text-xs text-ui-muted border-t border-ui-stroke/20 bg-white/30 backdrop-blur-sm">
        © 2026 Shopee
      </footer>
    </div>
  );
}