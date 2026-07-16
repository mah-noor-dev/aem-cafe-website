import { Link } from 'react-router-dom'
import { FiInstagram, FiFacebook, FiTwitter, FiMapPin, FiPhone, FiMail } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--secondary-accent)',
      color: '#fff',
      padding: '60px 0 30px',
      marginTop: 'auto',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 40,
          marginBottom: 40,
        }}>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.8rem',
              marginBottom: 20,
              color: '#fff',
            }}>
              AEM <span style={{ color: 'var(--hover-green)' }}>Cafe</span>
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Experience the perfect blend of premium coffee and warm ambiance. 
              Every cup tells a story of passion and craftsmanship.
            </p>
            <div style={{ display: 'flex', gap: 15, marginTop: 20 }}>
              {[FiInstagram, FiFacebook, FiTwitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    transition: 'all 0.3s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'var(--primary-accent)'
                    e.target.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.1)'
                    e.target.style.transform = 'translateY(0)'
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: 20, color: '#fff' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { name: 'Home', path: '/' },
                { name: 'Menu', path: '/menu' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' },
                { name: 'My Orders', path: '/orders' },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  style={{
                    color: 'rgba(255,255,255,0.7)',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                    fontSize: '0.95rem',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = 'var(--hover-green)'
                    e.target.style.paddingLeft = '5px'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'rgba(255,255,255,0.7)'
                    e.target.style.paddingLeft = '0'
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: 20, color: '#fff' }}>Contact Info</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              {[
                { icon: FiMapPin, text: 'AEM-CAFE, Coffee Street,Sahiwal' },
                { icon: FiPhone, text: '03136799456' },
                { icon: FiMail, text: 'admin@aemcafe.com' },
              ].map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <item.icon size={18} style={{ color: 'var(--hover-green)', marginTop: 3 }} />
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: 20, color: '#fff' }}>Opening Hours</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { day: 'Monday - Friday', time: '7:00 AM - 9:00 PM' },
                { day: 'Saturday', time: '8:00 AM - 12:00 PM' },
                { day: 'Sunday', time: '8:00 AM - 2:00 AM' },
              ].map((schedule, index) => (
                <div key={index} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>{schedule.day}</span>
                  <span style={{ color: '#fff', fontWeight: 500, fontSize: '0.95rem' }}>{schedule.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: 30,
          textAlign: 'center',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '0.9rem',
        }}>
          <p>© 2024 AEM Cafe. All rights reserved. Crafted with ❤️</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer