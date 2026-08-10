import { useEffect, useState } from 'react'
import api from '../api/client'

const PURPOSE_LABELS = { Study: 'دراسة', Work: 'عمل', Tourism: 'سياحة', Treatment: 'علاج' }

export default function Reports() {
  const [s, setS] = useState(null)
  useEffect(() => { api.get('/reports/summary').then(res => setS(res.data)) }, [])
  if (!s) return <p>جاري التحميل...</p>

  const maxCount = Math.max(1, ...s.byPurpose.map(p => p.count))

  return (
    <div>
      <h2>التقارير والإحصائيات</h2>
      <div className="card">
        <h3>الطلبات حسب الغرض من السفر</h3>
        {s.byPurpose.map(p => (
          <div key={p.purpose} style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span>{PURPOSE_LABELS[p.purpose] || p.purpose}</span><span>{p.count}</span>
            </div>
            <div style={{ background: '#eee', borderRadius: 6, height: 10 }}>
              <div style={{ width: `${(p.count / maxCount) * 100}%`, background: 'var(--primary)', height: 10, borderRadius: 6 }} />
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>نسبة القبول</h3>
        <p>من أصل {s.total} طلب: {s.approved} مقبول ({s.total ? Math.round(s.approved / s.total * 100) : 0}%) و {s.rejected} مرفوض</p>
      </div>
      <div className="card">
        <h3>💰 إجمالي الإيرادات (المدفوعة فعلياً عبر سوبر كي)</h3>
        <p style={{ fontSize: 24, fontWeight: 700, color: 'var(--primary)' }}>${s.revenue}</p>
      </div>
    </div>
  )
}
