interface ProductDetailProps {
  setView: (view: 'home' | 'product' | 'cart' | 'favorites') => void;
}

export default function ProductDetail({ setView }: ProductDetailProps) {
  // Dados simulados do produto selecionado com base nas suas imagens
  const produto = {
    nome: "Proteste de Ropamanielic Wireless Headphone",
    descricao: "Headphone Premium de alta fidelidade com isolamento acústico ativo e estrutura reforçada, ideal para monitoramento de áudio ou uso cotidiano prolongado.",
    preco: "69,90",
    especificacoes: [
      "Battery Life: 50-m hour",
      "Battery Me: 2.5 hous",
      "Drivers: comements of 3 drivers",
      "Drivers: Sanccommaorto",
      "Weight: 2.3eg"
    ],
    vendas: "234",
    avaliacao: "4.8"
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Botão de Voltar Simples e Elegante */}
      <button 
        onClick={() => setView('home')}
        className="text-xs font-semibold text-ui-muted hover:text-shopee flex items-center gap-1 transition-colors"
      >
        ← Voltar para a Queima de Estoque
      </button>

      {/* Grid Principal do Produto */}
      <div className="bg-glass-bg border border-glass-border backdrop-blur-md rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* COLUNA ESQUERDA: Bloco de Imagens (40% de espaço na Grid) */}
        <div className="md:col-span-5 flex gap-3">
          
          {/* Miniaturas Laterais de Suporte (Estilo Mercado Livre) */}
          <div className="flex flex-col gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="w-12 h-12 bg-white/60 border border-ui-stroke rounded-lg flex items-center justify-center text-xs text-ui-muted/40 font-light select-none shadow-sm"
              >
                ✕
              </div>
            ))}
          </div>

          {/* Imagem Principal em Destaque com o "X" */}
          <div className="flex-grow aspect-square bg-white/80 border border-ui-stroke rounded-2xl flex items-center justify-center text-ui-muted/30 font-light text-5xl shadow-inner relative select-none">
            ✕
            <span className="absolute bottom-3 right-3 text-[10px] text-ui-muted/40 font-mono">[futura_imagem.png]</span>
          </div>

        </div>

        {/* COLUNA DIREITA: Detalhes Técnicos e CTAs (70% de espaço na Grid) */}
        <div className="md:col-span-7 flex flex-col justify-between space-y-6">
          
          {/* Bloco de Cabeçalho do Produto */}
          <div className="space-y-2">
            <span className="text-[11px] text-ui-muted/70 font-semibold uppercase tracking-wider block">
              Novo | {produto.vendas} vendidos
            </span>
            <h1 className="text-ui-text font-bold text-xl md:text-2xl tracking-tight leading-tight">
              {produto.nome}
            </h1>
            <p className="text-xs text-ui-muted/80 leading-relaxed max-w-xl">
              {produto.descricao}
            </p>
          </div>

          {/* Divisor Interno */}
          <hr className="border-ui-stroke/40" />

          {/* Especificações Técnicas em Lista */}
          <div className="bg-white/40 border border-white/60 rounded-xl p-4 space-y-2">
            <h3 className="text-xs font-bold text-ui-text uppercase tracking-wide">Especificações Técnicas:</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-ui-muted font-medium list-disc pl-4">
              {produto.especificacoes.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>

          {/* Bloco de Preço e Botões de Ação */}
          <div className="bg-white/60 border border-ui-stroke/20 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <span className="text-xs text-ui-muted font-medium block">Preço à vista:</span>
              <span className="text-shopee font-black text-3xl tracking-tight">R$ {produto.preco}</span>
            </div>

            {/* Ações de Compra */}
            <div className="flex gap-2 w-full sm:w-auto">
              <button 
                onClick={() => {
                  alert('Adicionado ao carrinho com sucesso!');
                  setView('cart');
                }}
                className="flex-1 sm:flex-initial border border-shopee text-shopee hover:bg-shopee/5 font-bold text-xs py-3 px-5 rounded-xl transition-all shadow-sm"
              >
                Adicionar ao Carrinho
              </button>
              <button 
                onClick={() => alert('Redirecionando para o fluxo de checkout...')}
                className="flex-1 sm:flex-initial bg-shopee hover:bg-shopee-dark text-white font-bold text-xs py-3 px-6 rounded-xl transition-all shadow-sm"
              >
                Comprar Agora
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}