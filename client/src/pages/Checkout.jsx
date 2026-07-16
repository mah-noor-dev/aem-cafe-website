import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiCheckCircle, FiCreditCard, FiShoppingBag } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import Button from '../components/common/Button'
import API from '../services/api'

const Checkout = () => {
  const { items, getTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [processing, setProcessing] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      street: user?.address?.street || '',
      city: user?.address?.city || '-----',
      state: user?.address?.state || '-----',
      zipCode: user?.address?.zipCode || '54000',
    }
  })

  // Login compulsory check
  useEffect(() => {
    if (!user) {
      toast.error('Please login to checkout')
      navigate('/login')
    }
  }, [user, navigate])

  if (!user) return null

  const subtotal = getTotal()
  const deliveryCharge = subtotal >= 5000 ? 0 : 250
  const total = subtotal + deliveryCharge

  const onSubmitShipping = () => {
    setStep(2)
  }

  const handlePlaceOrder = async () => {
    setProcessing(true)
    try {
      const { data } = await API.post('/orders', {
        orderItems: items.map(item => ({
          food: item._id,
          quantity: item.quantity,
        })),
        shippingAddress: {
          street: 'Delivery Address',
          city: '-----',
          state: '-----',
          zipCode: '----',
        },
        paymentMethod: 'Cash on Delivery',
      })

      clearCart()
      toast.success('Order placed successfully! Check your orders.')
      navigate(`/order-confirm/${data._id}`)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Order failed')
    } finally {
      setProcessing(false)
    }
  }

  if (items.length === 0) {
    return (
      <div style={{ paddingTop: 100, minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <FiShoppingBag size={80} style={{ color: 'var(--border-light)', marginBottom: 20 }} />
          <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 10 }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: 20 }}>Add items to cart first</p>
          <Button onClick={() => navigate('/menu')}>Browse Menu</Button>
        </div>
      </div>
    )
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
            marginBottom: 10,
          }}>
            Checkout
          </h1>
          <p style={{ color: 'var(--text-light)' }}>
            Welcome, {user?.name}! Complete your order below.
          </p>
        </motion.div>

        {/* Steps indicator */}
        <div style={{ display: 'flex', gap: 20, marginBottom: 40, marginTop: 30 }}>
          {['Shipping', 'Review & Place Order'].map((s, i) => (
            <div key={s} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              color: step > i + 1 ? 'var(--primary-accent)' : step === i + 1 ? 'var(--secondary-accent)' : 'var(--text-light)',
            }}>
              <div style={{
                width: 35,
                height: 35,
                borderRadius: '50%',
                background: step > i + 1 ? 'var(--primary-accent)' : step === i + 1 ? 'var(--secondary-accent)' : 'var(--border-light)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}>
                {step > i + 1 ? <FiCheckCircle /> : i + 1}
              </div>
              <span style={{ fontWeight: step === i + 1 ? 600 : 400 }}>{s}</span>
              {i < 1 && <div style={{ width: 50, height: 1, background: 'var(--border-light)', margin: '0 10px' }} />}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40 }}>
          <div>
            {step === 1 && (
              <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit(onSubmitShipping)}
                style={{
                  background: 'var(--card-bg)',
                  borderRadius: 20,
                  padding: 30,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                }}
              >
                <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 25 }}>Delivery Address</h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Street Address</label>
                    <input
                      {...register('street', { required: 'Street address is required' })}
                      placeholder="House no, street, area"
                      style={{
                        width: '100%',
                        padding: '12px 15px',
                        borderRadius: 10,
                        border: '2px solid var(--border-light)',
                        fontSize: '0.95rem',
                        outline: 'none',
                        fontFamily: 'var(--font-body)',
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
                    {errors.street && <span style={{ color: 'var(--error-red)', fontSize: '0.85rem', marginTop: 5, display: 'block' }}>{errors.street.message}</span>}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>City</label>
                      <input
                        {...register('city', { required: 'City is required' })}
                        defaultValue="Enter city"
                        style={{
                          width: '100%',
                          padding: '12px 15px',
                          borderRadius: 10,
                          border: '2px solid var(--border-light)',
                          fontSize: '0.95rem',
                          outline: 'none',
                          fontFamily: 'var(--font-body)',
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
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Phone Number</label>
                      <input
                        {...register('state', { required: 'Phone is required' })}
                        placeholder="03XX-XXXXXXX"
                        style={{
                          width: '100%',
                          padding: '12px 15px',
                          borderRadius: 10,
                          border: '2px solid var(--border-light)',
                          fontSize: '0.95rem',
                          outline: 'none',
                          fontFamily: 'var(--font-body)',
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

                  <Button type="submit" size="lg" fullWidth>
                    Continue to Review Order
                  </Button>
                </div>
              </motion.form>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  background: 'var(--card-bg)',
                  borderRadius: 20,
                  padding: 30,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                }}
              >
                <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 25 }}>Review Your Order</h2>
                
                <div style={{ marginBottom: 25 }}>
                  <h4 style={{ color: 'var(--secondary-accent)', marginBottom: 10 }}>Order Items</h4>
                  {items.map((item) => (
                    <div key={item._id} style={{
                      display: 'flex',
                      gap: 15,
                      padding: '15px 0',
                      borderBottom: '1px solid var(--border-light)',
                      alignItems: 'center',
                    }}>
                      <img src={item.image} alt={item.name} style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'cover' }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 500 }}>{item.name}</p>
                        <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>Qty: {item.quantity} × Rs. {item.price}</p>
                      </div>
                      <p style={{ fontWeight: 600 }}>Rs. {(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div style={{
                  padding: 20,
                  borderRadius: 15,
                  background: 'var(--primary-bg)',
                  marginBottom: 25,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                    <FiCreditCard size={24} style={{ color: 'var(--primary-accent)' }} />
                    <div>
                      <h4 style={{ fontWeight: 600 }}>Cash on Delivery</h4>
                      <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                        Pay when you receive your order
                      </p>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 15 }}>
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button onClick={handlePlaceOrder} disabled={processing} style={{ flex: 1 }}>
                    {processing ? 'Placing Order...' : `Place Order - Rs. ${total.toFixed(2)}`}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <motion.div
            style={{
              background: 'var(--card-bg)',
              borderRadius: 20,
              padding: 30,
              height: 'fit-content',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              position: 'sticky',
              top: 100,
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 20 }}>Order Summary</h2>
            
            {items.map((item) => (
              <div key={item._id} style={{
                display: 'flex',
                gap: 15,
                padding: '15px 0',
                borderBottom: '1px solid var(--border-light)',
              }}>
                <img src={item.image} alt={item.name} style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 500, fontSize: '0.9rem' }}>{item.name}</p>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>Qty: {item.quantity}</p>
                </div>
                <p style={{ fontWeight: 600 }}>Rs. {(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}

            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-light)' }}>
                <span>Subtotal</span>
                <span>Rs. {subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-light)' }}>
                <span>Delivery Charges</span>
                <span style={{ color: deliveryCharge === 0 ? 'var(--success-green)' : 'var(--text-light)' }}>
                  {deliveryCharge === 0 ? 'FREE' : `Rs. ${deliveryCharge}`}
                </span>
              </div>
              {subtotal < 5000 && (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontStyle: 'italic' }}>
                  Free delivery on orders above Rs. 5,000
                </p>
              )}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 700,
                fontSize: '1.2rem',
                paddingTop: 15,
                borderTop: '2px solid var(--border-light)',
              }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary-accent)' }}>Rs. {total.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Checkout