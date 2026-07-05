import PageHero from '../components/PageHero';
import { useTheme } from '../context/ThemeContext';

export default function Cart({ setView }: { setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void }) {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col w-full min-h-screen">
      <PageHero>
        <div 
          className={`backdrop-blur-xl rounded-[32px] p-6 shadow-2xl transition-all duration-500 border ${
            theme.isDark ? 'bg-white/10 border-white/20 text-white' : 'bg-stone-900/40 border-black/10 text-white'
          }`}
        >
          <h1 className="text-xl font-black tracking-tight text-white mb-6">Carrinho de Compras</h1>

          <div className="space-y-4">
            {/* Item do Carrinho */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/10 border border-white/10 rounded-xl flex items-center justify-center text-sm font-light">✕</div>
                <div>
                  <h3 className="font-bold text-sm text-white">Shopee Seavend Phone Pro</h3>
                  <p className="text-[10px] opacity-50 text-white/70">Disponível em estoque</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                <span className="font-black text-sm text-white">R$ 29,00</span>
                <button className="text-xs text-red-400 hover:text-red-300 font-semibold transition-colors">Remover</button>
              </div>
            </div>
          </div>
        </div>
      </PageHero>

      {/* Bloco de Fechamento de Faturamento */}
      <section className="transition-colors duration-1000 px-4 sm:px-6 lg:px-8 py-10 flex-grow" style={{ backgroundColor: theme.queimaBg }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-end sm:items-center gap-4 border-t border-white/5 pt-6">
          
          {/* BOTÃO ADICIONADO: Agora setView é lido e o erro some */}
          <button 
            onClick={() => setView('home')}
            className="text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-3.5 rounded-xl transition-all"
            style={{ color: theme.textPrimary }}
          >
            ← Continuar Comprando
          </button>

          <div className="flex flex-col items-end gap-4 w-full sm:w-auto">
            <div className="text-right space-y-1">
              <span className="text-xs opacity-60" style={{ color: theme.textPrimary }}>Total do Pedido:</span>
              <div className="text-2xl font-black" style={{ color: theme.accent }}>R$ 29,00</div>
            </div>
            <button 
              onClick={() => alert('Pedido finalizado com sucesso!')}
              className="w-full sm:w-64 py-3.5 rounded-xl text-white font-black text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all hover:brightness-110"
              style={{ backgroundColor: theme.accent }}
            >
              Finalizar Compras
            </button>
          </div>

        </div>
      </section>
    </div>
  );
}