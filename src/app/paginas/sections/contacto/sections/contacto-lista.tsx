import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface ListaSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | { ico: string; txt: string; link: string; tipo: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | { ico: string; txt: string; link: string; tipo: string }[] | null }>>;
}

export default function ListaContacto({
  formData,
  setFormData,
}: ListaSectionProps) {
  const [inputLinks, setInputLinks] = useState({ ico: "", txt: "", link: "", tipo: "" });
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleAgregar = () => {
    if (!inputLinks.ico.trim() || !inputLinks.txt.trim() || !inputLinks.link.trim() || !inputLinks.tipo.trim()) {
      alert("El campo no puede estar vacío.");
      return;
    }
    setFormData((prev) => {
      const links: { ico: string; txt: string; link: string; tipo: string }[] = Array.isArray(prev.links) ? [...prev.links] as { ico: string; txt: string; link: string; tipo: string }[] : [];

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

    setInputLinks({ ico: "", txt: "", link: "", tipo: "" }); // Limpiamos el input después de agregar el valor
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      links: Array.isArray(prev.links) ? (prev.links as string[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.links) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.links[index];
    if (typeof selectedValue === "object" && selectedValue !== null && "ico" in selectedValue && "txt" in selectedValue && "link" in selectedValue && "tipo" in selectedValue) {
      setInputLinks(selectedValue as { ico: string; txt: string; link: string; tipo: string });
    } else {
      setInputLinks({ ico: "", txt: "", link: "", tipo: "" });
    }

    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Links Contacto</h2>
      <div className="grid w-full items-center gap-1.5 !text-black">
        <Label htmlFor="iconContacto">Links de Contacto</Label>
        <Input id="iconContacto" type="text" placeholder="Icono" className='h-30' value={inputLinks.ico} onChange={(e) => setInputLinks({ ...inputLinks, ico: e.target.value })} />
        <Input id="textContacto" type="text" placeholder="Texto" className='h-30 placeholder-gray-500' value={inputLinks.txt} onChange={(e) => setInputLinks({ ...inputLinks, txt: e.target.value })} />
        <Input id="linkContacto" type="text" placeholder="Link" className='h-30 placeholder-gray-500' value={inputLinks.link} onChange={(e) => setInputLinks({ ...inputLinks, link: e.target.value })} />
        <Select
          onValueChange={(value) => setInputLinks({ ...inputLinks, tipo: value })}>
          <SelectTrigger className="w-full h-30">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Tipo</SelectLabel>
              <SelectItem value="ninguna">Ninguna</SelectItem>
              <SelectItem value="correo">Correo</SelectItem>
              <SelectItem value="telefono">Telefono</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Button variant={'azul'} onClick={handleAgregar}>{editIndex == null ? 'Agregar' : 'Actualizar'} Contacto</Button>
      </div>
      <div>
        <div>
          <h3 className="text-lg font-semibold">Lista Links Contacto:</h3>
          <ul className="list-disc pl-5">
            {Array.isArray(formData.links) &&
              formData.links.every(
                (item) => typeof item === "object" && "ico" in item && typeof item.ico === "string" && typeof item.txt === "string" && typeof item.link === "string" && typeof item.tipo === "string"
              ) ? (
              (formData.links as { ico: string; txt: string; link: string; tipo: string }[]).map((link: { ico: string; txt: string; link: string; tipo: string }, index: number) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="grid">
                    <span>{link.ico} - {link.txt}</span>
                    <span>{link.link} - {link.tipo}</span>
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