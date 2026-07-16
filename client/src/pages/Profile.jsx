import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit2, FiPackage } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'

const Profile = () => {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipCode: user?.address?.zipCode || '',
    },
  })

  const onSubmit = async (data) => {
    const result = await updateProfile({
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: {
        street: data.street,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
      },
    })

    if (result.success) {
      toast.success('Profile updated successfully')
      setIsEditing(false)
    } else {
      toast.error(result.message)
    }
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
            My <span style={{ color: 'var(--primary-accent)' }}>Profile</span>
          </h1>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 40 }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              background: 'var(--card-bg)',
              borderRadius: 20,
              padding: 30,
              textAlign: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              height: 'fit-content',
            }}
          >
            <div style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              background: 'var(--primary-accent)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              fontWeight: 600,
              margin: '0 auto 20px',
            }}>
              {user?.name?.charAt(0)}
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 5 }}>{user?.name}</h2>
            <p style={{ color: 'var(--text-light)', marginBottom: 20 }}>{user?.email}</p>
            
            <Link to="/orders">
              <Button variant="outline" fullWidth style={{ marginBottom: 10 }}>
                <FiPackage /> My Orders
              </Button>
            </Link>
            <Button onClick={() => setIsEditing(!isEditing)}>
              <FiEdit2 /> {isEditing ? 'Cancel' : 'Edit Profile'}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              background: 'var(--card-bg)',
              borderRadius: 20,
              padding: 40,
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            }}
          >
            {isEditing ? (
              <form onSubmit={handleSubmit(onSubmit)}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Full Name</label>
                    <input {...register('name')} style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: 10,
                      border: '2px solid var(--border-light)',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Email</label>
                    <input {...register('email')} type="email" style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: 10,
                      border: '2px solid var(--border-light)',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Phone</label>
                    <input {...register('phone')} style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: 10,
                      border: '2px solid var(--border-light)',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Street</label>
                    <input {...register('street')} style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: 10,
                      border: '2px solid var(--border-light)',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 15 }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>City</label>
                      <input {...register('city')} style={{
                        width: '100%',
                        padding: '12px 15px',
                        borderRadius: 10,
                        border: '2px solid var(--border-light)',
                        fontSize: '0.95rem',
                        outline: 'none',
                      }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>State</label>
                      <input {...register('state')} style={{
                        width: '100%',
                        padding: '12px 15px',
                        borderRadius: 10,
                        border: '2px solid var(--border-light)',
                        fontSize: '0.95rem',
                        outline: 'none',
                      }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>ZIP</label>
                      <input {...register('zipCode')} style={{
                        width: '100%',
                        padding: '12px 15px',
                        borderRadius: 10,
                        border: '2px solid var(--border-light)',
                        fontSize: '0.95rem',
                        outline: 'none',
                      }} />
                    </div>
                  </div>
                  <Button type="submit">Save Changes</Button>
                </div>
              </form>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 25 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 15 }}>
                    <FiUser size={20} style={{ color: 'var(--primary-accent)' }} />
                    <div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Full Name</p>
                      <p style={{ fontWeight: 500, fontSize: '1.1rem' }}>{user?.name || 'Not set'}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 15 }}>
                    <FiMail size={20} style={{ color: 'var(--primary-accent)' }} />
                    <div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Email</p>
                      <p style={{ fontWeight: 500, fontSize: '1.1rem' }}>{user?.email || 'Not set'}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 15 }}>
                    <FiPhone size={20} style={{ color: 'var(--primary-accent)' }} />
                    <div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Phone</p>
                      <p style={{ fontWeight: 500, fontSize: '1.1rem' }}>{user?.phone || 'Not set'}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <FiMapPin size={20} style={{ color: 'var(--primary-accent)' }} />
                    <div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Address</p>
                      <p style={{ fontWeight: 500, fontSize: '1.1rem' }}>
                        {user?.address?.street
                          ? `${user.address.street}, ${user.address.city}, ${user.address.state} ${user.address.zipCode}`
                          : 'Not set'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Profile