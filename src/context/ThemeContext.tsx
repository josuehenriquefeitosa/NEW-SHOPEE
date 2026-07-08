/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useMemo, useCallback, type ReactNode } from 'react';

export interface Atmosphere {
  id: number;
  name: string;
  image: string;
  isDark: boolean;
  accent: string;
  queimaBg: string;
  textPrimary: string;
  headerIcons: string;
}

export const atmospheres: Atmosphere[] = [
  { id: 1, name: "Midnight Tech", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920", isDark: true, accent: "#ee4d2d", queimaBg: "#1a123f", textPrimary: "#ffffff", headerIcons: "#ffffff" },
  { id: 2, name: "Soft Beige", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1920", isDark: false, accent: "#ee4d2d", queimaBg: "#c6c6c6", textPrimary: "#1e293b", headerIcons: "#334155" },
  { id: 3, name: "Deep Interior", image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=1920", isDark: true, accent: "#f59e0b", queimaBg: "#171717", textPrimary: "#ffffff", headerIcons: "#ffffff" },
  { id: 4, name: "Modern White", image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1920", isDark: false, accent: "#3b82f6", queimaBg: "#c6c6c6", textPrimary: "#1e293b", headerIcons: "#1e293b" },
  { id: 5, name: "Dark Architecture", image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?q=80&w=1920", isDark: true, accent: "#3b82f6", queimaBg: "#111827", textPrimary: "#ffffff", headerIcons: "#ffffff" },
  { id: 6, name: "Light Industrial", image: "https://images.unsplash.com/photo-1481277542470-605612bd2d61?q=80&w=1920", isDark: false, accent: "#ee4d2d", queimaBg: "#c6c6c6", textPrimary: "#111827", headerIcons: "#111827" },
  { id: 7, name: "Abstract Night", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1920", isDark: true, accent: "#10b981", queimaBg: "#0a0a0a", textPrimary: "#ffffff", headerIcons: "#ffffff" },
  { id: 8, name: "Pure Minimal", image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=1920", isDark: false, accent: "#10b981", queimaBg: "#c6c6c6", textPrimary: "#000000", headerIcons: "#000000" }
];

interface ThemeContextType {
  theme: Atmosphere;
  toggleTheme: () => void;
  isHighContrast: boolean;
  toggleHighContrast: () => void;
  isLargeText: boolean;
  toggleLargeText: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkActive, setIsDarkActive] = useState(true);
  const [darkIndex, setDarkIndex] = useState(0);
  const [lightIndex, setLightIndex] = useState(0);

  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isLargeText, setIsLargeText] = useState(false);

  const darkThemes = useMemo(() => atmospheres.filter(t => t.isDark), []);
  const lightThemes = useMemo(() => atmospheres.filter(t => !t.isDark), []);

  // CORREÇÃO: Usamos o valor absoluto da variável de estado para driblar o Strict Mode
  const toggleTheme = useCallback(() => {
    if (isDarkActive) {
      // Se está escuro, avançamos a fila de escuros para o próximo uso
      setDarkIndex((darkIndex + 1) % darkThemes.length);
    } else {
      // Se está claro, avançamos a fila de claros para o próximo uso
      setLightIndex((lightIndex + 1) % lightThemes.length);
    }
    // Invertemos a chave geral independentemente
    setIsDarkActive(!isDarkActive);
  }, [isDarkActive, darkIndex, lightIndex, darkThemes.length, lightThemes.length]);

  const toggleHighContrast = useCallback(() => setIsHighContrast((prev) => !prev), []);
  const toggleLargeText = useCallback(() => setIsLargeText((prev) => !prev), []);

  const currentTheme = useMemo(() => {
    return isDarkActive ? darkThemes[darkIndex] : lightThemes[lightIndex];
  }, [isDarkActive, darkIndex, lightIndex, darkThemes, lightThemes]);

  const value = useMemo(() => ({
    theme: currentTheme,
    toggleTheme,
    isHighContrast,
    toggleHighContrast,
    isLargeText,
    toggleLargeText
  }), [currentTheme, toggleTheme, isHighContrast, toggleHighContrast, isLargeText, toggleLargeText]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};