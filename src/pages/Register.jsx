import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services';
import { UserPlus, User, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import '../styles/theme.css';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await authService.register(username, password);
      alert('Đăng ký thành công! Hãy đăng nhập để bắt đầu.');
      navigate('/login');
    } catch (err) {
      setError('Tên đăng nhập đã tồn tại hoặc lỗi máy chủ.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container fade-in" style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
      <div className="auth-card" style={{ boxShadow: 'var(--shadow-premium)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ 
            background: 'var(--secondary)', 
            width: '70px', 
            height: '70px', 
            borderRadius: '24px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            margin: '0 auto 1.5rem', 
            color: 'white',
            boxShadow: 'var(--shadow-md)'
          }}>
            <UserPlus size={32} />
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: '900', letterSpacing: '-1px' }}>Gia nhập MiniFood</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Đăng ký để nhận ưu đãi giảm 50% ngay!</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontWeight: '700', fontSize: '0.85rem', color: 'var(--text-muted)' }}>TÊN TÀI KHOẢN</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Nhập tên đăng nhập..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={{ width: '100%', padding: '1rem 1rem 1rem 3.2rem', borderRadius: 'var(--radius-md)', border: '2px solid #f1f5f9', fontSize: '1rem', outline: 'none' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontWeight: '700', fontSize: '0.85rem', color: 'var(--text-muted)' }}>MẬT KHẨU</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                type="password"
                placeholder="Tối thiểu 6 ký tự..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ width: '100%', padding: '1rem 1rem 1rem 3.2rem', borderRadius: 'var(--radius-md)', border: '2px solid #f1f5f9', fontSize: '1rem', outline: 'none' }}
              />
            </div>
          </div>

          {error && <div style={{ color: 'var(--error)', background: '#fff1f2', padding: '12px', borderRadius: '12px', marginBottom: '1.5rem', fontSize: '0.9rem', textAlign: 'center', border: '1px solid #fee2e2' }}>{error}</div>}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', padding: '1.1rem', fontSize: '1.1rem', gap: '0.8rem' }}
          >
            {loading ? 'Đang khởi tạo...' : 'Tạo tài khoản ngay'}
            <ArrowRight size={20} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--success)', fontSize: '0.85rem', fontWeight: '700', marginBottom: '1.5rem' }}>
              <ShieldCheck size={16} /> Bảo mật thông tin người dùng 100%
           </div>
          <p style={{ color: 'var(--text-muted)' }}>
            Đã là thành viên? {' '}
            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '800', textDecoration: 'none' }}>Đăng nhập</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;