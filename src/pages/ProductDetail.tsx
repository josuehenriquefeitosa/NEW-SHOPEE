import PageHero from '../components/PageHero';
import { useTheme } from '../context/ThemeContext';

export default function ProductDetail({ setView }: { setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void }) {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Imagem de Fundo Dinâmica */}
      <PageHero>
        <div 
          className={`backdrop-blur-xl rounded-[32px] p-6 md:p-8 shadow-2xl transition-all duration-500 border flex flex-col md:flex-row gap-8 ${
            theme.isDark ? 'bg-white/10 border-white/20 text-white' : 'bg-stone-900/40 border-black/10 text-white'
          }`}
        >
          {/* Imagem Premium do Produto */}
          <div className="w-full md:w-1/2 aspect-square bg-slate-900/20 border border-white/10 rounded-2xl flex items-center justify-center text-4xl font-light shadow-inner">
            ✕
          </div>

          {/* Dados de Compra */}
          <div className="flex flex-col justify-between py-2 space-y-4 md:w-1/2">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-full text-white">Lançamento 2026</span>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">Shopee Seavend Phone Pro</h1>
              <p className="text-xs opacity-70 text-white/90">O ápice do minimalismo técnico e performance refinada para o seu setup.</p>
            </div>

            <div className="space-y-1">
              <span className="text-xs opacity-60 text-white/80">Preço Exclusivo</span>
              <div className="text-3xl font-black" style={{ color: theme.accent }}>R$ 29,00</div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => setView('cart')}
                className="flex-grow py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-lg transform active:scale-95 transition-all hover:brightness-110"
                style={{ backgroundColor: theme.accent }}
              >
                ⚡ Adicionar ao Carrinho
              </button>
              <button 
                onClick={() => setView('home')}
                className="px-5 py-3.5 rounded-xl text-xs font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                Voltar
              </button>
            </div>
          </div>
        </div>
      </PageHero>

      {/* Detalhes Técnicos Inferiores */}
      <section className="transition-colors duration-1000 px-4 sm:px-6 lg:px-8 py-12 flex-grow" style={{ backgroundColor: theme.queimaBg }}>
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-8">
          <h3 className="font-black text-lg mb-4" style={{ color: theme.textPrimary }}>Especificações do Sistema</h3>
          <p className="text-xs opacity-60 leading-relaxed max-w-2xl" style={{ color: theme.textPrimary }}>
            Desenvolvido sob rígidos padrões de engenharia. Apresenta blindagem eletrostática avançada, isolamento acústico estrutural ativo e compatibilidade nativa com ecossistemas de alta fidelidade sonora e elétrica.
          </p>
        </div>
      </section>
    </div>
  );
}