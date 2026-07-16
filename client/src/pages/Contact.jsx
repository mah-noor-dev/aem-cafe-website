import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi'
import { toast } from 'react-toastify'
import Button from '../components/common/Button'

const Contact = () => {
  const { register, handleSubmit, reset } = useForm()

  const onSubmit = (data) => {
    toast.success('Message sent successfully! We will get back to you soon.')
    reset()
  }

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '3rem',
            color: 'var(--secondary-accent)',
            marginBottom: 15,
          }}>
            Get in <span style={{ color: 'var(--primary-accent)' }}>Touch</span>
          </h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>
            We'd love to hear from you
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 30, marginBottom: 40 }}>
              {[
                { icon: FiMapPin, title: 'Address', content: 'Sahiwal & Okara , Pakistan' },
                { icon: FiPhone, title: 'Phone', content: '+92 3136799456' },
                { icon: FiMail, title: 'Email', content: 'AEMCAFE@aemcafe.com' },
                { icon: FiClock, title: 'Hours', content: 'Mon-Fri: 8AM-11PM | Sat-Sun: 9AM-12AM' },
              ].map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: 15, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    background: 'var(--primary-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <item.icon size={22} style={{ color: 'var(--primary-accent)' }} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: 5, color: 'var(--secondary-accent)' }}>{item.title}</h4>
                    <p style={{ color: 'var(--text-light)' }}>{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              background: 'var(--card-bg)',
              padding: 40,
              borderRadius: 20,
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 25 }}>Send us a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Name</label>
                  <input
                    {...register('name', { required: true })}
                    placeholder="Your name"
                    style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: 10,
                      border: '2px solid var(--border-light)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: 'var(--font-body)',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-accent)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Email</label>
                  <input
                    type="email"
                    {...register('email', { required: true })}
                    placeholder="your@email.com"
                    style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: 10,
                      border: '2px solid var(--border-light)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: 'var(--font-body)',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-accent)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Message</label>
                  <textarea
                    rows={5}
                    {...register('message', { required: true })}
                    placeholder="Tell us something..."
                    style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: 10,
                      border: '2px solid var(--border-light)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      resize: 'vertical',
                      fontFamily: 'var(--font-body)',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-accent)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
                  />
                </div>
                <Button type="submit" size="lg">Send Message</Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact