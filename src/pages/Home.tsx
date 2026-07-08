import { useState, useRef } from 'react';
import PageHero from '../components/PageHero';
import { useTheme } from '../context/ThemeContext';
// Importando os novos ícones para as categorias
import { Heart, Armchair, Cpu, Utensils, Camera, Bike } from 'lucide-react';

export default function Home({ setView }: { setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void }) {
  const { theme, isLargeText, isHighContrast } = useTheme();

  // Array de categorias atualizado com componentes Lucide
  const categorias = [
    { id: 1, nome: 'Estilo de Vida e Decor', icon: Armchair },
    { id: 2, nome: 'Eletrônicos Avançados', icon: Cpu },
    { id: 3, nome: 'Gastronomia & Utensílios', icon: Utensils },
    { id: 4, nome: 'Fotografia & Imagem', icon: Camera },
    { id: 5, nome: 'Esporte e Lazer', icon: Bike }
  ];

  const [listas] = useState([
    { id: 1, nome: "Minimalist Living", desc: "Design & Conforto", imagem: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop" },
    { id: 2, nome: "Tech Clean", desc: "Performance & Estética", imagem: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400&auto=format&fit=crop" },
    { id: 3, nome: "Premium Goods", desc: "Tendências do Mês", imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop" },
    { id: 4, nome: "Minimalist Living", desc: "Design & Conforto", imagem: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop" },
    { id: 5, nome: "Tech Clean", desc: "Performance & Estética", imagem: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400&auto=format&fit=crop" },
    { id: 6, nome: "Premium Goods", desc: "Tendências do Mês", imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop" }
  ]);

  const baseProdutos = [
    { nome: 'Shopee Seavend Phone Pro', preco: '29,00', vendas: '23', imagem: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400' },
    { nome: 'Alktesa B11 B1 Wireless', preco: '39,90', vendas: '25', imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400' },
    { nome: 'Fones de Ouvido Bluetooth Max', preco: '59,90', vendas: '23', imagem: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400' },
    { nome: 'Relógio Inteligente Sport', preco: '59,90', vendas: '36', imagem: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400' },
    { nome: 'Teclado Mecânico Minimalist', preco: '39,90', vendas: '38', imagem: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=400' },
    {
  nome: 'Caixa de Som Bluetooth',
  preco: '69,00',
  vendas: '23',
  imagem: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80'
}
  ];

  const produtosQueima = Array.from({ length: 36 }, (_, index) => ({
    id: index + 1,
    ...baseProdutos[index % 6]
  }));

  const [isExpanded, setIsExpanded] = useState(false);
  const visibleProducts = isExpanded ? produtosQueima : produtosQueima.slice(0, 12);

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
              <h2 className={`font-bold tracking-tight ${isLargeText ? 'text-2xl' : 'text-xl'}`}>Categorias</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {categorias.map((cat) => (
                <button
                  key={cat.id}
                  className={`w-full backdrop-blur-md rounded-2xl p-5 text-center cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-sm flex flex-col items-center justify-center gap-3 border focus-visible:ring-2 focus-visible:ring-orange-500 outline-none group ${theme.isDark ? 'bg-white/10 border-white/10 hover:bg-white/15' : 'bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                >
                  <div className={`filter drop-shadow-md select-none transition-transform duration-300 group-hover:-translate-y-1 ${isHighContrast ? 'text-orange-400' : 'text-white'
                    }`}>
                    <cat.icon
                      className={isLargeText ? 'w-10 h-10' : 'w-8 h-8'}
                      strokeWidth={isHighContrast ? 2.5 : 1.5}
                    />
                  </div>
                  <div className={`font-bold tracking-wide line-clamp-2 leading-tight text-white ${isLargeText ? 'text-sm' : 'text-xs'}`}>
                    {cat.nome}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* CARROSSEL */}
          <div className={`backdrop-blur-xl rounded-[32px] shadow-2xl transition-all duration-500 border px-8 py-6 ${theme.isDark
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
                  className={`snap-start shrink-0 w-[320px] backdrop-blur-xl border rounded-[28px] p-5 shadow-xl cursor-pointer transition-all duration-300 relative overflow-hidden h-[140px] flex justify-between items-end focus-visible:ring-2 focus-visible:ring-orange-500 outline-none ${theme.isDark
                      ? 'bg-white/15 border-white/20 text-white'
                      : 'bg-stone-900/45 border-black/20 text-white'
                    }`}
                  tabIndex={0}
                >
                  <div className="space-y-1 z-10 max-w-[60%] select-none pointer-events-none">
                    <h3 className={`font-black tracking-tight leading-tight text-white ${isLargeText ? 'text-xl' : 'text-lg'}`}>{lista.nome}</h3>
                    <p className={`font-medium line-clamp-1 text-white/80 ${isLargeText ? 'text-sm' : 'text-xs'}`}>{lista.desc}</p>
                  </div>

                  <div className="w-24 h-24 rounded-2xl border border-white/20 shadow-inner relative overflow-hidden bg-slate-200 flex-shrink-0 pointer-events-none">
                    <img
                      src={lista.imagem}
                      alt={lista.nome}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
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
                  className={`h-2 rounded-full transition-all duration-500 ease-out focus-visible:ring-2 focus-visible:ring-orange-500 outline-none ${activeIndex === index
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
            <h2 className={`font-black tracking-tight ${isLargeText ? 'text-2xl' : 'text-xl'}`} style={{ color: theme.textPrimary }}>Queima de Estoque</h2>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`font-bold transition-colors active:scale-95 focus-visible:ring-2 focus-visible:ring-orange-500 outline-none rounded-md px-2 py-1 ${isLargeText ? 'text-sm' : 'text-xs'} ${isHighContrast ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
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
      className="w-full text-left border rounded-2xl p-3 flex flex-col justify-between shadow-md hover:shadow-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden"
      style={{ 
        backgroundColor: theme.isDark ? '#241a17' : '#ffffff', 
        borderColor: theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' 
      }}
    >
      {/* Container da Imagem */}
      <div className="w-full aspect-square border rounded-xl overflow-hidden relative mb-3 bg-white">
        <img 
          src={prod.imagem} 
          alt={prod.nome} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Botão de Favoritar - Transformado em button real para acessibilidade */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            alert('Adicionado aos Favoritos!');
          }}
          className="absolute top-2 right-2 bg-black/20 hover:bg-orange-500 backdrop-blur-sm text-white p-2 rounded-full shadow-md transition-all active:scale-95 z-10 focus:ring-2 focus:ring-white outline-none"
          aria-label="Adicionar aos favoritos"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Info do Produto */}
      <div className="space-y-1">
        <h4 
          className={`font-bold line-clamp-1 transition-colors ${isLargeText ? 'text-sm' : 'text-xs'}`} 
          style={{ color: theme.textPrimary }}
        >
          {prod.nome}
        </h4>
        <div className="flex flex-col pt-1">
          <span className={`font-black ${isLargeText ? 'text-base' : 'text-sm'}`} style={{ color: theme.accent }}>
            R$ {prod.preco}
          </span>
          <span className={`${isLargeText ? 'text-xs' : 'text-[9px]'} opacity-70`} style={{ color: theme.textPrimary }}>
            {prod.vendas} vendidos
          </span>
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