import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const { usuario } = useAuth();
  const [stats, setStats] = useState({
    ventasHoy: 0,
    cantidadHoy: 0,
    stockBajo: 0,
    desglose: []
  });
    useEffect(() => {
    api.get('/ventas/resumen').then(res => setStats(res.data)).catch(console.error);
  }, []);
