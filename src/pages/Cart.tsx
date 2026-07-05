import { useState } from 'react';

interface CartProps {
  setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void;
}

export default function Cart({ setView }: CartProps) {
  // Estado para controlar as quantidades dos itens de forma reativa local
  const [itens, setItens] = useState([
    { id: 1, nome: "Alktesa 81181 10 100", preco: 559.90, quantidade: 1 },
    { id: 2, nome: "Produte my temperevees", preco: 559.90, quantidade: 1 },
    { id: 3, font: "Preces de Pliishon", preco: 159.90, quantidade: 1 },
    { id: 4, nome: "Confesce comparabilizes...", preco: 135.50, quantidade: 1 }
  ]);

  const alterarQuantidade = (id: number, delta: number) => {
    setItens(itens.map(item => {
      if (item.id === id) {
        const novaQtd = item.quantidade + delta;
        return { ...item, quantidade: novaQtd > 0 ? novaQtd : 1 };
      }
      return item;
    }));
  };

  // Cálculo dinâmico do resumo de valores baseado no seu protótipo
  const subtotal = itens.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
  const totalFormatado = subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">

      {/* COLUNA ESQUERDA: Itens do Carrinho e Ação em Lote (8 colunas) */}
      <div className="lg:col-span-8 space-y-6">

        {/* LISTA DE PRODUTOS */}
        <div className="bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-ui-text font-black text-lg tracking-tight mb-2">Produtos no carrinho</h2>

          <div className="divide-y divide-ui-stroke/30">
            {itens.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-4 first:pt-0 last:pb-0 gap-4">

                {/* Imagem + Textos */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-16 h-16 bg-white/80 border border-ui-stroke rounded-xl flex items-center justify-center text-ui-muted/30 font-light text-xl shadow-inner select-none flex-shrink-0">
                    ✕
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-ui-text line-clamp-1">{item.nome || item.font}</h4>
                    <p className="text-[11px] text-ui-muted/60 mt-0.5">Pre vende preea</p>
                    <button className="text-[11px] text-shopee font-bold hover:underline mt-1 block">Ver Similares</button>
                  </div>
                </div>

                {/* Controles de Quantidade, Preço e Mover */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-ui-stroke/20">
                  {/* Seletor de Qtd */}
                  <div className="flex items-center border border-ui-stroke rounded-xl bg-white/50 overflow-hidden text-xs font-bold">
                    <button onClick={() => alterarQuantidade(item.id, -1)} className="px-3 py-1.5 hover:bg-ui-stroke/20 transition-colors">-</button>
                    <span className="px-3 py-1.5 bg-white/40 border-x border-ui-stroke/40 min-w-[28px] text-center">{item.quantidade}</span>
                    <button onClick={() => alterarQuantidade(item.id, 1)} className="px-3 py-1.5 hover:bg-ui-stroke/20 transition-colors">+</button>
                  </div>

                  {/* Preço */}
                  <div className="text-right min-w-[90px]">
                    <span className="text-ui-text font-black text-sm block">R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>
                  </div>

                  {/* Botão Mover para Lista */}
                  <button
                    onClick={() => {
                      alert('Movido para a lista de favoritos!');
                      setView('favorites');
                    }}
                    className="text-xs font-semibold text-ui-muted hover:text-shopee transition-colors whitespace-nowrap"
                  >
                    Mover para Lista
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* COMPONENTES DE AÇÃO EM LOTE (Conforme seu design) */}
        <div className="bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/60 border border-ui-stroke rounded-xl flex items-center justify-center text-ui-muted/30 font-light text-lg shadow-inner select-none">
              ✕
            </div>
            <div>
              <h3 className="text-ui-text font-bold text-sm">Setup Gamer</h3>
              <p className="text-[11px] text-ui-muted/70">Adicionados via Lista (Ação em Lote)</p>
            </div>
          </div>
          <button
            onClick={() => alert('Ação em lote aplicada em todos os itens da lista')}
            className="w-full sm:w-auto bg-ui-base hover:bg-ui-stroke/40 text-ui-text font-bold text-xs py-2.5 px-4 rounded-xl transition-all border border-ui-stroke/50"
          >
            Mover para Lista
          </button>
        </div>

      </div>

      {/* COLUNA DIREITA: Resumo Financeiro e Cupons (4 colunas) */}
      <div className="lg:col-span-4 space-y-4">

        {/* CARD DE CUPOM */}
        <div className="bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-4 shadow-sm space-y-3">
          <h3 className="text-xs font-bold text-ui-text uppercase tracking-wide">Cupons & Descontos</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Aplicar Cupão de Desconto"
              className="flex-grow bg-white/70 border border-ui-stroke rounded-xl px-3 py-2 text-xs text-ui-text focus:outline-none focus:border-shopee transition-all"
            />
            <button className="text-xs font-bold text-shopee hover:underline px-1">Ver Similares</button>
          </div>
        </div>

        {/* RESUMO TOTAL */}
        <div className="bg-white border border-ui-stroke/30 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 className="text-ui-text font-bold text-sm border-b border-ui-stroke/20 pb-2">Resumo do pedido</h3>

          <div className="space-y-2 text-xs font-medium text-ui-muted">
            <div className="flex justify-between">
              <span>Total summario:</span>
              <span>R$ 59,90</span>
            </div>
            <div className="flex justify-between text-ui-text font-bold text-sm pt-2 border-t border-ui-stroke/20">
              <span>Total mara:</span>
              <span className="text-shopee text-base font-black">R$ {totalFormatado}</span>
            </div>
          </div>

          <button
            onClick={() => alert('Redirecionando para o ambiente seguro de pagamento...')}
            className="w-full bg-shopee hover:bg-shopee-dark text-white font-bold text-xs py-3.5 rounded-xl transition-all shadow-sm tracking-wide uppercase"
          >
            Continuar para o Pagamento
          </button>
        </div>

      </div>

    </div>
  );
}