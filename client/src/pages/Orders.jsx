import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiPackage, FiClock, FiCheckCircle } from 'react-icons/fi'
import Loader from '../components/common/Loader'
import API from '../services/api'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders/myorders')
        setOrders(data)
      } catch (error) {
        console.error('Error fetching orders:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  const getStatusColor = (status) => {
    const colors = {
      Pending: '#F4B400',
      Confirmed: '#4285F4',
      Preparing: '#FF6D00',
      Ready: '#0F9D58',
      Completed: '#0F9D58',
      Cancelled: '#C1666B',
    }
    return colors[status] || '#666'
  }

  if (loading) return <Loader />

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
            My <span style={{ color: 'var(--primary-accent)' }}>Orders</span>
          </h1>
        </motion.div>

        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <FiPackage size={60} style={{ color: 'var(--border-light)', marginBottom: 20 }} />
            <h2 style={{ marginBottom: 10 }}>No orders yet</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: 20 }}>
              Start exploring our menu and place your first order
            </p>
            <Link to="/menu" style={{
              background: 'var(--primary-accent)',
              color: '#fff',
              padding: '12px 30px',
              borderRadius: 25,
              textDecoration: 'none',
              fontWeight: 500,
            }}>
              Browse Menu
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {orders.map((order, index) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{
                  background: 'var(--card-bg)',
                  borderRadius: 20,
                  padding: 30,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 20,
                }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: 5 }}>
                      Order #{order._id.slice(-8)}
                    </h3>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div style={{
                    padding: '8px 20px',
                    borderRadius: 20,
                    background: getStatusColor(order.status) + '20',
                    color: getStatusColor(order.status),
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}>
                    {order.status === 'Completed' ? <FiCheckCircle /> : <FiClock />}
                    {order.status}
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  {order.items.map((item, idx) => (
                    <div key={idx} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: idx < order.items.length - 1 ? '1px solid var(--border-light)' : 'none',
                    }}>
                      <div style={{ display: 'flex', gap: 12 }}>
                        <span style={{ fontWeight: 500 }}>{item.name}</span>
                        <span style={{ color: 'var(--text-light)' }}>x{item.quantity}</span>
                      </div>
                      <span style={{ fontWeight: 500 }}>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 20,
                  borderTop: '2px solid var(--border-light)',
                }}>
                  <span style={{ fontWeight: 600 }}>Total</span>
                  <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-accent)' }}>
                    Rs. {order.totalPrice}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders