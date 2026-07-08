import { useTheme } from '../context/ThemeContext';
import { FaAdjust, FaTextHeight } from 'react-icons/fa';

export default function AccessibilityMenu() {
  const { isHighContrast, toggleHighContrast, isLargeText, toggleLargeText, theme } = useTheme();

  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2 p-2 bg-black/10 backdrop-blur-md rounded-r-xl border border-l-0 shadow-lg"
         style={{ borderColor: theme.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }}>
      
      {/* Botão de Contraste */}
      <button 
        onClick={toggleHighContrast}
        title="Alternar Alto Contraste"
        className={`p-3 rounded-lg transition-all ${
          isHighContrast ? 'bg-orange-500 text-white' : 'bg-white/20 hover:bg-white/40'
        }`}
        style={{ color: !isHighContrast ? theme.textPrimary : '#fff' }}
      >
        <FaAdjust className="w-6 h-6" />
      </button>

      {/* Botão de Tamanho da Fonte */}
      <button 
        onClick={toggleLargeText}
        title="Aumentar Tamanho da Fonte"
        className={`p-3 rounded-lg transition-all ${
          isLargeText ? 'bg-orange-500 text-white' : 'bg-white/20 hover:bg-white/40'
        }`}
        style={{ color: !isLargeText ? theme.textPrimary : '#fff' }}
      >
        <FaTextHeight className="w-5 h-5" />
      </button>
    </div>
  );
}