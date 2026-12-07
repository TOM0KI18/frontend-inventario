import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Historial() {
  const [ventas, setVentas] = useState([]);
  const { usuario } = useAuth();
    const cargar = () => api.get('/ventas').then(res => setVentas(res.data));

  useEffect(() => {
    cargar();
  }, []);