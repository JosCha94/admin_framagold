import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectLabel,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// 

interface ListaSectionProps {
  formData: { [key: string]: string | string[] | { title: string; txt: string }[] | { txt: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { title: string; txt: string }[] | { txt: string }[] | null }>>;
}

export default function ListaParrafos({
  formData,
  setFormData,
}: ListaSectionProps) {
  const [inputLinks, setInputLinks] = useState({ title: "", txt: "" });
  const [editIndex, setEditIndex] = useState<number | null>(null);
  console.log("formData", formData);
  // ----- Agregar un nuevo parrafo -----
  const handleAgregar = () => {
    if (!inputLinks.txt.trim()) {
      alert("El campo de texto no puede estar vacío.");
      return;
    }
    setFormData((prev) => {
      const links: { title: string; txt: string; }[] = Array.isArray(prev.links) ? [...prev.links] as { title: string; txt: string }[] : [];

      if (editIndex !== null) {
        // console.log("editando", editIndex);
        // console.log("links", links);
        links[editIndex] = inputLinks; // Actualiza el valor en el índice en edición
      } else {
        // console.log("links", links);
        links.push(inputLinks); // Agrega el valor al final si no hay un índice en edición        
      }
      return {
        ...prev,
        links

      };
    });

    setInputLinks({ title: "", txt: "" }); // Limpiamos el input después de agregar el valor
    setEditIndex(null);
  };

  // ----- Eliminar un parrafo -----
  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      links: Array.isArray(prev.links)
        ? (prev.links as { title: string; txt: string }[]).filter((_, i) => i !== index)
        : [],
    }));
  };

  // ----- Editar un parrafo -----  
  const handleEditar = (index: number) => {
    if (!formData.links) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.links[index];
    if (typeof selectedValue === "object" && selectedValue !== null && "title" in selectedValue && "txt" in selectedValue) {
      setInputLinks(selectedValue as { title: string; txt: string });
    } else {
      setInputLinks({ title: "", txt: "" });
    }

    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Parrafos</h2>
      <div className="grid w-full h-fit items-center gap-1.5 !text-black">
        <Label htmlFor="parrafo-title">Parrafo</Label>
        <Input id="parrafo-title" type="text" placeholder="Titulo" className='h-30 placeholder-gray-400' value={inputLinks.title} onChange={(e) => setInputLinks({ ...inputLinks, title: e.target.value })} />
        <Textarea id="parrafo-text" placeholder="Texto" className='h-80 placeholder-gray-500' value={inputLinks.txt} onChange={(e) => setInputLinks({ ...inputLinks, txt: e.target.value })} />


        <Button variant={'azul'} onClick={handleAgregar}>{editIndex == null ? 'Agregar' : 'Actualizar'} Parrafo</Button>
      </div>
      <div>
        <div>
          <h3 className="text-lg font-semibold">Lista de parrafos:</h3>
          <ul className="list-disc pl-5">
            {Array.isArray(formData.links) &&
              formData.links.every(
                (item) => typeof item === "object" && "txt" in item && typeof item.txt === "string" &&
                  item.txt.trim() !== "") ? (
              (formData.links as { title: string; txt: string }[]).map((link: { title: string; txt: string }, index: number) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="grid">
                    <strong>{link.title}</strong>
                    <p>{link.txt}</p>
                  </div>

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