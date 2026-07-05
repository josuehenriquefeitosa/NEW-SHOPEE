import { useTheme } from '../context/ThemeContext';

export default function PageHero({ children, title }: { children: React.ReactNode, title?: string }) {
  const { theme } = useTheme();

  return (
    <section 
      className="relative w-full bg-cover bg-center pt-32 pb-16 px-4 sm:px-6 lg:px-8 transition-all duration-1000"
      style={{ backgroundImage: `url('${theme.image}')` }}
    >
      {/* Scrim/Filtro dinâmico: mais escuro em temas claros para garantir leitura, ou leve em escuros */}
      <div className={`absolute inset-0 pointer-events-none backdrop-blur-[1px] ${theme.isDark ? 'bg-black/20' : 'bg-white/10'}`}></div>

      <div className="relative max-w-7xl mx-auto">
        {title && (
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 animate-page-in" style={{ color: theme.textPrimary }}>
            {title}
          </h1>
        )}
        {children}
      </div>
    </section>
  );
}