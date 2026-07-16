import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMinus, FiPlus, FiShoppingCart, FiStar, FiClock, FiArrowLeft } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import Loader from '../components/common/Loader'
import API from '../services/api'
import { toast } from 'react-toastify'

const Product = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/menu/${id}`)
        setProduct(data)
      } catch (error) {
        toast.error('Product not found')
        navigate('/menu')
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id, navigate])

  if (loading) return <Loader />
  if (!product) return null

  const discountedPrice = product.discount?.percentage
    ? (product.price * (1 - product.discount.percentage / 100)).toFixed(2)
    : null

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <div className="container">
        <button
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-light)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.95rem',
            marginBottom: 30,
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--primary-accent)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--text-light)'}
        >
          <FiArrowLeft /> Back to Menu
        </button>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 60,
          alignItems: 'start',
        }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div style={{
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
            }}>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: '100%', height: 450, objectFit: 'cover' }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div style={{ marginBottom: 15 }}>
              {product.popular && (
                <span style={{
                  background: 'var(--primary-accent)',
                  color: '#fff',
                  padding: '5px 15px',
                  borderRadius: 20,
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  marginRight: 10,
                }}>
                  Popular
                </span>
              )}
              {product.featured && (
                <span style={{
                  background: 'var(--secondary-accent)',
                  color: '#fff',
                  padding: '5px 15px',
                  borderRadius: 20,
                  fontSize: '0.8rem',
                  fontWeight: 500,
                }}>
                  Signature
                </span>
              )}
            </div>

            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2.5rem',
              color: 'var(--secondary-accent)',
              marginBottom: 15,
            }}>
              {product.name}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
              {product.averageRating > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <FiStar size={18} style={{ color: '#F4B400' }} />
                  <span style={{ fontWeight: 500 }}>
                    {product.averageRating.toFixed(1)}
                  </span>
                  <span style={{ color: 'var(--text-light)' }}>
                    ({product.numReviews} reviews)
                  </span>
                </div>
              )}
              {product.preparationTime && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-light)' }}>
                  <FiClock size={16} />
                  <span>{product.preparationTime} min preparation</span>
                </div>
              )}
            </div>

            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.8,
              color: 'var(--text-light)',
              marginBottom: 30,
            }}>
              {product.description}
            </p>

            {product.ingredients?.length > 0 && (
              <div style={{ marginBottom: 30 }}>
                <h3 style={{ marginBottom: 10, color: 'var(--secondary-accent)' }}>Ingredients</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {product.ingredients.map((ingredient, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: 'var(--primary-bg)',
                        padding: '6px 15px',
                        borderRadius: 20,
                        fontSize: '0.85rem',
                        color: 'var(--text-dark)',
                      }}
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 15, marginBottom: 30 }}>
              {product.isVegetarian && (
                <span style={{ color: 'var(--success-green)', fontSize: '0.9rem' }}>🌱 Vegetarian</span>
              )}
              {product.isVegan && (
                <span style={{ color: 'var(--success-green)', fontSize: '0.9rem' }}>🌿 Vegan</span>
              )}
              {product.isGlutenFree && (
                <span style={{ color: 'var(--success-green)', fontSize: '0.9rem' }}>🌾 Gluten Free</span>
              )}
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              marginBottom: 30,
              padding: '20px 0',
              borderTop: '1px solid var(--border-light)',
              borderBottom: '1px solid var(--border-light)',
            }}>
              <div>
                {discountedPrice ? (
                  <>
                    <span style={{
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: 'var(--primary-accent)',
                    }}>
                      Rs. {discountedPrice}
                    </span>
                    <span style={{
                      fontSize: '1.2rem',
                      color: 'var(--text-light)',
                      textDecoration: 'line-through',
                      marginLeft: 10,
                    }}>
                      Rs. {product.price}
                    </span>
                  </>
                ) : (
                  <span style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'var(--primary-accent)',
                  }}>
                    Rs. {product.price}
                  </span>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '2px solid var(--border-light)',
                borderRadius: 30,
                overflow: 'hidden',
              }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '12px 20px',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                    color: 'var(--text-dark)',
                  }}
                >
                  <FiMinus />
                </button>
                <span style={{
                  padding: '12px 25px',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderLeft: '2px solid var(--border-light)',
                  borderRight: '2px solid var(--border-light)',
                }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '12px 20px',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                    color: 'var(--text-dark)',
                  }}
                >
                  <FiPlus />
                </button>
              </div>

              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    addToCart(product)
                  }
                }}
                style={{
                  flex: 1,
                  background: 'var(--primary-accent)',
                  color: '#fff',
                  padding: '15px 30px',
                  borderRadius: 30,
                  border: 'none',
                  fontSize: '1rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  transition: 'all 0.3s',
                  boxShadow: '0 4px 15px rgba(91, 117, 83, 0.3)',
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 8px 25px rgba(91, 117, 83, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = '0 4px 15px rgba(91, 117, 83, 0.3)'
                }}
              >
                <FiShoppingCart size={20} />
                Add to Cart
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Product