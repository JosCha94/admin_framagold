import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
// import PageProductos from "./page";

interface Props {
  categoria: { id: number; nombre: string }[];
  id: number;
}

export default function BorrarAgregarCategorias({ categoria, id }: Props) {
  const [data, setData] = useState<{ id_Categoria: number }[]>([]);
  const { loged } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/categorias/listarCategoriaProducto/${id}`, {
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Error al obtener los datos");
        }

        const jsonData = await response.json();
        console.log(jsonData.data);
        setData(jsonData.data);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
      }
    };

    fetchData();
  }, [id]);

  const handleEliminar = async (id_Categoria: number, id_Producto: number) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/categorias/delete", {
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
        throw new Error("Error al eliminar la categoría");
      }

      // Actualiza el estado después de eliminar
      setData((prevData) => prevData.filter((item) => item.id_Categoria !== id_Categoria));
      console.log("Categoría eliminada correctamente");
    } catch (error) {
      console.error("Error al eliminar la categoría:", error);
    }
  };

  return (
    <div>
      {categoria
        .filter((item) => data.some((d) => d.id_Categoria === item.id))
        .map((item) => (
          <div key={item.id} className="flex flex-col justify-center">
            <p className="text-14">{item.nombre}</p>
            <Button
              variant="boton2"
              size="boton"
              onClick={() => handleEliminar(item.id, id)}
            >
              Eliminar
            </Button>
          </div>
        ))}
    </div>
  );
}