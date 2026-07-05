import { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Favorites from './pages/Favorites'; // Importando a página de favoritos real

export default function App() {
  const [view, setView] = useState<'home' | 'product' | 'cart' | 'favorites'>('home');

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-100">
      {/* Cabeçalho Global */}
      <Header currentView={view} setView={setView} />
      
      {/* Área de Conteúdo Dinâmico */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8">
        {view === 'home' && <Home setView={setView} />}
        {view === 'product' && <ProductDetail setView={setView} />}
        {view === 'favorites' && <Favorites setView={setView} />}
        
        {/* Fallback temporário apenas para o Carrinho */}
        {view === 'cart' && (
          <div className="text-center py-20 bg-white/40 border border-white/60 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold text-ui-text">Meu Carrinho de Compras</h2>
            <p className="text-sm text-ui-muted mt-2">Área de checkout e cupons.</p>
            <button onClick={() => setView('home')} className="mt-4 text-xs text-shopee font-bold hover:underline">← Voltar para Home</button>
          </div>
        )}
      </main>
      
      {/* Rodapé Comercial Limpo */}
      <footer className="text-center py-4 text-xs text-ui-muted border-t border-ui-stroke/20 bg-white/30 backdrop-blur-sm">
        © 2026 Shopee
      </footer>
    </div>
  );
}