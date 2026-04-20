import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, Utensils, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/theme.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Sale Announcement Bar */}
      <div style={{ 
        background: 'var(--secondary)', 
        color: 'white', 
        textAlign: 'center', 
        fontSize: '0.8rem', 
        padding: '10px 0',
        fontWeight: '600',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px'
      }}>
        <Zap size={14} fill="currentColor" />
        FLASH SALE: GIẢM 50% CHO ĐƠN HÀNG ĐẦU TIÊN
        <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>LẤY MÃ NGAY</Link>
      </div>

      <nav className="navbar">
        <div className="container nav-content">
          {/* Logo hiện đại với background nổi */}
          <Link to="/" className="nav-link" style={{ 
            fontSize: '1.6rem', 
            fontWeight: '900', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.7rem', 
            color: 'var(--text-main)' 
          }}>
            <div style={{ 
              background: 'var(--primary)', 
              padding: '8px', 
              borderRadius: '14px', 
              color: 'white',
              display: 'flex',
              boxShadow: 'var(--shadow-md)'
            }}>
              <Utensils size={24} />
            </div>
            <span style={{ letterSpacing: '-1px' }}>MiniFood</span>
          </Link>

          <div className="nav-links">
            <Link to="/" className="nav-link">Thực đơn</Link>
            <Link to="/orders" className="nav-link">Đơn hàng</Link>
            
            {/* Cart Icon được thiết kế lại */}
            <Link to="/cart" className="nav-link" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              position: 'relative',
              background: 'var(--primary-light)',
              padding: '10px 14px',
              borderRadius: '14px',
              color: 'var(--primary)'
            }}>
              <ShoppingCart size={22} />
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </Link>

            <div style={{ width: '1px', height: '24px', background: '#e2e8f0', margin: '0 8px' }} />

            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Thành viên</p>
                  <p style={{ fontWeight: '800', fontSize: '0.95rem' }}>{user.username}</p>
                </div>
                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.6rem' }}>
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary">Đăng nhập</Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;