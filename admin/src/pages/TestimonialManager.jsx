import React, { useState, useEffect } from 'react'
import { testimonialsApi, uploadApi } from '../api/apiClient.js'
import Modal from '../components/Modal.jsx'

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'S'
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

export default function TestimonialManager({ showToast }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [ratingFilter, setRatingFilter] = useState('All')

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Form states
  const [formMode, setFormMode] = useState('add')
  const [uploadType, setUploadType] = useState('url')
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState('')
  const [quote, setQuote] = useState('')
  const [rating, setRating] = useState(5)
  const [order, setOrder] = useState(0)
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')

  const fetchItems = async () => {
    try {
      setLoading(true)
      const res = await testimonialsApi.getAll()
      setItems(res.data || [])
    } catch (err) {
      showToast(err.message || 'Failed to fetch student feedbacks', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const openAddModal = () => {
    setFormMode('add')
    setEditingItem(null)
    setName('')
    setAvatar('')
    setQuote('')
    setRating(5)
    setOrder(items.length + 1)
    setSelectedFile(null)
    setPreviewUrl('')
    setUploadType('url')
    setIsModalOpen(true)
  }

  const openEditModal = (item) => {
    setFormMode('edit')
    setEditingItem(item)
    setName(item.name || '')
    setAvatar(item.avatar || '')
    setQuote(item.quote || '')
    setRating(item.rating !== undefined ? item.rating : 5)
    setOrder(item.order !== undefined ? item.order : 0)
    setSelectedFile(null)
    setPreviewUrl(item.avatar || '')
    setUploadType('url')
    setIsModalOpen(true)
  }

  const openDeleteModal = (id) => {
    setDeletingId(id)
    setIsDeleteModalOpen(true)
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setSelectedFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    let finalAvatar = avatar.trim()

    try {
      setSubmitting(true)

      if (uploadType === 'file' && selectedFile) {
        const uploadRes = await uploadApi.uploadImage(selectedFile)
        if (uploadRes.success && uploadRes.url) {
          finalAvatar = uploadRes.url
        } else {
          throw new Error('Photo upload failed')
        }
      }

      const payload = {
        name: name.trim(),
        avatar: finalAvatar,
        quote: quote.trim(),
        rating: Number(rating) || 5,
        order: Number(order) || 0,
      }

      if (formMode === 'add') {
        const res = await testimonialsApi.create(payload)
        showToast(res.message || 'Student feedback published to homepage!')
      } else {
        const res = await testimonialsApi.update(editingItem._id, payload)
        showToast(res.message || 'Student feedback updated!')
      }

      setIsModalOpen(false)
      fetchItems()
    } catch (err) {
      showToast(err.message || 'Failed to save student feedback', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!deletingId) return
    try {
      setSubmitting(true)
      const res = await testimonialsApi.delete(deletingId)
      showToast(res.message || 'Student feedback removed!')
      setIsDeleteModalOpen(false)
      setDeletingId(null)
      fetchItems()
    } catch (err) {
      showToast(err.message || 'Failed to delete student feedback', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const filtered = items.filter((item) => {
    const matchesRating =
      ratingFilter === 'All' || Number(item.rating || 5) === Number(ratingFilter)
    const matchesSearch =
      item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.quote?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesRating && matchesSearch
  })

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
              placeholder="Search student feedbacks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-chips">
            {['All', '5', '4', '3'].map((r) => (
              <button
                key={r}
                type="button"
                className={`filter-chip ${ratingFilter === r ? 'active' : ''}`}
                onClick={() => setRatingFilter(r)}
              >
                {r === 'All' ? 'All Ratings' : `${r} Stars`}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="btn-add" onClick={openAddModal}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Student Feedback
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          Loading student feedbacks...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <p style={{ color: '#0f172a', fontWeight: '600', fontSize: '15px', marginBottom: '6px' }}>
            {items.length === 0
              ? 'No custom student feedbacks added yet.'
              : 'No student feedbacks match your search.'}
          </p>
          <p style={{ color: '#64748b', fontSize: '13.5px', maxWidth: '500px', margin: '0 auto' }}>
            {items.length === 0
              ? 'The public home page currently displays default sample testimonials. Add your first real student feedback here to replace them dynamically on the live website.'
              : 'Try adjusting your search query or rating filter.'}
          </p>
          {items.length === 0 && (
            <button type="button" className="btn-add" style={{ margin: '18px auto 0' }} onClick={openAddModal}>
              Add First Student Feedback
            </button>
          )}
        </div>
      ) : (
        <div className="testimonials-admin-grid">
          {filtered.map((item) => {
            const starsCount = Math.min(5, Math.max(1, Number(item.rating || 5)))
            return (
              <div className="testimonial-admin-card" key={item._id}>
                <div className="testimonial-admin-top">
                  <div className="testimonial-admin-student">
                    {item.avatar ? (
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="testimonial-avatar"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    ) : (
                      <div className="testimonial-avatar-initials">
                        {getInitials(item.name)}
                      </div>
                    )}
                    <div>
                      <h3 className="testimonial-admin-name">{item.name}</h3>
                      <div className="rating-stars" aria-label={`Rated ${starsCount} out of 5`}>
                        {'★'.repeat(starsCount)}
                        <span style={{ color: '#cbd5e1' }}>{'★'.repeat(5 - starsCount)}</span>
                      </div>
                    </div>
                  </div>
                  <span className="testimonial-order-pill">#{item.order || 0}</span>
                </div>

                <p className="testimonial-admin-quote">“{item.quote}”</p>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-card-action"
                    onClick={() => openEditModal(item)}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-card-action danger"
                    onClick={() => openDeleteModal(item._id)}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Add / Edit Feedback Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => !submitting && setIsModalOpen(false)}
        title={formMode === 'add' ? 'Add Student Feedback' : 'Edit Student Feedback'}
        maxWidth="580px"
      >
        <form onSubmit={handleSave}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Student Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Aayush Adhikari"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Star Rating</label>
              <select
                className="form-select"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                <option value={5}>★★★★★ (5 Stars)</option>
                <option value={4}>★★★★☆ (4 Stars)</option>
                <option value={3}>★★★☆☆ (3 Stars)</option>
                <option value={2}>★★☆☆☆ (2 Stars)</option>
                <option value={1}>★☆☆☆☆ (1 Star)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Student Photo (Optional — defaults to initials badge)</label>
            <div className="upload-switch-tabs">
              <button
                type="button"
                className={`upload-tab-btn ${uploadType === 'url' ? 'active' : ''}`}
                onClick={() => setUploadType('url')}
              >
                Image URL
              </button>
              <button
                type="button"
                className={`upload-tab-btn ${uploadType === 'file' ? 'active' : ''}`}
                onClick={() => setUploadType('file')}
              >
                Upload Photo
              </button>
            </div>

            {uploadType === 'url' ? (
              <input
                type="text"
                className="form-input"
                placeholder="https://... or /uploads/... (optional)"
                value={avatar}
                onChange={(e) => {
                  setAvatar(e.target.value)
                  setPreviewUrl(e.target.value)
                }}
              />
            ) : (
              <input
                type="file"
                className="form-input"
                accept="image/*"
                onChange={handleFileChange}
              />
            )}

            {previewUrl && (
              <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={previewUrl}
                  alt="Avatar preview"
                  style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #e2e8f0' }}
                  onError={() => setPreviewUrl('')}
                />
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ padding: '4px 10px', fontSize: '12px' }}
                  onClick={() => {
                    setAvatar('')
                    setSelectedFile(null)
                    setPreviewUrl('')
                  }}
                >
                  Clear Photo
                </button>
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Student Feedback / Quote</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: '110px' }}
              placeholder="Write what the student shared about classes, counselling, or visa guidance..."
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ maxWidth: '180px' }}>
            <label className="form-label">Display Order</label>
            <input
              type="number"
              className="form-input"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              min="0"
            />
          </div>

          <div className="modal-footer" style={{ margin: '16px -24px -24px', padding: '16px 24px' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsModalOpen(false)}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn-add" disabled={submitting}>
              {submitting ? 'Saving...' : formMode === 'add' ? 'Publish Feedback' : 'Update Feedback'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => !submitting && setIsDeleteModalOpen(false)}
        title="Confirm Feedback Deletion"
        maxWidth="440px"
      >
        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '20px' }}>
          Are you sure you want to delete this student feedback? This will immediately update the live public homepage.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setIsDeleteModalOpen(false)}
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
            {submitting ? 'Deleting...' : 'Yes, Delete'}
          </button>
        </div>
      </Modal>
    </div>
  )
}
