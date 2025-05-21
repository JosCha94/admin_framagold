import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Swal from 'sweetalert2';

interface Props {
  categorias: { id: number; nombre: string }[];
  productoId: number | null;
  productos: { id: number, nombre: string, descripcion: string, estado: number, categoria: number }[];
  setReload?: React.Dispatch<React.SetStateAction<number>>;
}

export default function BorrarAgregarCategorias({ categorias, productoId, productos, setReload }: Props) {
  const [cat, setCat] = useState<{ id_Categoria: number }[]>([]);
  const [selectCategoria, setSelectCategoria] = useState('');
  const { loged } = useAuth();

  useEffect(() => {
    const categoriasProducto = productos
      .filter((producto) => producto.id === productoId)
      .map((producto) => ({ id_Categoria: producto.categoria }));

    setCat(categoriasProducto);
  }, [productoId, productos]);

  const handleEliminar = async (id_Categoria: number, id_Producto: number) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/categoriasProductos/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${loged?.token}`,
        },
        body: JSON.stringify({
          categoria: id_Categoria,
          producto: id_Producto
        }),
      });


      if (!response.ok) {
        const errorData = await response.json(); // <-- leer detalle del error
        throw new Error(errorData.message || response.statusText);
      }
      const data = await response.json();

      // Actualiza el estado después de eliminar
      setCat((prevData) => prevData.filter((item) => item.id_Categoria !== id_Categoria));
      setReload?.((prev) => prev + 1);
      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: data.message,
        confirmButtonText: 'Aceptar',
      });
    } catch (error) {
      console.error('Error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Hubo un error al eliminar la categoría',
        confirmButtonText: 'Aceptar',
      });
    };
  };

  const handleAgregar = async (id_Categoria: number, id_Producto: number) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/categoriasProductos/asignar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${loged?.token}`,
        },
        body: JSON.stringify({
          categoria: id_Categoria,
          producto: id_Producto
        }),
      });


      if (!response.ok) {
        const errorData = await response.json(); // <-- leer detalle del error
        throw new Error(errorData.message || response.statusText);
      }
      const data = await response.json();

      // Actualiza el estado después de agregar
      setCat((prevData) => [...prevData, { id_Categoria }]);
      setSelectCategoria('');
      setReload?.((prev) => prev + 1);
      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: data.message,
        confirmButtonText: 'Aceptar',
      });
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Hubo un error al agregar la categoría',
        confirmButtonText: 'Aceptar',
      });
    }
  };

  return (
    <>
      <p className="font-semibold mt-20 text-18 text-center">Categorias</p>
      <div className="flex flex-col gap-30 mt-5">
        <div>
          {categorias
            .filter((item) => cat.some((d) => d.id_Categoria === item.id))
            .map((item) => (
              <div key={item.id} className="flex flex-col justify-center">
                <p className="text-14 text-center">{item.nombre}</p>
                <Button
                  variant="boton2"
                  size="boton"
                  onClick={() => productoId !== null && handleEliminar(item.id, productoId)}
                >
                  Eliminar Categoria
                </Button>
              </div>
            ))}
        </div>
        <div>
          <Select onValueChange={(value) => setSelectCategoria(value)}
            defaultValue={selectCategoria}>
            <SelectTrigger className="w-180 h-30">
              <SelectValue placeholder="Categorias" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectGroup>
                <SelectLabel>Categorias</SelectLabel>
                {categorias.map((item) => (
                  <SelectItem key={item.id} value={item.id.toString()} className="cursor-pointer">
                    {item.nombre}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="boton" size="boton" className="mt-10"
            onClick={() => productoId !== null && handleAgregar(Number(selectCategoria), productoId)} disabled={!selectCategoria}
          >
            Agregar Categoria
          </Button>
        </div>
      </div>

    </>
  );
}