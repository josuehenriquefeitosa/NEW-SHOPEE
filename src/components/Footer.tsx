import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer 
      className="mt-auto border-t backdrop-blur-md transition-colors duration-500 relative z-10"
      style={{ 
        backgroundColor: theme.isDark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.5)',
        borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        color: theme.textPrimary 
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Grade de Links e Informações */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24">
          
          {/* Coluna 1: Atendimento */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">Atendimento ao Cliente</h3>
            <ul className="space-y-2 text-xs font-medium opacity-70">
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Central de Ajuda</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Como Comprar</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Métodos de Pagamento</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Garantia Shopee</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Devolução e Reembolso</a></li>
            </ul>
          </div>

          {/* Coluna 2: Sobre */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">Sobre a Shopee</h3>
            <ul className="space-y-2 text-xs font-medium opacity-70">
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Sobre Nós</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Políticas Shopee</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Política de Privacidade</a></li>
              {/* Novos links adicionados */}
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Trabalhe Conosco</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Seja um Afiliado</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all">Seja um Entregador</a></li>
            </ul>
          </div>

          {/* Coluna 3: Pagamentos (Efeito de Vidro) */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">Formas de Pagamento</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {[
                'PIX', 
                'Boleto', 
                'Visa', 
                'Mastercard', 
                'Elo', 
                'Hipercard', 
                'American Express', 
                'Diners Club', 
                'JCB', 
                'Discover'
              ].map((bandeira) => (
                <div 
                  key={bandeira} 
                  className={`px-2 py-1 rounded-md text-[10px] font-medium border backdrop-blur-sm cursor-default transition-all ${
                    theme.isDark 
                      ? 'bg-white/5 border-white/10 text-white/70' 
                      : 'bg-black/5 border-black/10 text-stone-700'
                  }`}
                >
                  {bandeira}
                </div>
              ))}
            </div>
          </div>

          {/* Coluna 4: Redes Sociais (Lista Completa) */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">Siga-nos</h3>
            <ul className="space-y-2 text-xs font-medium opacity-70">
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2">📸 Instagram</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2">📘 Facebook</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2">🎵 TikTok</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2">🐦 Twitter / X</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2">▶️ YouTube</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2">📌 Pinterest</a></li>
              <li><a href="#" className="hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2">💼 LinkedIn</a></li>
            </ul>
          </div>
        </div>

        {/* Coluna Visual: Mapa Interativo com Iframe */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">Unidade Logística</h3>
            <div className={`w-full h-80 rounded-2xl border overflow-hidden shadow-lg ${theme.isDark ? 'border-white/10' : 'border-black/10'}`}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.856550785089!2d-51.17646672458428!3d-29.75339677498426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951cbad83a99e71b%3A0x643196f7c75698b9!2sR.%20Bolzano%2C%20566%20-%20Asp%C3%B6ck%20do%20Brasil%2C%20Caxias%20do%20Sul%20-%20RS%2C%2095270-000!5e0!3m2!1spt-BR!2sbr!4v1715000000000!5m2!1spt-BR!2sbr"
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: theme.isDark ? 'invert(90%) hue-rotate(180deg)' : 'none' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Shopee Caxias"
              ></iframe>
            </div>
          </div>

        {/* Linha Divisória Inferior */}
        <div 
          className="mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between text-xs opacity-50"
          style={{ borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' }}
        >
          <p>© 2026 Shopee. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0 font-medium">
            <p>País e Região: Brasil</p>
          </div>
        </div>

      </div>
    </footer>
  );
}