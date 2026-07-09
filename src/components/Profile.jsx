import './Profile.css'

export default function Profile() {
  return (
    <section className="profile-section">
      <div className="profile-card">
        <div className="profile-avatar">홍</div>
        <div className="profile-info">
          <h3 className="profile-name">홍길동</h3>
          <p className="profile-line">
            <span className="profile-label">전화번호</span>
            010-1234-5678
          </p>
          <p className="profile-line">
            <span className="profile-label">이메일</span>
            abcd@abcd.com
          </p>
        </div>
      </div>
    </section>
  )
}
