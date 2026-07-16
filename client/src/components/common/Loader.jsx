import { motion } from 'framer-motion'

const Loader = ({ size = 'md' }) => {
  const sizes = {
    sm: 30,
    md: 50,
    lg: 80,
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 40,
    }}>
      <motion.div
        style={{
          width: sizes[size],
          height: sizes[size],
          border: '3px solid var(--border-light)',
          borderTop: '3px solid var(--primary-accent)',
          borderRadius: '50%',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

export default Loader