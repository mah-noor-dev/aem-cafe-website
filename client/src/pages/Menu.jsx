import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import FoodCard from '../components/menu/FoodCard'
import CategoryFilter from '../components/menu/CategoryFilter'
import SearchBar from '../components/menu/SearchBar'
import Loader from '../components/common/Loader'
import API from '../services/api'

const Menu = () => {
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('-createdAt')
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true)
      try {
        const { data } = await API.get('/menu', {
          params: {
            keyword: searchTerm || undefined,
            category: category !== 'all' ? category : undefined,
            sortBy,
            page,
          },
        })
        setMenuItems(data.menuItems)
        setPages(data.pages)
      } catch (error) {
        console.error('Error fetching menu:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchMenu()
  }, [category, searchTerm, sortBy, page])

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: 40 }}
        >
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2.8rem',
            color: 'var(--secondary-accent)',
            marginBottom: 10,
          }}>
            Our <span style={{ color: 'var(--primary-accent)' }}>Menu</span>
          </h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>
            Discover our carefully curated selection of delights
          </p>
        </motion.div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 20,
          marginBottom: 30,
        }}>
          <SearchBar onSearch={setSearchTerm} />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '12px 20px',
              borderRadius: 25,
              border: '2px solid var(--border-light)',
              background: 'var(--card-bg)',
              fontSize: '0.95rem',
              outline: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
            }}
          >
            <option value="-createdAt">Newest First</option>
            <option value="price">Price: Low to High</option>
            <option value="-price">Price: High to Low</option>
            <option value="-averageRating">Highest Rated</option>
          </select>
        </div>

        <CategoryFilter selectedCategory={category} onSelectCategory={setCategory} />

        {loading ? (
          <Loader />
        ) : (
          <>
            <motion.div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 30,
                marginTop: 30,
              }}
            >
              {menuItems.map((item, index) => (
                <FoodCard key={item._id} item={item} index={index} />
              ))}
            </motion.div>

            {menuItems.length === 0 && (
              <div style={{ textAlign: 'center', padding: 60 }}>
                <span style={{ fontSize: '4rem' }}>🔍</span>
                <h3 style={{ marginTop: 20, color: 'var(--text-dark)' }}>No items found</h3>
                <p style={{ color: 'var(--text-light)' }}>Try adjusting your search or filter</p>
              </div>
            )}

            {pages > 1 && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 10,
                marginTop: 40,
              }}>
                {[...Array(pages).keys()].map((p) => (
                  <button
                    key={p + 1}
                    onClick={() => setPage(p + 1)}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: 'none',
                      background: page === p + 1 ? 'var(--primary-accent)' : 'var(--card-bg)',
                      color: page === p + 1 ? '#fff' : 'var(--text-dark)',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                  >
                    {p + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Menu