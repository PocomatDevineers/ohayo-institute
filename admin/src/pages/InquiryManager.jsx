import React, { useState, useEffect } from 'react'
import { contactApi } from '../api/apiClient.js'
import Modal from '../components/Modal.jsx'

export default function InquiryManager({ showToast }) {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTopic, setActiveTopic] = useState('All')
  const [deletingItem, setDeletingItem] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const fetchInquiries = async () => {
    try {
      setLoading(true)
      const res = await contactApi.getAll()
      setInquiries(res.data || [])
    } catch (err) {
      showToast(err.message || 'Failed to fetch student inquiries', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInquiries()
  }, [])

  const topics = ['All', ...Array.from(new Set(inquiries.map((i) => i.topic).filter(Boolean)))]

  const filtered = inquiries.filter((item) => {
    const matchesTopic = activeTopic === 'All' || item.topic === activeTopic
    const fullName = `${item.firstName || ''} ${item.lastName || ''}`.toLowerCase()
    const q = searchQuery.toLowerCase()
    const matchesSearch =
      fullName.includes(q) ||
      item.email?.toLowerCase().includes(q) ||
      item.phone?.toLowerCase().includes(q) ||
      item.message?.toLowerCase().includes(q)
    return matchesTopic && matchesSearch
  })

  const handleDelete = async () => {
    if (!deletingItem?._id) return
    try {
      setSubmitting(true)
      const res = await contactApi.delete(deletingItem._id)
      showToast(res.message || 'Student inquiry removed successfully!')
      setInquiries((prev) => prev.filter((item) => item._id !== deletingItem._id))
      setDeletingItem(null)
    } catch (err) {
      showToast(err.message || 'Failed to remove student inquiry', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <div className="manager-header">
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="search-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search name, email, phone, or message..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-chips">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                className={`filter-chip ${activeTopic === topic ? 'active' : ''}`}
                onClick={() => setActiveTopic(topic)}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <span style={{ fontSize: '12.5px', background: '#ecfdf5', color: '#059669', padding: '6px 12px', borderRadius: '999px', fontWeight: '700' }}>
          {filtered.length} {filtered.length === 1 ? 'Inquiry' : 'Inquiries'}
        </span>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          Loading student inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <p style={{ color: '#64748b', fontSize: '15px' }}>
            {inquiries.length === 0
              ? 'No student inquiries received yet.'
              : 'No student inquiries match your search.'}
          </p>
        </div>
      ) : (
        <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc', color: '#64748b', fontSize: '12px' }}>
                  <th style={{ padding: '12px 16px' }}>Date</th>
                  <th style={{ padding: '12px 16px' }}>Student Details</th>
                  <th style={{ padding: '12px 16px' }}>Topic</th>
                  <th style={{ padding: '12px 16px' }}>Message</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item._id || item.email} style={{ borderBottom: '1px solid #f1f5f9', verticalAlign: 'top' }}>
                    <td style={{ padding: '14px 16px', color: '#64748b', whiteSpace: 'nowrap' }}>
                      {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Recent'}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: '700', color: '#0f172a', marginBottom: '2px' }}>
                        {item.firstName} {item.lastName}
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>
                        <a href={`mailto:${item.email}`} style={{ color: '#2da8d2', textDecoration: 'none' }}>
                          {item.email}
                        </a>
                      </div>
                      {item.phone && (
                        <div style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>
                          <a href={`tel:${item.phone}`} style={{ color: '#475569', textDecoration: 'none' }}>
                            {item.phone}
                          </a>
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                      <span style={{ background: '#f1f5f9', padding: '4px 10px', borderRadius: '6px', fontSize: '11.5px', fontWeight: '600', color: '#334155' }}>
                        {item.topic}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#334155', minWidth: '240px', maxWidth: '420px', lineHeight: '1.5' }}>
                      {item.message}
                    </td>
                    <td style={{ padding: '14px 16px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button
                        type="button"
                        className="btn-card-action danger"
                        style={{ display: 'inline-flex', padding: '6px 12px' }}
                        onClick={() => setDeletingItem(item)}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        isOpen={Boolean(deletingItem)}
        onClose={() => !submitting && setDeletingItem(null)}
        title="Confirm Inquiry Removal"
        maxWidth="440px"
      >
        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '20px' }}>
          Are you sure you want to remove the inquiry from{' '}
          <strong>{deletingItem ? `${deletingItem.firstName} ${deletingItem.lastName}` : 'this student'}</strong>?
          This action cannot be undone.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setDeletingItem(null)}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-card-action danger"
            style={{ padding: '8px 16px', fontWeight: '700' }}
            onClick={handleDelete}
            disabled={submitting}
          >
            {submitting ? 'Removing...' : 'Yes, Remove'}
          </button>
        </div>
      </Modal>
    </div>
  )
}
