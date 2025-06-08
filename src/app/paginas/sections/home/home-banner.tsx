import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface CertificadosSectionProps {
  formData: { [key: string]: string | string[] | { img: string; txt: string }[] | null };
  setFormData: React.Dispatch<React.SetStateAction<{ [key: string]: string | string[] | { img: string; txt: string }[] | null }>>;
}

export default function ImagesBanner({
  formData,
  setFormData,
}: CertificadosSectionProps) {

  const [inputImgBan, setInputImgBan] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);


  const handleAgregarCertificado = () => {
    if (!inputImgBan.trim()) {
      alert("El campo no puede estar vacío.");
      return;
    }

    setFormData((prev) => {
      const imgBanner: string[] = Array.isArray(prev.imgBanner) ? [...(prev.imgBanner as string[])] : [];

      if (editIndex !== null) {
        // Actualiza el valor en el índice en edición
        imgBanner[editIndex] = inputImgBan;
      } else {
        // Agrega el valor al final si no hay un índice en edición
        imgBanner.push(inputImgBan);
      }

      return {
        ...prev,
        imgBanner,
      };
    });

    // Limpia el input y el índice en edición
    setInputImgBan("");
    setEditIndex(null);
  };

  const handleEliminar = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      imgBanner: Array.isArray(prev.imgBanner) ? (prev.imgBanner as string[]).filter((_, i) => i !== index) : [],
    }));
  };

  const handleEditar = (index: number) => {
    if (!formData.imgBanner) return;

    // Establece el valor actual en el input para editarlo
    const selectedValue = formData.imgBanner[index];
    setInputImgBan(typeof selectedValue === "string" ? selectedValue : "");

    // Guarda el índice del elemento que se está editando
    setEditIndex(index);
  };
  return (
    <>
      <h2 className='md:col-span-2 text-32 text-center font-semibold py-10'>Banner</h2>
      <div className="grid w-full  items-center gap-1.5">
        <Label htmlFor="imgBanner">Imagen</Label>
        <Input id='imgBanner' type="text" placeholder="Imagen" className="h-30" value={inputImgBan} onChange={(e) => setInputImgBan(e.target.value)} />
        <Button variant={'azul'} onClick={() => { handleAgregarCertificado() }}>{editIndex == null ? 'Agregar' : 'Actualizar'} Imagen</Button>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Lista Imagenes:</h3>
        <ul className="list-disc pl-5">
          {Array.isArray(formData.imgBanner) && typeof formData.imgBanner[0] === "string" ? (
            (formData.imgBanner as string[]).map((valor: string, index: number) => (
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