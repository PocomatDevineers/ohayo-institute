import React, { useState, useEffect } from 'react'
import { galleryApi, blogsApi, healthApi, contactApi, testimonialsApi } from '../api/apiClient.js'
import Modal from '../components/Modal.jsx'

export default function Dashboard({ setActiveTab, showToast }) {
  const [stats, setStats] = useState({
    galleryCount: 0,
    blogsCount: 0,
    contactCount: 0,
    feedbackCount: 0,
    dbStatus: 'Connecting...',
    healthMsg: '',
  })
  const [recentGallery, setRecentGallery] = useState([])
  const [recentBlogs, setRecentBlogs] = useState([])
  const [recentContacts, setRecentContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingContact, setDeletingContact] = useState(null)
  const [deletingSubmitting, setDeletingSubmitting] = useState(false)

  const loadData = async () => {
    try {
      setLoading(true)
      const [galRes, blogRes, healthRes, contactRes, testRes] = await Promise.all([
        galleryApi.getAll().catch(() => ({ data: [] })),
        blogsApi.getAll().catch(() => ({ data: [] })),
        healthApi.check().catch(() => ({ database: 'Offline' })),
        contactApi.getAll().catch(() => ({ data: [] })),
        testimonialsApi.getAll().catch(() => ({ data: [] })),
      ])

      const galleryItems = galRes.data || []
      const blogItems = blogRes.data || []
      const contactItems = contactRes.data || []
      const testimonialItems = testRes.data || []

      setStats({
        galleryCount: galleryItems.length,
        blogsCount: blogItems.length,
        contactCount: contactItems.length,
        feedbackCount: testimonialItems.length,
        dbStatus: healthRes.database || 'Active',
        healthMsg: healthRes.message || 'API healthy',
      })

      setRecentGallery(galleryItems.slice(0, 4))
      setRecentBlogs(blogItems.slice(0, 3))
      setRecentContacts(contactItems.slice(0, 5))
    } catch (err) {
      console.error('Error fetching dashboard stats:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleConfirmDeleteContact = async () => {
    if (!deletingContact?._id) return
    try {
      setDeletingSubmitting(true)
      const res = await contactApi.delete(deletingContact._id)
      showToast?.(res.message || 'Student inquiry removed successfully!')
      setDeletingContact(null)
      await loadData()
    } catch (err) {
      showToast?.(err.message || 'Failed to remove student inquiry', 'error')
    } finally {
      setDeletingSubmitting(false)
    }
  }

  return (
    <div>
      <div className="quick-banner">
        <div>
          <h2>Welcome to Ohayo Institute Management Portal</h2>
          <p>
            Easily update public gallery photos and blog articles. Any changes made here are saved directly
            to your database and immediately reflect on the live website.
          </p>
        </div>
        <div className="quick-banner-actions">
          <button
            type="button"
            className="btn-add"
            onClick={() => setActiveTab('gallery')}
          >
            Manage Gallery
          </button>
          <button
            type="button"
            className="btn-add"
            style={{ background: '#2da8d2' }}
            onClick={() => setActiveTab('blogs')}
          >
            Manage Blogs
          </button>
          <button
            type="button"
            className="btn-add"
            style={{ background: '#8b5cf6' }}
            onClick={() => setActiveTab('testimonials')}
          >
            Student Feedback
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon red">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <div className="stat-info">
            <p>Gallery Photos</p>
            <h3>{loading ? '...' : stats.galleryCount}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <div className="stat-info">
            <p>Blog Articles</p>
            <h3>{loading ? '...' : stats.blogsCount}</h3>
          </div>
        </div>

        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('inquiries')}>
          <div className="stat-icon" style={{ background: '#ecfdf5', color: '#059669' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <div className="stat-info">
            <p>Student Inquiries</p>
            <h3>{loading ? '...' : stats.contactCount}</h3>
          </div>
        </div>

        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('testimonials')}>
          <div className="stat-icon purple">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className="stat-info">
            <p>Student Feedbacks</p>
            <h3>{loading ? '...' : stats.feedbackCount}</h3>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '16px' }}>
        {/* Recent Gallery Photos */}
        <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Recent Gallery Photos</h3>
            <button
              type="button"
              className="filter-chip"
              onClick={() => setActiveTab('gallery')}
            >
              View All &rarr;
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {recentGallery.map((item) => (
              <div
                key={item._id}
                style={{
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '1px solid #e2e8f0',
                  height: '110px',
                  position: 'relative',
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    insetInline: 0,
                    padding: '6px 8px',
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                    color: 'white',
                    fontSize: '11px',
                    fontWeight: '600',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Blogs */}
        <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Recent Blog Posts</h3>
            <button
              type="button"
              className="filter-chip"
              onClick={() => setActiveTab('blogs')}
            >
              View All &rarr;
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentBlogs.map((blog) => (
              <div
                key={blog._id}
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'center',
                  padding: '8px',
                  borderRadius: '8px',
                  background: '#f8fafc',
                }}
              >
                <img
                  src={blog.image || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=120&q=80'}
                  alt=""
                  style={{ width: '56px', height: '48px', objectFit: 'cover', borderRadius: '6px' }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4
                    style={{
                      fontSize: '13px',
                      fontWeight: '600',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {blog.title}
                  </h4>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>{blog.date} · Type: {blog.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Contact Inquiries */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', marginTop: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '700', margin: 0 }}>Recent Student Inquiries</h3>
            <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>
              Messages submitted via the public Contact form. Also forwarded to <strong>aptcodex@gmail.com</strong>.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '12px', background: '#ecfdf5', color: '#059669', padding: '4px 10px', borderRadius: '999px', fontWeight: '600' }}>
              {recentContacts.length} Latest Inquiries
            </span>
            <button
              type="button"
              className="filter-chip"
              onClick={() => setActiveTab('inquiries')}
            >
              View All &rarr;
            </button>
          </div>
        </div>

        {recentContacts.length === 0 ? (
          <p style={{ color: '#94a3b8', fontSize: '14px', textAlign: 'center', padding: '24px 0' }}>
            No inquiries received yet. Submit the contact form on the public site to see incoming messages here!
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '12px' }}>
                  <th style={{ padding: '10px 12px' }}>Date</th>
                  <th style={{ padding: '10px 12px' }}>Student</th>
                  <th style={{ padding: '10px 12px' }}>Topic</th>
                  <th style={{ padding: '10px 12px' }}>Message</th>
                  <th style={{ padding: '10px 12px', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentContacts.map((c) => (
                  <tr key={c._id || c.email} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '12px', color: '#64748b', whiteSpace: 'nowrap' }}>
                      {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Recent'}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontWeight: '600', color: '#0f172a' }}>{c.firstName} {c.lastName}</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>
                        <a href={`mailto:${c.email}`} style={{ color: '#2da8d2', textDecoration: 'none' }}>{c.email}</a>
                        {c.phone && ` · ${c.phone}`}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ background: '#f1f5f9', padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600', color: '#334155' }}>
                        {c.topic}
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#334155', maxWidth: '350px' }}>
                      <p style={{ margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {c.message}
                      </p>
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button
                        type="button"
                        className="btn-card-action danger"
                        style={{ display: 'inline-flex', padding: '5px 10px' }}
                        onClick={() => setDeletingContact(c)}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
        )}
      </div>

      <Modal
        isOpen={Boolean(deletingContact)}
        onClose={() => !deletingSubmitting && setDeletingContact(null)}
        title="Confirm Inquiry Removal"
        maxWidth="440px"
      >
        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '20px' }}>
          Are you sure you want to remove the inquiry from{' '}
          <strong>{deletingContact ? `${deletingContact.firstName} ${deletingContact.lastName}` : 'this student'}</strong>?
          This action cannot be undone.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setDeletingContact(null)}
            disabled={deletingSubmitting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-card-action danger"
            style={{ padding: '8px 16px', fontWeight: '700' }}
            onClick={handleConfirmDeleteContact}
            disabled={deletingSubmitting}
          >
            {deletingSubmitting ? 'Removing...' : 'Yes, Remove'}
          </button>
        </div>
      </Modal>
    </div>
  )
}
