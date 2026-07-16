import { motion } from 'framer-motion'
import { FiHeart, FiTarget, FiUsers, FiAward } from 'react-icons/fi'

const About = () => {
  const values = [
    { icon: FiHeart, title: 'Passion', description: 'We pour our heart into every cup we serve' },
    { icon: FiTarget, title: 'Quality', description: 'Only the finest beans make it to your cup' },
    { icon: FiUsers, title: 'Community', description: 'Building connections one coffee at a time' },
    { icon: FiAward, title: 'Excellence', description: 'Award-winning recipes and service' },
  ]

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <img 
            src="/aemlogo.png" 
            alt="AEM Cafe" 
            style={{ height: 80, width: 'auto', marginBottom: 20 }} 
          />
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '3rem',
            color: 'var(--secondary-accent)',
            marginBottom: 15,
          }}>
            Our <span style={{ color: 'var(--primary-accent)' }}>Story</span>
          </h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', maxWidth: 700, margin: '0 auto' }}>
            From a small corner coffee shop to a beloved community gathering place
          </p>
        </motion.div>

        <div style={{ marginBottom: 80 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            alignItems: 'center',
          }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div style={{
                width: '100%',
                height: 400,
                borderRadius: 30,
                background: 'linear-gradient(135deg, var(--primary-accent) 0%, #7B956F 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 60,
              }}>
                <img 
                  src="D:\OneDrive\Desktop\AEM_CAFE\client\public\aemlogo.png" 
                  alt="AEM Cafe" 
                  style={{ 
                    width: '80%', 
                    height: '80%', 
                    objectFit: 'contain',
                    filter: 'brightness(0) invert(1)',
                    opacity: 0.9,
                  }} 
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: 20 }}>
                How It All <span style={{ color: 'var(--primary-accent)' }}>Began</span>
              </h2>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-light)', marginBottom: 20 }}>
                AEM Cafe was born from a simple dream: to create a space where exceptional coffee 
                meets genuine hospitality of three friends, Amna, Eiman and Mahnoor. What started 
                as a small corner cafe in 2026 has grown into a cherished destination for coffee 
                lovers and community members alike.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-light)' }}>
                Every cup we serve carries the passion of our skilled baristas and the quality 
                of beans sourced from sustainable farms around the world.
              </p>
            </motion.div>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 30,
          marginBottom: 80,
        }}>
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{
                background: 'var(--card-bg)',
                padding: 40,
                borderRadius: 20,
                textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              }}
              whileHover={{ y: -5 }}
            >
              <div style={{
                width: 70,
                height: 70,
                borderRadius: '50%',
                background: 'var(--primary-bg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
              }}>
                <value.icon size={30} style={{ color: 'var(--primary-accent)' }} />
              </div>
              <h3 style={{ marginBottom: 10, color: 'var(--secondary-accent)' }}>{value.title}</h3>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.6 }}>{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About