import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function AddProduct(){
  const [form, setForm] = useState({ name:'', description:'', price:0, category:'', stock:0});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await API.post('/products', form);
      navigate('/');
    } catch (err) {
      alert('Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Add Product</h2>
      <form className="form" onSubmit={onSubmit}>
        <label>Product Name<input name="name" required value={form.name} onChange={onChange} /></label>
        <label>Description<textarea name="description" value={form.description} onChange={onChange} /></label>
        <label>Price<input type="number" min="0" step="0.01" name="price" required value={form.price} onChange={onChange} /></label>
        <label>Category<input name="category" value={form.category} onChange={onChange} /></label>
        <label>Stock Quantity<input type="number" min="0" name="stock" value={form.stock} onChange={onChange} /></label>
        <div className="form-actions">
          <button className="btn" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Add Product'}</button>
        </div>
      </form>
    </div>
  );
}
