import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft } from 'react-icons/fi'

const NotFound = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--primary-bg)',
      padding: 20,
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ textAlign: 'center' }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: '8rem', marginBottom: 20 }}
        >
          ☕
        </motion.div>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '5rem',
          color: 'var(--secondary-accent)',
          marginBottom: 10,
        }}>
          404
        </h1>
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.8rem',
          color: 'var(--text-dark)',
          marginBottom: 15,
        }}>
          Page Not Found
        </h2>
        <p style={{ color: 'var(--text-light)', marginBottom: 30, fontSize: '1.1rem' }}>
          Oops! Looks like this page has been spilled like a dropped latte.
        </p>
        <Link to="/" style={{
          background: 'var(--primary-accent)',
          color: '#fff',
          padding: '14px 35px',
          borderRadius: 25,
          textDecoration: 'none',
          fontWeight: 500,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          transition: 'all 0.3s',
        }}
        onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          <FiArrowLeft /> Back to Home
        </Link>
      </motion.div>
    </div>
  )
}

export default NotFound