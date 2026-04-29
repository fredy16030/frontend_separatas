import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { separataService, productService } from '../services/api';

const SeparataForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    start_date: '',
    end_date: '',
    promotion_type: 'FIXED',
    is_active: true,
    items: []
  });

  useEffect(() => {
    loadProducts();
    if (id) {
      loadSeparata(id);
    }
  }, [id]);

  const loadProducts = async () => {
    const res = await productService.getAll();
    setProducts(res.data);
  };

  const loadSeparata = async (id) => {
    const res = await separataService.getById(id);
    const data = res.data;
    // Format dates for input type="datetime-local"
    data.start_date = data.start_date.substring(0, 16);
    data.end_date = data.end_date.substring(0, 16);
    setFormData(data);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { product: '', promotion_value: 0 }]
    });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const removeItem = (index) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      if (id) {
        await separataService.update(id, formData);
      } else {
        await separataService.create(formData);
      }
      navigate('/');
    } catch (error) {
      if (error.response && error.response.data) {
        setErrors(error.response.data);
      } else {
        alert('Ocurrió un error inesperado');
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>{id ? 'Editar' : 'Crear'} Separata</h2>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Nombre</label>
            <input type="text" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`} value={formData.name} onChange={handleChange} required />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Tipo Promoción</label>
            <select name="promotion_type" className="form-select" value={formData.promotion_type} onChange={handleChange}>
              <option value="FIXED">Descuento Directo (Monto)</option>
              <option value="PERCENTAGE">Porcentaje</option>
            </select>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Fecha Inicio</label>
            <input type="datetime-local" name="start_date" className={`form-control ${errors.start_date ? 'is-invalid' : ''}`} value={formData.start_date} onChange={handleChange} required />
            {errors.start_date && <div className="invalid-feedback">{errors.start_date}</div>}
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Fecha Fin</label>
            <input type="datetime-local" name="end_date" className={`form-control ${errors.end_date ? 'is-invalid' : ''}`} value={formData.end_date} onChange={handleChange} required />
            {errors.end_date && <div className="invalid-feedback">{errors.end_date}</div>}
          </div>
        </div>

        <div className="form-check mb-4">
          <input type="checkbox" name="is_active" className="form-check-input" checked={formData.is_active} onChange={handleChange} />
          <label className="form-check-label">Activa</label>
        </div>

        <h4>Productos</h4>
        {errors.items && <div className="alert alert-danger">{JSON.stringify(errors.items)}</div>}
        
        {formData.items.map((item, index) => (
          <div key={index} className="row mb-3 align-items-end">
            <div className="col-md-5">
              <label className="form-label">Producto</label>
              <select className="form-select" value={item.product} onChange={(e) => updateItem(index, 'product', e.target.value)} required>
                <option value="">Seleccione...</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name} (Base: ${p.base_price})</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Valor Promoción</label>
              <input type="number" step="0.01" className="form-control" value={item.promotion_value} onChange={(e) => updateItem(index, 'promotion_value', e.target.value)} required />
            </div>
            <div className="col-md-3">
              <button type="button" className="btn btn-danger" onClick={() => removeItem(index)}>Eliminar</button>
            </div>
          </div>
        ))}
        
        <button type="button" className="btn btn-secondary mb-4" onClick={addItem}>+ Agregar Producto</button>
        
        <div className="mt-4">
          <button type="submit" className="btn btn-success me-2">Guardar</button>
          <button type="button" className="btn btn-light" onClick={() => navigate('/')}>Cancelar</button>
        </div>
      </form>
    </div>
  );
};

export default SeparataForm;
