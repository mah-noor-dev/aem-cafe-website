import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiShoppingCart, FiStar, FiClock } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'

const FoodCard = ({ item, index }) => {
  const { addToCart } = useCart()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      style={{
        background: 'var(--card-bg)',
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease',
      }}
      whileHover={{ y: -5, boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <Link to={`/menu/${item._id}`}>
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: '100%',
              height: 220,
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          />
        </Link>
        
        {item.popular && (
          <span style={{
            position: 'absolute',
            top: 15,
            right: 15,
            background: 'var(--primary-accent)',
            color: '#fff',
            padding: '5px 15px',
            borderRadius: 20,
            fontSize: '0.8rem',
            fontWeight: 500,
          }}>
            Popular
          </span>
        )}

        {item.discount?.percentage > 0 && (
          <span style={{
            position: 'absolute',
            top: 15,
            left: 15,
            background: 'var(--error-red)',
            color: '#fff',
            padding: '5px 15px',
            borderRadius: 20,
            fontSize: '0.8rem',
            fontWeight: 600,
          }}>
            {item.discount.percentage}% OFF
          </span>
        )}
      </div>

      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div>
            <Link to={`/menu/Rs.{item._id}`} style={{ textDecoration: 'none' }}>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--text-dark)',
                marginBottom: 4,
              }}>
                {item.name}
              </h3>
            </Link>
            <p style={{
              color: 'var(--text-light)',
              fontSize: '0.85rem',
              lineHeight: 1.4,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}>
              {item.description}
            </p>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginTop: 12,
          marginBottom: 15,
        }}>
          {item.averageRating > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <FiStar size={14} style={{ color: '#F4B400' }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                {item.averageRating.toFixed(1)}
              </span>
            </div>
          )}
          {item.preparationTime && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <FiClock size={14} style={{ color: 'var(--text-light)' }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                {item.preparationTime} min
              </span>
            </div>
          )}
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <span style={{
              fontSize: '1.3rem',
              fontWeight: 700,
              color: 'var(--secondary-accent)',
            }}>
              Rs. {item.price}
            </span>
            {item.discount?.percentage > 0 && (
              <span style={{
                fontSize: '0.9rem',
                color: 'var(--text-light)',
                textDecoration: 'line-through',
                marginLeft: 8,
              }}>
               Rs. {(item.price / (1 - item.discount.percentage / 100)).toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault()
              addToCart(item)
            }}
            style={{
              background: 'var(--primary-accent)',
              color: '#fff',
              width: 40,
              height: 40,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--hover-green)'
              e.target.style.transform = 'scale(1.1)'
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'var(--primary-accent)'
              e.target.style.transform = 'scale(1)'
            }}
          >
            <FiShoppingCart size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default FoodCard