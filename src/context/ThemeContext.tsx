import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// Definição técnica de uma "Atmosfera"
interface Atmosphere {
  id: number;
  name: string;
  image: string;
  isDark: boolean;
  accent: string;       // Cor de destaque (ex: Laranja Shopee ou similar)
  queimaBg: string;     // Cor da seção inferior (Queima de Estoque)
  textPrimary: string;
  headerIcons: string;
}

const atmospheres: Atmosphere[] = [
  // --- TEMAS ESCUROS (Dark Mode) ---
  { id: 1, name: "Midnight Tech", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920", isDark: true, accent: "#ee4d2d", queimaBg: "#1a120f", textPrimary: "#ffffff", headerIcons: "#ffffff" },
  { id: 2, name: "Deep Interior", image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=1920", isDark: true, accent: "#f59e0b", queimaBg: "#171717", textPrimary: "#ffffff", headerIcons: "#ffffff" },
  { id: 3, name: "Cyber Purple", image: "https://images.unsplash.com/photo-1519750783826-e2420f4d687f?q=80&w=1920", isDark: true, accent: "#a855f7", queimaBg: "#0f0c1d", textPrimary: "#ffffff", headerIcons: "#ffffff" },
  { id: 4, name: "Dark Architecture", image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?q=80&w=1920", isDark: true, accent: "#3b82f6", queimaBg: "#111827", textPrimary: "#ffffff", headerIcons: "#ffffff" },
  { id: 5, name: "Abstract Night", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1920", isDark: true, accent: "#10b981", queimaBg: "#0a0a0a", textPrimary: "#ffffff", headerIcons: "#ffffff" },

  // --- TEMAS CLAROS (Light Mode) ---
  { id: 6, name: "Soft Beige", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1920", isDark: false, accent: "#ee4d2d", queimaBg: "#f8fafc", textPrimary: "#1e293b", headerIcons: "#334155" },
  { id: 7, name: "Clean Office", image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=1920", isDark: false, accent: "#0f172a", queimaBg: "#ffffff", textPrimary: "#0f172a", headerIcons: "#0f172a" },
  { id: 8, name: "Modern White", image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1920", isDark: false, accent: "#3b82f6", queimaBg: "#f1f5f9", textPrimary: "#1e293b", headerIcons: "#1e293b" },
  { id: 9, name: "Light Industrial", image: "https://images.unsplash.com/photo-1481277542470-605612bd2d61?q=80&w=1920", isDark: false, accent: "#ee4d2d", queimaBg: "#f3f4f6", textPrimary: "#111827", headerIcons: "#111827" },
  { id: 10, name: "Pure Minimal", image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=1920", isDark: false, accent: "#10b981", queimaBg: "#fafafa", textPrimary: "#000000", headerIcons: "#000000" },
];

const ThemeContext = createContext<any>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const theme = atmospheres[currentIdx];

  const nextTheme = () => setCurrentIdx((prev) => (prev + 1) % atmospheres.length);

  // Efeito para injetar variáveis CSS no :root para que o Tailwind e o CSS as usem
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

export const useTheme = () => useContext(ThemeContext);