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
  const { setLoged } = useAuth();
  const router = useRouter();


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
            variant="boton3"
            size={"boton"}
            className={`${criterioBusqueda === 'descripcion' ? "ring-2" : ""}`}
            onClick={() => {
              setCriterioBusqueda('descripcion')
            }}
          >Descripcíon
          </Button>
          <Button
            variant="boton3"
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
              variant="boton3"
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
                  variant="boton3"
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
              <p>{lote.descripcion}</p>
              <div>
                <p>Lote: {lote.lote}</p>
                <p>Stock disponible: {lote.stock}</p>
                <p>Vencimiento: {lote.vencimiento}</p>
                <p>Precio: {lote.precio_venta}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No hay productos disponibles</p>
        )}
      </div>
    </div>
  );
}
