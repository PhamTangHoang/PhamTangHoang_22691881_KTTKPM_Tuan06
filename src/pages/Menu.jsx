import React, { useEffect, useState } from 'react';
import { foodService } from '../services';
import { useCart } from '../context/CartContext';
import { Loader2, Star, Clock, Plus, Flame } from 'lucide-react';
import '../styles/theme.css';

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const data = await foodService.getFoods();
        setFoods(data);
      } catch (error) {
        console.error('Failed to fetch foods', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  if (loading) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
      </div>
    );
  }

  return (
    <div className="container fade-in">
      <header style={{ 
        margin: '4rem 0 3rem', 
        textAlign: 'center',
        padding: '3rem',
        background: 'var(--primary-light)',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Trang trí Header */}
        <div style={{ position: 'absolute', top: '-20px', right: '-20px', color: 'rgba(255, 77, 33, 0.1)', transform: 'rotate(15deg)' }}>
          <Flame size={150} fill="currentColor" />
        </div>

        <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem', letterSpacing: '-2px' }}>
          Hôm nay ăn gì?
        </h1>
        <p style={{ color: 'var(--text-main)', fontSize: '1.2rem', fontWeight: '500', opacity: 0.8 }}>
          Khám phá {foods.length} món ngon đặc sắc giao tận nơi trong 20 phút.
        </p>
      </header>

      <div className="food-grid">
        {foods.map((food) => (
          <div key={food._id} className="food-card" style={{
            background: 'white',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)',
            transition: 'var(--transition)',
            border: '1px solid #f1f5f9',
            display: 'flex',
            flexDirection: 'column'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-10px)';
            e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
          }}
          >
            {/* Image Section */}
            <div style={{ height: '220px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ 
                position: 'absolute', 
                top: '12px', 
                left: '12px', 
                background: 'var(--primary)', 
                color: 'white', 
                padding: '4px 12px', 
                borderRadius: '50px', 
                fontSize: '0.75rem', 
                fontWeight: '800',
                zIndex: 10,
                boxShadow: '0 4px 10px rgba(255, 77, 33, 0.3)'
              }}>
                BÁN CHẠY
              </div>
              
              <img 
                src={food.image || 'https://via.placeholder.com/400x300?text=Food'} 
                alt={food.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              
              <div style={{ 
                position: 'absolute', 
                bottom: '12px', 
                right: '12px', 
                background: 'rgba(255,255,255,0.95)', 
                padding: '4px 10px', 
                borderRadius: '12px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '4px', 
                fontSize: '0.85rem', 
                fontWeight: 'bold',
                backdropFilter: 'blur(4px)'
              }}>
                <Star size={16} fill="#fb2" color="#fb2" /> 4.9
              </div>
            </div>

            {/* Content Section */}
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', lineHeight: '1.2' }}>{food.name}</h3>
                <span style={{ color: 'var(--primary)', fontWeight: '900', fontSize: '1.2rem' }}>
                  {food.price.toLocaleString()}đ
                </span>
              </div>
              
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>
                {food.description}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  <Clock size={16} /> 15-25 phút
                </span>
                <button 
                  onClick={() => addToCart(food)} 
                  className="btn btn-primary" 
                  style={{ borderRadius: '12px', padding: '0.6rem 1.2rem' }}
                >
                  <Plus size={18} /> Thêm
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;