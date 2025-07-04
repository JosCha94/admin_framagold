'use client'

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';

interface CustomError {
  status?: number;
  message?: string;
  code?: string;
}

export default function User() {
  const { loged, setLoged } = useAuth();
  const [editar, setEditar] = useState(false);
  const [editarPass, setEditarPass] = useState(false);
  const [userData, setUserData] = useState({
    user: loged?.user || '',
    email: loged?.email || ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: ''
  });

  useEffect(() => {
    if (loged) {
      setUserData({
        user: loged.user,
        email: loged.email
      });
    }
  }, [loged]);

  const actualizarDatos = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/user/edit_usr', {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: userData.user,
          email: userData.email
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setUserData({
          user: loged?.user || '',
          email: loged?.email || ''
        });
        console.error('Error en la solicitud:', data);
        throw {
          status: response.status,
          message: data.message || response.statusText,
          code: data.code || null,
        };
      }

      // Actualizar el contexto con los nuevos datos
      setLoged({
        ...loged,
        user: userData.user,
        email: userData.email,
        roles: loged?.roles ?? []
      });
      setEditar(false);

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: 'Datos actualizados correctamente',
        timer: 2000,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error('Error:', error);

      const err = error as CustomError;
      if (err.status === 401) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Sesión expirada. Inicie sesión para continuar.',
          confirmButtonText: 'Aceptar'
        }).then((result) => {
          if (result.isConfirmed) {
            setLoged(null);
          }
        });
        return;
      }

      if (err.code === '23000') {
        Swal.fire('Error', 'Ya existe un registro con ese correo.', 'error');
        return;
      }

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: ` Error al actualizar los datos: ${err.code || 'Ocurrió un error inesperado'}`,
        confirmButtonText: 'Aceptar'
      });
    }
  };

  const cambiarContrasena = async () => {
    if (!passwordData.currentPassword || !passwordData.newPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Por favor complete todos los campos',
        confirmButtonText: 'Aceptar'
      });
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/user/update_pass', {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          old_password: passwordData.currentPassword,
          new_password: passwordData.newPassword
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || response.statusText);
      }

      setEditarPass(false);
      setPasswordData({ currentPassword: '', newPassword: '' });

      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: 'Contraseña cambiada correctamente',
        timer: 2000,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error('Error:', error);

      const err = error as CustomError;
      if (err.status === 401) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Sesión expirada. Inicie sesión para continuar.',
          confirmButtonText: 'Aceptar'
        }).then((result) => {
          if (result.isConfirmed) {
            setLoged(null);
          }
        });
        return;
      }
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: `${err.message || 'Error al cambiar la contraseña'}`,
        confirmButtonText: 'Aceptar'
      });
    }
  };



  return (
    <div className="grid md:grid-cols-2 grid-cols-1 gap-10">
      <h2 className="col-span-2 text-30 text-center">Usuario Logeado</h2>
      <div className="mx-auto w-300 flex flex-col gap-15">
        <h2 className="text-30 text-center">Datos de usuario</h2>
        <div ><span className="text-18 font-semibold opacity-100">Usuario:</span>
          <Input
            type="text"
            className="h-43"
            value={userData.user}
            disabled={!editar}
            onChange={(e) => setUserData({ ...userData, user: e.target.value })}
          />
        </div>
        <div ><span className="text-18 font-semibold text-black">Email:</span>
          <Input
            type="email"
            className="h-43"
            value={userData.email}
            disabled={!editar}
            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
          />
        </div>
        <div className="mt-15 flex gap-10">
          <Button className="h-45 w-full" variant={'black'} onClick={() => setEditar(!editar)}>{!editar ? 'Editar datos' : 'Cancelar edición'}</Button>
          {editar && (
            <Button className="h-45 w-full" variant={'black'} onClick={actualizarDatos}>Guardar</Button>
          )}
        </div>
      </div>
      <div className="mx-auto w-300 flex flex-col gap-15">
        <h2 className="text-30 text-center">Contraseña</h2>
        <div ><span className="text-18 font-semibold opacity-100">Contraseña actual:</span>
          <Input
            type="password"
            placeholder={editarPass ? "Ingresa la contraseña actual" : ""}
            className="h-43"
            value={passwordData.currentPassword}
            onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
            disabled={!editarPass}
          />
        </div>
        <div ><span className="text-18 font-semibold text-black">Nueva contraseña:</span>
          <Input
            type="password"
            placeholder={editarPass ? "Ingresa la nueva contraseña" : ""}
            className="h-43"
            value={passwordData.newPassword}
            onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
            disabled={!editarPass}
          />
        </div>
        <div className="mt-15 flex gap-10">
          <Button className="h-45 w-full" variant={'black'} onClick={() => setEditarPass(!editarPass)}>{!editarPass ? 'Cambiar contraseña' : 'Cancelar '}</Button>
          {editarPass && (
            <Button className="h-45 w-full" variant={'black'} onClick={cambiarContrasena}>Guardar</Button>
          )}
        </div>

      </div>
    </div>
  )
}