'use client'
import { useEffect, useState } from "react";
import ListarUsersRol from "./listarUsersRol";
import EditarUser from "./editarUser";
import CrearUser from "./crearUser";
import Swal from 'sweetalert2';
import { obtenerRoles } from '@/lib/apis';
import { useAuth } from "@/context/AuthContext";
import { useRouter } from 'next/navigation';

interface CustomError {
  status?: number;
  message?: string;
}
interface Role {
  id: number;
  rol: string;
}
export default function PageUsersRol() {
  const [activa, setActiva] = useState<{ id: number, nombre: string, estado: number, rol: string }>({ id: 0, nombre: "", estado: 0, rol: "" });
  const [reload, setReload] = useState(0);
  const [crearUser, setCrearUser] = useState(false);
  const [roles, setRoles] = useState<Role[]>([]);

  const { loged, setLoged } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const obtenerDatos = async () => {
      if (!loged?.roles?.some(role => role == 1)) {
        return;
      }
      try {
        const resultado = await obtenerRoles();
        setRoles(resultado || [])
      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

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
        Swal.fire('Error', 'Hubo un error al listar los usuarios', 'error');
      }
    };

    obtenerDatos();
  }, []);

  // console.log('Roles:', loged?.roles);
  if (!loged?.roles?.some(role => role == 1)) {
    return;
  }

  return (
    <section className="container w-full md:min-h-[80vh] bg-white2">
      <div className="w-full min-h-[80vh] grid md:grid-cols-2 grid-cols-1 gap-5">
        <div className="h-full md:p-20">
          <h2 className="md:pl-150 flex md:justify-start justify-center">{crearUser ? 'Crear Usuario' : 'Usuarios'}</h2>
          <div className="mt-20">
            <ListarUsersRol setActiva={setActiva} reload={reload} setReload={setReload} crearUser={crearUser} roles={roles} />
          </div>
        </div>
        <div className="h-full md:p-20">
          <EditarUser activa={activa} setActiva={setActiva} setReload={setReload} />
        </div>

        <div className="md:col-span-2 h-[20%] md:p-20">
          <CrearUser setReload={setReload} setCrearUser={setCrearUser} crearUser={crearUser} roles={roles} />
        </div>
      </div>
    </section >
  );
}
