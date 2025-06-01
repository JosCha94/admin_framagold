'use client'
import { useEffect, useState } from 'react'
import Swal from 'sweetalert2';
interface Props {
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; estado: number; }>>;
  reload?: number;
}
export default function ListarPresentaciones({ setActiva, reload }: Props) {
  interface Item {
    id: number;
    nombre: string;
    estado: number;
  }

  const [data, setData] = useState<Item[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/presentaciones/listar', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!response.ok) {
          const errorData = await response.json(); // <-- leer detalle del error
          throw new Error(errorData.message || response.statusText);
        }

        const jsonData = await response.json();
        // console.log('Datos obtenidos:', jsonData.data);
        setData(jsonData.data);
      } catch (error) {
        console.error('Error:', error);
        Swal.fire('Error', 'Hubo un error al cargar los datos', 'error');
      }
    };

    fetchData();
  }, [reload]);
  return (

    <div className='grid grid-cols-2 gap-15'>
      {Array.isArray(data) ? (
        data.map((item, index) => (
          <a title='Clic para editar' key={index} className={`text-20 decoration-none cursor-pointer ${item.estado === 0 ? 'text-red-500' : ''}`}
            onClick={() => setActiva({ id: item.id, nombre: item.nombre, estado: item.estado })}>{item.nombre}</a>
        ))
      ) : (
        <p>No hay datos disponibles o el formato es incorrecto.</p>
      )}
    </div>
  )
}
