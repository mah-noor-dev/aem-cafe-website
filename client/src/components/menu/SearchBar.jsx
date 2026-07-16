import { useState } from 'react'
import { FiSearch } from 'react-icons/fi'

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(searchTerm)
  }

  return (
    <form onSubmit={handleSubmit} style={{ position: 'relative', maxWidth: 400, width: '100%' }}>
      <input
        type="text"
        placeholder="Search for coffee, pastries..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value)
          onSearch(e.target.value)
        }}
        style={{
          width: '100%',
          padding: '12px 20px 12px 45px',
          borderRadius: 25,
          border: '2px solid var(--border-light)',
          background: 'var(--card-bg)',
          fontSize: '0.95rem',
          outline: 'none',
          transition: 'all 0.3s',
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
      <FiSearch
        size={20}
        style={{
          position: 'absolute',
          left: 15,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-light)',
        }}
      />
    </form>
  )
}

export default SearchBar