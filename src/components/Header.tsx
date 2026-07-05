export default function Header({ currentView, setView }) {
  return (
    <header className="sticky top-0 z-50 bg-glass-bg border-b border-glass-border backdrop-blur-md px-6 py-3 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Lado Esquerdo: Logo clicável que retorna para a Home */}
        <div 
          onClick={() => setView('home')} 
          className="flex items-center gap-2 cursor-pointer select-none group"
        >
          <div className="bg-shopee text-white font-black text-2xl px-3 py-1 rounded-xl shadow-sm group-hover:bg-shopee-dark transition-colors">
            S
          </div>
          <span className="text-shopee font-black text-2xl tracking-tight group-hover:text-shopee-dark transition-colors">
            Shopee<span className="text-ui-text font-light text-sm ml-1">Reformulada</span>
          </span>
        </div>

        {/* Centro: Barra de Pesquisa Minimalista com Ícone */}
        <div className="w-full md:max-w-xl relative">
          <input
            type="text"
            placeholder="Buscar produtos, marcas e listas..."
            className="w-full bg-white/80 border border-ui-stroke rounded-full pl-5 pr-12 py-2 text-sm text-ui-text placeholder:text-ui-muted/60 focus:outline-none focus:border-shopee focus:bg-white shadow-inner transition-all"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-ui-muted">
            <span className="text-xs font-light text-ui-stroke">|</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 hover:text-shopee cursor-pointer transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5 1.97-5 1.97m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.604 10.604Z" />
            </svg>
          </div>
        </div>

        {/* Lado Direito: Navegação, Controles Técnicos e Acessibilidade */}
        <div className="flex items-center gap-6 text-sm font-medium text-ui-muted">
          
          {/* Controles do Wireframe (A/a, H/C e Idioma) */}
          <div className="flex items-center gap-3 bg-white/50 px-3 py-1.5 rounded-full border border-ui-stroke/40 text-xs">
            <button className="hover:text-shopee font-bold transition-colors" title="Acessibilidade: Tamanho da Fonte">A/a</button>
            <span className="text-ui-stroke">|</span>
            <button className="hover:text-shopee font-bold transition-colors" title="Controle de Alto Contraste">H/C</button>
            <span className="text-ui-stroke">|</span>
            <button className="hover:text-shopee flex items-center gap-1 transition-colors" title="Mudar Idioma">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
              </svg>
            </button>
          </div>

          {/* Links de Atalhos para as Telas do Protótipo */}
          <nav className="flex items-center gap-4">
            <button 
              onClick={() => setView('favorites')} 
              className={`hover:text-shopee transition-colors flex items-center gap-1 ${currentView === 'favorites' ? 'text-shopee font-bold' : ''}`}
            >
              Favoritos
            </button>
            <button 
              onClick={() => setView('cart')} 
              className={`hover:text-shopee transition-colors relative p-1 ${currentView === 'cart' ? 'text-shopee font-bold' : ''}`}
            >
              Carrinho
              <span className="absolute -top-1 -right-1 bg-shopee text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                3
              </span>
            </button>
          </nav>

        </div>
      </div>
    </header>
  );
}