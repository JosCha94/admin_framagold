'use client'
import { useEffect, useState } from 'react'
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";
import { Button } from '@/components/ui/button';
import { obtenerRoles } from '@/lib/apis';

interface Props {
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; estado: number; }>>;
  reload?: number;
  setReload: React.Dispatch<React.SetStateAction<number>>;
}

interface CustomError {
  status?: number;
  message?: string;
}
interface Role {
  id: number;
  rol: string;
}
export default function ListarUsersRol({ setActiva, reload, setReload }: Props) {
  interface Item {
    id: number;
    name: string;
    last_name_p: string;
    last_name_m: string;
    estado: number;
    roles: string
  }

  const { setLoged } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<Item[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/roles/ver_users_rol", {
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const jsonData = await response.json();

        if (!response.ok) {
          throw {
            status: response.status,
            message: jsonData.message || response.statusText,
          };
        }

        // console.log('Datos obtenidos:', jsonData.data);
        setData(jsonData.data || []);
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
  }, [reload]);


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


  async function desactivarRol(userId: number, rolId: number) {
    try {
      const response = await fetch('http://localhost:8000/api/roles/desactivar', {
        method: 'DELETE',
        credentials: "include",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, rolId }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw {
          status: response.status,
          message: result.message || response.statusText,
        };
      }

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: 'Rol desactivado correctamente',
        timer: 2000,
        showConfirmButton: false,
      });
      setReload((reload ?? 0) + 1);
      return result;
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
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error instanceof Error ? error.message : 'Error al desactivar el rol',
        confirmButtonText: 'Aceptar'
      });

    }
  }


  return (
    <div className='flex flex-col gap-15'>
      {Array.isArray(data) && data.length > 0 ? (
        data.map((item, index) => (
          <div key={item.id ?? index} className="mb-4">
            <Button
              variant={'blue'}
              size={'boton'}
              className="w-full "
              onClick={() => setActiva({ id: item.id, nombre: `${item.name} ${item.last_name_p} ${item.last_name_m}`, estado: item.estado })}>


              <p>{`Editar unuario ${item.name} ${item.last_name_p} ${item.roles}`}</p>
            </Button>
            {roles && roles.length > 0 ? (
              <div className="flex gap-2 flex-wrap">
                {roles.map((rol, rolIndex) =>
                  item.roles.includes(rol.id.toString()) && (
                    <Button
                      variant={'red'}
                      size={'boton'}
                      key={rolIndex}
                      className="w-full"
                      onClick={async () => {
                        const result = await Swal.fire({
                          title: '¿Estás seguro?',
                          text: `¿Quieres quitar el rol ${rol.rol} del usuario ${item.name}?`,
                          icon: 'warning',
                          showCancelButton: true,
                          confirmButtonColor: '#3085d6',
                          cancelButtonColor: '#d33',
                          confirmButtonText: 'Sí, quitar',
                          cancelButtonText: 'Cancelar'
                        });

                        if (result.isConfirmed) {
                          desactivarRol(item.id, rol.id);
                        }
                      }}
                    >
                      Quitar rol {rol.rol}
                    </Button>
                  )
                )}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Sin roles asignados</p>
            )}
          </div>
        ))
      ) : (
        <p>No hay datos disponibles o el formato es incorrecto.</p>
      )}
    </div>
  )
}
