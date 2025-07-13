import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { obtenerRoles } from "@/lib/apis";

interface Props {
  activa: { id: number; nombre: string; estado: number; rol: string };
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; estado: number; rol: string }>>;
  setReload?: React.Dispatch<React.SetStateAction<number>>;

}

interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}

interface Role {
  id: number;
  rol: string;
}

export default function EditarUser({ activa, setActiva, setReload }: Props) {

  interface UsrRol {
    user: number;
    rol: number;
  }

  const { setLoged } = useAuth();
  const router = useRouter();
  const [roles, setRoles] = useState<Role[]>([]);
  const [selectRol, setSelectRol] = useState<string>("");

  const handleGuardar = async (user: number) => {
    try {
      const response = await fetch('http://localhost:8000/api/usuarios/desactivar_user_admin', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Lanzas error como objeto tipado
        throw {
          status: response.status,
          message: data?.message || response.statusText,
          code: data?.code || undefined,
        } satisfies CustomError;
      }

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: data.message,
        timer: 3000,
        showConfirmButton: false,
      });

      setReload?.((prev) => prev + 1);

      setTimeout(() => {
        setActiva({ id: 0, nombre: "", estado: 0, rol: "" });
      }, 5000);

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

      if (err?.status === 403) {
        Swal.fire('Error', 'No tiene permisos para realizar esta acción.', 'error');
        return;
      }

      if (err?.code === '23000') {
        Swal.fire('Error', 'Ya existe una marca con ese nombre.', 'error');
        return;
      }

      Swal.fire('Error', 'Ocurrió un error inesperado', 'error');
    }
  };

  const addRol = async ({ user, rol }: UsrRol) => {
    try {
      const response = await fetch('http://localhost:8000/api/roles/asignar', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, rol }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Lanzas error como objeto tipado
        throw {
          status: response.status,
          message: data?.mensaje || response.statusText,
          code: data?.code || undefined,
        } satisfies CustomError;
      }

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: data.message,
        timer: 3000,
        showConfirmButton: false,
      });

      setReload?.((prev) => prev + 1);

      setTimeout(() => {
        setActiva({ id: 0, nombre: "", estado: 0, rol: "" });
      }, 5000);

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

      if (err?.status === 403) {
        Swal.fire('Error', 'No tiene permisos para realizar esta acción.', 'error');
        return;
      }


      Swal.fire('Error', err.message, 'error');
      return;



    }
  };

  useEffect(() => {
    const obtenerDatos = async () => {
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
        Swal.fire('Error', 'Hubo un error al listar las marcas', 'error');
      }
    };

    obtenerDatos();

  }, []);


  return (

    activa.id !== 0 ? (
      <>
        <h2 className="md:pl-150 flex md:justify-start justify-center">Editar Usuario</h2>
        <p className="text-20 font-normal my-15"><b>Usuario:</b> {activa.nombre}</p>
        <div className="grid grid-cols-3">
          <div>
            <Button
              variant="blue"
              size="boton"
              className="mt-20"
              onClick={() => {
                Swal.fire({
                  title: '¿Está seguro?',
                  text: 'Esta acción desactivará el usuario.',
                  icon: 'warning',
                  showCancelButton: true,
                  confirmButtonText: 'Sí, desactivar',
                  cancelButtonText: 'Cancelar'
                }).then((result) => {
                  if (result.isConfirmed) {
                    handleGuardar(activa.id);
                  }
                });
              }}
            >
              Desactivar usuario
            </Button>

          </div>
          <div>
            {!activa.rol.includes('2') && (
              <div className="">
                <p className="font-semibold text-20 pl-20 my-10">Asignaro Rol</p>
                <Select onValueChange={(value) => setSelectRol(value)}
                  defaultValue={selectRol}>
                  <SelectTrigger className="w-180 h-30">
                    <SelectValue placeholder="Roles" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectGroup>
                      <SelectLabel>Roles</SelectLabel>
                      {roles.map((item) => (
                        <SelectItem key={item.id} value={item.id.toString()} className="cursor-pointer">
                          {item.rol}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Button
                  variant="blue"
                  size="boton"
                  className="mt-10"
                  onClick={() => {
                    if (activa && selectRol) {
                      addRol({ user: activa.id, rol: parseInt(selectRol) });
                    }
                  }}
                  disabled={!selectRol}
                >
                  Asignar Rol
                </Button>
              </div>
            )}
          </div>
        </div>
        <Button
          variant="red"
          size="boton"
          className="mt-20 w-full"
          onClick={() => setActiva({ id: 0, nombre: "", estado: 0, rol: "" })}>
          Cancelar Edición
        </Button>
      </>
    ) : ('')

  )
}

