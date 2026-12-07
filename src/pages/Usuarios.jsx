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