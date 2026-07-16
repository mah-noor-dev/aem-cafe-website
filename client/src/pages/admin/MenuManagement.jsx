import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiUpload } from 'react-icons/fi'
import { toast } from 'react-toastify'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import Loader from '../../components/common/Loader'
import API from '../../services/api'

const MenuManagement = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [uploading, setUploading] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'coffee',
    preparationTime: 10,
    popular: false,
    featured: false,
  })
  const [imageFile, setImageFile] = useState(null)

  useEffect(() => {
    fetchItems()
  }, [searchTerm])

  const fetchItems = async () => {
    try {
      const { data } = await API.get('/menu', {
        params: { keyword: searchTerm || undefined },
      })
      setItems(data.menuItems)
    } catch (error) {
      toast.error('Failed to fetch menu items')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setUploading(true)
    try {
      const formDataToSend = new FormData()
      formDataToSend.append('name', formData.name)
      formDataToSend.append('description', formData.description)
      formDataToSend.append('price', formData.price)
      formDataToSend.append('category', formData.category)
      formDataToSend.append('preparationTime', formData.preparationTime)
      formDataToSend.append('popular', formData.popular)
      formDataToSend.append('featured', formData.featured)
      
      if (imageFile) {
        formDataToSend.append('image', imageFile)
      }

      if (editingItem) {
        await API.put(`/menu/${editingItem._id}`, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        toast.success('Item updated successfully')
      } else {
        await API.post('/menu', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        toast.success('Item added successfully')
      }
      setModalOpen(false)
      setEditingItem(null)
      setImageFile(null)
      setFormData({ name: '', description: '', price: '', category: 'coffee', preparationTime: 10, popular: false, featured: false })
      fetchItems()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return
    try {
      await API.delete(`/menu/${id}`)
      toast.success('Item deleted')
      fetchItems()
    } catch (error) {
      toast.error('Failed to delete item')
    }
  }

  const openEditModal = (item) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      preparationTime: item.preparationTime,
      popular: item.popular,
      featured: item.featured,
    })
    setModalOpen(true)
  }

  if (loading) return <Loader />

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, flexWrap: 'wrap', gap: 15 }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--secondary-accent)' }}>
          Menu Management
        </h1>
        <Button onClick={() => {
          setEditingItem(null)
          setImageFile(null)
          setFormData({ name: '', description: '', price: '', category: 'coffee', preparationTime: 10, popular: false, featured: false })
          setModalOpen(true)
        }}>
          <FiPlus /> Add New Item
        </Button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ position: 'relative', maxWidth: 400 }}>
          <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 15px 12px 40px',
              borderRadius: 10,
              border: '1px solid var(--border-light)',
              outline: 'none',
              fontFamily: 'var(--font-body)',
            }}
          />
        </div>
      </div>

      <div style={{
        background: 'var(--card-bg)',
        borderRadius: 15,
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        overflowX: 'auto',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 800 }}>
          <thead>
            <tr style={{ background: 'var(--primary-bg)' }}>
              {['Image', 'Name', 'Category', 'Price', 'Status', 'Actions'].map((header) => (
                <th key={header} style={{ padding: '15px', textAlign: 'left', fontWeight: 600, color: 'var(--text-dark)' }}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '15px' }}>
                  <img src={item.image} alt={item.name} style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'cover' }} />
                </td>
                <td style={{ padding: '15px', fontWeight: 500 }}>{item.name}</td>
                <td style={{ padding: '15px', textTransform: 'capitalize' }}>{item.category}</td>
                <td style={{ padding: '15px', fontWeight: 600, color: 'var(--primary-accent)' }}>Rs. {item.price}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '5px 12px',
                    borderRadius: 20,
                    fontSize: '0.85rem',
                    background: item.availability ? 'var(--success-green)20' : 'var(--error-red)20',
                    color: item.availability ? 'var(--success-green)' : 'var(--error-red)',
                  }}>
                    {item.availability ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => openEditModal(item)} style={{
                      background: 'var(--primary-accent)',
                      color: '#fff',
                      border: 'none',
                      width: 35,
                      height: 35,
                      borderRadius: 8,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <FiEdit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(item._id)} style={{
                      background: 'var(--error-red)',
                      color: '#fff',
                      border: 'none',
                      width: 35,
                      height: 35,
                      borderRadius: 8,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingItem ? 'Edit Item' : 'Add New Item'}>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            <div>
              <label style={{ display: 'block', marginBottom: 5, fontWeight: 500 }}>Item Name *</label>
              <input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="e.g., Signature Latte"
                style={{
                  width: '100%',
                  padding: '10px 15px',
                  borderRadius: 8,
                  border: '1px solid var(--border-light)',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: 5, fontWeight: 500 }}>Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={3}
                placeholder="Describe the item..."
                style={{
                  width: '100%',
                  padding: '10px 15px',
                  borderRadius: 8,
                  border: '1px solid var(--border-light)',
                  outline: 'none',
                  resize: 'vertical',
                  fontFamily: 'var(--font-body)',
                }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 5, fontWeight: 500 }}>Price (Rs.) *</label>
                <input
                  type="number"
                  step="1"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                  placeholder="e.g., 850"
                  style={{
                    width: '100%',
                    padding: '10px 15px',
                    borderRadius: 8,
                    border: '1px solid var(--border-light)',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 5, fontWeight: 500 }}>Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 15px',
                    borderRadius: 8,
                    border: '1px solid var(--border-light)',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {['coffee', 'tea', 'pastries', 'sandwiches', 'desserts', 'beverages', 'specials'].map((cat) => (
                    <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: 5, fontWeight: 500 }}>Preparation Time (minutes)</label>
              <input
                type="number"
                value={formData.preparationTime}
                onChange={(e) => setFormData({ ...formData, preparationTime: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 15px',
                  borderRadius: 8,
                  border: '1px solid var(--border-light)',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                }}
              />
            </div>
            
            {/* Image Upload */}
            <div>
              <label style={{ display: 'block', marginBottom: 5, fontWeight: 500 }}>Image</label>
              <div style={{
                border: '2px dashed var(--border-light)',
                borderRadius: 10,
                padding: 20,
                textAlign: 'center',
                cursor: 'pointer',
              }}
              onClick={() => document.getElementById('imageUpload').click()}
              >
                <FiUpload size={24} style={{ color: 'var(--text-light)', marginBottom: 8 }} />
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                  {imageFile ? imageFile.name : 'Click to upload image'}
                </p>
                <input
                  id="imageUpload"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  style={{ display: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 20 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  type="checkbox"
                  checked={formData.popular}
                  onChange={(e) => setFormData({ ...formData, popular: e.target.checked })}
                />
                Popular
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                />
                Featured
              </label>
            </div>

            <Button type="submit" disabled={uploading}>
              {uploading ? 'Saving...' : editingItem ? 'Update Item' : 'Add Item'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default MenuManagement