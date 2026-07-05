import { useState } from 'react';
import Header from './components/Header';

export default function App() {
  const [view, setView] = useState<'home' | 'product' | 'cart' | 'favorites'>('home');

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Nosso cabeçalho integrado passando as funções de navegação */}
      <Header currentView={view} setView={setView} />
      
      {/* Área de Conteúdo Central (Ainda com os cards de teste) */}
      <main className="flex-grow flex items-center justify-center p-6">
        <div className="max-w-md mx-auto bg-glass-bg border border-glass-border backdrop-blur-md rounded-xl p-6 shadow-md text-center">
          <h1 className="text-2xl font-bold text-ui-text mb-2">Página Central</h1>
          <p className="text-ui-muted text-sm">
            Visualização ativa: <span className="font-bold text-shopee uppercase">{view}</span>
          </p>
          <p className="text-xs text-ui-muted/60 mt-2">
            Clique em "Favoritos" ou "Carrinho" no Header para testar a troca de estado!
          </p>
        </div>
      </main>
      
      {/* Rodapé Simples Temporário */}
      <footer className="text-center py-4 text-xs text-ui-muted border-t border-ui-stroke/20 bg-white/30 backdrop-blur-sm">
        © 2026 Shopee
      </footer>
    </div>
  );
}