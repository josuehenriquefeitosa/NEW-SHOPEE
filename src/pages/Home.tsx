import { useState, useRef } from 'react';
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
    { id: 3, nome: "Premium Goods", desc: "Tendências do Mês", imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop" },
    { id: 4, nome: "Minimalist Living", desc: "Design & Conforto", imagem: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop" },
    { id: 5, nome: "Tech Clean", desc: "Performance & Estética", imagem: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400&auto=format&fit=crop" },
    { id: 6, nome: "Premium Goods", desc: "Tendências do Mês", imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop" }
  ]);

  // Gerador de 36 produtos (6 linhas de 6) para preencher a grade dinâmica
  const baseProdutos = [
    { nome: 'Shopee Seavend Phone Pro', preco: '29,00', vendas: '23' },
    { nome: 'Alktesa B11 B1 Wireless', preco: '39,90', vendas: '25' },
    { nome: 'Fones de Ouvido Bluetooth Max', preco: '59,90', vendas: '23' },
    { nome: 'Relógio Inteligente Sport', preco: '59,90', vendas: '36' },
    { nome: 'Teclado Mecânico Minimalist', preco: '39,90', vendas: '38' },
    { nome: 'Caixa de Som Portátil Sound', preco: '69,00', vendas: '23' }
  ];

  const produtosQueima = Array.from({ length: 36 }, (_, index) => ({
    id: index + 1,
    ...baseProdutos[index % 6]
  }));

  // Estado para controlar a expansão da grade
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleProducts = isExpanded ? produtosQueima : produtosQueima.slice(0, 12); // 12 itens = 2 linhas

  // Referências e Estados do Carrossel
  const carouselRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScrollEvent = () => {
    if (!carouselRef.current) return;
    const scrollPosition = carouselRef.current.scrollLeft;
    const itemWidth = 336; 
    const newIndex = Math.round(scrollPosition / itemWidth);
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  };

  const scrollTo = (index: number) => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({
        left: index * 336,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    if (carouselRef.current) {
      carouselRef.current.style.cursor = 'grabbing';
      carouselRef.current.style.scrollSnapType = 'none';
      startX.current = e.pageX - carouselRef.current.offsetLeft;
      scrollLeft.current = carouselRef.current.scrollLeft;
    }
  };

  const handleMouseLeaveOrUp = () => {
    isDragging.current = false;
    if (carouselRef.current) {
      carouselRef.current.style.cursor = 'grab';
      carouselRef.current.style.scrollSnapType = 'x mandatory';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    carouselRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <div className="flex flex-col w-full min-h-screen">

      <PageHero>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

          {/* CATEGORIAS */}
          <div
            className={`backdrop-blur-xl rounded-[32px] p-6 shadow-2xl transition-all duration-500 border ${theme.isDark
              ? 'bg-white/10 border-white/20 text-white'
              : 'bg-stone-900/40 border-black/10 text-white'
              }`}
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-bold text-xl tracking-tight">Categorias</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {categorias.map((cat) => (
                <div
                  key={cat.id}
                  className={`backdrop-blur-md rounded-2xl p-5 text-center cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-sm flex flex-col items-center justify-center gap-2 border ${theme.isDark ? 'bg-white/10 border-white/10' : 'bg-white/5 border-white/5'
                    }`}
                >
                  <div className="text-3xl filter drop-shadow-md select-none">{cat.icone}</div>
                  <div className="text-xs font-bold tracking-wide line-clamp-2 leading-tight text-white">{cat.nome}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CARROSSEL */}
          <div className={`backdrop-blur-xl rounded-[32px] shadow-2xl transition-all duration-500 border px-8 py-6 ${
              theme.isDark 
                ? 'bg-white/10 border-white/20 text-white' 
                : 'bg-stone-900/40 border-black/10 text-white'
            }`}>
            
            <div 
              ref={carouselRef}
              onScroll={handleScrollEvent}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeaveOrUp}
              onMouseUp={handleMouseLeaveOrUp}
              onMouseMove={handleMouseMove}
              className="flex gap-4 overflow-x-auto mb-6 snap-x snap-mandatory cursor-grab [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {listas.map((lista) => (
                <div 
                  key={lista.id}
                  onClick={() => setView('favorites')}
                  className={`snap-start shrink-0 w-[320px] backdrop-blur-xl border rounded-[28px] p-5 shadow-xl cursor-pointer transition-all duration-300 relative overflow-hidden h-[140px] flex justify-between items-end ${
                    theme.isDark 
                      ? 'bg-white/15 border-white/20 text-white' 
                      : 'bg-stone-900/45 border-black/20 text-white'
                  }`}
                >
                  <div className="space-y-1 z-10 max-w-[60%] select-none pointer-events-none">
                    <h3 className="font-black text-lg tracking-tight leading-tight text-white">{lista.nome}</h3>
                    <p className="text-xs font-medium line-clamp-1 text-white/80">{lista.desc}</p>
                  </div>
                  
                  <div className="w-24 h-24 rounded-2xl bg-cover bg-center border border-white/20 shadow-inner relative overflow-hidden bg-slate-200 flex-shrink-0 pointer-events-none" style={{ backgroundImage: `url('${lista.imagem}')` }}>
                    <div className="absolute inset-0 bg-black/5"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* INDICADORES (Bolinhas) */}
            <div className="flex justify-center items-center gap-2">
              {listas.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`h-2 rounded-full transition-all duration-500 ease-out ${
                    activeIndex === index 
                      ? 'w-6 bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]' 
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Ir para a lista ${index + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </PageHero>

      {/* SECTION 2: QUEIMA DE ESTOQUE */}
      <section className="transition-colors duration-1000 px-4 sm:px-6 lg:px-8 py-10 flex-grow" style={{ backgroundColor: theme.queimaBg }}>
        <div className="max-w-7xl mx-auto space-y-4">

          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h2 className="font-black text-xl tracking-tight" style={{ color: theme.textPrimary }}>Queima de Estoque</h2>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs font-bold transition-colors opacity-80 hover:opacity-100 active:scale-95" 
              style={{ color: theme.textPrimary }}
            >
              {isExpanded ? '< Ocultar' : 'Ver Todos >'}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {visibleProducts.map((prod) => (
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