import { useTheme } from '../context/ThemeContext';
import { 
  FaInstagram, FaFacebook, FaTiktok, FaXTwitter, FaYoutube, FaPinterest, FaLinkedin,
  FaPix, FaBarcode, FaCcVisa, FaCcMastercard, FaCreditCard, FaCcAmex, FaCcDinersClub, FaCcJcb, FaCcDiscover
} from 'react-icons/fa6';

export default function Footer() {
  // 1. Importando as variáveis de acessibilidade do contexto
  const { theme, isHighContrast, isLargeText } = useTheme();

  const paymentMethods = [
    { name: 'PIX', icon: FaPix },
    { name: 'Boleto', icon: FaBarcode },
    { name: 'Visa', icon: FaCcVisa },
    { name: 'Mastercard', icon: FaCcMastercard },
    { name: 'Elo', icon: FaCreditCard },
    { name: 'Hipercard', icon: FaCreditCard },
    { name: 'Amex', icon: FaCcAmex },
    { name: 'Diners', icon: FaCcDinersClub },
    { name: 'JCB', icon: FaCcJcb },
    { name: 'Discover', icon: FaCcDiscover }
  ];

  // Variáveis auxiliares para classes dinâmicas baseadas no estado
  const textSize = isLargeText ? 'text-sm' : 'text-xs';
  const headingSize = isLargeText ? 'text-base' : 'text-sm';
  const iconSize = isLargeText ? 'w-5 h-5' : 'w-4 h-4';
  const contrastClass = isHighContrast ? 'opacity-100 font-bold' : 'opacity-70';
  const focusClass = 'focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:outline-none rounded-sm block';

  return (
    <footer 
      className="mt-auto border-t backdrop-blur-md transition-colors duration-500 relative z-10"
      style={{ 
        backgroundColor: theme.isDark ? '#000000' : '#ffffff',
        borderColor: theme.isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        color: theme.textPrimary 
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          
          {/* Coluna 1: Atendimento */}
          <div className="space-y-4">
            <h3 className={`font-bold uppercase tracking-wider ${headingSize}`}>Atendimento ao Cliente</h3>
            <ul className={`space-y-2 font-medium transition-all ${textSize} ${contrastClass}`}>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Central de Ajuda</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Como Comprar</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Métodos de Pagamento</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Garantia Shopee</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Devolução e Reembolso</a></li>
            </ul>
          </div>

          {/* Coluna 2: Sobre */}
          <div className="space-y-4">
            <h3 className={`font-bold uppercase tracking-wider ${headingSize}`}>Sobre a Shopee</h3>
            <ul className={`space-y-2 font-medium transition-all ${textSize} ${contrastClass}`}>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Sobre Nós</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Políticas Shopee</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Política de Privacidade</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Trabalhe Conosco</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Seja um Afiliado</a></li>
              <li><a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all ${focusClass}`}>Seja um Entregador</a></li>
            </ul>
          </div>

          {/* Coluna 3: Pagamentos */}
          <div className="space-y-4">
            <h3 className={`font-bold uppercase tracking-wider ${headingSize}`}>Formas de Pagamento</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {paymentMethods.map((method) => (
                <div 
                  key={method.name} 
                  className={`px-2 py-1.5 flex items-center gap-2 rounded-md font-medium border backdrop-blur-sm cursor-default transition-all ${isLargeText ? 'text-xs' : 'text-[10px]'} ${
                    theme.isDark 
                      ? 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white' 
                      : 'bg-black/5 border-black/10 text-stone-700 hover:bg-black/10 hover:text-black'
                  } ${isHighContrast ? 'opacity-100 font-bold border-opacity-50' : ''}`}
                >
                  <method.icon className={`${iconSize} text-orange-500/80`} />
                  <span className="truncate">{method.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coluna 4: Redes Sociais */}
          <div className="space-y-6">
            <h3 className={`font-bold uppercase tracking-wider ${headingSize}`}>Siga-nos</h3>
            <ul className={`space-y-3 font-medium transition-all ${textSize} ${contrastClass}`}>
              <li>
                <a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2 ${focusClass}`}>
                  <FaInstagram className={iconSize} /> Instagram
                </a>
              </li>
              <li>
                <a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2 ${focusClass}`}>
                  <FaFacebook className={iconSize} /> Facebook
                </a>
              </li>
              <li>
                <a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2 ${focusClass}`}>
                  <FaTiktok className={iconSize} /> TikTok
                </a>
              </li>
              <li>
                <a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2 ${focusClass}`}>
                  <FaXTwitter className={iconSize} /> Twitter / X
                </a>
              </li>
              <li>
                <a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2 ${focusClass}`}>
                  <FaYoutube className={iconSize} /> YouTube
                </a>
              </li>
              <li>
                <a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2 ${focusClass}`}>
                  <FaPinterest className={iconSize} /> Pinterest
                </a>
              </li>
              <li>
                <a href="#" className={`hover:opacity-100 hover:text-orange-500 transition-all flex items-center gap-2 ${focusClass}`}>
                  <FaLinkedin className={iconSize} /> LinkedIn
                </a>
              </li>
            </ul>
          </div>

        </div> 

        {/* Mapa Logístico */}
        <div className="space-y-4">
          <h3 className={`font-bold uppercase tracking-wider ${headingSize}`}>Unidade Logística</h3>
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

        {/* Rodapé Base (Copyright) */}
        <div 
          className={`pt-8 border-t flex flex-col md:flex-row items-center justify-between transition-all ${textSize} ${isHighContrast ? 'opacity-100 font-bold' : 'opacity-50'}`}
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