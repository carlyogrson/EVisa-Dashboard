import { useEffect, useState } from 'react'
import api from '../api/client'

const PURPOSES = ['دراسة', 'عمل', 'سياحة', 'علاج']

export default function VisaTypes() {
  const [types, setTypes] = useState([])
  const [countries, setCountries] = useState([])
  const [form, setForm] = useState({
    countryId: '', purpose: 0, name: '', description: '', requiredDocuments: '',
    processingDays: 10, fee: 50, allowInstallment: true, minInstallmentMonths: 2, maxInstallmentMonths: 4
  })
  const [error, setError] = useState('')

  function load() {
    api.get('/visa-types').then(res => setTypes(res.data))
    api.get('/countries').then(res => setCountries(res.data))
  }
  useEffect(load, [])

  async function add(e) {
    e.preventDefault()
    setError('')
    try {
      await api.post('/visa-types', { ...form, countryId: Number(form.countryId), purpose: Number(form.purpose), isActive: true })
      load()
    } catch (err) { setError(err.response?.data || 'فشلت الإضافة (تحتاج صلاحية Admin)') }
  }

  return (
    <div>
      <h2>إدارة أنواع التأشيرات</h2>
      <div className="card">
        <h3>إضافة نوع تأشيرة</h3>
        <form onSubmit={add} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <select value={form.countryId} onChange={e => setForm({ ...form, countryId: e.target.value })} required>
            <option value="">اختر الدولة</option>
            {countries.map(c => <option key={c.id} value={c.id}>{c.nameAr}</option>)}
          </select>
          <select value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })}>
            {PURPOSES.map((p, i) => <option key={i} value={i}>{p}</option>)}
          </select>
          <input placeholder="اسم التأشيرة" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required style={{ gridColumn: 'span 2' }} />
          <input placeholder="المستندات المطلوبة (Passport,PersonalPhoto,...)" value={form.requiredDocuments} onChange={e => setForm({ ...form, requiredDocuments: e.target.value })} style={{ gridColumn: 'span 2' }} />
          <input type="number" placeholder="أيام المعالجة" value={form.processingDays} onChange={e => setForm({ ...form, processingDays: e.target.value })} />
          <input type="number" placeholder="الرسوم $" value={form.fee} onChange={e => setForm({ ...form, fee: e.target.value })} />
          <label><input type="checkbox" checked={form.allowInstallment} onChange={e => setForm({ ...form, allowInstallment: e.target.checked })} /> يدعم التقسيط</label>
          <button className="btn" type="submit">إضافة</button>
        </form>
        {error && <p className="error-msg">{String(error)}</p>}
      </div>

      <div className="card">
        <table>
          <thead><tr><th>الدولة</th><th>النوع</th><th>الرسوم</th><th>مدة المعالجة</th><th>تقسيط</th></tr></thead>
          <tbody>
            {types.map(v => (
              <tr key={v.id}>
                <td>{v.country?.flagEmoji} {v.country?.nameAr}</td>
                <td>{v.name}</td>
                <td>${v.fee}</td>
                <td>{v.processingDays} يوم</td>
                <td>{v.allowInstallment ? '✅' : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
