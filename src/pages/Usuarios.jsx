import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { Edit } from 'lucide-react';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nombreUsuario: '',
    password: '',
    rol: 'VENDEDOR'
  });

const cargar = () => api.get('/auth/usuarios').then(res => setUsuarios(res.data));

useEffect(() => {cargar();}, []);
const guardar = async (e) => {e.preventDefault();

  if (form.nombreUsuario.includes(' ')) return toast.error('El nombre de usuario no puede tener espacios');
  if (!form.id && form.password.length < 4) return toast.error('La contraseña debe tener al menos 4 caracteres');
  if (form.id && form.password && form.password.length < 4) return toast.error('La nueva contraseña es muy corta');

  try {
    if (form.id) {
      await api.put(`/auth/usuarios/${form.id}`, form);
      toast.success('Usuario actualizado');
    } else {
      await api.post('/auth/registro', form);
      toast.success('Usuario creado');
    }
    setForm({ id: null, nombreUsuario: '', password: '', rol: 'VENDEDOR' });
    cargar();
  } catch (error) {
    toast.error(error.response?.data?.error || 'Error al guardar');
  }
};

const cambiarEstado = async (id) => {
  if (!window.confirm('¿Seguro que querés cambiar el acceso a este usuario?')) return;
  try {
    await api.put(`/auth/usuarios/${id}/estado`);
    toast.success('Estado actualizado');
    cargar();
  } catch (error) {
    toast.error('Error al cambiar estado');
  }
};

const prepararEdicion = (user) => {
  setForm({ id: user.id, nombreUsuario: user.nombreUsuario, password: '', rol: user.rol });
  window.scrollTo({ top: 0, behavior: 'smooth' });
};