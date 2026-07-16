import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiUser, FiMail, FiLock } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'

const Register = () => {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    
    setLoading(true)
    const result = await registerUser(data.name, data.email, data.password)
    setLoading(false)
    
    if (result.success) {
      toast.success('Account created successfully!')
      navigate('/')
    } else {
      toast.error(result.message)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, var(--primary-bg) 0%, var(--secondary-bg) 100%)',
      padding: 20,
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          background: 'var(--card-bg)',
          borderRadius: 30,
          padding: 50,
          width: '100%',
          maxWidth: 450,
          boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              width: 90,
              height: 90,
              borderRadius: '50%',
              background: 'var(--primary-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              overflow: 'hidden',
              padding: 12,
              boxShadow: '0 8px 25px rgba(91, 117, 83, 0.3)',
            }}
          >
            <img src="/aemlogo.png" alt="AEM Cafe" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </motion.div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2rem',
            color: 'var(--secondary-accent)',
            marginBottom: 8,
          }}>
            Create Account
          </h1>
          <p style={{ color: 'var(--text-light)' }}>Join the AEM Cafe community</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ position: 'relative' }}>
              <FiUser style={{
                position: 'absolute',
                left: 15,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-light)',
              }} />
              <input
                type="text"
                placeholder="Full name"
                {...register('name', { required: 'Name is required' })}
                style={{
                  width: '100%',
                  padding: '15px 15px 15px 45px',
                  borderRadius: 15,
                  border: '2px solid var(--border-light)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.3s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary-accent)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(91, 117, 83, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-light)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
            {errors.name && (
              <span style={{ color: 'var(--error-red)', fontSize: '0.85rem', marginTop: 5, display: 'block' }}>
                {errors.name.message}
              </span>
            )}
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ position: 'relative' }}>
              <FiMail style={{
                position: 'absolute',
                left: 15,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-light)',
              }} />
              <input
                type="email"
                placeholder="Email address"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                    message: 'Invalid email',
                  },
                })}
                style={{
                  width: '100%',
                  padding: '15px 15px 15px 45px',
                  borderRadius: 15,
                  border: '2px solid var(--border-light)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.3s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary-accent)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(91, 117, 83, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-light)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
            {errors.email && (
              <span style={{ color: 'var(--error-red)', fontSize: '0.85rem', marginTop: 5, display: 'block' }}>
                {errors.email.message}
              </span>
            )}
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ position: 'relative' }}>
              <FiLock style={{
                position: 'absolute',
                left: 15,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-light)',
              }} />
              <input
                type="password"
                placeholder="Password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
                style={{
                  width: '100%',
                  padding: '15px 15px 15px 45px',
                  borderRadius: 15,
                  border: '2px solid var(--border-light)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.3s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary-accent)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(91, 117, 83, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-light)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
            {errors.password && (
              <span style={{ color: 'var(--error-red)', fontSize: '0.85rem', marginTop: 5, display: 'block' }}>
                {errors.password.message}
              </span>
            )}
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ position: 'relative' }}>
              <FiLock style={{
                position: 'absolute',
                left: 15,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-light)',
              }} />
              <input
                type="password"
                placeholder="Confirm password"
                {...register('confirmPassword', { required: 'Please confirm your password' })}
                style={{
                  width: '100%',
                  padding: '15px 15px 15px 45px',
                  borderRadius: 15,
                  border: '2px solid var(--border-light)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                  transition: 'all 0.3s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--primary-accent)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(91, 117, 83, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--border-light)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
          </div>

          <Button type="submit" fullWidth size="lg" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 25 }}>
          <p style={{ color: 'var(--text-light)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--primary-accent)', fontWeight: 600 }}>
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Register