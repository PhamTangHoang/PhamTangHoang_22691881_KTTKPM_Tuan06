import React, { useEffect, useState } from 'react';
import { orderService } from '../services';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Clock, CheckCircle, Package, ChevronRight, Loader2, Calendar } from 'lucide-react';
import '../styles/theme.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }

    const fetchOrders = async () => {
      try {
        const data = await orderService.getOrders();
        const userOrders = data.filter(o => o.userId === (user.id || user._id)).reverse();
        setOrders(userOrders);
      } catch (error) {
        console.error('Failed to fetch orders', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container fade-in" style={{ textAlign: 'center', padding: '8rem 0' }}>
        <div style={{ background: 'var(--primary-light)', width: '100px', height: '100px', borderRadius: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', color: 'var(--primary)' }}>
          <Package size={48} />
        </div>
        <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Bạn chưa có đơn hàng nào</h2>
        <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem' }}>Thưởng thức ngay những món ăn nóng hổi chỉ với vài bước đặt hàng.</p>
        <Link to="/" className="btn btn-primary">Đặt món ngay</Link>
      </div>
    );
  }

  return (
    <div className="container fade-in" style={{ padding: '4rem 0' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '900' }}>Lịch sử đơn hàng</h1>
        <p style={{ color: 'var(--text-muted)' }}>Theo dõi và quản lý các món ăn bạn đã đặt.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {orders.map((order) => (
          <div key={order._id} style={{ 
            background: 'white', 
            padding: '1.5rem 2rem', 
            borderRadius: 'var(--radius-md)', 
            boxShadow: 'var(--shadow-sm)',
            display: 'grid',
            gridTemplateColumns: 'auto 1fr auto auto',
            alignItems: 'center',
            gap: '2rem',
            border: '1px solid #f1f5f9',
            transition: 'var(--transition)'
          }}
          className="order-card-row"
          >
            {/* Order Icon */}
            <div style={{ 
              width: '56px', 
              height: '56px', 
              background: order.status === 'PAID' ? '#f0fdf4' : '#fff7ed', 
              borderRadius: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: order.status === 'PAID' ? 'var(--success)' : '#f97316' 
            }}>
               <Package size={28} />
            </div>

            {/* Info */}
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                Mã đơn: #{order._id?.substring(order._id.length - 6).toUpperCase()}
              </h3>
              <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} /> {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                </span>
                <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>
                  {order.foodName} <span style={{ color: 'var(--primary)' }}>x{order.quantity}</span>
                </span>
              </div>
            </div>

            {/* Status Badge */}
            <div>
               {order.status === 'PAID' ? (
                 <span style={{ background: '#dcfce7', color: '#166534', padding: '6px 14px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                   <CheckCircle size={14} /> ĐÃ THANH TOÁN
                 </span>
               ) : (
                 <span style={{ background: '#fef9c3', color: '#854d0e', padding: '6px 14px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                   <Clock size={14} /> ĐANG CHỜ
                 </span>
               )}
            </div>

            {/* Price & Action */}
            <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ fontWeight: '900', fontSize: '1.3rem' }}>
                {(order.totalPrice || 0).toLocaleString()}đ
              </div>
              <button style={{ 
                background: '#f1f5f9', 
                border: 'none', 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                cursor: 'pointer'
              }}>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;