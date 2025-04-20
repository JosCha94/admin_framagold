'use client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react';
import { useAuth } from "@/context/AuthContext";
import { Textarea } from '@/components/ui/textarea';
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
  categoria: { id: number; nombre: string; }[];
}

export default function CrearProducto({ setReload, categoria }: Props) {
  const { loged } = useAuth();
  const [item, setItem] = useState<{ nombre: string; descripcion: string; categoria: number }>({
    nombre: '',
    descripcion: '',
    categoria: 0,
  });

  const [respuesta, setRespuesta] = useState<string | null>(null);

  interface Producto {
    nombre: string;
    descripcion: string;
    categoria: number;
  }

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch('http://127.0.0.1:8000/api/categorias/listar', {
  //         headers: {
  //           'Content-Type': 'application/json',
  //         }
  //       });

  //       if (!response.ok) {
  //         throw new Error('Error al obtener los datos');
  //       }

  //       const jsonData = await response.json();
  //       // console.log('Datos obtenidos:', jsonData.data);
  //       setCategoria(jsonData.data.map((cat: { id: number; nombre: string }) => ({
  //         id: cat.id,
  //         nombre: cat.nombre,
  //       })));
  //     } catch (error) {
  //       console.error('Error al obtener los datos:', error);
  //     }
  //   };

  //   fetchData();
  // }, []);

  const handleGuardar = async ({ nombre, descripcion, categoria }: Producto) => {

    const fetchData = async () => {
      try {

        const response = await fetch('http://127.0.0.1:8000/api/productos/crear', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${loged?.token}`
          },
          body: JSON.stringify({
            nombre: nombre,
            descripcion: descripcion,
            categoria: categoria,
          }),
        });

        if (!response.ok) {
          throw new Error('Error al guardar los datos');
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
        console.error('Error al guardar los datos:', error);
        setRespuesta(error instanceof Error ? error.message : "Error desconocido");

      }
    };
    fetchData();
  }

  return (
    <div >

      <h2>Crear Producto</h2>
      <div className='w-full flex justify-between items-end'>
        <Input
          placeholder='Nombre del producto'
          className='w-300 mt-30 h-30'
          onChange={(e) => setItem({ ...item, nombre: e.target.value })} />
        <Textarea
          placeholder='Descripcion del producto'
          className='w-300 mt-30 h-30'
          onChange={(e) => setItem({ ...item, descripcion: e.target.value })} />

        <Select
          onValueChange={(value) => setItem({ ...item, categoria: Number(value) })}
        >
          <SelectTrigger className="w-180 h-30">
            <SelectValue placeholder="Categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel >Categorias</SelectLabel>
              {categoria.map((cat) => (
                <SelectItem key={cat.id} value={String(cat.id)}>
                  {cat.nombre}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className='flex'>
        <Button
          className='mt-20'
          variant="boton"
          size="boton"
          onClick={() => item && handleGuardar({ nombre: item.nombre, descripcion: item.descripcion, categoria: item.categoria })} >
          Guardar Cambios
        </Button>
        <div className='pl-30 flex items-center'>

          {respuesta && <p className='text-20 '>{respuesta}</p>}
        </div>
      </div>

    </div>
  )
}
