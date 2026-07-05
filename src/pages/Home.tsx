import { useState } from 'react';
import PageHero from '../components/PageHero';
import { useTheme } from '../context/ThemeContext';

export default function Home({ setView }: { setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void }) {
  const { theme } = useTheme();

  const categorias = [
    { id: 1, nome: 'Estilo de Vida e Decor', icone: '🏠' },
    { id: 2, nome: 'Eletrônicos Avançados', icone: '🔌' },
    { id: 3, nome: 'Gastronomia & Utensílios', icone: '🍳' },
    { id: 4, nome: 'Fotografia & Imagem', icone: '📷' },
    { id: 5, nome: 'Esporte e Lazer', icone: '🚲' }
  ];

  const [listas] = useState([
    { id: 1, nome: "Minimalist Living", desc: "Design & Conforto", imagem: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop" },
    { id: 2, nome: "Tech Clean", desc: "Performance & Estética", imagem: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400&auto=format&fit=crop" },
    { id: 3, nome: "Premium Goods", desc: "Tendências do Mês", imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop" }
  ]);

  const produtosQueima = [
    { id: 1, nome: 'Shopee Seavend Phone Pro', preco: '29,00', vendas: '23' },
    { id: 2, nome: 'Alktesa B11 B1 Wireless', preco: '39,90', vendas: '25' },
    { id: 3, nome: 'Fones de Ouvido Bluetooth Max', preco: '59,90', vendas: '23' },
    { id: 4, nome: 'Relógio Inteligente Sport', preco: '59,90', vendas: '36' },
    { id: 5, nome: 'Teclado Mecânico Minimalist', preco: '39,90', vendas: '38' },
    { id: 6, nome: 'Caixa de Som Portátil Sound', preco: '69,00', vendas: '23' }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen">
      
      {/* SECTION 1: HERO CONTAINER COM ELEMENTOS DE VIDRO INTELIGENTES */}
      <PageHero>
        <div className="space-y-6">
          
          {/* CATEGORIAS: Fica escuro se o fundo for claro */}
          <div 
            className={`backdrop-blur-xl rounded-[32px] p-6 shadow-2xl transition-all duration-500 border ${
              theme.isDark 
                ? 'bg-white/10 border-white/20 text-white' 
                : 'bg-stone-900/40 border-black/10 text-white'
            }`}
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-bold text-xl tracking-tight">Categorias</h2>
              <div className="flex items-center gap-4 text-sm font-bold opacity-90">
                <span className="cursor-pointer hover:opacity-100">A/a</span>
                <span className="cursor-pointer hover:opacity-100">H/C</span>
                <span className="cursor-pointer hover:opacity-100 text-base">🌐</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {categorias.map((cat) => (
                <div 
                  key={cat.id} 
                  className={`backdrop-blur-md rounded-2xl p-5 text-center cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-sm flex flex-col items-center justify-center gap-2 border ${
                    theme.isDark ? 'bg-white/10 border-white/10' : 'bg-white/5 border-white/5'
                  }`}
                >
                  <div className="text-3xl filter drop-shadow-md select-none">{cat.icone}</div>
                  <div className="text-xs font-bold tracking-wide line-clamp-2 leading-tight text-white">{cat.nome}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CARROSSEL: Listas de Favoritos com Vidro Inteligente */}
          <div className="relative group px-1">
            <button className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-white/20 backdrop-blur-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-sm transition-all opacity-80 hover:opacity-100 select-none">
              &lt;
            </button>

            <button className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-white/20 backdrop-blur-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-sm transition-all opacity-80 hover:opacity-100 select-none">
              &gt;
            </button>

            <div className="flex gap-4 overflow-x-auto pb-4 pt-1 scrollbar-none snap-x">
              {listas.map((lista) => (
                <div 
                  key={lista.id}
                  onClick={() => setView('favorites')}
                  className={`snap-start shrink-0 w-[320px] backdrop-blur-xl border rounded-[28px] p-5 shadow-xl cursor-pointer transition-all duration-300 relative overflow-hidden h-[160px] flex justify-between items-end ${
                    theme.isDark 
                      ? 'bg-white/15 border-white/20 text-white' 
                      : 'bg-stone-900/45 border-black/20 text-white'
                  }`}
                >
                  <div className="space-y-1 z-10 max-w-[60%]">
                    <h3 className="font-black text-lg tracking-tight leading-tight text-white">{lista.nome}</h3>
                    <p className="text-xs font-medium line-clamp-1 text-white/80">{lista.desc}</p>
                  </div>
                  
                  <div className="w-24 h-24 rounded-2xl bg-cover bg-center border border-white/20 shadow-inner relative overflow-hidden bg-slate-200 flex-shrink-0" style={{ backgroundImage: `url('${lista.imagem}')` }}>
                    <div className="absolute inset-0 bg-black/5"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </PageHero>

      {/* SECTION 2: QUEIMA DE ESTOQUE (Fundo escuro sólido dinâmico) */}
      <section className="transition-colors duration-1000 px-4 sm:px-6 lg:px-8 py-10 flex-grow" style={{ backgroundColor: theme.queimaBg }}>
        <div className="max-w-7xl mx-auto space-y-4">
          
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h2 className="font-black text-xl tracking-tight" style={{ color: theme.textPrimary }}>Queima de Estoque</h2>
            <button className="text-xs font-bold transition-colors opacity-80 hover:opacity-100" style={{ color: theme.textPrimary }}>Ver Todos &gt;</button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {produtosQueima.map((prod) => (
              <div 
                key={prod.id}
                onClick={() => setView('product')}
                className="border rounded-2xl p-3 flex flex-col justify-between shadow-md hover:shadow-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden"
                style={{ backgroundColor: theme.isDark ? '#241a17' : '#ffffff', borderColor: theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
              >
                <div className="w-full aspect-square border rounded-xl flex items-center justify-center font-light text-2xl mb-3 shadow-inner relative select-none" style={{ backgroundColor: theme.isDark ? '#1a120f' : '#f8fafc', borderColor: theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', color: theme.isDark ? '#444' : '#cbd5e1' }}>
                  ✕
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      alert('Adicionado aos Favoritos!');
                    }}
                    className="absolute top-2 right-2 bg-black/40 hover:bg-shopee text-white/80 p-1.5 rounded-full shadow-md transition-all active:scale-95"
                  >
                    ❤️
                  </button>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-bold line-clamp-1 transition-colors" style={{ color: theme.isDark ? '#e7e5e4' : '#1e293b' }}>
                    {prod.nome}
                  </h4>
                  <p className="text-[10px] opacity-60" style={{ color: theme.textPrimary }}>Disponível em estoque</p>
                  <div className="flex flex-col pt-1">
                    <span className="font-black text-sm" style={{ color: theme.accent }}>R$ {prod.preco}</span>
                    <span className="text-[9px] opacity-50 mt-0.5" style={{ color: theme.textPrimary }}>{prod.vendas} vendidos</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      
    </div>
  );
}