import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/client'

const STATUS_LABELS = {
  0: 'مسودة', 1: 'بانتظار الدفع', 2: 'قيد المراجعة', 3: 'مستندات إضافية', 4: 'مقبولة', 5: 'مرفوضة', 6: 'ملغاة'
}

export default function ApplicationReview() {
  const { id } = useParams()
  const [app, setApp] = useState(null)
  const [notes, setNotes] = useState('')

  function load() { api.get(`/applications/${id}`).then(res => setApp(res.data)) }
  useEffect(load, [id])

  async function decide(status) {
    await api.put(`/applications/${id}/status`, { status, reviewNotes: notes })
    load()
  }

  async function verifyDoc(docId, approve) {
    await api.put(`/applications/${id}/documents/${docId}/verify?approve=${approve}`)
    load()
  }

  if (!app) return <p>جاري التحميل...</p>

  return (
    <div>
      <h2>مراجعة الطلب {app.referenceCode}</h2>

      <div className="card">
        <h3>معلومات المتقدم</h3>
        <p><strong>الاسم:</strong> {app.travelerFullName}</p>
        <p><strong>جواز السفر:</strong> {app.passportNumber}</p>
        <p><strong>تاريخ الميلاد:</strong> {new Date(app.dateOfBirth).toLocaleDateString('ar-IQ')}</p>
        <p><strong>البريد:</strong> {app.user?.email}</p>
        <p><strong>الوجهة:</strong> {app.visaType?.country?.name} — {app.visaType?.name}</p>
        <p><strong>الحالة الحالية:</strong> <span className="badge review">{STATUS_LABELS[app.status]}</span></p>
        {app.notes && <p><strong>ملاحظات المتقدم:</strong> {app.notes}</p>}
      </div>

      <div className="card">
        <h3>المستندات</h3>
        {app.documents?.map(d => (
          <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f2f2f2' }}>
            <div>
              <div>{d.documentType} — {d.fileName}</div>
              <div style={{ fontSize: 12, color: '#888' }}>{d.autoCheckMessage}</div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn outline" onClick={() => verifyDoc(d.id, true)}>توثيق</button>
              <button className="btn danger" onClick={() => verifyDoc(d.id, false)}>رفض</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>الدفع</h3>
        {app.payments?.length ? app.payments.map(p => (
          <p key={p.id}>💳 {p.method === 0 ? 'دفع كامل' : 'تقسيط'} — ${p.amount} — {p.status === 1 ? '✅ مدفوع' : 'غير مدفوع'} {p.superQiTransactionId && `(مرجع: ${p.superQiTransactionId})`}</p>
        )) : <p style={{ color: '#999' }}>لم يتم الدفع بعد</p>}
      </div>

      <div className="card">
        <h3>القرار</h3>
        <textarea rows={3} style={{ width: '100%' }} placeholder="ملاحظات المراجعة (اختياري)" value={notes} onChange={e => setNotes(e.target.value)} />
        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
          <button className="btn" onClick={() => decide(4)}>✅ قبول الطلب</button>
          <button className="btn danger" onClick={() => decide(5)}>❌ رفض الطلب</button>
          <button className="btn outline" onClick={() => decide(3)}>📎 طلب مستندات إضافية</button>
        </div>
      </div>
    </div>
  )
}
