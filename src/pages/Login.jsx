import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    try { await login(email, password) }
    catch (err) { setError(err.response?.data || 'فشل تسجيل الدخول') }
  }

  return (
    <div className="login-wrap">
      <form className="card" style={{ width: 340 }} onSubmit={onSubmit}>
        <h2>لوحة تحكم Electronic Visa</h2>
        <p style={{ color: '#888', fontSize: 13 }}>خاصة بالموظفين والمدراء فقط</p>
        <label>البريد الإلكتروني</label><br />
        <input style={{ width: '100%', marginBottom: 10 }} value={email} onChange={e => setEmail(e.target.value)} /><br />
        <label>كلمة المرور</label><br />
        <input type="password" style={{ width: '100%', marginBottom: 10 }} value={password} onChange={e => setPassword(e.target.value)} /><br />
        {error && <p className="error-msg">{String(error)}</p>}
        <button className="btn" style={{ width: '100%' }} type="submit">دخول</button>
        <p style={{ fontSize: 12, color: '#999', marginTop: 10 }}>
          تجريبي: officer@evisa.iq / Officer@123
        </p>
      </form>
    </div>
  )
}
