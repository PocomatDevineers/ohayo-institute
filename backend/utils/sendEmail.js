import nodemailer from 'nodemailer'

const RECEIVER_EMAIL = 'aptcodex@gmail.com'

/**
 * Sends a notification email to aptcodex@gmail.com whenever someone submits the contact form
 */
export const sendContactEmail = async ({ firstName, lastName, email, phone, topic, message }) => {
  const emailUser = process.env.EMAIL_USER
  const emailPass = process.env.EMAIL_PASS
  const receiverEmail = process.env.EMAIL_RECEIVER || RECEIVER_EMAIL

  // Option 1: Direct SMTP delivery if user configured EMAIL_PASS in .env
  if (emailUser && emailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: emailUser,
          pass: emailPass,
        },
      })

      const mailOptions = {
        from: `"Ohayo Institute Contact Form" <${emailUser}>`,
        to: receiverEmail,
        replyTo: email,
        subject: `📩 New Inquiry: ${firstName} ${lastName} [${topic}]`,
        text: `
New inquiry from Ohayo Educational Institute website:

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone || 'Not provided'}
Topic: ${topic}

Message:
${message}
        `,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; padding: 24px;">
            <h2 style="color: #0f172a; margin-top: 0;">New Student Inquiry</h2>
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Topic:</strong> ${topic}</p>
            <div style="background: #f8fafc; padding: 14px; border-radius: 6px; margin-top: 16px; border-left: 4px solid #d4214a;">
              <p style="margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
            <div style="margin-top: 20px;">
              <a href="mailto:${email}" style="display: inline-block; background: #d4214a; color: white; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-weight: bold;">Reply to Student</a>
            </div>
          </div>
        `,
      }

      const info = await transporter.sendMail(mailOptions)
      console.log('[Email Success] SMTP Message sent:', info.messageId)
      return { sent: true, method: 'smtp', messageId: info.messageId }
    } catch (smtpErr) {
      console.warn('[Email Warning] SMTP failed, attempting direct forward delivery:', smtpErr.message)
    }
  }

  // Option 2: Direct automated email delivery to aptcodex@gmail.com
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(receiverEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'http://localhost:5173',
        Referer: 'http://localhost:5173/',
      },
      body: JSON.stringify({
        _subject: `📩 New Inquiry from ${firstName} ${lastName} [${topic}]`,
        _replyto: email,
        'Student Name': `${firstName} ${lastName}`,
        'Student Email': email,
        'Phone Number': phone || 'Not provided',
        'Inquiry Topic': topic,
        Message: message,
      }),
    })

    const data = await response.json().catch(() => ({}))
    console.log('[Email Dispatch to aptcodex@gmail.com]:', data)
    return { sent: true, method: 'formsubmit', data }
  } catch (err) {
    console.error('[Email Error] Failed to forward email:', err.message)
    return { sent: false, error: err.message }
  }
}
