import './Board.css'

const POSTS = [
  { id: 5, title: '공지사항: 서비스 이용 안내', author: '관리자', date: '2026-07-08', views: 128 },
  { id: 4, title: 'React + Vite 마이그레이션 완료했습니다', author: '홍길동', date: '2026-07-07', views: 64 },
  { id: 3, title: '디자인 가이드 문서 공유드려요', author: '김디자인', date: '2026-07-05', views: 41 },
  { id: 2, title: '질문있습니다, 답변 부탁드려요', author: '이개발', date: '2026-07-03', views: 22 },
  { id: 1, title: '첫 게시글입니다', author: '박기획', date: '2026-07-01', views: 9 },
]

export default function Board() {
  return (
    <section className="board">
      <div className="board-header">
        <div>
          <p className="eyebrow">community</p>
          <h2 className="board-title">게시판</h2>
        </div>
        <button className="button-primary">글쓰기</button>
      </div>

      <table className="board-table">
        <thead>
          <tr>
            <th className="col-id">번호</th>
            <th className="col-title">제목</th>
            <th className="col-author">글쓴이</th>
            <th className="col-date">날짜</th>
            <th className="col-views">조회</th>
          </tr>
        </thead>
        <tbody>
          {POSTS.map((post) => (
            <tr key={post.id}>
              <td className="col-id">{post.id}</td>
              <td className="col-title">{post.title}</td>
              <td className="col-author">{post.author}</td>
              <td className="col-date">{post.date}</td>
              <td className="col-views">{post.views}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
