import PageHero from '../components/PageHero';
import { useTheme } from '../context/ThemeContext'; // <--- Import correto recuperado

export default function Favorites({ setView }: { setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void }) {
  const { theme } = useTheme(); // <--- Linha crucial para ler as variáveis da atmosfera

  return (
    <div className="flex flex-col w-full min-h-screen">
      <PageHero>
        <div 
          className={`backdrop-blur-xl rounded-[32px] p-6 shadow-2xl transition-all duration-500 border ${
            theme.isDark ? 'bg-white/10 border-white/20 text-white' : 'bg-stone-900/40 border-black/10 text-white'
          }`}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-xl font-black tracking-tight text-white">Minhas Listas de Descobertas</h1>
              <p className="text-[11px] opacity-70 text-white/80">Seus portfólios e coleções de curadoria</p>
            </div>
            <button className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-2 rounded-xl text-white font-bold transition-all">
              + Criar Nova Lista
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-colors">
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-white">Setup Minimalist Living</h3>
                <p className="text-[10px] opacity-60 text-white/70">12 itens salvos</p>
              </div>
              <span className="text-lg">🏠</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-colors">
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-white">Tech Clean & Audio Pro</h3>
                <p className="text-[10px] opacity-60 text-white/70">5 itens salvos</p>
              </div>
              <span className="text-lg">🔌</span>
            </div>
          </div>
        </div>
      </PageHero>

      <section className="transition-colors duration-1000 px-4 sm:px-6 lg:px-8 py-10 flex-grow" style={{ backgroundColor: theme.queimaBg }}>
        <div className="max-w-7xl mx-auto text-center py-12">
          <button 
            onClick={() => setView('home')}
            className="text-xs font-bold px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            style={{ color: theme.textPrimary }}
          >
            ← Voltar para a vitrine
          </button>
        </div>
      </section>
    </div>
  );
}