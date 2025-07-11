'use client'

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import User from "./user";

// Función para leer cookies
const getCookie = (name: string) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift();
  return null;
};

export default function Login() {
  const { loged, setLoged } = useAuth();
  const [email, setEmail] = useState("joses@example.com");
  const [password, setPassword] = useState("12345678");


  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/user/login", {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: data.message || res.statusText,
          confirmButtonText: 'Aceptar'
        });
        console.log("Error en la solicitud:", data);
        return
      }

      // console.log("Login exitoso:", data);
      // setLoged({
      //   user: data.user.name,
      //   email: data.user.email,
      //   roles: data.user.roles
      // });
      // Swal.fire({
      //   icon: 'success',
      //   title: 'Éxito',
      //   text: 'Login exitoso',
      //   showConfirmButton: false,
      //   timer: 2000
      // });
      const userCookie = getCookie('cookie_user');
      if (userCookie) {
        try {
          const userData = JSON.parse(decodeURIComponent(userCookie));
          setLoged({
            user: userData.user,
            email: userData.email,
            roles: userData.roles
          });
        } catch (parseError) {
          console.error("Error parsing cookie:", parseError);
          // Fallback: usar los datos de la respuesta
          setLoged({
            user: data.user.name,
            email: data.user.email,
            roles: data.user.roles
          });
        }
      } else {
        // Fallback: usar los datos de la respuesta
        setLoged({
          user: data.user.name,
          email: data.user.email,
          roles: data.user.roles
        });
      }

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: 'Login exitoso',
        showConfirmButton: false,
        timer: 2000
      });
    } catch (err) {
      console.error("Error:", err);
      Swal.fire('Error', 'Hubo un error al hacer login, verifica tu email y contraseña', 'error');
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

        const res = await fetch("http://localhost:8000/api/user/logout", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error(`Error en la solicitud: ${res.statusText}`);
        }

        const data = await res.json();
        console.log(data);
        setLoged(null);
        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: 'Sesión cerrada correctamente',
          showConfirmButton: false,
          timer: 2000
        });
      } catch (err) {
        Swal.fire('Error', 'Hubo un error al cerrar sesión', 'error');
        console.error("Error al iniciar sesión:", err);
      }
    }
  };

  return (
    <>
      <section className="w-fit h-fit ">
        {loged == null ? (

          <div className="mx-auto w-300 flex flex-col gap-15">
            <h1 className="text-30 text-center">Inicia sesión para continuar</h1>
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
            <Button className="h-45 w-full mt-15" variant={'black'} onClick={handleLogin}>Iniciar sesión</Button>
          </div>

        ) : (
          <>
            <User />
            <Button className="h-45 w-full mt-15" variant={'black'} onClick={handleLogout}>Cerrar sesión</Button>
          </>
        )
        }
      </section>
    </>
  );
};
