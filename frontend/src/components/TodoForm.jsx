import { useState, useEffect } from 'react'
import './TodoForm.css'

function TodoForm({ onSubmit, editingTodo, onCancel }) {
  const [title, setTitle]       = useState('')
  const [description, setDesc]  = useState('')

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title)
      setDesc(editingTodo.description || '')
    } else {
      setTitle('')
      setDesc('')
    }
  }, [editingTodo])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title: title.trim(), description: description.trim(), completed: editingTodo?.completed || false })
    setTitle('')
    setDesc('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2>{editingTodo ? '✏️ Chỉnh sửa công việc' : '➕ Thêm công việc mới'}</h2>
      <div className="form-group">
        <input
          type="text"
          placeholder="Tiêu đề công việc *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="form-input"
        />
      </div>
      <div className="form-group">
        <textarea
          placeholder="Mô tả (không bắt buộc)"
          value={description}
          onChange={(e) => setDesc(e.target.value)}
          className="form-textarea"
          rows={3}
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingTodo ? '💾 Lưu' : '➕ Thêm'}
        </button>
        {editingTodo && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            ❌ Huỷ
          </button>
        )}
      </div>
    </form>
  )
}

export default TodoForm
