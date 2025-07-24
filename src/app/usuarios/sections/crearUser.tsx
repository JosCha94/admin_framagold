'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  setCrearUser?: React.Dispatch<React.SetStateAction<boolean>>;
  crearUser?: boolean;
  roles?: { id: number; rol: string }[];
}

interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}

export default function CrearUser({ setReload, setCrearUser, crearUser, roles }: Props) {
  const [form, setForm] = useState({
    name: "",
    lastname_p: "",
    lastname_m: "",
    email: "joses3@example.com",
    password: "",
    dni: "",

  });
  const [valid_dni, setValid_dni] = useState('');
  // const [condicion, setCondicion] = useState(false)
  const [selectRol, setSelectRol] = useState<string>("");
  const { setLoged } = useAuth();
  const router = useRouter();

  // RUC --- 20538247490
  const obtenerDatosDni = async () => {
    try {
      const res = await fetch("https://apiperu.dev/api/dni", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_API_PERU ?? ""}`,
        },
        body: JSON.stringify({ dni: valid_dni }),

      });

      const datos = await res.json();
      if (!res.ok) {
        console.error('Error del servidor:', datos);
        throw new Error(datos.message || res.statusText);
      }


      setForm({
        ...form,
        dni: valid_dni,
        name: datos.data.nombres,
        lastname_p: datos.data.apellido_paterno,
        lastname_m: datos.data.apellido_materno,
      });


    } catch (error) {
      console.error('Error:', error);
      Swal.fire('Error', 'Hubo un error al consultar el RUC', 'error');

    }
  }

  const crearCuenta = async () => {
    try {
      const body = {
        name: form.name,
        lastname_p: form.lastname_p,
        lastname_m: form.lastname_m,
        dni: form.dni,
        email: form.email,
        password: form.password,
        rol: selectRol,

      };
      const res = await fetch("http://localhost:8000/api/user/register", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      console.log('Respuesta del servidor:', data);
      if (!res.ok) {
        throw {
          status: res.status,
          message: data?.message || res.statusText,
          code: data?.code || undefined,
        }
      }


      Swal.fire({
        title: '¡Éxito!',
        text: data.message,
        icon: 'success',
        showConfirmButton: false,
        timer: 4000,
      });
      setReload?.(1)
      setCrearUser?.(false);
      setForm({
        name: "",
        lastname_p: "",
        lastname_m: "",
        dni: "",
        email: "",
        password: "",
      });
      setValid_dni('');
    } catch (error) {
      console.error('Error:', error);
      const err = error as CustomError;
      let mensaje = 'Ocurrió un error inesperado';
      if (err?.status === 401) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Sesión expirada. Inicie sesión para continuar.',
          confirmButtonText: 'Aceptar'
        }).then((result) => {
          if (result.isConfirmed) {
            setLoged(null);
            router.push('/');
          }
        });
        return;
      }

      if (err.message && err.message.toLowerCase().includes('email')) {
        mensaje = 'Ya existe un registro con ese email.';
      } else if (err.message && err.message.toLowerCase().includes('dni')) {
        mensaje = 'Este DNI ya está registrado, pongase en contacto con nosotros si es dueño de ese DNI.';
      } else if (err.message) {
        mensaje = err.message;
      }

      Swal.fire('Error', mensaje, 'error');
    }
  }

  return (
    <div className='flex flex-col'>
      {crearUser && (
        <section className='w-full h-screen flex justify-center items-center'>
          <form onSubmit={(event) => {
            event.preventDefault();
          }}>
            <div className={`mx-auto  ${form.dni ? 'md:w-800 w-full md:grid md:grid-cols-3 flex flex-col' : 'md:w-300 w-full flex flex-col'} gap-15`}>
              <h2 className="text-30 text-center md:col-span-3 col-span-1">Crear una cuenta</h2>

              {!form.dni && (
                <Input
                  type="text"
                  placeholder="Igrese su DNI"
                  className="h-45"
                  minLength={8}
                  maxLength={8}
                  value={valid_dni}
                  onChange={(e) => setValid_dni(e.target.value)}
                  required
                />
              )}
              {form.dni && (
                <>
                  <Input
                    type="text"
                    placeholder="Nombre"
                    className="h-45"
                    value={form.name}
                    disabled
                  />
                  <Input
                    type="text"
                    placeholder="Apellido Paterno"
                    className="h-45"
                    value={form.lastname_p}
                    disabled
                  />
                  <Input
                    type="text"
                    placeholder="Apellido Materno"
                    className="h-45"
                    value={form.lastname_m}
                    disabled
                  />
                  <Input
                    type="text"
                    placeholder="Dni"
                    className="h-45"
                    minLength={8}
                    maxLength={8}
                    value={form.dni}
                    disabled
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    className="h-45"
                    pattern="^[a-zA-Z0-9]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                  <Input
                    type="password"
                    placeholder="Password"
                    className="h-45"
                    minLength={8}
                    maxLength={20}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                  <Select onValueChange={(value) => setSelectRol(value)}
                    defaultValue={selectRol}>
                    <SelectTrigger className="w-180 h-30">
                      <SelectValue placeholder="Roles" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectGroup>
                        <SelectLabel>Roles</SelectLabel>
                        {roles?.map((item) => (
                          <SelectItem key={item.id} value={item.id.toString()} className="cursor-pointer">
                            {item.rol}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </>
              )}
              <div className="flex justify-center items-center md:col-span-3 col-span-1">
                <Button className="h-45 w-full" variant={'black'}
                  onClick={() => {
                    if (form.dni) {
                      const camposCompletos = Object.values(form).every(valor => valor.trim() !== "");
                      if (!selectRol) {
                        Swal.fire('Error', 'Por favor seleccione un rol', 'error');
                        return;
                      }
                      if (camposCompletos) crearCuenta();
                    } else {
                      if (valid_dni.trim() !== "") obtenerDatosDni();
                    }
                  }}>
                  {form.dni ? 'Crear Cuenta' : 'Validar DNI'}</Button>
              </div>
              <div className="flex justify-center items-center md:col-span-3 col-span-1">
                <Button variant={'azul'} className="mt-20" onClick={() => {
                  if (setCrearUser) setCrearUser(false);
                  setForm({
                    name: "",
                    lastname_p: "",
                    lastname_m: "",
                    dni: "",
                    email: "",
                    password: "",
                  });
                  setValid_dni('');
                }} >
                  <span className="text-xl">{'←'}</span>
                  Ver usuarios</Button>
              </div>
            </div>
          </form >
        </section>
      )}
      {!crearUser && (
        <Button
          variant="blue"
          size="boton"
          className='mt-20 w-280'
          onClick={() => setCrearUser?.(!crearUser)}
        >
          {crearUser ? 'Retornar' : 'Crear Usuario'}
        </Button>
      )}

    </div>
  )
}
