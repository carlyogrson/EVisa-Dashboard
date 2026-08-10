import { Routes, Route, Navigate, NavLink } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import Login from './pages/Login.jsx'
import Overview from './pages/Overview.jsx'
import ApplicationsList from './pages/ApplicationsList.jsx'
import ApplicationReview from './pages/ApplicationReview.jsx'
import Countries from './pages/Countries.jsx'
import VisaTypes from './pages/VisaTypes.jsx'
import Reports from './pages/Reports.jsx'

function Private({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const { user, logout } = useAuth()
  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    )
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>🛂 EVisa Staff</h2>
        <NavLink to="/">نظرة عامة</NavLink>
        <NavLink to="/applications">الطلبات</NavLink>
        <NavLink to="/countries">الدول</NavLink>
        <NavLink to="/visa-types">أنواع التأشيرات</NavLink>
        <NavLink to="/reports">التقارير</NavLink>
        <a onClick={logout} style={{ cursor: 'pointer', marginTop: 20 }}>🚪 تسجيل خروج ({user.fullName})</a>
      </aside>
      <main className="main">
        <Routes>
          <Route path="/" element={<Private><Overview /></Private>} />
          <Route path="/applications" element={<Private><ApplicationsList /></Private>} />
          <Route path="/applications/:id" element={<Private><ApplicationReview /></Private>} />
          <Route path="/countries" element={<Private><Countries /></Private>} />
          <Route path="/visa-types" element={<Private><VisaTypes /></Private>} />
          <Route path="/reports" element={<Private><Reports /></Private>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
