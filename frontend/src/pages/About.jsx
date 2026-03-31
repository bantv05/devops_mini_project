import './About.css'

function About() {
  const appName = import.meta.env.VITE_APP_NAME || 'TodoApp'

  return (
    <div className="about-container">
      <div className="about-card">
        <div className="about-avatar">👤</div>
        <h1>Thông tin sinh viên</h1>

        <div className="info-grid">
          <div className="info-item">
            <span className="label">👨‍🎓 Họ và tên</span>
            <span className="value">Trịnh Văn Ban</span>
          </div>
          <div className="info-item">
            <span className="label">🆔 Mã số sinh viên</span>
            <span className="value">2251220134</span>
          </div>
          <div className="info-item">
            <span className="label">🏫 Lớp</span>
            <span className="value">22CT3</span>
          </div>
        </div>

        <div className="divider" />

        <h2>📱 Thông tin ứng dụng</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="label">🚀 Tên ứng dụng</span>
            <span className="value">{appName}</span>
          </div>
          <div className="info-item">
            <span className="label">🎯 Mục đích</span>
            <span className="value">Quản lý công việc cá nhân</span>
          </div>
          <div className="info-item">
            <span className="label">👥 Người dùng</span>
            <span className="value">Sinh viên, cá nhân</span>
          </div>
        </div>

        <div className="divider" />

        <h2>⚙️ Công nghệ</h2>
        <div className="tech-badges">
          <span className="badge backend">☕ Java Spring Boot</span>
          <span className="badge frontend">⚡ Vite + ReactJS</span>
          <span className="badge database">🐘 PostgreSQL</span>
          <span className="badge devops">🐳 Docker</span>
        </div>
      </div>
    </div>
  )
}

export default About
