import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCheckCircle, FiClock } from 'react-icons/fi'
import { toast } from 'react-toastify'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'
import Loader from '../components/common/Loader'

const OrderConfirm = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await API.get(`/orders/${id}`)
        setOrder(data)
      } catch (error) {
        toast.error('Order not found')
        navigate('/orders')
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [id, navigate])

  const handleConfirm = async () => {
    setConfirming(true)
    try {
      const { data } = await API.put(`/orders/${id}/confirm`)
      setOrder(data)
      toast.success('Order Confirmed!')
    } catch (error) {
      toast.error('Failed to confirm')
    } finally {
      setConfirming(false)
    }
  }

  if (loading) return <Loader />
  if (!order) return null

  return (
    <div style={{ paddingTop: 100, minHeight: '80vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'var(--card-bg)',
            borderRadius: 20,
            padding: 40,
            maxWidth: 600,
            margin: '0 auto',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 25 }}>
            {order.status === 'Pending' ? (
              <FiClock size={60} style={{ color: '#F4B400' }} />
            ) : (
              <FiCheckCircle size={60} style={{ color: '#0F9D58' }} />
            )}
            <h2 style={{ fontFamily: 'var(--font-heading)', marginTop: 15 }}>
              Order #{order._id.slice(-8)}
            </h2>
            <span style={{
              padding: '8px 20px',
              borderRadius: 20,
              background: order.status === 'Pending' ? '#FFF3CD' : '#D4EDDA',
              color: order.status === 'Pending' ? '#856404' : '#155724',
              fontWeight: 600,
            }}>
              {order.status}
            </span>
          </div>

          <div style={{ background: 'var(--primary-bg)', padding: 20, borderRadius: 15, marginBottom: 20 }}>
            {order.items.map((item, idx) => (
              <div key={idx} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: idx < order.items.length - 1 ? '1px solid var(--border-light)' : 'none',
              }}>
                <span>{item.name} × {item.quantity}</span>
                <span>Rs. {(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 700,
              fontSize: '1.2rem',
              marginTop: 15,
              paddingTop: 15,
              borderTop: '2px solid var(--border-light)',
            }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary-accent)' }}>Rs. {order.totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {order.status === 'Pending' && (
            <div style={{
              background: '#FFF3CD',
              padding: 15,
              borderRadius: 10,
              marginBottom: 20,
              textAlign: 'center',
            }}>
              <p style={{ fontWeight: 600, color: '#856404', marginBottom: 10 }}>
                Please confirm your order
              </p>
              <Button onClick={handleConfirm} disabled={confirming} size="lg">
                {confirming ? 'Confirming...' : '✅ Confirm Order'}
              </Button>
            </div>
          )}

          {order.status === 'Confirmed' && (
            <div style={{
              background: '#CCE5FF',
              padding: 15,
              borderRadius: 10,
              marginBottom: 20,
              textAlign: 'center',
            }}>
              <p style={{ fontWeight: 600, color: '#004085' }}>
                ✅ Order Confirmed! Admin will approve shortly.
              </p>
            </div>
          )}

          {['Preparing', 'Ready', 'Completed'].includes(order.status) && (
            <div style={{
              background: '#D4EDDA',
              padding: 15,
              borderRadius: 10,
              marginBottom: 20,
              textAlign: 'center',
            }}>
              <p style={{ fontWeight: 600, color: '#155724' }}>
                ✅ Order {order.status}!
              </p>
            </div>
          )}

          <div style={{ display: 'flex', gap: 15 }}>
            <Button variant="outline" onClick={() => navigate('/orders')} style={{ flex: 1 }}>
              My Orders
            </Button>
            <Button onClick={() => navigate('/menu')} style={{ flex: 1 }}>
              Order More
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default OrderConfirm