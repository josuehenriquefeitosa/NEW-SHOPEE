import { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';

export default function App() {
  const [view, setView] = useState<'home' | 'product' | 'cart' | 'favorites'>('home');

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-100">
      {/* Cabeçalho Global */}
      <Header currentView={view} setView={setView} />
      
      {/* Área de Conteúdo Dinâmico */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8">
        {view === 'home' && <Home setView={setView} />}
        
        {/* Telas que iremos construir a seguir */}
        {view === 'product' && (
          <div className="text-center py-20 bg-white/40 border border-white/60 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold text-ui-text">Página do Produto Selecionado</h2>
            <p className="text-sm text-ui-muted mt-2">Em breve! Estilo Mercado Livre.</p>
            <button onClick={() => setView('home')} className="mt-4 text-xs text-shopee font-bold hover:underline">← Voltar para Home</button>
          </div>
        )}
        {view === 'cart' && (
          <div className="text-center py-20 bg-white/40 border border-white/60 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold text-ui-text">Página do Carrinho</h2>
            <p className="text-sm text-ui-muted mt-2">Em breve! Gerenciador de compras em lote.</p>
            <button onClick={() => setView('home')} className="mt-4 text-xs text-shopee font-bold hover:underline">← Voltar para Home</button>
          </div>
        )}
        {view === 'favorites' && (
          <div className="text-center py-20 bg-white/40 border border-white/60 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold text-ui-text">Página de Favoritos (Minhas Listas)</h2>
            <p className="text-sm text-ui-muted mt-2">Em breve! Funções de criar, renomear e compartilhar.</p>
            <button onClick={() => setView('home')} className="mt-4 text-xs text-shopee font-bold hover:underline">← Voltar para Home</button>
          </div>
        )}
      </main>
      
      {/* Rodapé Global */}
      <footer className="text-center py-4 text-xs text-ui-muted border-t border-ui-stroke/20 bg-white/30 backdrop-blur-sm">
        © 2026 Shopee Reformulada — Unidade 5 / Grau B
      </footer>
    </div>
  );
}