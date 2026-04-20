import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { orderService, paymentService } from '../services';
import { Trash2, ShoppingBag, CreditCard, Loader2, Plus, Minus, ShieldCheck } from 'lucide-react';
import '../styles/theme.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Banking');
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      alert('Vui lòng đăng nhập để thanh toán!');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      // Thực hiện gọi API tuần tự hoặc dùng Promise.all tùy backend của bạn
      for (const item of cartItems) {
        const order = await orderService.createOrder({
          userId: user.id || user._id,
          foodId: item._id,
          quantity: item.quantity
        });

        await paymentService.processPayment({
          orderId: order._id,
          paymentMethod: paymentMethod
        });
      }

      alert('Đặt hàng thành công!');
      clearCart();
      navigate('/orders');
    } catch (error) {
      console.error('Checkout failed', error);
      alert('Có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container fade-in" style={{ textAlign: 'center', padding: '8rem 0' }}>
        <div style={{ 
          background: 'var(--primary-light)', 
          width: '120px', 
          height: '120px', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '0 auto 2rem', 
          color: 'var(--primary)',
          boxShadow: 'var(--shadow-md)'
        }}>
          <ShoppingBag size={56} />
        </div>
        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem' }}>Giỏ hàng đang trống</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
          Đừng để bụng đói! Hãy chọn những món ăn ngon nhất từ thực đơn.
        </p>
        <Link to="/" className="btn btn-primary" style={{ padding: '1rem 2.5rem' }}>Khám phá thực đơn</Link>
      </div>
    );
  }

  return (
    <div className="container fade-in" style={{ padding: '3rem 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
         <h1 style={{ fontSize: '2.5rem' }}>Giỏ hàng</h1>
         <span style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '4px 12px', borderRadius: '50px', fontWeight: '700' }}>
            {cartItems.length} món
         </span>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: '3rem', alignItems: 'start' }}>
        {/* Danh sách sản phẩm */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cartItems.map((item) => (
            <div key={item._id} className="food-card" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1.5rem', 
              padding: '1.2rem', 
              background: 'white',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid #f1f5f9'
            }}>
              <div style={{ 
                width: '100px', 
                height: '100px', 
                background: 'var(--background)', 
                borderRadius: 'var(--radius-sm)', 
                overflow: 'hidden'
              }}>
                <img src={item.image || 'https://via.placeholder.com/100'} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.2rem' }}>{item.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.1rem' }}>{item.price.toLocaleString()}đ</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', background: '#f8fafc', borderRadius: '12px', padding: '4px' }}>
                <button 
                  onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))} 
                  className="btn-outline" 
                  style={{ width: '30px', height: '30px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ width: '40px', textAlign: 'center', fontWeight: '800' }}>{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item._id, item.quantity + 1)} 
                  className="btn-outline"
                  style={{ width: '30px', height: '30px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Plus size={14} />
                </button>
              </div>

              <div style={{ width: '120px', textAlign: 'right' }}>
                <p style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--secondary)' }}>
                  {(item.price * item.quantity).toLocaleString()}đ
                </p>
              </div>

              <button 
                onClick={() => removeFromCart(item._id)} 
                style={{ color: '#94a3b8', background: 'transparent', border: 'none', cursor: 'pointer' }}
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* Tóm tắt thanh toán */}
        <div style={{ 
          background: 'white', 
          padding: '2.5rem', 
          borderRadius: 'var(--radius-lg)', 
          boxShadow: 'var(--shadow-premium)', 
          position: 'sticky', 
          top: '120px',
          border: '1px solid rgba(0,0,0,0.02)'
        }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '800' }}>Thanh toán</h2>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Tạm tính</span>
            <span style={{ fontWeight: '600' }}>{total.toLocaleString()}đ</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Phí vận chuyển</span>
            <span style={{ fontWeight: '700', color: 'var(--success)' }}>MIỄN PHÍ</span>
          </div>

          <div style={{ borderTop: '2px dashed #f1f5f9', margin: '1.5rem 0', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: '700', fontSize: '1.2rem' }}>Tổng cộng</span>
            <div style={{ textAlign: 'right' }}>
               <span style={{ fontWeight: '900', fontSize: '1.8rem', color: 'var(--primary)', display: 'block', lineHeight: '1' }}>
                {total.toLocaleString()}đ
               </span>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-muted)' }}>PHƯƠNG THỨC</h4>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <button 
                onClick={() => setPaymentMethod('Banking')}
                className={`btn ${paymentMethod === 'Banking' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1, padding: '0.6rem' }}
              >
                Banking
              </button>
              <button 
                onClick={() => setPaymentMethod('COD')}
                className={`btn ${paymentMethod === 'COD' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1, padding: '0.6rem' }}
              >
                Tiền mặt
              </button>
            </div>
          </div>

          <button 
            onClick={handleCheckout} 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem' }}
            disabled={loading}
          >
            {loading ? <Loader2 className="animate-spin" /> : (
              <><CreditCard size={20} /> Đặt hàng ngay</>
            )}
          </button>
          
          <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--success)', fontSize: '0.85rem' }}>
            <ShieldCheck size={16} /> Thanh toán an toàn
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;