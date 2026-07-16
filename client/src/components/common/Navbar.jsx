import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiShoppingCart, FiUser, FiMenu, FiX, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const { getItemsCount } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setMobileMenuOpen(false)
    navigate('/')
  }

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled
          ? 'rgba(245, 240, 232, 0.95)'
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease',
        padding: isScrolled ? '15px 0' : '25px 0',
        borderBottom: isScrolled ? '1px solid var(--border-light)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            src="/aemlogo.png"
            alt="AEM Cafe"
            style={{
              height: 45,
              width: 'auto',
            }}
          />
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.8rem',
              color: 'var(--secondary-accent)',
              fontWeight: 700,
            }}
          >
            AEM <span style={{ color: 'var(--primary-accent)' }}>Cafe</span>
          </motion.h1>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
          <div className="desktop-menu" style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
              <Link
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                style={{
                  color: 'var(--secondary-accent)',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  position: 'relative',
                  padding: '5px 0',
                }}
              >
                {item}
                <motion.div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: 'var(--primary-accent)',
                    transformOrigin: 'left',
                  }}
                />
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Link to="/cart" style={{ position: 'relative', color: 'var(--secondary-accent)' }}>
              <FiShoppingCart size={22} />
              {getItemsCount() > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: -8,
                    right: -8,
                    background: 'var(--primary-accent)',
                    color: '#fff',
                    borderRadius: '50%',
                    width: 20,
                    height: 20,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                  }}
                >
                  {getItemsCount()}
                </span>
              )}
            </Link>

            {user ? (
              <div style={{ position: 'relative' }}>
                <Link
                  to={user.role === 'admin' ? '/admin' : '/profile'}
                  style={{ color: 'var(--secondary-accent)' }}
                >
                  <FiUser size={22} />
                </Link>
              </div>
            ) : (
              <Link
                to="/login"
                style={{
                  background: 'var(--primary-accent)',
                  color: '#fff',
                  padding: '10px 24px',
                  borderRadius: 25,
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                }}
              >
                Sign In
              </Link>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--secondary-accent)',
                fontSize: 24,
                display: 'none',
              }}
            >
              {mobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'rgba(245, 240, 232, 0.98)',
              backdropFilter: 'blur(10px)',
              padding: '20px',
              display: 'none',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    color: 'var(--secondary-accent)',
                    fontSize: '1.1rem',
                    padding: '10px 0',
                    borderBottom: '1px solid var(--border-light)',
                  }}
                >
                  {item}
                </Link>
              ))}
              {user && (
                <button
                  onClick={handleLogout}
                  style={{
                    background: 'none',
                    color: 'var(--error-red)',
                    fontSize: '1.1rem',
                    padding: '10px 0',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <FiLogOut /> Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}

export default Navbar