import { createContext, useEffect, useMemo, useState } from "react";

export const TemaContext = createContext(null);

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem("tema-parcial-react") || "claro";
  });

  useEffect(() => {
    localStorage.setItem("tema-parcial-react", tema);
    document.body.className = tema === "oscuro" ? "dark-theme" : "light-theme";
  }, [tema]);

  const toggleTema = () => {
    setTema((temaActual) =>
      temaActual === "claro" ? "oscuro" : "claro"
    );
  };

  const value = useMemo(
    () => ({
      tema,
      toggleTema
    }),
    [tema]
  );

  return (
    <TemaContext.Provider value={value}>
      {children}
    </TemaContext.Provider>
  );
}