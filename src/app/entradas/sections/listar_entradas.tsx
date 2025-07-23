'use client'
import { useEffect, useState } from 'react'
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

interface Props {
  setActiva: React.Dispatch<React.SetStateAction<boolean>>;
  reload?: number;
}


interface Entrada {
  id: number;
  id_Proveedor: number;
  precio_total: number;
  url_doc: string;
  created_at: string;
  updated_at: string;
}

interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}
export default function ListarEntradas({ setActiva, reload }: Props) {
  const [isCargando, setIsCargando] = useState(true);
  const [data, setData] = useState<Entrada[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsCargando(true);
        const response = await fetch('http://localhost:8000/api/entrada', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          }
        });

        const jsonData = await response.json();

        if (!response.ok) {
          throw {
            status: response.status,
            message: jsonData.message || response.statusText,
            code: jsonData.code || null,
          };
        }
        setIsCargando(false);
        setData(jsonData.data);
        setIsCargando(jsonData.data.length === 0);
      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

        if (err.status === 401) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Sesión expirada. Inicie sesión para continuar.',
            confirmButtonText: 'Aceptar'
          }).then((result) => {
            if (result.isConfirmed) {
              router.push('/');
            }
          });
        } else {
          Swal.fire('Error', 'Ocurrió un error inesperado', 'error');
        }
      }
    };


    fetchData();
  }, [reload]);
  return (
    <>
      <div className='overflow-y-auto'>
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">Proveedor</th>
              <th className="border px-4 py-2">Precio Total</th>
              <th className="border px-4 py-2">Documento</th>
              <th className="border px-4 py-2">Creado</th>
              <th className="border px-4 py-2">Actualizado</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(data) && data.length > 0 ? (
              data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{item.id}</td>
                  <td className="border px-4 py-2">{item.id_Proveedor}</td>
                  <td className="border px-4 py-2">{item.precio_total}</td>
                  <td className="border px-4 py-2">
                    {item.url_doc ? (
                      <a href={item.url_doc} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Ver</a>
                    ) : (
                      'Sin documento'
                    )}
                  </td>
                  <td className="border px-4 py-2">{item.created_at}</td>
                  <td className="border px-4 py-2">{item.updated_at}</td>
                </tr>
              ))
            ) : (
              <tr>
                {isCargando ? (
                  <td colSpan={7} className="text-center py-4">Cargando...</td>
                ) : (
                  <td colSpan={7} className="text-center py-4">No hay datos disponibles.</td>
                )}
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Button
        variant="blue"
        size="boton"
        className="mt-20"
        type="submit"
        onClick={() => setActiva(true)}
      >
        Nueva entrada
      </Button>
    </>
  )
}
