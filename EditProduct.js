import React, { useEffect, useState } from 'react';
import API from '../api';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditProduct(){
  const { id } = useParams();
  const [form, setForm] = useState({ name:'', description:'', price:0, category:'', stock:0});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setForm({ name: data.name, description: data.description, price: data.price, category: data.category, stock: data.stock });
      } catch (err) {
        alert('Failed to load product');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, navigate]);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/products/${id}`, form);
      navigate('/');
    } catch (err) {
      alert('Failed to update');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Edit Product</h2>
      <form className="form" onSubmit={onSubmit}>
        <label>Product Name<input name="name" required value={form.name} onChange={onChange} /></label>
        <label>Description<textarea name="description" value={form.description} onChange={onChange} /></label>
        <label>Price<input type="number" min="0" step="0.01" name="price" required value={form.price} onChange={onChange} /></label>
        <label>Category<input name="category" value={form.category} onChange={onChange} /></label>
        <label>Stock Quantity<input type="number" min="0" name="stock" value={form.stock} onChange={onChange} /></label>
        <div className="form-actions">
          <button className="btn" type="submit">Save Changes</button>
        </div>
      </form>
    </div>
  );
}
