import { useEffect, useState } from 'react'
import api from '../api/client'

export default function Overview() {
  const [s, setS] = useState(null)
  useEffect(() => { api.get('/reports/summary').then(res => setS(res.data)) }, [])
  if (!s) return <p>جاري التحميل...</p>

  return (
    <div>
      <h2>نظرة عامة</h2>
      <div className="grid-stats">
        <div className="stat"><div className="num">{s.total}</div>عدد الطلبات</div>
        <div className="stat"><div className="num">{s.pending}</div>قيد المعالجة</div>
        <div className="stat"><div className="num">{s.approved}</div>مقبولة</div>
        <div className="stat"><div className="num">{s.rejected}</div>مرفوضة</div>
        <div className="stat"><div className="num">${s.revenue}</div>الإيرادات</div>
      </div>

      <div className="card">
        <h3>الطلبات حسب الدولة</h3>
        {s.byCountry.map(c => (
          <div key={c.country} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f2f2f2' }}>
            <span>{c.country}</span><strong>{c.count}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}
