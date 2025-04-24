// 'use client '
// import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

// interface Categoria {
//   id: number;
//   nombre: string;
// }

interface CategoriasProps {
  setCategoriaId: React.Dispatch<React.SetStateAction<number | null>>;
  setProductoId: React.Dispatch<React.SetStateAction<number | null>>;
  categoriaId: number | null;
  setBuscarProductos: React.Dispatch<React.SetStateAction<string>>;
  categorias: { id: number; nombre: string }[];
}

export default function Categorias({ setCategoriaId, setProductoId, categoriaId, setBuscarProductos, categorias }: CategoriasProps) {
  // const [categorias, setCategorias] = useState<Categoria[]>([]);

  // useEffect(() => {
  //   const fetchCategorias = async () => {
  //     try {
  //       const res = await fetch("http://127.0.0.1:8000/api/categorias/listar");

  //       if (!res.ok) {
  //         throw new Error(res.statusText);
  //         return
  //       }

  //       const data = await res.json();
  //       setCategorias(data.data);
  //     } catch (error) {
  //       console.error('Error al listar categorias:', error);
  //       setRespuesta("Error al asignar la categoría");
  //       setTimeout(() => {
  //         setRespuesta(null);
  //       }, 2000);
  //     }
  //   };

  //   fetchCategorias();
  // }, []);



  return (
    <>
      <h2 className="text-center">Categorias</h2>
      <div className="flex justify-around gap-20 w-fit mx-auto mt-10">
        <Button
          variant="boton3"
          size={"boton"}
          onClick={() => {
            setCategoriaId(999)
            setProductoId(null)
          }}
        >
          Todos
        </Button>
        {categorias.length > 0 ? (
          categorias.map((categoria, index) => (
            <Button
              key={index}
              variant="boton3"
              size={"boton"}
              className={`${categoria.id == categoriaId ? "ring-2" : ""}`}
              onClick={() => {
                setCategoriaId(categoria.id)
                setProductoId(null)
                setBuscarProductos("")
              }}
            >
              {categoria.nombre}
            </Button>
          ))
        ) : (
          <p>Cargando categorías...</p>
        )}
      </div>
    </>
  );
}
