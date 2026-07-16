import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiTrash2, FiMinus, FiPlus, FiArrowLeft, FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import Button from '../components/common/Button'

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getTotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div style={{ paddingTop: 100, minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <FiShoppingBag size={80} style={{ color: 'var(--border-light)', marginBottom: 20 }} />
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 10, color: 'var(--text-dark)' }}>
            Your cart is empty
          </h2>
          <p style={{ color: 'var(--text-light)', marginBottom: 30 }}>
            Looks like you haven't added anything to your cart yet
          </p>
          <Link to="/menu">
            <Button>Browse Menu</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2.5rem',
            color: 'var(--secondary-accent)',
            marginBottom: 30,
          }}>
            Your <span style={{ color: 'var(--primary-accent)' }}>Cart</span>
          </h1>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: 40 }}>
          <div>
            {items.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{
                  background: 'var(--card-bg)',
                  borderRadius: 15,
                  padding: 20,
                  marginBottom: 15,
                  display: 'flex',
                  gap: 20,
                  alignItems: 'center',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 10,
                    objectFit: 'cover',
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 5 }}>{item.name}</h3>
                  <p style={{ color: 'var(--primary-accent)', fontWeight: 600 }}>
                    Rs. {item.price}
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid var(--border-light)',
                  borderRadius: 25,
                }}>
                  <button
                    onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '8px 12px',
                      cursor: 'pointer',
                    }}
                  >
                    <FiMinus size={14} />
                  </button>
                  <span style={{ padding: '8px 15px', fontWeight: 600 }}>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '8px 12px',
                      cursor: 'pointer',
                    }}
                  >
                    <FiPlus size={14} />
                  </button>
                </div>

                <div style={{ fontWeight: 600, fontSize: '1.1rem', minWidth: 80, textAlign: 'right' }}>
                  Rs. {(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  onClick={() => removeFromCart(item._id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--error-red)',
                    cursor: 'pointer',
                    padding: 8,
                  }}
                >
                  <FiTrash2 size={18} />
                </button>
              </motion.div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
              <Link to="/menu">
                <Button variant="outline">
                  <FiArrowLeft /> Continue Shopping
                </Button>
              </Link>
              <Button variant="ghost" onClick={clearCart}>
                Clear Cart
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              background: 'var(--card-bg)',
              borderRadius: 20,
              padding: 30,
              height: 'fit-content',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              position: 'sticky',
              top: 100,
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 25 }}>Order Summary</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-light)' }}>
                <span>Subtotal</span>
                <span>Rs. {getTotal().toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-light)' }}>
                <span>Tax (5%)</span>
                <span>Rs. {(getTotal() * 0.05).toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-light)' }}>
                <span>Delivery</span>
                <span>Rs. {getTotal() > 50 ? 'Free' : '5.00'}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 700,
                fontSize: '1.2rem',
                paddingTop: 15,
                borderTop: '2px solid var(--border-light)',
              }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary-accent)' }}>
                  Rs. {(getTotal() * 1.05 + (getTotal() > 50 ? 0 : 5)).toFixed(2)}
                </span>
              </div>
            </div>

            <Link to="/checkout" style={{ textDecoration: 'none' }}>
              <Button fullWidth size="lg" style={{ marginTop: 25 }}>
                Proceed to Checkout
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Cart