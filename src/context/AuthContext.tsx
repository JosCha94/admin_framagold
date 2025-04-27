'use client'
import React, { createContext, useContext, useState } from "react";

interface User {
  user: string;
  token: string;
}

interface Pedido {
  id: number;
  cantidad: number;
  subtotal: number;
}

interface AuthContextProps {
  loged: User | null;
  setLoged: React.Dispatch<React.SetStateAction<User | null>>;
  pedido: Pedido[];
  setPedido: React.Dispatch<React.SetStateAction<Pedido[]>>;

}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loged, setLoged] = useState<User | null>({
    user: "User",
    token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luX3VzZXIiLCJpYXQiOjE3NDU3MjYzMjMsImV4cCI6MTc0NTcyOTkyMywibmJmIjoxNzQ1NzI2MzIzLCJqdGkiOiJTMDRUS2dzVGd5UnIxRDE2Iiwic3ViIjoiMSIsInBydiI6IjIzYmQ1Yzg5NDlmNjAwYWRiMzllNzAxYzQwMDg3MmRiN2E1OTc2ZjcifQ.hLEqkwxd4aJAEF1M_5EW0Hw0LQniQXZg7J-7GNax-18",
  });
  const [pedido, setPedido] = useState<Pedido[]>([]);
  // () => {
  //   // Intentar recuperar del sessionStorage
  //   const savedPedido = sessionStorage.getItem("pedido");
  //   return savedPedido ? JSON.parse(savedPedido) : [];
  // }
  // );


  return (
    <AuthContext.Provider value={{ loged, setLoged, pedido, setPedido }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};