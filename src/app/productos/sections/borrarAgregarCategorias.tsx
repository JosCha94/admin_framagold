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

interface Props {
  categoria: { id: number; nombre: string }[];
  id: number;
  activa: { id: number; nombre: string; descripcion: string; estado: number };
  setActiva: React.Dispatch<React.SetStateAction<{ id: number; nombre: string; descripcion: string; estado: number }>>;
  setRespuesta: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function BorrarAgregarCategorias({ categoria, id, activa, setActiva, setRespuesta }: Props) {
  const [data, setData] = useState<{ id_Categoria: number }[]>([]);
  const [selectCategoria, setSelectCategoria] = useState('');
  const { loged } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/categoriasProductos/listar/${id}`, {
          headers: {
            "Content-Type": "application/json",
          },
        });

        const jsonData = await response.json();
        if (!response.ok) {
          // throw new Error("Error al obtener los datos");
          throw new Error(jsonData.message);
        }
        // console.log(jsonData.data);
        setData(jsonData.data);
      } catch (error) {
        // console.error("Error al obtener los datos:", error);
        setRespuesta(error instanceof Error ? error.message : "Error desconocido");
        setTimeout(() => {
          setRespuesta(null);
        }, 2000);
      }
    };

    fetchData();
  }, [id]);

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

      const data = await response.json();
      if (!response.ok) {
        // throw new Error("Error al eliminar la categoría");
        throw new Error(data.message);
      }

      // Actualiza el estado después de eliminar
      setData((prevData) => prevData.filter((item) => item.id_Categoria !== id_Categoria));
      setRespuesta(data.message);
      setTimeout(() => {
        setRespuesta(null);
      }, 2000);
    } catch (error) {
      // console.error("Error al eliminar la categoría:", error);
      setRespuesta(error instanceof Error ? error.message : "Error desconocido");
      setTimeout(() => {
        setRespuesta(null);
      }, 2000);
    }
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

      const data = await response.json();
      if (!response.ok) {
        // throw new Error("Error al asignar la categoría");
        throw new Error(data.message);
      }

      // Actualiza el estado después de eliminar
      setData((prevData) => [...prevData, { id_Categoria }]);
      setSelectCategoria('');
      setRespuesta(data.message);
      setTimeout(() => {
        setRespuesta(null);
      }, 2000);
    } catch (error) {
      // console.error("Error al asignar la categoría:", error);
      setRespuesta(error instanceof Error ? error.message : "Error desconocido");
      setTimeout(() => {
        setRespuesta(null);
      }, 2000);
    }
  };

  return (
    activa.id !== 0 ? (
      <>
        <p className="font-semibold mt-20 text-18 text-center">Categorias</p>
        <div className="flex flex-col gap-30 mt-5">
          <div>
            {categoria
              .filter((item) => data.some((d) => d.id_Categoria === item.id))
              .map((item) => (
                <div key={item.id} className="flex flex-col justify-center">
                  <p className="text-14 text-center">{item.nombre}</p>
                  <Button
                    variant="boton2"
                    size="boton"
                    onClick={() => handleEliminar(item.id, id)}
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
                  {categoria.map((item) => (
                    <SelectItem key={item.id} value={item.id.toString()} className="cursor-pointer">
                      {item.nombre}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Button variant="boton" size="boton" className="mt-10"
              onClick={() => handleAgregar(Number(selectCategoria), id)} disabled={!selectCategoria}
            >
              Agregar Categoria
            </Button>
          </div>
        </div>
        <Button
          className="mt-30 px-10"
          variant="boton"
          size="boton"
          onClick={() => setActiva({ id: 0, nombre: "", descripcion: "", estado: 0 })} >
          Cerrar Editar Producto
        </Button>
      </>
    ) : ('')
  );
}