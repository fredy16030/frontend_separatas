import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { separataService } from '../services/api';

const SeparataList = () => {
  const [separatas, setSeparatas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSeparatas();
  }, []);

  const loadSeparatas = async () => {
    try {
      const response = await separataService.getAll();
      setSeparatas(response.data);
    } catch (error) {
      console.error('Error loading separatas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta separata?')) {
      try {
        await separataService.delete(id);
        loadSeparatas();
      } catch (error) {
        alert('Error al eliminar');
      }
    }
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Listado de Separatas</h2>
        <Link to="/create" className="btn btn-primary">Nueva Separata</Link>
      </div>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th>Tipo Promo</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {separatas.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{new Date(s.start_date).toLocaleString()}</td>
              <td>{new Date(s.end_date).toLocaleString()}</td>
              <td>{s.promotion_type}</td>
              <td>{s.is_active ? 'Activa' : 'Inactiva'}</td>
              <td>
                <Link to={`/edit/${s.id}`} className="btn btn-sm btn-info me-2">Editar</Link>
                <button onClick={() => handleDelete(s.id)} className="btn btn-sm btn-danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SeparataList;
