
export default function Home({ setView }: { setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void }) {
  // Array mockado com as categorias superiores do seu wireframe
  const categorias = [
    { id: 1, nome: 'Estilo de Vida e Decor', icone: '🏠' },
    { id: 2, nome: 'Eletrônicos Avançados', icone: '🔌' },
    { id: 3, nome: 'Gastronomia & Utensílios', icone: '🍳' },
    { id: 4, nome: 'Fotografia & Imagem', icone: '📷' },
    { id: 5, nome: 'Esporte e Lazer', icone: '🚲' }
  ];

  // Lista mockada representando os produtos com a marcação "X" de wireframe que criamos
  const produtosQueima = [
    { id: 1, nome: 'Alktesa 81181 10 100', preco: '39,90', vendas: '25' },
    { id: 2, nome: 'Produte my temperevees', preco: '59,90', vendas: '23' },
    { id: 3, nome: 'Preces de Pliishon', preco: '39,90', vendas: '38' },
    { id: 4, nome: 'Confesce comparabilizes...', preco: '35,50', vendas: '30' }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* 1. SEÇÃO DE CATEGORIAS (Glassmorphism Superior) */}
      <section className="bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-ui-text font-bold text-lg tracking-tight">Categorias</h2>
          <div className="text-xs text-ui-muted flex gap-2 font-medium">
            <span>A/a</span> <span>H/C</span> <span>🌐</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categorias.map((cat) => (
            <div 
              key={cat.id} 
              className="bg-white/40 hover:bg-white/70 border border-white/60 rounded-xl p-4 text-center cursor-pointer transition-all hover:scale-[1.02] shadow-sm group"
            >
              <div className="text-2xl mb-2 filter drop-shadow-sm">{cat.icone}</div>
              <div className="text-xs font-semibold text-ui-text group-hover:text-shopee transition-colors line-clamp-2">
                {cat.nome}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. BANNERS ROTATIVOS (Minimalist Living / Tech Clean) */}
      <section className="grid md:grid-cols-2 gap-4">
        <div className="bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-6 flex justify-between items-center shadow-sm min-h-[140px]">
          <div>
            <h3 className="text-ui-text font-bold text-xl">Minimalist Living</h3>
            <span className="bg-shopee/10 text-shopee text-[10px] font-bold px-2 py-0.5 rounded-full mt-2 inline-block">
              Categorias
            </span>
          </div>
          <div className="w-20 h-20 bg-white/50 border border-ui-stroke rounded-xl flex items-center justify-center text-ui-muted font-light text-xl shadow-inner">✕</div>
        </div>
        
        <div className="bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-6 flex justify-between items-center shadow-sm min-h-[140px]">
          <div>
            <h3 className="text-ui-text font-bold text-xl">Tech Clean</h3>
            <p className="text-xs text-ui-muted">Serviços de Desconto</p>
          </div>
          <div className="w-20 h-20 bg-white/50 border border-ui-stroke rounded-xl flex items-center justify-center text-ui-muted font-light text-xl shadow-inner">✕</div>
        </div>
      </section>

      {/* 3. SEÇÃO: QUEIMA DE ESTOQUE (Grade de Produtos) */}
      <section className="space-y-4">
        <div className="bg-shopee text-white font-bold px-6 py-3 rounded-xl flex justify-between items-center shadow-sm">
          <span className="tracking-wide">Queima de Estoque</span>
          <button className="text-xs hover:underline font-medium">Compre Agora →</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {produtosQueima.map((prod) => (
            <div 
              key={prod.id}
              onClick={() => setView('product')}
              className="bg-white border border-ui-stroke/40 rounded-xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group relative"
            >
              {/* Espaço do "X" Simbolizando a Imagem Futura (Conforme Wireframe de Baixa) */}
              <div className="w-full aspect-square bg-slate-50 border border-ui-stroke/60 rounded-lg flex items-center justify-center text-ui-muted/40 font-light text-2xl mb-3 shadow-inner relative">
                ✕
                {/* Ícone de Favoritar Absoluto no Card */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation(); // Evita clicar no card e abrir o produto
                    alert('Adicionado aos Favoritos!');
                  }}
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white text-ui-muted hover:text-shopee p-1.5 rounded-full shadow-sm transition-colors"
                >
                  ❤️
                </button>
              </div>

              {/* Informações textuais ofuscadas/estruturadas */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-ui-text group-hover:text-shopee transition-colors line-clamp-1">
                  {prod.nome}
                </h4>
                <p className="text-[10px] text-ui-muted/60">Pre vende prece</p>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-shopee font-black text-sm">R$ {prod.preco}</span>
                  <span className="text-[10px] text-ui-muted">{prod.vendas} vendas</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
    </div>
  );
}