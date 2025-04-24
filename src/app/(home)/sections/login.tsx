import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";



export default function Login() {
  const { loged, setLoged } = useAuth();
  const [email, setEmail] = useState("joses2@example.com");
  const [password, setPassword] = useState("12345678");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/login_client", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        throw new Error(`Error en la solicitud: ${res.statusText}`);
      }

      const data = await res.json();
      setLoged({ user: data.user, token: data.token });
      console.log("Inicio de sesión exitoso:", data);
    } catch (err) {
      setError((err as Error).message);
      console.error("Error al iniciar sesión:", err);
    }
  };

  // Guardar el pedido en sessionStorage
  // useEffect(() => {
  //   const savedSesion = sessionStorage.getItem("sesion");

  //   if (savedSesion) {
  //     const parsedSesion = JSON.parse(savedSesion);
  //     if (parsedSesion.user) {
  //       setLoged(parsedSesion.user);
  //     }
  //   }
  // }, []);


  const handleLogout = async () => {
    const confirmLogout = window.confirm("¿Estás seguro de que deseas cerrar sesión?");
    if (confirmLogout) {
      try {

        const res = await fetch("http://127.0.0.1:8000/api/logout_user", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${loged?.token}`,
          },
        });

        if (!res.ok) {
          throw new Error(`Error en la solicitud: ${res.statusText}`);
        }

        const data = await res.json();
        console.log(data);
        setLoged(null);
      } catch (err) {
        setError((err as Error).message);
        console.error("Error al iniciar sesión:", err);
      }
    }
  };

  return (
    <>
      {loged == null ? (
        <section className="pt-120 w-screen h-screen flex items-center justify-center">
          <h1 className="hidden">Pedidos</h1>
          <div className="mx-auto w-300 flex flex-col gap-15">
            <h2 className="text-30 text-center">Inicia sesión para continuar</h2>
            {error && <p className="text-red-500">{error}</p>}
            <Input
              type="email"
              placeholder="Email"
              className="h-45"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Password"
              className="h-45"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button className="h-45" onClick={handleLogin}>Iniciar sesión</Button>
          </div>
        </section>
      ) : (
        <Button className="h-45 absolute top-120 left-30" onClick={handleLogout}>Cerrar sesión</Button>
      )
      }
    </>
  );
};
