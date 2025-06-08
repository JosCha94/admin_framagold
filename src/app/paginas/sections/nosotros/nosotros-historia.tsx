import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface HistoriasSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function NosotrosHistoria({
  formData,
  setFormData,
  handleInputChange,
}: HistoriasSectionProps) {

  const [inputValueHis, setInputValueHis] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);


  const handleAgregar = () => {
    if (!inputValueHis.trim()) {
      alert("El campo no puede estar vacío.");
      return;
    }

    setFormData((prev) => {
      const listaHistoria: string[] = Array.isArray(prev.listaHistoria) ? [...(prev.listaHistoria as string[])] : [];

      if (editIndex !== null) {
        // Actualiza el valor en el índice en edición
        listaHistoria[editIndex] = inputValueHis;
      } else {
        // Agrega el valor al final si no hay un índice en edición
        listaHistoria.push(inputValueHis);
      }

      return {
        ...prev,
        listaHistoria,
      };
    });

    // Limpia el input y el índice en edición
    setInputValueHis("");
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      listaHistoria: Array.isArray(prev.listaHistoria) ? (prev.listaHistoria as string[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.listaHistoria) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.listaHistoria[index];
    setInputValueHis(typeof selectedValue === "string" ? selectedValue : "");

    // Guarda el índice del elemento que se está editando
    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Historia</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="tituloHistoria">Titulo Historia</Label>
        <Input id="tituloHistoria" type="text" className='h-30' value={typeof formData.tituloHistoria === 'string' ? formData.tituloHistoria : ''} onChange={handleInputChange} />
      </div>
      <div className="grid w-full  items-center gap-1.5 !text-black">
        <Label htmlFor="pictureHistoria">Imagen Historia</Label>
        <Input
          id="pictureHistoria"
          type="text"
          className="h-30"
          value={typeof formData.pictureHistoria === 'string' ? formData.pictureHistoria : ''}
          onChange={handleInputChange}
        />
      </div>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="listaHistoria">Lista Historia</Label>
        <Input id='listaHistoria' type="text" className="h-30" value={inputValueHis} onChange={(e) => setInputValueHis(e.target.value)} />
        <Button variant={'azul'} onClick={() => { handleAgregar() }}>{editIndex == null ? 'Agregar' : 'Actualizar'} Historia</Button>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Lista Historias:</h3>
        <ul className="list-disc pl-5">
          {Array.isArray(formData.listaHistoria) && typeof formData.listaHistoria[0] === "string" ? (
            (formData.listaHistoria as string[]).map((valor: string, index: number) => (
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