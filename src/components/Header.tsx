import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  currentView: 'home' | 'product' | 'cart' | 'favorites';
  setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void;
}

export default function Header({ currentView, setView }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const { theme, nextTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const positionClass = currentView === 'home' ? 'fixed' : 'absolute';

  // 1. Largura/Altura aumentadas (w-11 h-11) para acomodar ícones maiores com respiro
  const glassButtonBase = `
    relative w-11 h-11 rounded-xl border border-transparent transition-all duration-300 
    active:scale-95 flex items-center justify-center bg-transparent
  `;

  const glassHoverClass = theme.isDark 
    ? 'hover:bg-white/10 hover:border-white/20 hover:backdrop-blur-md hover:shadow-sm'
    : 'hover:bg-black/5 hover:border-black/10 hover:backdrop-blur-md hover:shadow-sm';

  return (
    <header 
      className={`${positionClass} top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled && currentView === 'home'
          ? 'backdrop-blur-md border-b shadow-lg' 
          : 'bg-transparent border-none'
      }`}
      style={{
        backgroundColor: scrolled && currentView === 'home' ? (theme.isDark ? 'rgba(26, 18, 15, 0.75)' : 'rgba(255, 255, 255, 0.75)') : 'transparent',
        borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* LADO ESQUERDO: LOGO E NOME SHOPEE */}
        <div 
          onClick={() => setView('home')} 
          className="flex items-center gap-2 font-black text-2xl tracking-tight cursor-pointer select-none active:scale-95 transition-transform shrink-0"
          style={{ color: theme.textPrimary }}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span>Shopee</span>
        </div>

       {/* CENTRO: CAMPO DE BUSCA INTEGRADO (Fonte aumentada para text-sm) */}
        <div className="flex-grow max-w-md mx-2 hidden md:block">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Buscar produtos, marcas e listas..." 
              className="w-full rounded-xl px-4 py-3 text-sm transition-all shadow-sm focus:outline-none bg-white border placeholder-stone-400 text-stone-900 focus:ring-2 focus:ring-orange-500/20"
              style={{
                borderColor: theme.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
              }}
            />
            <span className="absolute right-3 top-3.5 text-sm text-stone-400 pointer-events-none">🔍</span>
          </div>
        </div>

        {/* LADO DIREITO: ÍCONES AMPLIADOS */}
        <nav className="flex items-center gap-1.5 shrink-0">
          
          {/* 1. Aumentar/Diminuir Letra (Fonte aumentada para text-base) */}
          <button 
            className={`${glassButtonBase} ${glassHoverClass}`}
            style={{ color: theme.textPrimary }}
            title="Tamanho da Fonte"
          >
            <span className="text-base font-medium tracking-tighter select-none">A<sup>±</sup></span>
          </button>

          {/* 2. Alto Contraste (Ícone aumentado para w-5 h-5) */}
          <button 
            className={`${glassButtonBase} ${glassHoverClass}`}
            style={{ color: theme.textPrimary }}
            title="Contraste"
          >
            <svg className="w-5 h-5 transform rotate-180" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8v16z"/>
            </svg>
          </button>

          {/* 3. Botão Liga/Desliga de Atmosfera (Reescalonado proporcionalmente) */}
          <div 
            className={`h-11 px-2 rounded-xl flex items-center justify-center border border-transparent transition-all duration-300 ${glassHoverClass}`}
          >
            <button 
              onClick={nextTheme}
              className="relative w-12 h-7 rounded-full bg-black/20 border border-white/10 p-0.5 transition-all duration-300 flex items-center group overflow-hidden"
              title={`Atmosfera Atual: ${theme.name}`}
            >
              <div 
                className={`w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center text-[10px] transform transition-transform duration-300 select-none ${
                  theme.isDark ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              >
                {theme.isDark ? '🌙' : '☀️'}
              </div>
            </button>
          </div>

          <span className="w-px h-6 opacity-20 mx-1 hidden sm:block" style={{ backgroundColor: theme.textPrimary }} />

          {/* 4. Lista de Favoritos (Ícone aumentado para w-5 h-5) */}
          <button 
            onClick={() => setView('favorites')} 
            className={`${glassButtonBase} ${glassHoverClass}`}
            style={{ color: currentView === 'favorites' ? theme.accent : theme.textPrimary }}
            title="Minhas Listas"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </button>
          
          {/* 5. Carrinho (Ícone aumentado para w-5 h-5, badge reposicionado) */}
          <button 
            onClick={() => setView('cart')} 
            className={`${glassButtonBase} ${glassHoverClass}`}
            style={{ color: currentView === 'cart' ? theme.accent : theme.textPrimary }}
            title="Carrinho"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span className="absolute top-2 right-1.5 bg-orange-500 text-[10px] text-white w-4 h-4 rounded-full flex items-center justify-center font-black animate-pulse shadow-md border border-white/20">
              4
            </span>
          </button>

          {/* 6. Ícone de Login / Entrar (Ícone aumentado para w-5 h-5) */}
          <button 
            className={`${glassButtonBase} ${glassHoverClass}`}
            style={{ color: theme.textPrimary }}
            title="Minha Conta"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>

        </nav>

      </div>
    </header>
  );
}