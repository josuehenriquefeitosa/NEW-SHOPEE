export default function Home({ setView }: { setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void }) {
  const categorias = [
    { id: 1, nome: 'Estilo de Vida e Decor', icone: '🏠' },
    { id: 2, nome: 'Eletrônicos Avançados', icone: '🔌' },
    { id: 3, nome: 'Gastronomia & Utensílios', icone: '🍳' },
    { id: 4, nome: 'Fotografia & Imagem', icone: '📷' },
    { id: 5, nome: 'Esporte e Lazer', icone: '🚲' }
  ];

  const produtosQueima = [
    { id: 1, nome: 'Alktesa 81181 10 100', preco: '39,90', vendas: '25' },
    { id: 2, nome: 'Produte my temperevees', preco: '59,90', vendas: '23' },
    { id: 3, nome: 'Preces de Pliishon', preco: '39,90', vendas: '38' },
    { id: 4, nome: 'Confesce comparabilizes...', preco: '35,50', vendas: '30' }
  ];

  return (
    <div className="space-y-8 animate-page-in">
      
      {/* CATEGORIAS COM GLASSMORPHISM EVOLUÍDO */}
      <section className="bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-6 shadow-sm ring-1 ring-black/[0.03]">
        <h2 className="text-ui-text font-black text-xl tracking-tight mb-5">Categorias Principais</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categorias.map((cat) => (
            <div 
              key={cat.id} 
              className="bg-white/40 hover:bg-white/90 border border-white/60 rounded-xl p-5 text-center cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-md group active:scale-95"
            >
              <div className="text-3xl mb-3 filter drop-shadow-sm transform group-hover:scale-110 transition-transform duration-300">{cat.icone}</div>
              <div className="text-xs font-bold text-ui-text group-hover:text-shopee transition-colors line-clamp-2">
                {cat.nome}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BANNERS ROTATIVOS ULTRA-MINIMALISTAS (Efeito Shine) */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="glass-shine bg-gradient-to-br from-white/60 to-white/20 border border-glass-border backdrop-blur-md rounded-2xl p-6 flex justify-between items-center shadow-sm min-h-[140px] group cursor-pointer">
          <div className="space-y-1">
            <h3 className="text-ui-text font-black text-xl tracking-tight group-hover:text-shopee transition-colors">Minimalist Living</h3>
            <p className="text-xs text-ui-muted font-medium">Design atemporal para sua rotina.</p>
          </div>
          <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200/50 border border-ui-stroke rounded-xl flex items-center justify-center text-ui-muted/30 font-light text-2xl shadow-inner group-hover:rotate-6 transition-transform duration-500">✕</div>
        </div>
        
        <div className="glass-shine bg-gradient-to-br from-white/60 to-white/20 border border-glass-border backdrop-blur-md rounded-2xl p-6 flex justify-between items-center shadow-sm min-h-[140px] group cursor-pointer">
          <div className="space-y-1">
            <h3 className="text-ui-text font-black text-xl tracking-tight group-hover:text-shopee transition-colors">Tech Clean</h3>
            <p className="text-xs text-ui-muted font-medium">O máximo da performance estética.</p>
          </div>
          <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200/50 border border-ui-stroke rounded-xl flex items-center justify-center text-ui-muted/30 font-light text-2xl shadow-inner group-hover:-rotate-6 transition-transform duration-500">✕</div>
        </div>
      </section>

      {/* GRADE DE PRODUTOS PREMIUM */}
      <section className="space-y-5">
        <div className="bg-gradient-to-r from-shopee to-orange-500 text-white font-black px-6 py-4 rounded-2xl flex justify-between items-center shadow-md">
          <span className="tracking-wide text-sm md:text-base uppercase">🔥 Queima de Estoque Exclusiva</span>
          <button className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-xl backdrop-blur-sm font-bold transition-colors">Compre Agora →</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {produtosQueima.map((prod) => (
            <div 
              key={prod.id}
              onClick={() => setView('product')}
              className="bg-white border border-ui-stroke/30 rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-1.5 group relative overflow-hidden"
            >
              <div className="w-full aspect-square bg-gradient-to-br from-slate-50 to-slate-100/60 border border-ui-stroke/40 rounded-xl flex items-center justify-center text-ui-muted/30 font-light text-3xl mb-4 shadow-inner relative group-hover:scale-[1.02] transition-transform duration-300">
                ✕
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    alert('Adicionado aos Favoritos!');
                  }}
                  className="absolute top-2.5 right-2.5 bg-white/90 hover:bg-white text-ui-muted hover:text-shopee p-2 rounded-full shadow-md transition-all active:scale-90 hover:scale-110"
                >
                  ❤️
                </button>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs md:text-sm font-bold text-ui-text group-hover:text-shopee transition-colors line-clamp-1">
                  {prod.nome}
                </h4>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-shopee font-black text-base">R$ {prod.preco}</span>
                  <span className="text-[10px] bg-slate-100 text-ui-muted px-2 py-0.5 rounded-md font-bold">{prod.vendas} vendidos</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
    </div>
  );
}