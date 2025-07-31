'use client';
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import Modal from "./sections/modal";
import Modal_editar from "./sections/modal_editar";

interface Pedido {
  id: number;
  estado: number;
  created_at: string;
  fecha_entrega: string | null;
}

export default function Pedidos() {
  const { loged } = useAuth();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [pedidosFiltrados, setPedidosFiltrados] = useState<Pedido[]>([]);
  const [filtroEstado, setFiltroEstado] = useState<number | null>(null);
  const [filtroFecha, setFiltroFecha] = useState<string>(''); // Formato: "YYYY-MM"
  const [isActualizado, setIsActualizado] = useState(0);



  useEffect(() => {
    async function getPedidos() {
      try {
        const response = await fetch('http://localhost:8000/api/pedidos/listar_todos', {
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
        console.log('Pedidos obtenidos:', data.data);
        setPedidos(data.data);
        setPedidosFiltrados(data.data);
      } catch (error) {
        console.error('Error:', error);
      }
    }

    if (loged) {
      getPedidos();
    }
  }, [loged, isActualizado]);

  useEffect(() => {
    let resultado = [...pedidos];

    // Filtrar por estado
    if (filtroEstado !== null) {
      resultado = resultado.filter(pedido => pedido.estado === filtroEstado);
    }

    // Filtrar por mes y año
    if (filtroFecha) {
      resultado = resultado.filter(pedido => {
        const fechaPedido = new Date(pedido.created_at);
        const mesPedido = fechaPedido.getFullYear() + '-' + String(fechaPedido.getMonth() + 1).padStart(2, '0');
        return mesPedido === filtroFecha;
      });
    }

    setPedidosFiltrados(resultado);
  }, [pedidos, filtroEstado, filtroFecha]);

  const formatearFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-PE', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const obtenerEstado = (estado: number) => {
    switch (estado) {
      case 0:
        return { texto: 'Pendiente', clase: 'text-yellow-600 bg-yellow-100' };
      case 1:
        return { texto: 'Procesando', clase: 'text-blue-600 bg-blue-100' };
      case 2:
        return { texto: 'Preparando', clase: 'text-blue-600 bg-blue-100' };
      case 3:
        return { texto: 'Disponible', clase: 'text-blue-600 bg-blue-100' };
      case 4:
        return { texto: 'Enviado', clase: 'text-purple-600 bg-purple-100' };
      case 5:
        return { texto: 'Entregado', clase: 'text-green-600 bg-green-100' };
      default:
        return { texto: 'Desconocido', clase: 'text-gray-600 bg-red-100' };
    }
  };

  const limpiarFiltros = () => {
    setFiltroEstado(null);
    setFiltroFecha('');
  };

  const estados = [
    { valor: 0, texto: 'Procesando' },
    { valor: 1, texto: 'Pendiente' },
    { valor: 2, texto: 'Preparando' },
    { valor: 3, texto: 'Disponible' },
    { valor: 4, texto: 'Enviado' },
    { valor: 5, texto: 'Entregado' },

  ];
  if (!loged?.roles?.some(role => role == 1) && !loged?.roles?.some(role => role == 4) && !loged?.roles?.some(role => role == 5)) {
    return;
  }
  return (
    loged && (
      <div className="h-full ">
        <h2 className="text-30 font-bold mb-6">Pedidos realizados</h2>
        <div className="w-full h-screen overflow-y-auto">
          <div className="mx-auto px-4 py-8">
            {/* Filtros */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold mb-4 text-black">Filtros</h3>
              <div className="flex flex-wrap gap-4 items-center">

                {/* Filtro por Estado */}
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-sm font-medium text-gray-700">Estado:</span>
                  {estados.map((estado) => (
                    <Button
                      key={estado.valor}
                      variant={filtroEstado === estado.valor ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFiltroEstado(filtroEstado === estado.valor ? null : estado.valor)}
                      className="text-xs"
                    >
                      {estado.texto}
                    </Button>
                  ))}
                </div>

                {/* Filtro por Mes y Año */}
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Mes/Año:</span>
                  <input
                    type="month"
                    value={filtroFecha}
                    onChange={(e) => setFiltroFecha(e.target.value)}
                    className="px-3 py-1 border border-gray-300 rounded text-sm"
                    placeholder="Seleccionar mes"
                  />
                </div>

                {/* Botón limpiar filtros */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={limpiarFiltros}
                  className="text-xs"
                >
                  Limpiar filtros
                </Button>

                {/* Contador de resultados */}
                <span className="text-sm text-gray-600">
                  {pedidosFiltrados.length} de {pedidos.length} pedidos
                </span>
              </div>
            </div>

            {/* Tabla */}
            {pedidosFiltrados.length > 0 ? (
              <div className="bg-white rounded-lg shadow">
                <table className="min-w-full table-auto">
                  <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ID Pedido
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Estado
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Fecha de Pedido
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Fecha de Entrega
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Detalles
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pedidosFiltrados.map((pedido) => {
                      const estadoInfo = obtenerEstado(pedido.estado);
                      return (
                        <tr key={pedido.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            #{pedido.id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${estadoInfo.clase}`}>
                              {estadoInfo.texto}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatearFecha(pedido.created_at)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {pedido.fecha_entrega ? pedido.fecha_entrega : 'Sin fecha'}
                          </td>
                          <td>
                            <Modal id={pedido.id} />
                          </td>
                          <td>
                            {pedido.estado !== 5 && pedido.estado !== 0 && (
                              <Modal_editar id={pedido.id} estado={pedido.estado.toString()} setIsActualizado={setIsActualizado} />
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500 text-lg">
                  {pedidos.length === 0
                    ? "No tienes pedidos realizados"
                    : "No se encontraron pedidos con los filtros aplicados"
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  );
}