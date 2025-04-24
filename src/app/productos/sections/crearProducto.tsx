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
  setRespuesta: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function CrearProducto({ setReload, categoria, setRespuesta }: Props) {
  const { loged } = useAuth();
  const [item, setItem] = useState<{ nombre: string; descripcion: string; categoria: number }>({
    nombre: '',
    descripcion: '',
    categoria: 0,
  });


  interface Producto {
    nombre: string;
    descripcion: string;
    categoria: number;
  }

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

        const data = await response.json();
        if (!response.ok) {
          // console.log(data.errors.nombre[0]);
          throw new Error(data.message || 'Error al guardar los datos');
          // throw new Error(data.message);
          return
        }

        setRespuesta(data.message);
        setReload?.((prev) => prev + 1);
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);

      } catch (error) {
        // console.error('Error al guardar los datos:', error);
        setRespuesta(error instanceof Error ? error.message : "Error desconocido");
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);
      }
    };
    fetchData();
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleGuardar({ nombre: item.nombre, descripcion: item.descripcion, categoria: item.categoria });
      }}
    >
      <h2>Crear Producto</h2>
      <div className='w-full flex justify-between items-end'>
        <Input
          placeholder='Nombre del producto'
          className='w-300 mt-30 h-30'
          onChange={(e) => setItem({ ...item, nombre: e.target.value })}
          required />
        <Textarea
          placeholder='Descripcion del producto'
          className='w-300 mt-30 h-30'
          onChange={(e) => setItem({ ...item, descripcion: e.target.value })}
          required />

        <Select
          onValueChange={(value) => setItem({ ...item, categoria: Number(value) })}
          required
        >
          <SelectTrigger className="w-180 h-30">
            <SelectValue placeholder="Categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup className='bg-white'>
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
          type="submit">
          Crear producto
        </Button>
      </div>

    </form>
  )
}
