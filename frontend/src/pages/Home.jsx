import { useState, useEffect } from 'react'
import { todoService } from '../services/api'
import TodoForm from '../components/TodoForm.jsx'
import TodoItem from '../components/TodoItem.jsx'
import './Home.css'

function Home() {
  const [todos, setTodos]           = useState([])
  const [editingTodo, setEditing]   = useState(null)
  const [filter, setFilter]         = useState('all')
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState('')

  useEffect(() => { fetchTodos() }, [])

  const fetchTodos = async () => {
    try {
      setLoading(true)
      const res = await todoService.getAll()
      setTodos(res.data)
      setError('')

    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (data) => {
    try {
      const res = await todoService.create(data)
      setTodos([res.data, ...todos])
    } catch { setError('Không thể tạo công việc.') }
  }

  const handleUpdate = async (data) => {
    try {
      const res = await todoService.update(editingTodo.id, data)
      setTodos(todos.map(t => t.id === editingTodo.id ? res.data : t))
      setEditing(null)
    } catch { setError('Không thể cập nhật.') }
  }

  const handleToggle = async (id) => {
    try {
      const res = await todoService.toggle(id)
      setTodos(todos.map(t => t.id === id ? res.data : t))
    } catch { setError('Không thể đổi trạng thái.') }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Xoá công việc này?')) return
    try {
      await todoService.delete(id)
      setTodos(todos.filter(t => t.id !== id))
    } catch { setError('Không thể xoá.') }
  }

  const filtered = todos.filter(t => {
    if (filter === 'active')    return !t.completed
    if (filter === 'completed') return  t.completed
    return true
  })

  const stats = {
    total:     todos.length,
    active:    todos.filter(t => !t.completed).length,
    completed: todos.filter(t =>  t.completed).length,
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>📋 Quản lý công việc</h1>
        <div className="stats">
          <span className="stat total">Tất cả: {stats.total}</span>
          <span className="stat active">Đang làm: {stats.active}</span>
          <span className="stat done">Xong: {stats.completed}</span>
        </div>
      </div>

      {error && <div className="error-banner">⚠️ {error}</div>}

      <TodoForm
        onSubmit={editingTodo ? handleUpdate : handleCreate}
        editingTodo={editingTodo}
        onCancel={() => setEditing(null)}
      />

      <div className="filter-bar">
        {[
          { key: 'all',       label: '📋 Tất cả' },
          { key: 'active',    label: '🔄 Đang làm' },
          { key: 'completed', label: '✅ Hoàn thành' },
        ].map(({ key, label }) => (
          <button
            key={key}
            className={`filter-btn${filter === key ? ' active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="empty">⏳ Đang tải...</div>
      ) : filtered.length === 0 ? (
        <div className="empty">🎉 Không có công việc nào!</div>
      ) : (
        filtered.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  )
}

export default Home
