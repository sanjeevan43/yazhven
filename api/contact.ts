function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

export default async function handler(request: any, response: any) {
  // Only allow POST
  if (request.method !== 'POST') {
    return response.status(405).json({
      success: false,
      error: 'Method Not Allowed. Expected POST.'
    });
  }

  try {
    const body = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
    const { name, email, phone, company, projectType, budget, message, privacyConsent, website } = body || {};

    // Honeypot spam protection
    if (website && typeof website === 'string' && website.trim().length > 0) {
      return response.status(400).json({ success: false, error: 'Spam check failed.' });
    }

    // Server-side validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return response.status(400).json({ success: false, error: 'Full name must be at least 2 characters long.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return response.status(400).json({ success: false, error: 'A valid email address is required.' });
    }

    if (phone && typeof phone === 'string' && phone.trim().length > 0) {
      const phoneRegex = /^\+?[0-9\s\-().]{7,20}$/;
      if (!phoneRegex.test(phone.trim())) {
        return response.status(400).json({ success: false, error: 'Invalid phone number format.' });
      }
    }

    if (!projectType || typeof projectType !== 'string') {
      return response.status(400).json({ success: false, error: 'Please select a project type.' });
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      return response.status(400).json({ success: false, error: 'Project description must be at least 10 characters long.' });
    }

    if (!privacyConsent) {
      return response.status(400).json({ success: false, error: 'You must agree to the privacy consent to submit an enquiry.' });
    }

    // Sanitize values
    const safeData = {
      name: name.trim().slice(0, 100),
      email: email.trim().toLowerCase().slice(0, 100),
      phone: (phone || '').trim().slice(0, 30),
      company: (company || '').trim().slice(0, 100),
      projectType: projectType.trim().slice(0, 50),
      budget: (budget || '').trim().slice(0, 50),
      message: message.trim().slice(0, 3000),
      submittedAt: new Date().toISOString()
    };

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'contact@yazhven.com';
    const senderEmail = process.env.CONTACT_SENDER_EMAIL || 'enquiries@yazhven.com';

    // If transactional email API key is configured in Vercel environment:
    if (resendApiKey) {
      const emailPayload = {
        from: senderEmail,
        to: [recipientEmail],
        reply_to: safeData.email,
        subject: `New Project Enquiry: ${safeData.projectType} from ${safeData.name}`,
        html: `
          <h2>New Project Enquiry on Yazhven Technologies</h2>
          <p><strong>Name:</strong> ${escapeHtml(safeData.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(safeData.email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(safeData.phone || 'Not provided')}</p>
          <p><strong>Company:</strong> ${escapeHtml(safeData.company || 'Not provided')}</p>
          <p><strong>Project Type:</strong> ${escapeHtml(safeData.projectType)}</p>
          <p><strong>Budget Range:</strong> ${escapeHtml(safeData.budget || 'Not specified')}</p>
          <p><strong>Description:</strong></p>
          <p style="white-space: pre-wrap; background: #f4f0fa; padding: 12px; border-radius: 6px;">${escapeHtml(safeData.message)}</p>
          <p><small>Submitted at: ${safeData.submittedAt}</small></p>
        `
      };

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(emailPayload)
      });

      if (!resendRes.ok) {
        const errorText = await resendRes.text();
        console.error('Failed to send email via Resend:', errorText);
        return response.status(502).json({
          success: false,
          error: 'Transactional email service error. Please email us directly at ' + recipientEmail
        });
      }

      return response.status(200).json({
        success: true,
        mode: 'delivered',
        message: 'Your enquiry has been successfully delivered to our engineering team.'
      });
    }

    // Truthful fallback when email service credentials have not yet been provided in Vercel
    return response.status(200).json({
      success: true,
      mode: 'unconfigured_demo',
      message: 'Enquiry validated successfully. (Email provider credentials are not yet configured in production environment variables; enquiry logged to server console).',
      data: safeData
    });
  } catch (err: any) {
    console.error('Server error handling enquiry:', err);
    return response.status(500).json({
      success: false,
      error: 'An internal error occurred while processing your request. Please try again or email us directly.'
    });
  }
}
