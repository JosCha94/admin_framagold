import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ValoresSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function NosotrosValores({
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
      const valores: { img: string; txt: string }[] = Array.isArray(prev.valores) ? [...prev.valores] as { img: string; txt: string }[] : [];

      if (editIndex !== null) {
        // console.log("editando", editIndex);
        // console.log("valores", valores);
        valores[editIndex] = inputValueVal; // Actualiza el valor en el índice en edición
      } else {
        // console.log("valores", valores);
        valores.push(inputValueVal); // Agrega el valor al final si no hay un índice en edición        
      }
      return {
        ...prev,
        valores

      };
    });

    setInputValueVal({ img: "", txt: "" }); // Limpiamos el input después de agregar el valor
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      valores: Array.isArray(prev.valores) ? (prev.valores as string[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.valores) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.valores[index];
    if (typeof selectedValue === "object" && selectedValue !== null && "img" in selectedValue && "txt" in selectedValue) {
      setInputValueVal(selectedValue as { img: string; txt: string });
    } else {
      setInputValueVal({ img: "", txt: "" });
    }

    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Valores</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloValores">Titulo Valores</Label>
        <Input id="tituloValores" type="text" className='h-30' value={typeof formData.tituloValores === 'string' ? formData.tituloValores : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="subtituloValores">Subtitulo Valores</Label>
        <Input id="subtituloValores" type="text" className='h-30' value={typeof formData.subtituloValores === 'string' ? formData.subtituloValores : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full items-center gap-1.5 !text-black">
        <Label htmlFor="pictureValor">Valores</Label>
        <Input id="pictureValor" type="text" placeholder="Imagen" className='h-30' value={inputValueVal.img} onChange={(e) => setInputValueVal({ ...inputValueVal, img: e.target.value })} />
        <Input id="textValor" type="text" placeholder="Nombre" className='h-30 placeholder-gray-500' value={inputValueVal.txt} onChange={(e) => setInputValueVal({ ...inputValueVal, txt: e.target.value })} />
        <Button variant={'azul'} onClick={handleAgregar}>{editIndex == null ? 'Agregar' : 'Actualizar'} Valor</Button>
      </div>
      <div>
        <div>
          <h3 className="text-lg font-semibold">Valores agregados:</h3>
          <ul className="list-disc pl-5">
            {Array.isArray(formData.valores) &&
              formData.valores.every(
                (item) => typeof item === "object" && typeof item.img === "string" && typeof item.txt === "string"
              ) ? (
              (formData.valores as { img: string; txt: string }[]).map((valor: { img: string; txt: string }, index: number) => (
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
    </>
  )
}