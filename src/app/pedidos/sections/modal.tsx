'use client';
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface Props {
  id: number;
}

function formatNumber(value: number, decimals: number = 2) {
  return value?.toLocaleString('es-PE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) ?? '';
}

interface PedidoItem {
  producto: string;
  marca: string;
  presentacion: string;
  lote: string;
  cantidad: number;
  precio_unitario: number;
  subtotal: number;
  presentacion_comercial: string;
  unidad_medida: string;
  forma_farmaceutica: string;
  cant_x_empaque: number;
  concentracion: number;

}

export default function Modal({ id }: Props) {
  const [pedido, setPedido] = useState<PedidoItem[]>([]);
  const [isOpen, setIsOpen] = useState(false); // Estado para controlar el modal
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function getPedido() {
      if (!isOpen) return; // Solo ejecutar si el modal está abierto

      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost:8000/api/pedidos/ver/${id}`, {
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error('Error del servidor:', errorData);
          throw new Error(errorData.message || response.statusText);
        }

        const data = await response.json();
        console.log('Pedido recibido:', data.data);
        setPedido(data.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setIsLoading(false);
      }
    }

    getPedido();
  }, [isOpen, id]); // Dependencias: isOpen e id

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger className="text-blue-500 hover:underline text-14">
        Ver detalles
      </DialogTrigger>
      <DialogContent className="w-auto max-w-4xl">
        <DialogHeader className="hidden">
          <DialogTitle></DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <div className="bg-white p-4 rounded-lg shadow-md">
          {isLoading ? (
            <div className="text-center py-4">
              <p>Cargando detalles del pedido...</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Producto</th>
                  <th className="text-left p-2">Marca</th>
                  <th className="text-left p-2">Unidad</th>
                  <th className="text-left p-2">Presentación</th>
                  <th className="text-left p-2">Lote</th>
                  <th className="text-right p-2">Cantidad</th>
                  <th className="text-right p-2">Precio Unitario</th>
                  <th className="text-right p-2">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {pedido.map((item, idx) => (
                  <tr key={idx} className="border-b">
                    <td className="p-2">{item.producto}</td>
                    <td className="p-2">{item.marca}</td>
                    <td className="p-2">
                      {item.forma_farmaceutica && item.unidad_medida ? (
                        <>
                          {item.forma_farmaceutica}
                          {item.concentracion}
                          {item.unidad_medida}
                        </>
                      ) : (
                        <>
                          {item.presentacion_comercial}
                          {item.concentracion}
                          {item.unidad_medida}
                        </>
                      )}
                    </td>
                    <td className="p-2">{`${item.presentacion} x ${item.cant_x_empaque} ${item.presentacion_comercial}`}</td>
                    <td className="p-2">{item.lote}</td>
                    <td className="p-2 text-right">{item.cantidad}</td>
                    <td className="p-2 text-right">S/ {formatNumber(item.precio_unitario, 2)}</td>
                    <td className="p-2 text-right">S/ {formatNumber(item.subtotal, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}