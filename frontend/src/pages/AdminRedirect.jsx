import React, { useEffect } from 'react'

export default function AdminRedirect() {
  useEffect(() => {
    // Redirect to the Admin portal running on port 5174
    window.location.href = 'http://localhost:5174'
  }, [])

  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, #d4214a, #981b3f)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          marginBottom: '18px',
        }}
      >
        お
      </div>
      <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
        Opening Ohayo Admin Portal...
      </h2>
      <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '420px', marginBottom: '20px' }}>
        Redirecting you to the Admin Dashboard at <code>http://localhost:5174</code>. If you are not
        redirected automatically, click the button below.
      </p>
      <a
        href="http://localhost:5174"
        style={{
          padding: '10px 20px',
          background: '#d4214a',
          color: 'white',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: '700',
          fontSize: '14px',
          boxShadow: '0 4px 12px rgba(212, 33, 74, 0.25)',
        }}
      >
        Go to Admin Portal &rarr;
      </a>
    </div>
  )
}
