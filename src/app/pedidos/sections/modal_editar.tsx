'use client';
import { useEffect, useState } from "react";
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/context/AuthContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  id: number;
  estado: string;
  setIsActualizado: React.Dispatch<React.SetStateAction<number>>;
}
let estados: { estado: string; texto: string }[] = [];
// const estados = [
//   { estado: '1', texto: 'Procesando' },
//   { estado: '2', texto: 'Preparando' },
//   { estado: '3', texto: 'Disponible' },
//   { estado: '4', texto: 'Enviado' },
//   { estado: '5', texto: 'Entregado' }
// ];

interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}

export default function Modal_editar({ id, estado, setIsActualizado }: Props) {
  const [estadoSeleccionado, setEstadoSeleccionado] = useState(estado);
  const [fechaEntrega, setFechaEntrega] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const router = useRouter();
  const { setLoged, loged } = useAuth();




  if (loged?.roles?.some(role => role == 1 || role == 5)) {
    estados = [
      { estado: '1', texto: 'Procesando' },
      { estado: '2', texto: 'Preparando' },
      { estado: '3', texto: 'Disponible' },
    ];
  }

  if (loged?.roles?.some(role => role == 1 || role == 4)) {
    estados = [
      { estado: '3', texto: 'Disponible' },
      { estado: '4', texto: 'Enviado' },
      { estado: '5', texto: 'Entregado' }
    ];
  }

  useEffect(() => {
    if (isEditModalOpen) {
      setEstadoSeleccionado(estado);
    }
  }, [isEditModalOpen, estado]);

  async function guardarCambiosPedido() {
    // let _body = {}
    // if (estadoSeleccionado == '5') {
    //   _body = { estado: estadoSeleccionado, fecha_entrega: new Date() };
    // } else {
    //   _body = { estado: estadoSeleccionado };
    // }

    try {
      const response = await fetch(`http://localhost:8000/api/pedidos/update_pedido/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ estado: estadoSeleccionado, fecha_entrega: fechaEntrega }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || response.statusText);
      }

      const data = await response.json();

      Swal.fire({
        title: 'Éxito',
        text: data.message,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
      setIsActualizado((prev) => prev + 1);
      setIsEditModalOpen(false);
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

      if (err?.status === 403) {
        Swal.fire('Error', 'No tiene permisos para realizar esta acción.', 'error');
        return;
      }

      if (err?.code === '23000') {
        Swal.fire('Error', 'Ya existe una categoría con ese nombre.', 'error');
        return;
      }
      Swal.fire('Error', 'Ocurrió un error inesperado', 'error');
    }
  }

  return (
    <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
      <DialogTrigger className="text-blue-500 hover:underline text-14">
        Editar estado
      </DialogTrigger>
      <DialogContent className="w-auto max-w-4xl">
        <DialogHeader className="hidden">
          <DialogTitle></DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <div className="bg-white py-6 px-10 rounded-lg shadow-md">
          <div className="space-y-4 p-4">
            {/* Campo Estado */}
            <div className="space-y-2">
              <label className="text-18 font-semibold text-gray-700">Estado:</label>
              <Select
                value={estadoSeleccionado}
                onValueChange={(value) => setEstadoSeleccionado(value)}
              >
                <SelectTrigger className="w-180 h-45">
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {estados.map((estado) => (
                    <SelectItem key={estado.estado} value={estado.estado.toString()}>
                      {estado.texto}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            { }
            {(loged?.roles?.some(role => role == 1 || role == 4)) && (
              <div className="space-y-2">
                <label className="text-18 font-semibold text-gray-700">Fecha de entrega:</label>
                <Input
                  type="date"
                  value={fechaEntrega}
                  onChange={(e) => setFechaEntrega(e.target.value)}
                  className="w-full h-45 border border-gray-300 rounded-md p-2"
                />
              </div>
            )}
            {/* Botones */}
            <div className="flex justify-end space-x-2 pt-4">
              <Button
                variant="blue"
                size="sm"
                className="mb-16 h-30 px-10"
                onClick={async () => {
                  // Cerrar el modal de edición primero
                  setIsEditModalOpen(false);

                  // Esperar un momento para que se cierre completamente
                  await new Promise(resolve => setTimeout(resolve, 100));

                  const result = await Swal.fire({
                    title: '¿Estás seguro?',
                    text: `¿Quieres cambiar el estado del pedido #${id}?`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Sí, cambiar',
                    cancelButtonText: 'Cancelar'
                  });

                  if (result.isConfirmed) {
                    await guardarCambiosPedido();
                  }
                }}
              >
                Guardar Cambios
              </Button>
            </div>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}