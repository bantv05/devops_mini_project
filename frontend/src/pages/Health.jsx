import { useState, useEffect } from 'react'
import { systemService } from '../services/api'
import './Health.css'

function Health() {
  const [status, setStatus]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [checkedAt, setAt]    = useState(null)

  const checkHealth = async () => {
    setLoading(true)
    try {
      const res = await systemService.health()
      setStatus({ ok: true, data: res.data })
    } catch {
      setStatus({ ok: false, data: null })
    } finally {
      setLoading(false)
      setAt(new Date().toLocaleTimeString('vi-VN'))
    }
  }

  useEffect(() => { checkHealth() }, [])

  const statusClass = loading ? 'checking' : status?.ok ? 'ok' : 'error'

  return (
    <div className="health-container">
      <div className="health-card">
        <h1>💚 Health Check</h1>
        <p className="subtitle">Kiểm tra trạng thái hoạt động của backend server</p>

        <div className={`health-status ${statusClass}`}>
          <span className="status-icon">
            {loading ? '⏳' : status?.ok ? '✅' : '❌'}
          </span>
          <span>
            {loading ? 'Đang kiểm tra...' : status?.ok ? 'Backend đang hoạt động' : 'Backend không phản hồi'}
          </span>
        </div>

        {!loading && status?.ok && (
          <div className="response-box">
            <p className="response-label">📦 Response từ <code>/health</code>:</p>
            <pre className="response-json">
              {JSON.stringify(status.data, null, 2)}
            </pre>
          </div>
        )}

        {checkedAt && <p className="checked-at">🕐 Kiểm tra lúc: {checkedAt}</p>}

        <button className="refresh-btn" onClick={checkHealth} disabled={loading}>
          🔄 Kiểm tra lại
        </button>
      </div>
    </div>
  )
}

export default Health
