import { useState } from 'react'
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiGrid,
  FiCoffee,
  FiShoppingBag,
  FiUsers,
  FiLogOut,
  FiMenu,
  FiX,
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const menuItems = [
    { path: '/admin', icon: FiGrid, label: 'Dashboard' },
    { path: '/admin/menu', icon: FiCoffee, label: 'Menu Management' },
    { path: '/admin/orders', icon: FiShoppingBag, label: 'Orders' },
    { path: '/admin/users', icon: FiUsers, label: 'Users' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--primary-bg)' }}>
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        style={{
          width: 280,
          background: 'var(--secondary-accent)',
          color: '#fff',
          padding: 30,
          position: 'fixed',
          height: '100vh',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 28 }}>AEM Admin</h2>
          <button onClick={() => setSidebarOpen(false)} style={{ background: 'none', color: '#fff', fontSize: 24 }}>
            <FiX />
          </button>
        </div>

        <nav style={{ flex: 1 }}>
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 15,
                  padding: '12px 20px',
                  marginBottom: 8,
                  borderRadius: 10,
                  background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: '#fff',
                  transition: 'all 0.3s',
                  textDecoration: 'none',
                }}
              >
                <Icon size={20} />
                <span style={{ fontSize: 15 }}>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <button
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 15,
            padding: '12px 20px',
            borderRadius: 10,
            background: 'rgba(193, 102, 107, 0.2)',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontSize: 15,
          }}
        >
          <FiLogOut size={20} />
          Logout
        </button>
      </motion.aside>

      <div style={{ marginLeft: sidebarOpen ? 280 : 0, flex: 1, transition: 'margin-left 0.3s' }}>
        <div
          style={{
            background: 'var(--card-bg)',
            padding: '15px 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          }}
        >
          {!sidebarOpen && (
            <button onClick={() => setSidebarOpen(true)} style={{ background: 'none', fontSize: 24 }}>
              <FiMenu />
            </button>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginLeft: 'auto' }}>
            <span style={{ color: 'var(--text-light)' }}>{user?.name}</span>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'var(--primary-accent)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
              }}
            >
              {user?.name?.charAt(0)}
            </div>
          </div>
        </div>
        <div style={{ padding: 30 }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AdminLayout