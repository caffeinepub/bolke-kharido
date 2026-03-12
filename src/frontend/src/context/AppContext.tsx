import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type Lang = "hi" | "en";

interface AppContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (hi: string, en: string) => string;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = localStorage.getItem("bolke-lang");
    return stored === "hi" || stored === "en" ? stored : "hi";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("bolke-lang", l);
    document.documentElement.lang = l === "hi" ? "hi" : "en";
  };

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  const t = (hi: string, en: string) => (lang === "hi" ? hi : en);

  return (
    <AppContext.Provider value={{ lang, setLang, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
