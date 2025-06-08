import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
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
import { useRouter } from 'next/navigation';

interface Props {
  categorias: { id: number; nombre: string }[];
  productoId: number | null;
  productos: { id: number, nombre: string, descripcion: string, estado: number, categoria: number }[];
  setReload?: React.Dispatch<React.SetStateAction<number>>;
}

export default function BorrarAgregarCategorias({ categorias, productoId, productos, setReload }: Props) {
  const [cat, setCat] = useState<{ id_Categoria: number }[]>([]);
  const [selectCategoria, setSelectCategoria] = useState('');

  const router = useRouter();
  useEffect(() => {
    const categoriasProducto = productos
      .filter((producto) => producto.id === productoId)
      .map((producto) => ({ id_Categoria: producto.categoria }));

    setCat(categoriasProducto);
  }, [productoId, productos]);

  const handleEliminar = async (id_Categoria: number, id_Producto: number) => {
    try {
      const response = await fetch("http://localhost:8000/api/categoriasProductos/delete", {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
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
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error('Error:', error);
      if (
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof (error as { message?: string }).message === 'string' &&
        (error as { message?: string }).message?.includes('No autenticado')
      ) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Inicie session para continuar',
          timer: 2000,
          showConfirmButton: false,
        });
        router.push('/');
      } else {
        Swal.fire('Error', 'Hubo un error al guardar los datos', 'error');
      }
    };
  };

  const handleAgregar = async (id_Categoria: number, id_Producto: number) => {
    try {
      const response = await fetch("http://localhost:8000/api/categoriasProductos/asignar", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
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

      switch (data.status) {
        case 1:
          Swal.fire({
            icon: 'success',
            title: 'Éxito',
            text: data.message,
            timer: 2000,
            showConfirmButton: false,
          });
          setCat((prevData) => [...prevData, { id_Categoria }]);
          setSelectCategoria('');
          setReload?.((prev) => prev + 1);
          break;
        case 1062:
          Swal.fire('Error', 'Ya esta este producto asignado a esa categoria.', 'error');
          break;
        default:
          Swal.fire('Error', data.message, 'error');
          break;
      }
    } catch (error) {
      console.error('Error:', error);
      if (
        typeof error === 'object' &&
        error !== null &&
        'message' in error &&
        typeof (error as { message?: string }).message === 'string' &&
        (error as { message?: string }).message?.includes('No autenticado')
      ) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Inicie session para continuar',
          timer: 2000,
          showConfirmButton: false,
        });
        router.push('/');
      } else {
        Swal.fire('Error', 'Hubo un error al guardar los datos', 'error');
      }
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