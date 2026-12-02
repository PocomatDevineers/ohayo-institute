import React, { useState, useEffect } from 'react'
import { galleryApi, uploadApi } from '../api/apiClient.js'
import Modal from '../components/Modal.jsx'

export default function GalleryManager({ showToast }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Form states
  const [formMode, setFormMode] = useState('add') // 'add' or 'edit'
  const [uploadType, setUploadType] = useState('url') // 'url' or 'file'
  const [title, setTitle] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [category, setCategory] = useState('Culture')
  const [caption, setCaption] = useState('')
  const [order, setOrder] = useState(0)
  const [isFeatured, setIsFeatured] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')

  const categories = ['All', 'Culture', 'Language Class', 'Achievements', 'Campus', 'Orientation', 'General']

  const fetchItems = async () => {
    try {
      setLoading(true)
      const res = await galleryApi.getAll()
      setItems(res.data || [])
    } catch (err) {
      showToast(err.message || 'Failed to fetch gallery items', 'error')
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
    setTitle('')
    setImageUrl('')
    setCategory('Culture')
    setCaption('')
    setOrder(items.length + 1)
    setIsFeatured(false)
    setSelectedFile(null)
    setPreviewUrl('')
    setUploadType('url')
    setIsModalOpen(true)
  }

  const openEditModal = (item) => {
    setFormMode('edit')
    setEditingItem(item)
    setTitle(item.title || '')
    setImageUrl(item.imageUrl || '')
    setCategory(item.category || 'General')
    setCaption(item.caption || '')
    setOrder(item.order !== undefined ? item.order : 0)
    setIsFeatured(Boolean(item.isFeatured))
    setSelectedFile(null)
    setPreviewUrl(item.imageUrl || '')
    setUploadType('url')
    setIsModalOpen(true)
  }

  const openDeleteModal = (id) => {
    setDeletingId(id)
    setIsDeleteModalOpen(true)
  }

  const handleFileChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setSelectedFile(file)
    const localUrl = URL.createObjectURL(file)
    setPreviewUrl(localUrl)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    let finalImageUrl = imageUrl

    try {
      setSubmitting(true)

      // Upload file if selected
      if (uploadType === 'file' && selectedFile) {
        const uploadRes = await uploadApi.uploadImage(selectedFile)
        if (uploadRes.success && uploadRes.url) {
          finalImageUrl = uploadRes.url
        } else {
          throw new Error('Image file upload failed')
        }
      }

      if (!finalImageUrl) {
        showToast('Please provide an image URL or upload an image file.', 'error')
        setSubmitting(false)
        return
      }

      const payload = {
        title: title || 'Ohayo Educational Institute',
        imageUrl: finalImageUrl,
        category,
        caption,
        order: Number(order) || 0,
        isFeatured,
      }

      if (formMode === 'add') {
        const res = await galleryApi.create(payload)
        showToast(res.message || 'Photo added to gallery successfully!')
      } else {
        const res = await galleryApi.update(editingItem._id, payload)
        showToast(res.message || 'Gallery photo updated successfully!')
      }

      setIsModalOpen(false)
      fetchItems()
    } catch (err) {
      showToast(err.message || 'Failed to save gallery photo', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!deletingId) return
    try {
      setSubmitting(true)
      const res = await galleryApi.delete(deletingId)
      showToast(res.message || 'Photo removed from gallery!')
      setIsDeleteModalOpen(false)
      setDeletingId(null)
      fetchItems()
    } catch (err) {
      showToast(err.message || 'Failed to delete photo', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  // Filtered items
  const filtered = items.filter((item) => {
    const matchesCategory =
      activeCategory === 'All' || item.category?.toLowerCase() === activeCategory.toLowerCase()
    const matchesSearch =
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.caption?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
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
              placeholder="Search gallery photos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-chips">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="btn-add" onClick={openAddModal}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add New Photo
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          Loading gallery photos...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px', background: 'white', borderRadius: '12px' }}>
          <p style={{ color: '#64748b', fontSize: '15px' }}>No photos found matching your criteria.</p>
          <button type="button" className="btn-add" style={{ margin: '16px auto 0' }} onClick={openAddModal}>
            Add First Photo
          </button>
        </div>
      ) : (
        <div className="gallery-grid">
          {filtered.map((item) => (
            <div className="gallery-card" key={item._id}>
              <div className="gallery-card-img-wrap">
                <img src={item.imageUrl} alt={item.title} />
                <span className="badge-category">{item.category}</span>
                <span className="badge-order">#{item.order || 0}</span>
              </div>
              <div className="gallery-card-body">
                <h3 className="gallery-card-title">{item.title}</h3>
                <p className="gallery-card-caption">
                  {item.caption || 'No caption provided.'}
                </p>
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
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Photo Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => !submitting && setIsModalOpen(false)}
        title={formMode === 'add' ? 'Add New Gallery Photo' : 'Edit Gallery Photo'}
      >
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Photo Title</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Tanabata Festival Celebration"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Culture">Culture</option>
                <option value="Language Class">Language Class</option>
                <option value="Achievements">Achievements</option>
                <option value="Campus">Campus</option>
                <option value="Orientation">Orientation</option>
                <option value="General">General</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Display Order</label>
              <input
                type="number"
                className="form-input"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                min="0"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Image Source</label>
            <div className="upload-switch-tabs">
              <button
                type="button"
                className={`upload-tab-btn ${uploadType === 'url' ? 'active' : ''}`}
                onClick={() => setUploadType('url')}
              >
                Image URL / Asset Path
              </button>
              <button
                type="button"
                className={`upload-tab-btn ${uploadType === 'file' ? 'active' : ''}`}
                onClick={() => setUploadType('file')}
              >
                Upload from Computer
              </button>
            </div>

            {uploadType === 'url' ? (
              <input
                type="text"
                className="form-input"
                placeholder="https://... or /src/assets/..."
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value)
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
              <div className="image-preview-box">
                <img src={previewUrl} alt="Preview" onError={() => setPreviewUrl('')} />
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Caption / Description</label>
            <textarea
              className="form-textarea"
              placeholder="Brief description of this photo or event..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="checkbox"
              id="isFeatured"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            <label htmlFor="isFeatured" style={{ fontSize: '13px', fontWeight: '600' }}>
              Feature this photo prominently on the website
            </label>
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
              {submitting ? 'Saving Photo...' : formMode === 'add' ? 'Save to Gallery' : 'Update Photo'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => !submitting && setIsDeleteModalOpen(false)}
        title="Confirm Photo Deletion"
        maxWidth="440px"
      >
        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '20px' }}>
          Are you sure you want to delete this photo from the gallery? This action is permanent and will
          immediately remove it from the public website.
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
            {submitting ? 'Deleting...' : 'Yes, Delete Photo'}
          </button>
        </div>
      </Modal>
    </div>
  )
}
