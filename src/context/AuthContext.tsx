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
    token: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luX3VzZXIiLCJpYXQiOjE3NDUwMzY2MjYsImV4cCI6MTc0NTA0MDIyNiwibmJmIjoxNzQ1MDM2NjI2LCJqdGkiOiJjaEplbFhTUU1YZU9YRDBhIiwic3ViIjoiMSIsInBydiI6IjIzYmQ1Yzg5NDlmNjAwYWRiMzllNzAxYzQwMDg3MmRiN2E1OTc2ZjcifQ.gMh1UPHcB7SH0wdah7mr7Ec5lpwLuF9qgBJ8XRl079k",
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