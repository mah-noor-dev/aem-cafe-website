import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import Loader from '../../components/common/Loader'
import API from '../../services/api'

const OrderManagement = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders')
      setOrders(data.orders)
    } catch (error) {
      toast.error('Failed to fetch orders')
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (orderId, status) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status })
      toast.success('Order status updated')
      fetchOrders()
    } catch (error) {
      toast.error('Failed to update status')
    }
  }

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
    <div>
      <h1 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '2rem',
        color: 'var(--secondary-accent)',
        marginBottom: 30,
      }}>
        Order Management
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {orders.map((order, index) => (
          <motion.div
            key={order._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            style={{
              background: 'var(--card-bg)',
              borderRadius: 15,
              padding: 25,
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
            }}>
              <div>
                <h3 style={{ marginBottom: 5 }}>Order #{order._id.slice(-8)}</h3>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                  {order.user?.name} • {order.user?.email}
                </p>
                <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <select
                value={order.status}
                onChange={(e) => updateStatus(order._id, e.target.value)}
                style={{
                  padding: '8px 15px',
                  borderRadius: 8,
                  border: `2px solid ${getStatusColor(order.status)}`,
                  color: getStatusColor(order.status),
                  fontWeight: 600,
                  background: 'transparent',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {['Pending', 'Confirmed', 'Preparing', 'Ready', 'Completed', 'Cancelled'].map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: 15 }}>
              {order.items.map((item, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                }}>
                  <span>{item.name} x{item.quantity}</span>
                  <span>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 15,
              borderTop: '1px solid var(--border-light)',
            }}>
              <span style={{ fontWeight: 600 }}>Total: rS. {order.totalPrice}</span>
              <span style={{
                padding: '5px 12px',
                borderRadius: 20,
                fontSize: '0.85rem',
                background: order.isPaid ? 'var(--success-green)20' : 'var(--error-red)20',
                color: order.isPaid ? 'var(--success-green)' : 'var(--error-red)',
              }}>
                {order.isPaid ? 'Paid' : 'Not Paid'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default OrderManagement