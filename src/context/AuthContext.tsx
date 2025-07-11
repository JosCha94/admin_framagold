'use client'
import React, { createContext, useContext, useEffect, useState } from "react";

interface User {
  user: string;
  email: string;
  roles: number[];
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

// Función para leer cookies
const getCookie = (name: string) => {
  if (typeof document === 'undefined') return null; // Para SSR
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift();
  return null;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loged, setLoged] = useState<User | null>(null);
  const [pedido, setPedido] = useState<Pedido[]>([]);

  // () => {
  //   // Intentar recuperar del sessionStorage
  //   const savedPedido = sessionStorage.getItem("pedido");
  //   return savedPedido ? JSON.parse(savedPedido) : [];
  // }
  // );

  useEffect(() => {
    const loadUserFromCookie = () => {
      try {
        // Leer la cookie del usuario
        const userCookie = getCookie('cookie_user');

        if (userCookie) {
          const userData = JSON.parse(decodeURIComponent(userCookie));
          setLoged({
            user: userData.user,
            email: userData.email,
            roles: userData.roles
          });
        } else {
          console.log('No se encontró cookie de usuario');
        }
      } catch (error) {
        console.error('Error al parsear cookie de usuario:', error);
      }
    };

    loadUserFromCookie();
  }, []);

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