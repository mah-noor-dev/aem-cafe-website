import { motion } from 'framer-motion'

const categories = [
  { id: 'all', name: 'All Items', icon: '☕' },
  { id: 'coffee', name: 'Coffee', icon: '🫘' },
  { id: 'tea', name: 'Tea', icon: '🍵' },
  { id: 'pastries', name: 'Pastries', icon: '🥐' },
  { id: 'sandwiches', name: 'Sandwiches', icon: '🥪' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
  { id: 'beverages', name: 'Beverages', icon: '🥤' },
  { id: 'specials', name: 'Specials', icon: '✨' },
]

const CategoryFilter = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div style={{
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      padding: '10px 0',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
    }}>
      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
      {categories.map((category) => (
        <motion.button
          key={category.id}
          onClick={() => onSelectCategory(category.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: '10px 24px',
            borderRadius: 25,
            border: 'none',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 500,
            whiteSpace: 'nowrap',
            transition: 'all 0.3s ease',
            background: selectedCategory === category.id
              ? 'var(--primary-accent)'
              : 'var(--card-bg)',
            color: selectedCategory === category.id
              ? '#fff'
              : 'var(--text-dark)',
            boxShadow: selectedCategory === category.id
              ? '0 4px 15px rgba(91, 117, 83, 0.3)'
              : '0 2px 10px rgba(0,0,0,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ fontSize: '1.2rem' }}>{category.icon}</span>
          {category.name}
        </motion.button>
      ))}
    </div>
  )
}

export default CategoryFilter