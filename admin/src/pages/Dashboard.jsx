import React, { useState, useCallback, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { galleryApi, blogsApi, healthApi, contactApi, testimonialsApi } from '../api/apiClient';
import { formatDate } from '../utils/helpers';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { DataTable } from '../components/tables/DataTable';
import { ModalForm, ConfirmationModal } from '../components/modals/ModalForm';

export default function Dashboard() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [deletingContact, setDeletingContact] = useState(null);

  // Fetch all dashboard data concurrently using React Query
  // Added staleTime: 5 minutes to prevent unnecessary refetching and avoid rate limiting
  const { data: galleryRes, isLoading: galleryLoading } = useQuery({
    queryKey: ['gallery', 'all'],
    queryFn: () => galleryApi.getAll().catch(() => ({ data: [] })),
    staleTime: 5 * 60 * 1000,
  });

  const { data: blogRes, isLoading: blogsLoading } = useQuery({
    queryKey: ['blogs', 'all'],
    queryFn: () => blogsApi.getAll().catch(() => ({ data: [] })),
    staleTime: 5 * 60 * 1000,
  });

  const { data: healthRes } = useQuery({
    queryKey: ['health'],
    queryFn: () => healthApi.check().catch(() => ({ database: 'Offline', message: 'Offline' })),
    refetchInterval: 5 * 60 * 1000,
    staleTime: 5 * 60 * 1000,
  });

  const { data: contactRes, isLoading: contactLoading } = useQuery({
    queryKey: ['inquiries', 'all'],
    queryFn: () => contactApi.getAll().catch(() => ({ data: [] })),
    staleTime: 5 * 60 * 1000,
  });

  const { data: testRes, isLoading: testLoading } = useQuery({
    queryKey: ['testimonials', 'all'],
    queryFn: () => testimonialsApi.getAll().catch(() => ({ data: [] })),
    staleTime: 5 * 60 * 1000,
  });

  // Delete contact inquiry mutation
  const deleteContactMutation = useMutation({
    mutationFn: (id) => contactApi.delete(id),
    onSuccess: (res) => {
      showToast(res?.data?.message || res?.message || 'Student inquiry removed successfully!');
      setDeletingContact(null);
      queryClient.invalidateQueries({ queryKey: ['inquiries', 'all'] });
    },
    onError: (err) => {
      showToast(err.message || 'Failed to remove student inquiry', 'error');
    },
  });

  const galleryItems = galleryRes?.data?.data || [];
  const blogItems = blogRes?.data?.data || [];
  const contactItems = contactRes?.data?.data || [];
  const testimonialItems = testRes?.data?.data || [];

  const stats = useMemo(() => ({
    galleryCount: galleryItems.length,
    blogsCount: blogItems.length,
    contactCount: contactItems.length,
    feedbackCount: testimonialItems.length,
    dbStatus: healthRes?.database || 'Active',
    healthMsg: healthRes?.message || 'API healthy',
  }), [galleryItems.length, blogItems.length, contactItems.length, testimonialItems.length, healthRes]);

  const recentGallery = useMemo(() => galleryItems.slice(0, 4), [galleryItems]);
  const recentBlogs = useMemo(() => blogItems.slice(0, 3), [blogItems]);
  const recentContacts = useMemo(() => contactItems.slice(0, 5), [contactItems]);

  const loading = galleryLoading || blogsLoading || contactLoading || testLoading;

  const handleConfirmDeleteContact = useCallback(() => {
    if (!deletingContact?._id) return;
    deleteContactMutation.mutate(deletingContact._id);
  }, [deletingContact]);

  const handleNavigate = useCallback((path) => {
    navigate(path);
  }, [navigate]);

  // Column definitions for recent contacts table
  const RECENT_CONTACT_COLUMNS = useMemo(() => [
    {
      key: 'date',
      header: 'Date',
      width: '120px',
      align: 'center',
      noWrap: true,
      render: (item) => formatDate(item.createdAt),
    },
    {
      key: 'student',
      header: 'Student',
      minWidth: '180px',
      render: (item) => (
        <div>
          <div style={{ fontWeight: '600', color: '#0f172a' }}>{item.firstName} {item.lastName}</div>
          <div style={{ fontSize: '11px', color: '#64748b' }}>
            <a href={`mailto:${item.email}`} style={{ color: '#2da8d2', textDecoration: 'none' }}>{item.email}</a>
            {item.phone && ` · ${item.phone}`}
          </div>
        </div>
      ),
    },
    {
      key: 'topic',
      header: 'Topic',
      width: '120px',
      align: 'center',
      noWrap: true,
      render: (item) => (
        <span style={{
          background: '#f1f5f9',
          padding: '3px 8px',
          borderRadius: '4px',
          fontSize: '11px',
          fontWeight: '600',
          color: '#334155',
          display: 'inline-block'
        }}>
          {item.topic}
        </span>
      ),
    },
    {
      key: 'message',
      header: 'Message',
      minWidth: '250px',
      render: (item) => (
        <p style={{ margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '350px' }}>
          {item.message}
        </p>
      ),
    },
    {
      key: 'actions',
      header: 'Action',
      width: '100px',
      align: 'center',
      render: (item) => (
        <button
          type="button"
          className="btn-card-action danger"
          style={{ display: 'inline-flex', padding: '5px 10px' }}
          onClick={() => setDeletingContact(item)}
          disabled={deleteContactMutation.isPending}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          Remove
        </button>
      ),
    },
  ], []);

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
            onClick={() => handleNavigate('/gallery')}
          >
            Manage Gallery
          </button>
          <button
            type="button"
            className="btn-add"
            style={{ background: '#2da8d2' }}
            onClick={() => handleNavigate('/blogs')}
          >
            Manage Blogs
          </button>
          <button
            type="button"
            className="btn-add"
            style={{ background: '#8b5cf6' }}
            onClick={() => handleNavigate('/testimonials')}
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

        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => handleNavigate('/inquiries')}>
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

        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => handleNavigate('/testimonials')}>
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
              onClick={() => handleNavigate('/gallery')}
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
              onClick={() => handleNavigate('/blogs')}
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
                  <span style={{ fontSize: '11px', color: '#64748b' }}>{formatDate(blog.date)} · Type: {blog.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Contact Inquiries - using DataTable component */}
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
              onClick={() => handleNavigate('/inquiries')}
            >
              View All &rarr;
            </button>
          </div>
        </div>

        <DataTable
          data={recentContacts}
          columns={RECENT_CONTACT_COLUMNS}
          rowKey={(item) => item._id}
          isLoading={contactLoading}
          emptyMessage="No inquiries received yet. Submit the contact form on the public site to see incoming messages here!"
        />
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={Boolean(deletingContact)}
        onClose={() => !deleteContactMutation.isPending && setDeletingContact(null)}
        onConfirm={handleConfirmDeleteContact}
        title="Remove Inquiry"
        message="Are you sure you want to remove the inquiry from"
        itemName={deletingContact ? `${deletingContact.firstName} ${deletingContact.lastName}` : ''}
        warning="This action cannot be undone. The inquiry will be permanently deleted."
        confirmText="Yes, Remove"
        cancelText="Cancel"
        confirming={deleteContactMutation.isPending}
        variant="danger"
      />
    </div>
  );
}