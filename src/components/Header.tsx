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

  // Condicional de posicionamento: Apenas a Home recebe 'fixed top-0 left-0 w-full', as demais usam 'absolute top-0 left-0 w-full'
  const positionClass = currentView === 'home' ? 'fixed' : 'absolute';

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* LOGO ADAPTATIVA */}
        <div 
          onClick={() => setView('home')} 
          className="font-black text-2xl tracking-tight cursor-pointer select-none active:scale-95 transition-transform"
          style={{ color: theme.textPrimary }}
        >
          Shopee
        </div>

        {/* INPUT DE BUSCA */}
        <div className="flex-grow max-w-md mx-8 hidden sm:block">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Buscar produtos, marcas e listas..." 
              className="w-full rounded-xl px-4 py-2 text-xs transition-all backdrop-blur-sm shadow-sm focus:outline-none"
              style={{
                backgroundColor: theme.isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.06)',
                color: theme.textPrimary,
                border: `1px solid ${theme.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`
              }}
            />
            <span className="absolute right-3 top-2.5 text-xs opacity-60" style={{ color: theme.textPrimary }}>🔍</span>
          </div>
        </div>

        {/* NAVEGAÇÃO + CONTROLE DE ATMOSFERA */}
        <nav className="flex items-center gap-5 text-xs font-bold tracking-wide" style={{ color: theme.textPrimary }}>
          <button 
            onClick={() => setView('favorites')} 
            className={`transition-colors py-2 px-1 relative ${currentView === 'favorites' ? 'text-orange-500' : 'opacity-80 hover:opacity-100'}`}
          >
            📋 Minhas Listas
          </button>
          
          <button 
            onClick={() => setView('cart')} 
            className={`transition-colors py-2 px-1 relative ${currentView === 'cart' ? 'text-orange-500' : 'opacity-80 hover:opacity-100'}`}
          >
            🛒 Carrinho
          </button>

          <span className="w-px h-4 opacity-20 hidden md:block" style={{ backgroundColor: theme.textPrimary }} />

          {/* BOTÃO LIGA/DESLIGA DE ATMOSFERA INTEGRADO */}
          <button 
            onClick={nextTheme}
            className="flex items-center gap-1.5 py-1.5 px-3 rounded-full border transition-all active:scale-95 hover:bg-white/10"
            style={{ borderColor: theme.isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)' }}
            title={`Atmosfera Atual: ${theme.name}`}
          >
            <span className="text-sm">🌓</span>
            <span className="text-[10px] uppercase tracking-wider hidden lg:inline">Atmosfera</span>
          </button>
        </nav>

      </div>
    </header>
  );
}