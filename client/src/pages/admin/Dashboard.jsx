import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiUsers, FiShoppingBag, FiDollarSign, FiTrendingUp, FiCoffee } from 'react-icons/fi'
import Loader from '../../components/common/Loader'
import API from '../../services/api'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/admin/dashboard')
        setStats(data)
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <Loader />

  const statCards = [
    { icon: FiUsers, title: 'Total Users', value: stats?.totalUsers || 0, color: '#4285F4' },
    { icon: FiShoppingBag, title: 'Total Orders', value: stats?.totalOrders || 0, color: '#0F9D58' },
    { icon: FiDollarSign, title: 'Revenue', value: `$${(stats?.totalRevenue || 0).toFixed(2)}`, color: '#F4B400' },
    { icon: FiTrendingUp, title: 'Growth', value: '+12%', color: '#FF6D00' },
  ]

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '2rem',
          color: 'var(--secondary-accent)',
          marginBottom: 30,
        }}>
          Admin Dashboard
        </h1>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: 25,
        marginBottom: 40,
      }}>
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{
              background: 'var(--card-bg)',
              padding: 25,
              borderRadius: 15,
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: 10 }}>{stat.title}</p>
                <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-accent)' }}>{stat.value}</h3>
              </div>
              <div style={{
                width: 50,
                height: 50,
                borderRadius: 12,
                background: stat.color + '20',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <stat.icon size={24} style={{ color: stat.color }} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 25 }}>
        <div style={{
          background: 'var(--card-bg)',
          padding: 25,
          borderRadius: 15,
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ marginBottom: 20, color: 'var(--secondary-accent)' }}>Recent Orders</h3>
          {stats?.recentOrders?.map((order, index) => (
            <div key={order._id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: index < stats.recentOrders.length - 1 ? '1px solid var(--border-light)' : 'none',
            }}>
              <div>
                <p style={{ fontWeight: 500 }}>{order.user?.name}</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                  Order #{order._id.slice(-6)}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 600, color: 'var(--primary-accent)' }}>${order.totalPrice}</p>
                <p style={{
                  fontSize: '0.85rem',
                  color: order.status === 'Completed' ? 'var(--success-green)' : 'var(--text-light)',
                }}>
                  {order.status}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          background: 'var(--card-bg)',
          padding: 25,
          borderRadius: 15,
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ marginBottom: 20, color: 'var(--secondary-accent)' }}>Top Selling Items</h3>
          {stats?.topSellingItems?.map((item, index) => (
            <div key={index} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 0',
              borderBottom: index < stats.topSellingItems.length - 1 ? '1px solid var(--border-light)' : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <FiCoffee size={18} style={{ color: 'var(--primary-accent)' }} />
                <span style={{ fontWeight: 500 }}>{item._id}</span>
              </div>
              <span style={{ fontWeight: 600 }}>{item.totalSold} sold</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard