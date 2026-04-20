import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services';
import { useAuth } from '../context/AuthContext';
import { LogIn, Lock, User, AlertCircle, ChevronRight } from 'lucide-react';
import '../styles/theme.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await authService.login(username, password);
      login(data.user);
      console.log(data.user)
      if (data.user.role === "ADMIN") {
        navigate("/admin");
    } else {
        navigate("/");
    }
      
    } catch (err) {
      setError('Tên đăng nhập hoặc mật khẩu không chính xác.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container fade-in" style={{ display: 'flex', justifyContent: 'center', padding: '4rem 0' }}>
      <div className="auth-card" style={{ border: '1px solid rgba(255, 77, 33, 0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--primary), #ff7849)', 
            width: '70px', 
            height: '70px', 
            borderRadius: '22px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            margin: '0 auto 1.5rem', 
            color: 'white',
            boxShadow: 'var(--shadow-md)',
            transform: 'rotate(-5deg)'
          }}>
            <LogIn size={32} />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>Chào mừng trở lại!</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Đăng nhập để tiếp tục khám phá món ngon.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontWeight: '700', fontSize: '0.9rem', color: 'var(--secondary)' }}>TÊN ĐĂNG NHẬP</label>
            <div style={{ position: 'relative' }}>
              <User size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Ví dụ: minifood_user"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="input-modern"
                style={{ 
                  width: '100%', 
                  padding: '1rem 1rem 1rem 3rem', 
                  borderRadius: 'var(--radius-md)', 
                  border: '2px solid #f1f5f9', 
                  fontSize: '1rem', 
                  outline: 'none',
                  transition: 'var(--transition)'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontWeight: '700', fontSize: '0.9rem', color: 'var(--secondary)' }}>MẬT KHẨU</label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input-modern"
                style={{ 
                  width: '100%', 
                  padding: '1rem 1rem 1rem 3rem', 
                  borderRadius: 'var(--radius-md)', 
                  border: '2px solid #f1f5f9', 
                  fontSize: '1rem', 
                  outline: 'none',
                  transition: 'var(--transition)'
                }}
              />
            </div>
          </div>

          <div style={{ textAlign: 'right', marginBottom: '1.5rem' }}>
            <Link to="/forgot-password" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Quên mật khẩu?</Link>
          </div>

          {error && (
            <div style={{ 
              background: '#fff1f2', 
              color: 'var(--error)', 
              padding: '12px', 
              borderRadius: '12px', 
              marginBottom: '1.5rem', 
              fontSize: '0.9rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              border: '1px solid #fee2e2'
            }}>
              <AlertCircle size={18} /> {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', boxShadow: 'var(--shadow-md)' }}
          >
            {loading ? 'Đang xử lý...' : 'Đăng nhập ngay'}
            {!loading && <ChevronRight size={20} />}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid #f1f5f9' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Chưa có tài khoản? {' '}
            <Link to="/register" style={{ color: 'var(--secondary)', fontWeight: '800', textDecoration: 'none', borderBottom: '2px solid var(--primary)' }}>
              Đăng ký miễn phí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;