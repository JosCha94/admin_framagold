'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import { useAuth } from "@/context/AuthContext";

interface Props {
  setReload?: React.Dispatch<React.SetStateAction<number>>;
  setRespuesta: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function CrearCategoria({ setReload, setRespuesta }: Props) {
  const { loged } = useAuth();
  const [categoria, setCategoria] = useState<string | null>(null);


  interface Categoria {
    categoria: string;
  }

  const handleGuardar = async ({ categoria }: Categoria) => {

    const fetchData = async () => {
      try {

        const response = await fetch('http://127.0.0.1:8000/api/categorias/crear', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${loged?.token}`
          },
          body: JSON.stringify({
            categoria: categoria,
          }),
        });


        if (!response.ok) {
          setRespuesta('Hubo un error al guardar los datos');
          setTimeout(() => {
            setRespuesta(null);
          }, 2000);
          const errorData = await response.json(); // <-- leer detalle del error
          console.error('Error del servidor:', errorData);
          throw new Error(errorData.message || response.statusText);
        }

        const data = await response.json();
        setRespuesta(data.message);
        setReload?.((prev) => prev + 1);
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);
        // setTimeout(() => {
        //   setActiva({ id: 0, nombre: "", estado: false });
        // }, 5000);

      } catch (error) {
        console.error('Error:', error);
      }
    };
    fetchData();
  }

  return (
    <div className='flex'>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleGuardar({ categoria: categoria || "" });
        }}
      >
        <h2>Crear Categoria</h2>

        <Input
          placeholder='Nombre de la categoria'
          className='w-300 mt-30 h-30'
          onChange={(e) => setCategoria(e.target.value)}
          required />
        <Button
          variant="boton"
          size="boton"
          className="mt-20"
          type="submit" >
          Crear Categoria
        </Button>
      </form>
    </div>
  )
}
