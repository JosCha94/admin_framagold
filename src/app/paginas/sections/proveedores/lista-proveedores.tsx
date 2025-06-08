import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";


interface CertificadosSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>>;
}

export default function ListaProveedores({
  formData,
  setFormData,
}: CertificadosSectionProps) {

  const [inputValueHis, setInputValueHis] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);


  const handleAgregar = () => {
    if (!inputValueHis.trim()) {
      alert("El campo no puede estar vacío.");
      return;
    }

    setFormData((prev) => {
      const imgProveedor: string[] = Array.isArray(prev.imgProveedor) ? [...(prev.imgProveedor as string[])] : [];

      if (editIndex !== null) {
        // Actualiza el valor en el índice en edición
        imgProveedor[editIndex] = inputValueHis;
      } else {
        // Agrega el valor al final si no hay un índice en edición
        imgProveedor.push(inputValueHis);
      }

      return {
        ...prev,
        imgProveedor,
      };
    });

    // Limpia el input y el índice en edición
    setInputValueHis("");
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      imgProveedor: Array.isArray(prev.imgProveedor) ? (prev.imgProveedor as string[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.imgProveedor) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.imgProveedor[index];
    setInputValueHis(typeof selectedValue === "string" ? selectedValue : "");

    // Guarda el índice del elemento que se está editando
    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Lista Proveedores</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="imgProveedor">Imagen Proveedor</Label>
        <Input id='imgProveedor' type="text" className="h-30" value={inputValueHis} onChange={(e) => setInputValueHis(e.target.value)} />
        <Button variant={'azul'} onClick={() => { handleAgregar() }}>{editIndex == null ? 'Agregar' : 'Actualizar'} Proveedor</Button>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Lista Proveedores:</h3>
        <ul className="list-disc pl-5">
          {Array.isArray(formData.imgProveedor) && typeof formData.imgProveedor[0] === "string" ? (
            (formData.imgProveedor as string[]).map((valor: string, index: number) => (
              <li key={index} className="flex items-center gap-2">
                <span>{valor}</span>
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