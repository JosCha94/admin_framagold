'use client'
import { useEffect, useState } from 'react'
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";
import { Button } from '@/components/ui/button';
// import { obtenerRoles } from '@/lib/apis';

interface Props {
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; estado: number; rol: string }>>;
  reload?: number;
  setReload: React.Dispatch<React.SetStateAction<number>>;
  crearUser?: boolean;
  roles?: Role[];
}

interface CustomError {
  status?: number;
  message?: string;
}
interface Role {
  id: number;
  rol: string;
}

export default function ListarUsersRol({ setActiva, reload, setReload, crearUser, roles }: Props) {
  interface Item {
    id: number;
    name: string;
    last_name_p: string;
    last_name_m: string;
    estado: number;
    roles: string
    estado_rol: number;
  }

  const { setLoged } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<Item[]>([]);
  // const [roles, setRoles] = useState<Role[]>([]);
  const [filtroCliente, setFiltroCliente] = useState<'no-cliente' | 'cliente' | 'todos'>('no-cliente');

  // Función para verificar si un usuario es cliente 
  const esCliente = (userRoles: string) => {
    return userRoles.includes('2');
  };

  // Filtrar datos según el filtro seleccionado
  const datosFiltrados = data.filter((item) => {
    switch (filtroCliente) {
      case 'cliente':
        return esCliente(item.roles);
      case 'no-cliente':
        return !esCliente(item.roles);
      case 'todos':
        return true;
      default:
        return !esCliente(item.roles); // Por defecto mostrar no clientes
    }
  });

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

  // useEffect(() => {
  //   const obtenerDatos = async () => {
  //     try {
  //       const resultado = await obtenerRoles();
  //       setRoles(resultado || [])
  //     } catch (error) {
  //       console.error('Error:', error);
  //       const err = error as CustomError;

  //       if (err?.status === 401) {
  //         Swal.fire({
  //           icon: 'error',
  //           title: 'Error',
  //           text: 'Sesión expirada. Inicie sesión para continuar.',
  //           confirmButtonText: 'Aceptar'
  //         }).then((result) => {
  //           if (result.isConfirmed) {
  //             setLoged(null);
  //             router.push('/');
  //           }
  //         });
  //         return;
  //       }
  //       Swal.fire('Error', 'Hubo un error al listar las marcas', 'error');
  //     }
  //   };

  //   obtenerDatos();
  // }, []);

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
      console.log('Respuesta del servidor:', result);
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
        text: err?.message || 'Error al desactivar el rol',
        confirmButtonText: 'Aceptar'
      });
    }
  }

  return (
    !crearUser && (
      <div className='flex flex-col gap-15'>
        {/* Filtro de clientes */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold mb-2">Filtrar usuarios:</h3>
          <div className="flex gap-2">
            <Button
              variant={filtroCliente === 'no-cliente' ? 'default' : 'outline'}
              onClick={() => setFiltroCliente('no-cliente')}
              className="px-4 py-2"
            >
              No Clientes ({data.filter(item => !esCliente(item.roles)).length})
            </Button>
            <Button
              variant={filtroCliente === 'cliente' ? 'default' : 'outline'}
              onClick={() => setFiltroCliente('cliente')}
              className="px-4 py-2"
            >
              Clientes ({data.filter(item => esCliente(item.roles)).length})
            </Button>
            <Button
              variant={filtroCliente === 'todos' ? 'default' : 'outline'}
              onClick={() => setFiltroCliente('todos')}
              className="px-4 py-2"
            >
              Todos ({data.length})
            </Button>
          </div>
        </div>

        {/* Lista de usuarios filtrados */}
        {Array.isArray(datosFiltrados) && datosFiltrados.length > 0 ? (
          datosFiltrados.map((item, index) => (
            <div key={item.id ?? index} className="mb-4">
              <Button
                variant={'blue'}
                size={'boton'}
                className="w-full"
                onClick={() => setActiva({ id: item.id, nombre: `${item.name} ${item.last_name_p} ${item.last_name_m}`, estado: item.estado, rol: item.roles })}>
                <p>{`Editar usuario ${item.name} ${item.last_name_p} ${item.roles}`}</p>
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
          <p>No hay usuarios disponibles para el filtro seleccionado.</p>
        )}
      </div>
    )
  )
}