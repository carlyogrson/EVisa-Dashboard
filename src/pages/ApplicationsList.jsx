import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client'

const STATUS_LABELS = {
  0: { t: 'مسودة', c: 'draft' }, 1: { t: 'بانتظار الدفع', c: 'pending' }, 2: { t: 'قيد المراجعة', c: 'review' },
  3: { t: 'مستندات إضافية', c: 'pending' }, 4: { t: 'مقبولة', c: 'approved' }, 5: { t: 'مرفوضة', c: 'rejected' }, 6: { t: 'ملغاة', c: 'rejected' }
}

export default function ApplicationsList() {
  const [apps, setApps] = useState([])
  const [status, setStatus] = useState('')
  const nav = useNavigate()

  useEffect(() => {
    const q = status !== '' ? `?status=${status}` : ''
    api.get(`/applications${q}`).then(res => setApps(res.data))
  }, [status])

  return (
    <div>
      <h2>الطلبات</h2>
      <div className="filters">
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">كل الحالات</option>
          <option value="1">بانتظار الدفع</option>
          <option value="2">قيد المراجعة</option>
          <option value="4">مقبولة</option>
          <option value="5">مرفوضة</option>
        </select>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr><th>رقم الطلب</th><th>المتقدم</th><th>الوجهة</th><th>الغرض</th><th>الحالة</th><th>التاريخ</th></tr>
          </thead>
          <tbody>
            {apps.map(a => {
              const s = STATUS_LABELS[a.status]
              return (
                <tr key={a.id} onClick={() => nav(`/applications/${a.id}`)}>
                  <td>{a.referenceCode}</td>
                  <td>{a.user?.fullName}</td>
                  <td>{a.visaType?.country?.flagEmoji} {a.visaType?.country?.name}</td>
                  <td>{a.visaType?.name}</td>
                  <td><span className={`badge ${s.c}`}>{s.t}</span></td>
                  <td>{new Date(a.createdAt).toLocaleDateString('ar-IQ')}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {apps.length === 0 && <p style={{ color: '#999' }}>لا توجد طلبات مطابقة</p>}
      </div>
    </div>
  )
}
