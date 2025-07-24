import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import { obtenerPresentaciones } from '@/lib/apis';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";

interface Lote {
  id: number;
  descripcion: string;
  stock: number;
  vencimiento: string;
  precio_venta: number;
  id_Presentacion: number;
  lote: string;
  Marca: string;
  estado: number;
  forma_farmaceutica?: string;
  concentracion: string;
  unidad_medida: string;
  presentacion_comercial?: string;
  presentacion: string;
  cantidad_por_presentacion: number;
}


interface Presentacion {
  id: number;
  nombre: string;
}

interface LotesProps {
  productoId: number;
}

interface CustomError {
  status?: number;
  message?: string;
}

export default function Lotes({ productoId }: LotesProps) {

  const [lotes, setLotes] = useState<Lote[]>([]);
  const [buscarLotes, setBuscarLotes] = useState("");
  const [presentaciones, setPresentaciones] = useState<Presentacion[]>([]);
  const [filtroPresentacion, setFiltroPresentacion] = useState<number | null>(null);
  const [filtroActual, setFiltroActual] = useState('');
  const [criterioBusqueda, setCriterioBusqueda] = useState("descripcion");

  const [editandoLote, setEditandoLote] = useState<number | null>(null);
  const [datosEdicion, setDatosEdicion] = useState({
    precio_venta: 0,
    estado: 1,
    descripcion: ""
  });

  const { setLoged, loged } = useAuth();
  const router = useRouter();

  const iniciarEdicion = (lote: Lote) => {
    setEditandoLote(lote.id);
    setDatosEdicion({
      precio_venta: lote.precio_venta,
      estado: lote.estado,
      descripcion: lote.descripcion
    });
  };


  const cancelarEdicion = () => {
    setEditandoLote(null);
    setDatosEdicion({ precio_venta: 0, estado: 1, descripcion: "" });
  };

  const guardarCambios = async (loteId: number) => {
    try {
      const response = await fetch(`http://localhost:8000/api/lotes/actualizar/${loteId}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: loteId,
          precio_venta: datosEdicion.precio_venta,
          estado: datosEdicion.estado,
          descripcion: datosEdicion.descripcion
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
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
        throw new Error(data.message || response.statusText);
      }

      // Actualizar el lote en el estado local
      setLotes(prevLotes =>
        prevLotes.map(lote =>
          lote.id === loteId
            ? {
              ...lote, precio_venta: datosEdicion.precio_venta, estado: datosEdicion.estado,
              descripcion: datosEdicion.descripcion
            }
            : lote
        )
      );

      setEditandoLote(null);
      setDatosEdicion({ precio_venta: 0, estado: 1, descripcion: "" });

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: 'Lote actualizado correctamente',
        timer: 2000,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error('Error:', error);
      const err = error as CustomError;
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.message || 'Error al actualizar el lote',
        confirmButtonText: 'Aceptar'
      });
    }
  };


  useEffect(() => {
    const obtenerLotes = async (productoId: number) => {
      try {
        const res = await fetch(`http://localhost:8000/api/lotes/${productoId}`, {
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();
        if (!res.ok) {
          throw { status: res.status, message: data.message || res.statusText };
        }

        setLotes(data.data);
      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

        if (err.status === 401) {
          Swal.fire({
            icon: 'error',
            title: 'Sesión expirada',
            text: 'Por favor, inicie sesión nuevamente',
            confirmButtonText: 'Aceptar'
          }).then(() => {
            setLoged(null);
            router.push('/');
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Hubo un error al listar los lotes'
          });
        }
      }
    };
    if (productoId) {
      obtenerLotes(productoId);
    }
  }, [productoId]);

  useEffect(() => {
    const fetchPresentaciones = async () => {
      try {
        const resultado = await obtenerPresentaciones();
        setPresentaciones(resultado);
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
        Swal.fire('Error', 'Hubo un error al listar las presentaciones', 'error');
      }
    };
    fetchPresentaciones();
  }, []);

  const lotesFiltrados = lotes
    .filter((lote) => {
      if (criterioBusqueda === "descripcion") {
        return lote.descripcion.toLowerCase().includes(buscarLotes.toLowerCase());
      } else if (criterioBusqueda === "lote") {
        return lote.lote?.toLowerCase().includes(buscarLotes.toLowerCase());
      }
      return true;
    })
    .filter((lote) =>
      filtroPresentacion ? lote.id_Presentacion === filtroPresentacion : true
    );

  const presentacionesLotes = [
    ...new Set(lotes.map((lote) => lote.id_Presentacion)),
  ];

  return (
    <div className="md:container py-25">
      <h2 className="text-center">Lotes</h2>
      <div className="flex md:flex-row flex-col justify-between gap-10">
        <div>
          <p className="text-18 font-semibold">Buscar por:</p>
          <Input
            type="text"
            placeholder="Buscar lote..."
            value={buscarLotes}
            onChange={(e) => setBuscarLotes(e.target.value)}
            className="h-30 w-auto my-10"
          />
          <Button
            variant="blue_t"
            size={"boton"}
            className={`${criterioBusqueda === 'descripcion' ? "ring-2" : ""}`}
            onClick={() => {
              setCriterioBusqueda('descripcion')
            }}
          >Descripcíon
          </Button>
          <Button
            variant="blue_t"
            size={"boton"}
            className={`${criterioBusqueda === 'lote' ? "ring-2" : ""}`}
            onClick={() => {
              setCriterioBusqueda('lote')
            }}
          >Lote
          </Button>
        </div>

        <div className="w-fit">
          <p className="text-18 font-semibold">Presentaciones</p>
          <div className="flex gap-10 mt-10 mb-4">
            <Button
              onClick={() => {
                setFiltroPresentacion(null)
                setFiltroActual('todos')
              }}
              variant="blue_t"
              size="boton"
              className={`${filtroActual === 'todos' ? "ring-2" : ""}`}
            >
              Todos
            </Button>
            {presentacionesLotes.map((id) => {
              const presentacion = presentaciones.find((p) => p.id === id);
              return (
                <Button
                  key={id}
                  onClick={() => {
                    setFiltroPresentacion(id)
                    setFiltroActual(presentacion?.nombre || '')
                  }}
                  variant="blue_t"
                  size="boton"
                  className={`${filtroActual === presentacion?.nombre ? "ring-2" : ""}`}
                >
                  {presentacion ? presentacion.nombre : "Desconocida"}
                </Button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-x-50 gap-y-50 py-60">
        {lotesFiltrados.length > 0 ? (
          lotesFiltrados.map((lote) => (
            <div key={lote.id} className="w-350">
              {editandoLote != lote.id && (
                <p>{lote.descripcion}</p>
              )}
              <div>
                <p><b>Lote:</b> {lote.lote}</p>
                <p><b>Presentación:</b> {`${lote.forma_farmaceutica} ${lote.concentracion ?? ''} ${lote.unidad_medida ?? ''}`}</p>
                <p><b>Presentacion de venta:</b>{`${lote.presentacion} X ${lote.cantidad_por_presentacion ?? ''} ${lote.presentacion_comercial ?? ''}`}</p>
                <p><b>Stock disponible:</b> {lote.stock}</p>
                <p><b>Vencimiento:</b> {lote.vencimiento}</p>
                <p><b>Marca:</b> {lote.Marca}</p>
                {/* <p>Precio: {lote.precio_venta}</p>
                <p>Estado: {lote.estado == 1 ? 'activo' : 'inactivo'}</p>*/}
                {editandoLote === lote.id ? (
                  // Modo edición
                  <div className="space-y-2 mt-2">
                    {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 6)) && (
                      <>
                        <div>
                          <label className="block text-sm font-medium">Descripción:</label>
                          <Input
                            type="text"
                            value={datosEdicion.descripcion}
                            onChange={(e) => setDatosEdicion({
                              ...datosEdicion,
                              descripcion: e.target.value
                            })}
                            className="h-28"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium">Precio:</label>
                          <Input
                            type="number"
                            step="0.01"
                            value={datosEdicion.precio_venta}
                            onChange={(e) => setDatosEdicion({
                              ...datosEdicion,
                              precio_venta: parseFloat(e.target.value) || 0
                            })}
                            className="h-28"
                          />
                        </div>
                      </>
                    )}
                    {(loged?.roles?.some(role => role == 1) || loged?.roles?.some(role => role == 5)) && (
                      <div>
                        <label className="block text-sm font-medium">Estado:</label>
                        <select
                          value={datosEdicion.estado}
                          onChange={(e) => setDatosEdicion({
                            ...datosEdicion,
                            estado: parseInt(e.target.value)
                          })}
                          className="w-full p-2 border rounded h-28"
                        >
                          <option value={1}>Activo</option>
                          <option value={0}>Inactivo</option>
                        </select>
                      </div>
                    )}
                    <div className="flex gap-2 mt-3">
                      <Button
                        variant="azul"
                        size="sm"
                        onClick={() => guardarCambios(lote.id)}
                      >
                        Guardar
                      </Button>
                      <Button
                        variant="rojo"
                        size="sm"
                        onClick={cancelarEdicion}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>

                ) : (
                  // Modo visualización
                  <div>
                    <p><b>Precio:</b> {lote.precio_venta}</p>
                    <p><b>Estado:</b> {lote.estado == 1 ? 'activo' : 'inactivo'}</p>
                    <Button
                      variant="amarillo"
                      size="sm"
                      onClick={() => iniciarEdicion(lote)}
                      className="mt-2"
                    >
                      Editar
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>No hay productos disponibles</p>
        )
        }
      </div >
    </div >
  );
}
