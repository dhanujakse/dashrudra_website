import nodemailer from 'nodemailer';

const DEFAULT_OWNER_EMAIL = 'dashrudratechorg@gmail.com';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, mobile, institution, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
  }

  const smtpUser = process.env.EMAIL_USER || DEFAULT_OWNER_EMAIL;
  const smtpPass = process.env.EMAIL_APP_PASSWORD;
  const ownerRecipient = process.env.EMAIL_TO || DEFAULT_OWNER_EMAIL;

  if (!smtpPass) {
    return res.status(503).json({
      success: false,
      error: 'Email SMTP credentials (EMAIL_APP_PASSWORD) are not configured on the server.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailToOwner = {
      from: smtpUser,
      to: ownerRecipient,
      replyTo: email,
      subject: `New Enquiry from ${name} (${institution || 'Business'})`,
      html: `
        <h3>New Enquiry on DashRudhra</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone / WhatsApp:</strong> ${mobile || 'N/A'}</p>
        <p><strong>Business:</strong> ${institution || 'N/A'}</p>
        <p><strong>Details:</strong></p>
        <pre style="font-family: inherit; white-space: pre-wrap;">${message}</pre>
      `,
    };

    const mailToClient = {
      from: smtpUser,
      to: email,
      replyTo: ownerRecipient,
      subject: 'Thank you for contacting DashRudhra',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0F1C17; max-width: 600px; line-height: 1.65;">
          <h2 style="color: #162C23; margin-bottom: 6px;">Thank you for reaching out to DashRudhra</h2>
          <p style="color: #566860; font-size: 13px; margin-top: 0;">Less manual work. More room to grow.</p>
          <p>Hi ${name},</p>
          <p>We have received your enquiry and are reviewing your workflow details so we can follow up with practical next steps.</p>
          <p>We will get back to you shortly at <strong>${mobile || email}</strong>.</p>
          <br />
          <p>Best regards,<br /><strong>DashRudhra Team</strong><br /><span style="color: #566860; font-size: 13px;">${ownerRecipient}</span></p>
        </div>
      `,
    };

    await transporter.sendMail(mailToOwner);
    await transporter.sendMail(mailToClient);

    return res.status(200).json({ success: true, message: 'Emails sent successfully!' });
  } catch (error) {
    console.error('Nodemailer error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to send emails.',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
