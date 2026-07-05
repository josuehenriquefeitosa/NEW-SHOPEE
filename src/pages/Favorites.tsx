import { useState } from 'react';

interface FavoritesProps {
  setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void;
}

export default function Favorites({ setView }: FavoritesProps) {
  // Estado para controlar qual menu dropdown de lista está aberto
  const [activeMenu, setActiveMenu] = useState<number | null>(null);

  const listas = [
    { id: 1, nome: "Cozinha dos Sonhos", itensCount: 12 },
    { id: 2, nome: "Setup Gamer", itensCount: 5 }
  ];

  const recomendados = [
    { id: 1, nome: "Pharma da Blom", preco: "34,00" },
    { id: 2, nome: "Produta de SMY K21 M...", preco: "39,00" },
    { id: 3, nome: "Produgte a Autométic...", preco: "69,00" }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* CABEÇALHO DA PÁGINA DE LISTAS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-6 shadow-sm">
        <div>
          <h1 className="text-ui-text font-black text-2xl tracking-tight">Minhas Listas</h1>
          <p className="text-xs text-ui-muted font-medium mt-1">Organize e compartilhe seus produtos favoritos</p>
        </div>
        
        <button 
          onClick={() => alert('Abrindo modal para criar nova lista...')}
          className="bg-shopee hover:bg-shopee-dark text-white font-bold text-xs py-3 px-5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 self-start sm:self-center"
        >
          <span>+</span> Criar Nova Lista
        </button>
      </div>

      {/* GRADE DE LISTAS PERSONALIZADAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {listas.map((lista) => (
          <div 
            key={lista.id}
            className="bg-white border border-ui-stroke/40 rounded-2xl p-5 flex items-center justify-between shadow-sm relative group"
          >
            {/* Lado Esquerdo: Ícone de Pasta em Fio e Textos */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-slate-50 border border-ui-stroke rounded-xl flex items-center justify-center text-ui-muted/30 font-light text-2xl shadow-inner select-none">
                ✕
              </div>
              <div>
                <h3 className="text-ui-text font-bold text-base group-hover:text-shopee transition-colors">
                  {lista.nome}
                </h3>
                <p className="text-xs text-ui-muted font-medium mt-0.5">{lista.itensCount} produtos salvos</p>
              </div>
            </div>

            {/* Lado Direito: Ações e Dropdown Menu */}
            <div className="relative flex items-center gap-2">
              <button 
                onClick={() => alert(`Abrindo a lista: ${lista.nome}`)}
                className="bg-ui-base hover:bg-ui-stroke/40 text-ui-text font-bold text-xs py-2 px-4 rounded-xl transition-all border border-ui-stroke/50"
              >
                Gerenciar
              </button>
              
              {/* Botão de Três Pontinhos do Menu */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMenu(activeMenu === lista.id ? null : lista.id);
                }}
                className="p-2 hover:bg-ui-base rounded-xl text-ui-muted transition-colors font-bold text-sm"
              >
                ⋮
              </button>

              {/* MENU DROPDOWN (Conforme o Wireframe) */}
              {activeMenu === lista.id && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setActiveMenu(null)} />
                  <div className="absolute right-0 top-11 bg-white border border-ui-stroke rounded-xl shadow-xl py-2 w-40 z-20 animate-fadeIn text-xs">
                    <button onClick={() => { alert('Ação: Renomear'); setActiveMenu(null); }} className="w-full text-left px-4 py-2.5 text-ui-text hover:bg-ui-base font-medium transition-colors">Renomear</button>
                    <button onClick={() => { alert('Ação: Editar Itens'); setActiveMenu(null); }} className="w-full text-left px-4 py-2.5 text-ui-text hover:bg-ui-base font-medium transition-colors">Editar Itens</button>
                    <button onClick={() => { alert('Ação: Deletar'); setActiveMenu(null); }} className="w-full text-left px-4 py-2.5 text-red-500 hover:bg-red-50 font-semibold transition-colors">Deletar</button>
                    <hr className="border-ui-stroke/40 my-1" />
                    <button onClick={() => { alert('Link de compartilhamento copiado!'); setActiveMenu(null); }} className="w-full text-left px-4 py-2.5 text-shopee hover:bg-shopee/5 font-bold transition-colors">Compartilhar</button>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* SEÇÃO: RECOMENDADOS PARA VOCÊ */}
      <section className="space-y-4">
        <h2 className="text-ui-text font-bold text-base tracking-tight pl-1">Recomendados para você</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {recomendados.map((prod) => (
            <div 
              key={prod.id}
              onClick={() => setView('product')}
              className="bg-white/60 border border-ui-stroke/40 rounded-xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group"
            >
              <div className="w-full aspect-video bg-slate-50 border border-ui-stroke/60 rounded-lg flex items-center justify-center text-ui-muted/40 font-light text-xl mb-3 shadow-inner select-none">
                ✕
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-ui-text group-hover:text-shopee transition-colors line-clamp-1">
                  {prod.nome}
                </h4>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-shopee font-black text-xs">R$ {prod.preco}</span>
                  <span className="text-[10px] text-ui-muted font-medium">Ver Mais</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}