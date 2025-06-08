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

  return (
    <>
      <h2 className="text-center">Categorias</h2>
      <div className="flex justify-around gap-20 w-fit mx-auto mt-10 flex-wrap">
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
