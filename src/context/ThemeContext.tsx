import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { atmospheres, type Atmosphere } from '../config/atmospheres';

interface ThemeContextType {
  theme: Atmosphere;
  nextTheme: () => void;
  atmospheres: Atmosphere[];
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const theme = atmospheres[currentIdx];

  const nextTheme = () => setCurrentIdx((prev) => (prev + 1) % atmospheres.length);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent-color', theme.accent);
    root.style.setProperty('--queima-bg', theme.queimaBg);
    root.style.setProperty('--text-primary', theme.textPrimary);
    root.style.setProperty('--header-icons', theme.headerIcons);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, nextTheme, atmospheres }}>
      {children}
    </ThemeContext.Provider>
  );
}

// O comentário abaixo é a exceção oficial necessária no Vite para exportar Contextos e Hooks juntos
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
};