import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface redesSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | { ico: string; txt: string; link: string; tipo: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | { ico: string; txt: string; link: string; tipo: string }[] | null }>>;
}

export default function ContactoRedes({
  formData,
  setFormData,
}: redesSectionProps) {
  const [inputValueVal, setInputValueVal] = useState({ img: "", txt: "" });
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleAgregar = () => {
    if (!inputValueVal.img.trim() || !inputValueVal.txt.trim()) {
      alert("El campo no puede estar vacío.");
      return;
    }
    setFormData((prev) => {
      const redes: { img: string; txt: string }[] = Array.isArray(prev.redes) ? [...prev.redes] as { img: string; txt: string }[] : [];

      if (editIndex !== null) {
        // console.log("editando", editIndex);
        // console.log("redes", redes);
        redes[editIndex] = inputValueVal; // Actualiza el valor en el índice en edición
      } else {
        // console.log("redes", redes);
        redes.push(inputValueVal); // Agrega el valor al final si no hay un índice en edición        
      }
      return {
        ...prev,
        redes

      };
    });

    setInputValueVal({ img: "", txt: "" }); // Limpiamos el input después de agregar el valor
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      redes: Array.isArray(prev.redes) ? (prev.redes as string[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.redes) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.redes[index];
    if (typeof selectedValue === "object" && selectedValue !== null && "img" in selectedValue && "txt" in selectedValue) {
      setInputValueVal(selectedValue as { img: string; txt: string });
    } else {
      setInputValueVal({ img: "", txt: "" });
    }

    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Redes</h2>

      <div className="grid w-full items-center gap-1.5 !text-black">
        <Label htmlFor="pictureRed">redes</Label>
        <Input id="pictureRed" type="text" placeholder="Icono" className='h-30' value={inputValueVal.img} onChange={(e) => setInputValueVal({ ...inputValueVal, img: e.target.value })} />
        <Input id="linkRed" type="text" placeholder="Link" className='h-30 placeholder-gray-500' value={inputValueVal.txt} onChange={(e) => setInputValueVal({ ...inputValueVal, txt: e.target.value })} />
        <Button variant={'azul'} onClick={handleAgregar}>{editIndex == null ? 'Agregar' : 'Actualizar'} Red</Button>
      </div>
      <div>
        <div>
          <h3 className="text-lg font-semibold">Redes agregadas:</h3>
          <ul className="list-disc pl-5">
            {Array.isArray(formData.redes) &&
              formData.redes.every(
                (item) => typeof item === "object" && "img" in item && typeof item.img === "string" && typeof item.txt === "string"
              ) ? (
              (formData.redes as { img: string; txt: string }[]).map((red: { img: string; txt: string }, index: number) => (
                <li key={index} className="flex items-center gap-2">
                  <span>{red.txt} - {red.img}</span>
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
    </>
  )
}