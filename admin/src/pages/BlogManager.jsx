import React, { useState, useEffect } from 'react'
import { blogsApi, uploadApi } from '../api/apiClient.js'
import Modal from '../components/Modal.jsx'

export default function BlogManager({ showToast }) {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeType, setActiveType] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [editingBlog, setEditingBlog] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  // Form states
  const [formMode, setFormMode] = useState('add')
  const [uploadType, setUploadType] = useState('url')
  const [title, setTitle] = useState('')
  const [type, setType] = useState('card')
  const [date, setDate] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [order, setOrder] = useState(0)
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')

  const types = ['All', 'featured', 'side', 'card']

  const fetchBlogs = async () => {
    try {
      setLoading(true)
      const res = await blogsApi.getAll()
      setBlogs(res.data || [])
    } catch (err) {
      showToast(err.message || 'Failed to fetch blogs', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  const openAddModal = () => {
    setFormMode('add')
    setEditingBlog(null)
    setTitle('')
    setType('card')
    setDate(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }))
    setImage('')
    setBody('')
    setOrder(blogs.length + 1)
    setSelectedFile(null)
    setPreviewUrl('')
    setUploadType('url')
    setIsModalOpen(true)
  }

  const openEditModal = (blog) => {
    setFormMode('edit')
    setEditingBlog(blog)
    setTitle(blog.title || '')
    setType(blog.type || 'card')
    setDate(blog.date || '')
    setImage(blog.image || '')
    setBody(blog.body || '')
    setOrder(blog.order !== undefined ? blog.order : 0)
    setSelectedFile(null)
    setPreviewUrl(blog.image || '')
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
    let finalImageUrl = image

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

      const payload = {
        title,
        type,
        date: date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        image: finalImageUrl || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
        body,
        order: Number(order) || 0,
      }

      if (formMode === 'add') {
        const res = await blogsApi.create(payload)
        showToast(res.message || 'Blog post published successfully!')
      } else {
        const res = await blogsApi.update(editingBlog._id, payload)
        showToast(res.message || 'Blog post updated successfully!')
      }

      setIsModalOpen(false)
      fetchBlogs()
    } catch (err) {
      showToast(err.message || 'Failed to save blog post', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!deletingId) return
    try {
      setSubmitting(true)
      const res = await blogsApi.delete(deletingId)
      showToast(res.message || 'Blog article deleted!')
      setIsDeleteModalOpen(false)
      setDeletingId(null)
      fetchBlogs()
    } catch (err) {
      showToast(err.message || 'Failed to delete blog', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const filtered = blogs.filter((blog) => {
    const matchesType = activeType === 'All' || blog.type === activeType
    const matchesSearch =
      blog.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.body?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesType && matchesSearch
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
              placeholder="Search blogs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-chips">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                className={`filter-chip ${activeType === t ? 'active' : ''}`}
                onClick={() => setActiveType(t)}
              >
                {t === 'All' ? 'All Blogs' : `${t.charAt(0).toUpperCase() + t.slice(1)} Posts`}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="btn-add" onClick={openAddModal}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Publish New Blog
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          Loading blog articles...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px', background: 'white', borderRadius: '12px' }}>
          <p style={{ color: '#64748b', fontSize: '15px' }}>No blogs found matching your filter.</p>
          <button type="button" className="btn-add" style={{ margin: '16px auto 0' }} onClick={openAddModal}>
            Create First Blog
          </button>
        </div>
      ) : (
        <div className="blogs-grid">
          {filtered.map((blog) => (
            <div className="blog-card" key={blog._id}>
              <div className="blog-card-img-wrap">
                <img
                  src={blog.image || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80'}
                  alt={blog.title}
                />
                <span className={`badge-type ${blog.type}`}>{blog.type}</span>
              </div>
              <div className="blog-card-body">
                <span className="blog-card-date">{blog.date}</span>
                <h3 className="blog-card-title">{blog.title}</h3>
                <p className="blog-card-excerpt">
                  {blog.body || 'No content preview available.'}
                </p>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-card-action"
                    onClick={() => openEditModal(blog)}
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
                    onClick={() => openDeleteModal(blog._id)}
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

      {/* Add / Edit Blog Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => !submitting && setIsModalOpen(false)}
        title={formMode === 'add' ? 'Publish New Blog Post' : 'Edit Blog Post'}
        maxWidth="680px"
      >
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Blog Title</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Japan Becomes a Popular Study-Abroad Destination"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Post Placement / Type</label>
              <select
                className="form-select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="card">Card Post (Standard Grid)</option>
                <option value="featured">Featured (Top Main Headline)</option>
                <option value="side">Side Post (Sidebar Highlights)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Publication Date</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. August 28, 2026"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Cover Image</label>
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
                Upload from Computer
              </button>
            </div>

            {uploadType === 'url' ? (
              <input
                type="text"
                className="form-input"
                placeholder="https://images.unsplash.com/... or /uploads/..."
                value={image}
                onChange={(e) => {
                  setImage(e.target.value)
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
            <label className="form-label">Article Content</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: '140px' }}
              placeholder="Write the complete article content here..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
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
              {submitting ? 'Saving Blog...' : formMode === 'add' ? 'Publish Blog' : 'Update Blog'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => !submitting && setIsDeleteModalOpen(false)}
        title="Confirm Blog Deletion"
        maxWidth="440px"
      >
        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '20px' }}>
          Are you sure you want to delete this blog post? This will immediately remove it from the live
          public website.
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
            {submitting ? 'Deleting...' : 'Yes, Delete Blog'}
          </button>
        </div>
      </Modal>
    </div>
  )
}
