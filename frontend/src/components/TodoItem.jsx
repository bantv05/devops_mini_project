import './TodoItem.css'

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
    const formatDate = (d) =>
        d ? new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''

    return (
        <div className={`todo-item${todo.completed ? ' completed' : ''}`}>
            <div className="todo-content">
                <h3 className="todo-title">{todo.title}</h3>
                {todo.description && <p className="todo-desc">{todo.description}</p>}
                <span className="todo-date">📅 {formatDate(todo.createdAt)}</span>
            </div>
            <div className="todo-actions">
                <button
                    className={`btn-complete${todo.completed ? ' done' : ''}`}
                    onClick={() => onToggle(todo.id)}
                    title={todo.completed ? 'Bỏ hoàn thành' : 'Đánh dấu hoàn thành'}
                >
                    {todo.completed ? '↩️ Hoàn tác' : '✅ Hoàn thành'}
                </button>
                <button className="btn-icon" onClick={() => onEdit(todo)} title="Chỉnh sửa">✏️</button>
                <button className="btn-icon" onClick={() => onDelete(todo.id)} title="Xoá">🗑️</button>
            </div>
        </div>
    )
}

export default TodoItem