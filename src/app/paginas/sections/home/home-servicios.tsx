'use client'
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ValoresSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function HomeServicios({
  formData,
  setFormData,
  handleInputChange,
}: ValoresSectionProps) {
  const [inputValueVal, setInputValueVal] = useState({ img: "", txt: "" });
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleAgregar = () => {
    if (!inputValueVal.img.trim() || !inputValueVal.txt.trim()) {
      alert("El campo no puede estar vacío.");
      return;
    }
    setFormData((prev) => {
      const servicios: { img: string; txt: string }[] = Array.isArray(prev.servicios) ? [...prev.servicios] as { img: string; txt: string }[] : [];

      if (editIndex !== null) {
        // console.log("editando", editIndex);
        // console.log("servicios", servicios);
        servicios[editIndex] = inputValueVal; // Actualiza el valor en el índice en edición
      } else {
        // console.log("servicios", servicios);
        servicios.push(inputValueVal); // Agrega el valor al final si no hay un índice en edición        
      }
      return {
        ...prev,
        servicios

      };
    });

    setInputValueVal({ img: "", txt: "" }); // Limpiamos el input después de agregar el valor
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      servicios: Array.isArray(prev.servicios) ? (prev.servicios as string[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.servicios) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.servicios[index];
    if (typeof selectedValue === "object" && selectedValue !== null && "img" in selectedValue && "txt" in selectedValue) {
      setInputValueVal(selectedValue as { img: string; txt: string });
    } else {
      setInputValueVal({ img: "", txt: "" });
    }

    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Servicios</h2>
      <div className="grid w-full items-center gap-1.5 !text-black">
        <Label htmlFor="pictureServicio">Servicio</Label>
        <Input id="pictureServicio" type="text" placeholder="Imagen" className='h-30' value={inputValueVal.img} onChange={(e) => setInputValueVal({ ...inputValueVal, img: e.target.value })} />
        <Input id="textServicio" type="text" placeholder="Nombre" className='h-30' value={inputValueVal.txt} onChange={(e) => setInputValueVal({ ...inputValueVal, txt: e.target.value })} />
        <Button variant={'azul'} onClick={handleAgregar}>{editIndex == null ? 'Agregar' : 'Actualizar'} Servicio</Button>
      </div>
      <div>
        <div>
          <h3 className="text-lg font-semibold">Servicios agregados:</h3>
          <ul className="list-disc pl-5">
            {Array.isArray(formData.servicios) &&
              formData.servicios.every(
                (item) => typeof item === "object" && typeof item.img === "string" && typeof item.txt === "string"
              ) ? (
              (formData.servicios as { img: string; txt: string }[]).map((valor: { img: string; txt: string }, index: number) => (
                <li key={index} className="flex items-center gap-2">
                  <span>{valor.txt} - {valor.img}</span>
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
            ) : (
              null
            )}
          </ul>
        </div>
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloServicios">Titulo Servicios</Label>
        <Input id="tituloServicios" type="text" className='h-30' value={typeof formData.tituloServicios === 'string' ? formData.tituloServicios : ''} onChange={handleInputChange} />
      </div>
    </>
  )
}