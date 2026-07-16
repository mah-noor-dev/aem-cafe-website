import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCoffee, FiClock, FiSmile, FiStar } from 'react-icons/fi'
import FoodCard from '../components/menu/FoodCard'
import Loader from '../components/common/Loader'
import API from '../services/api'

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([])
  const [popularItems, setPopularItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await API.get('/menu/featured')
        setFeaturedItems(data.featuredItems || [])
        setPopularItems(data.popularItems || [])
      } catch (error) {
        console.error('Error fetching featured items:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchFeatured()
  }, [])

  const stats = [
    { icon: FiCoffee, number: '50+', label: 'Coffee Varieties' },
    { icon: FiClock, number: '12+', label: 'Years Experience' },
    { icon: FiSmile, number: '10K+', label: 'Happy Customers' },
    { icon: FiStar, number: '4.8', label: 'Average Rating' },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, var(--primary-bg) 0%, var(--secondary-bg) 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(91, 117, 83, 0.1) 0%, transparent 70%)',
        }} />
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                  color: 'var(--primary-accent)',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  marginBottom: 15,
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                }}
              >
                Welcome to AEM Cafe
              </motion.p>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '4rem',
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: 'var(--secondary-accent)',
                  marginBottom: 25,
                }}
              >
                Start Your Day With{' '}
                <span style={{ color: 'var(--primary-accent)' }}>Perfect Coffee</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                style={{
                  fontSize: '1.1rem',
                  color: 'var(--text-light)',
                  lineHeight: 1.8,
                  marginBottom: 40,
                  maxWidth: 500,
                }}
              >
                Experience the art of coffee making with our expertly crafted beverages 
                and delightful treats in a warm, inviting atmosphere.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                style={{ display: 'flex', gap: 15 }}
              >
                <Link
                  to="/menu"
                  style={{
                    background: 'var(--primary-accent)',
                    color: '#fff',
                    padding: '16px 35px',
                    borderRadius: 30,
                    fontSize: '1rem',
                    fontWeight: 500,
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    transition: 'all 0.3s',
                    boxShadow: '0 8px 25px rgba(91, 117, 83, 0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)'
                    e.target.style.boxShadow = '0 12px 30px rgba(91, 117, 83, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)'
                    e.target.style.boxShadow = '0 8px 25px rgba(91, 117, 83, 0.3)'
                  }}
                >
                  Explore Menu <FiArrowRight />
                </Link>
                
                <Link
                  to="/about"
                  style={{
                    background: 'transparent',
                    color: 'var(--secondary-accent)',
                    padding: '16px 35px',
                    borderRadius: 30,
                    fontSize: '1rem',
                    fontWeight: 500,
                    textDecoration: 'none',
                    border: '2px solid var(--secondary-accent)',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'var(--secondary-accent)'
                    e.target.style.color = '#fff'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent'
                    e.target.style.color = 'var(--secondary-accent)'
                  }}
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              style={{ position: 'relative' }}
            >
              <div style={{
                width: '100%',
                height: 500,
                borderRadius: 30,
                background: 'linear-gradient(135deg, var(--primary-accent) 0%, #7B956F 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: 350,
                  height: 350,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '8rem' }}>☕</span>
                </div>
              </div>
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  bottom: -30,
                  left: -30,
                  background: 'var(--card-bg)',
                  padding: '20px 30px',
                  borderRadius: 20,
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    background: 'var(--primary-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '1.5rem',
                  }}>
                    ★
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--text-dark)' }}>Premium Quality</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>100% Arabica Beans</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '80px 0', background: 'var(--card-bg)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 30,
          }}>
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: 70,
                  height: 70,
                  borderRadius: '50%',
                  background: 'var(--primary-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 15px',
                }}>
                  <stat.icon size={30} style={{ color: 'var(--primary-accent)' }} />
                </div>
                <h3 style={{ fontSize: '2rem', color: 'var(--secondary-accent)', marginBottom: 5 }}>
                  {stat.number}
                </h3>
                <p style={{ color: 'var(--text-light)' }}>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 50 }}
          >
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2.5rem',
              color: 'var(--secondary-accent)',
              marginBottom: 15,
            }}>
              Our Signature <span style={{ color: 'var(--primary-accent)' }}>Creations</span>
            </h2>
            <p style={{ color: 'var(--text-light)', maxWidth: 600, margin: '0 auto' }}>
              Discover our most beloved items, carefully crafted by our expert baristas
            </p>
          </motion.div>

          {loading ? (
            <Loader />
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 30,
            }}>
              {featuredItems.map((item, index) => (
                <FoodCard key={item._id} item={item} index={index} />
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/menu" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'var(--primary-accent)',
                color: '#fff',
                padding: '14px 35px',
                borderRadius: 25,
                border: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                View Full Menu
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, var(--secondary-accent) 0%, #3D2C1E 100%)',
        color: '#fff',
      }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div style={{
                width: '100%',
                height: 400,
                borderRadius: 30,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '8rem',
              }}>
                ☕
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.5rem',
                marginBottom: 20,
              }}>
                The AEM <span style={{ color: 'var(--hover-green)' }}>Story</span>
              </h2>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.9, marginBottom: 30 }}>
                Founded with a passion for exceptional coffee and community, 
                AEM Cafe brings together the finest beans from around the world 
                with the warmth of heartfelt hospitality.
              </p>
              <Link
                to="/about"
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontWeight: 500,
                }}
              >
                Learn More About Us <FiArrowRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home