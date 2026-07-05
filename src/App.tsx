import { useState } from 'react';

export default function App() {
  const [view, setView] = useState<'home' | 'product' | 'cart' | 'favorites'>('home');

  return (
    <div className="min-h-screen flex flex-col justify-between p-6">
      {/* Teste de Card Glassmorphism com o Laranja Shopee */}
      <div className="max-w-md mx-auto bg-glass-bg border border-glass-border backdrop-blur-md rounded-xl p-6 shadow-md text-center">
        <h1 className="text-2xl font-bold text-ui-text mb-2">NEW-SHOPEE</h1>
        <p className="text-ui-muted text-sm mb-4">
          Visualização atual: <span className="font-bold text-shopee uppercase">{view}</span>
        </p>
        
        <div className="flex gap-2 justify-center">
          <button 
            onClick={() => setView('home')}
            className="bg-shopee hover:bg-shopee-dark text-white font-semibold py-2 px-4 rounded-lg transition-colors text-xs"
          >
            Ir para Home
          </button>
          <button 
            onClick={() => setView('product')}
            className="bg-ui-darkbg text-white font-semibold py-2 px-4 rounded-lg text-xs"
          >
            Ver Produto
          </button>
        </div>
      </div>
      
      <div className="text-center text-xs text-ui-muted">
        © 2026 Shopee
      </div>
    </div>
  );
}