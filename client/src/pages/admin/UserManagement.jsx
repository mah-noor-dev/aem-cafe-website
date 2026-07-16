import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiUserCheck, FiUserX, FiTrash2 } from 'react-icons/fi'
import { toast } from 'react-toastify'
import Loader from '../../components/common/Loader'
import API from '../../services/api'

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/admin/users')
      setUsers(data)
    } catch (error) {
      toast.error('Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }

  const toggleUserStatus = async (userId) => {
    try {
      await API.put(`/admin/users/${userId}/status`)
      toast.success('User status updated')
      fetchUsers()
    } catch (error) {
      toast.error('Failed to update user status')
    }
  }

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return
    try {
      await API.delete(`/admin/users/${userId}`)
      toast.success('User deleted')
      fetchUsers()
    } catch (error) {
      toast.error('Failed to delete user')
    }
  }

  if (loading) return <Loader />

  return (
    <div>
      <h1 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '2rem',
        color: 'var(--secondary-accent)',
        marginBottom: 30,
      }}>
        User Management
      </h1>

      <div style={{
        background: 'var(--card-bg)',
        borderRadius: 15,
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--primary-bg)' }}>
              {['User', 'Email', 'Phone', 'Status', 'Joined', 'Actions'].map((header) => (
                <th key={header} style={{ padding: '15px', textAlign: 'left', fontWeight: 600 }}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <motion.tr
                key={user._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                style={{ borderBottom: '1px solid var(--border-light)' }}
              >
                <td style={{ padding: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: 'var(--primary-accent)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}>
                      {user.name?.charAt(0)}
                    </div>
                    <span style={{ fontWeight: 500 }}>{user.name}</span>
                  </div>
                </td>
                <td style={{ padding: '15px', color: 'var(--text-light)' }}>{user.email}</td>
                <td style={{ padding: '15px' }}>{user.phone || 'N/A'}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '5px 12px',
                    borderRadius: 20,
                    fontSize: '0.85rem',
                    background: user.isActive ? 'var(--success-green)20' : 'var(--error-red)20',
                    color: user.isActive ? 'var(--success-green)' : 'var(--error-red)',
                  }}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: '15px', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td style={{ padding: '15px' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() => toggleUserStatus(user._id)}
                      title={user.isActive ? 'Deactivate' : 'Activate'}
                      style={{
                        background: user.isActive ? 'var(--error-red)' : 'var(--success-green)',
                        color: '#fff',
                        border: 'none',
                        width: 35,
                        height: 35,
                        borderRadius: 8,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {user.isActive ? <FiUserX size={16} /> : <FiUserCheck size={16} />}
                    </button>
                    <button
                      onClick={() => deleteUser(user._id)}
                      style={{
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
                      }}
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UserManagement