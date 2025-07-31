// import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { obtenerProveedores } from "@/lib/apis";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";


interface CertificadosSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>>;
}
interface CustomError {
  status?: number;
  message?: string;
}
interface Item {
  id: number;
  ruc: string;
  razon_social: string;
  contacto: string;
  email: string;
  telefono: string;
  logo: string | null;
  estado: number;
}
export default function ListaProveedores({
  formData,
  setFormData,
}: CertificadosSectionProps) {

  const [inputValueHis, setInputValueHis] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [data, setData] = useState<Item[]>([]);
  const { setLoged } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const resultado = await obtenerProveedores();
        setData(resultado);
        // console.log('Proveedores obtenidos:', resultado);

      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

        if (err?.status === 401) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Sesión expirada. Inicie sesión para continuar.',
            confirmButtonText: 'Aceptar'
          }).then((result) => {
            if (result.isConfirmed) {
              setLoged(null);
              router.push('/');
            }
          });
          return;
        }
        Swal.fire('Error', 'Hubo un error al listar las categorías', 'error');
      }
    };

    obtenerDatos();

  }, []);


  const handleAgregar = () => {
    if (!inputValueHis.trim()) {
      alert("El campo no puede estar vacío.");
      return;
    }

    const proveedorSeleccionado = data.find(item => item.id.toString() === inputValueHis);

    if (!proveedorSeleccionado) {
      alert("Proveedor no encontrado");
      return;
    }

    setFormData((prev) => {
      const imgProveedor: { img: string; txt: string }[] = Array.isArray(prev.imgProveedor) ?
        [...(prev.imgProveedor as { img: string; txt: string }[])] : [];


      const nuevoProveedor = {
        img: proveedorSeleccionado.logo || "",
        txt: proveedorSeleccionado.razon_social
      };

      if (editIndex !== null) {
        imgProveedor[editIndex] = nuevoProveedor; // ✅ Actualizar si está editando
      } else {
        imgProveedor.push(nuevoProveedor); // ✅ Agregar nuevo
      }

      return {
        ...prev,
        imgProveedor, // ✅ Se guarda correctamente
      };
    });

    // Limpia el input y el índice en edición
    setInputValueHis("");
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      imgProveedor: Array.isArray(prev.imgProveedor) ?
        (prev.imgProveedor as { img: string; txt: string }[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.imgProveedor) return;

    // ✅ Trabajar con objetos
    const selectedItem = (formData.imgProveedor as { img: string; txt: string }[])[index];

    if (selectedItem) {
      // Encontrar el proveedor que corresponde a esta imagen
      const proveedor = data.find(item => item.logo === selectedItem.img);
      if (proveedor) {
        setInputValueHis(proveedor.id.toString()); // ✅ Usar ID
      }
    }

    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Lista Proveedores</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="imgProveedor">Imagen Proveedor</Label>
        {/* <Input id='imgProveedor' type="text" className="h-30" value={inputValueHis} onChange={(e) => setInputValueHis(e.target.value)} /> */}
        <select
          id="imgProveedor"
          className="h-30 border rounded px-2 py-1"
          value={inputValueHis}
          onChange={(e) => setInputValueHis(e.target.value)}
        >
          <option value="">Seleccione un proveedor</option>
          {data.map((item) => (
            <option key={item.id} value={item.id.toString()}>
              {item.razon_social}
            </option>
          ))}
        </select>
        <Button variant={'azul'} onClick={() => { handleAgregar() }}>{editIndex == null ? 'Agregar' : 'Actualizar'} Proveedor</Button>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Lista Proveedores:</h3>
        <ul className="list-disc pl-5 flex flex-col gap-10">
          {Array.isArray(formData.imgProveedor) && formData.imgProveedor.length > 0 ? (
            (formData.imgProveedor as { img: string; txt: string }[]).map((proveedor, index: number) => (
              <li key={index} className="flex items-center gap-2">
                <span>
                  <Image
                    src={`http://localhost:8000/storage/${proveedor.img}`}
                    alt={proveedor.txt}
                    width={50}
                    height={50}
                    className="rounded"
                  />
                </span>
                <Button
                  variant={'rojo'}
                  onClick={() => handleEliminar(index)}
                >
                  Eliminar
                </Button>
                <Button
                  variant={'azul'}
                  onClick={() => handleEditar(index)}
                >
                  Editar
                </Button>
              </li>
            ))
          ) : null}
        </ul>
      </div>
    </>

  )
}