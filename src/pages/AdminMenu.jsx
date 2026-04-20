import React, { useEffect, useState } from 'react';
import { foodService } from '../services';
import { Loader2, Plus, Edit3, Trash2, X, Save } from 'lucide-react';
import '../styles/theme.css';

const AdminMenu = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', description: '', image: '' });

  const fetchFoods = async () => {
    try {
      const data = await foodService.getFoods();
      setFoods(data);
    } catch (error) { console.error(error); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchFoods(); }, []);

  const handleOpenModal = (food = null) => {
    if (food) {
      setEditingFood(food);
      setFormData({ name: food.name, price: food.price, description: food.description, image: food.image });
    } else {
      setEditingFood(null);
      setFormData({ name: '', price: '', description: '', image: '' });
    }
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa món này?')) {
      try {
        await foodService.deleteFood(id);
        fetchFoods();
      } catch (error) { alert('Xóa thất bại!'); }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFood) {
        await foodService.updateFood(editingFood._id, formData);
      } else {
        await foodService.createFood(formData);
      }
      setIsModalOpen(false);
      fetchFoods();
    } catch (error) { alert('Lưu thất bại!'); }
  };

  if (loading) return <div className="container" style={{textAlign: 'center', padding: '5rem'}}><Loader2 className="animate-spin" size={48} /></div>;

  return (
    <div className="container fade-in" style={{ padding: '3rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Quản lý Thực đơn (Admin)</h1>
        <button onClick={() => handleOpenModal()} className="btn btn-primary">
          <Plus size={20} /> Thêm món mới
        </button>
      </div>

      <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <tr>
              <th style={{ padding: '1.2rem' }}>Món ăn</th>
              <th style={{ padding: '1.2rem' }}>Giá</th>
              <th style={{ padding: '1.2rem' }}>Mô tả</th>
              <th style={{ padding: '1.2rem', textAlign: 'right' }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {foods.map((food) => (
              <tr key={food._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '1.2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={food.image || 'https://via.placeholder.com/50'} alt="" style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                  <span style={{ fontWeight: '700' }}>{food.name}</span>
                </td>
                <td style={{ padding: '1.2rem', color: 'var(--primary)', fontWeight: '700' }}>{food.price.toLocaleString()}đ</td>
                <td style={{ padding: '1.2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{food.description?.substring(0, 50)}...</td>
                <td style={{ padding: '1.2rem', textAlign: 'right' }}>
                  <button onClick={() => handleOpenModal(food)} className="btn-icon" style={{ color: 'blue', marginRight: '1rem' }}><Edit3 size={18} /></button>
                  <button onClick={() => handleDelete(food._id)} className="btn-icon" style={{ color: 'red' }}><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL FORM */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="auth-card" style={{ width: '100%', maxWidth: '500px', margin: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2>{editingFood ? 'Sửa món ăn' : 'Thêm món ăn mới'}</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><X /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input type="text" placeholder="Tên món" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="input-modern" required />
              <input type="number" placeholder="Giá (VNĐ)" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="input-modern" required />
              <textarea placeholder="Mô tả" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="input-modern" rows="3" />
              <input type="text" placeholder="URL Hình ảnh" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} className="input-modern" />
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                <Save size={20} /> {editingFood ? 'Cập nhật' : 'Lưu món ăn'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMenu;