import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/products');
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Error fetching');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      alert('Failed to delete');
    }
  };

  return (
    <div>
      <h2>Product Dashboard</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && products.length === 0 && <p>No products found. Add some!</p>}
      <div className="table">
        <div className="table-row table-head">
          <div>Name</div><div>Description</div><div>Category</div><div>Price</div><div>Stock</div><div>Actions</div>
        </div>
        {products.map(p => (
          <div key={p._id} className="table-row">
            <div>{p.name}</div>
            <div className="desc">{p.description}</div>
            <div>{p.category}</div>
            <div>₹{p.price}</div>
            <div>{p.stock}</div>
            <div className="actions">
              <Link to={`/edit/${p._id}`} className="btn">Update</Link>
              <button onClick={() => handleDelete(p._id)} className="btn danger">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
