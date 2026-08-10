import { useEffect, useState } from 'react'
import api from '../api/client'

export default function Countries() {
  const [countries, setCountries] = useState([])
  const [form, setForm] = useState({ name: '', nameAr: '', flagEmoji: '', embassyLocation: '' })
  const [error, setError] = useState('')

  function load() { api.get('/countries').then(res => setCountries(res.data)) }
  useEffect(load, [])

  async function add(e) {
    e.preventDefault()
    setError('')
    try {
      await api.post('/countries', { ...form, isActive: true })
      setForm({ name: '', nameAr: '', flagEmoji: '', embassyLocation: '' })
      load()
    } catch (err) { setError(err.response?.data || 'فشلت الإضافة (تحتاج صلاحية Admin)') }
  }

  return (
    <div>
      <h2>إدارة الدول</h2>
      <div className="card">
        <h3>إضافة دولة جديدة</h3>
        <form onSubmit={add} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input placeholder="الاسم بالإنجليزي" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="الاسم بالعربي" value={form.nameAr} onChange={e => setForm({ ...form, nameAr: e.target.value })} required />
          <input placeholder="🏳️ رمز العلم" value={form.flagEmoji} onChange={e => setForm({ ...form, flagEmoji: e.target.value })} style={{ width: 80 }} />
          <input placeholder="موقع السفارة" value={form.embassyLocation} onChange={e => setForm({ ...form, embassyLocation: e.target.value })} />
          <button className="btn" type="submit">إضافة</button>
        </form>
        {error && <p className="error-msg">{String(error)}</p>}
      </div>

      <div className="card">
        <table>
          <thead><tr><th>العلم</th><th>الاسم</th><th>السفارة</th></tr></thead>
          <tbody>
            {countries.map(c => (
              <tr key={c.id}><td>{c.flagEmoji}</td><td>{c.nameAr} / {c.name}</td><td>{c.embassyLocation}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
