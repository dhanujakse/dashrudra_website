export interface ContactFormPayload {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  businessDescription: string;
  automationGoal: string;
  message: string;
}

export interface ContactSubmissionResult {
  status: 'sent' | 'not-configured' | 'error';
  message: string;
}

const OWNER_EMAIL = import.meta.env.VITE_FORMSUBMIT_EMAIL?.trim() || 'dashrudratechorg@gmail.com';

/**
 * Submits client enquiries to:
 * 1) VITE_CONTACT_ENDPOINT or /api/send-email (Vercel serverless + nodemailer)
 * 2) FormSubmit AJAX fallback routed to dashrudratechorg@gmail.com
 */
export async function submitContactEnquiry(
  payload: ContactFormPayload
): Promise<ContactSubmissionResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '/api/send-email';

  const composedMessage = [
    `What the business does: ${payload.businessDescription.trim()}`,
    `What to automate: ${payload.automationGoal.trim()}`,
    payload.message.trim() ? `Additional details: ${payload.message.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n\n');

  // Channel 1: Vercel serverless / custom endpoint
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.fullName.trim(),
        institution: payload.businessName.trim(),
        email: payload.email.trim(),
        mobile: payload.phone.trim(),
        message: composedMessage,
      }),
    });

    if (response.ok) {
      return {
        status: 'sent',
        message:
          'Thank you. Your enquiry has been sent to DashRudhra and our team will review your workflow details shortly.',
      };
    }
  } catch {
    // Fall through to FormSubmit AJAX delivery
  }

  // Channel 2: FormSubmit AJAX fallback to dashrudratechorg@gmail.com
  try {
    const fsResponse = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `New DashRudhra Enquiry — ${payload.fullName.trim()} (${payload.businessName.trim()})`,
        _replyto: payload.email.trim(),
        name: payload.fullName.trim(),
        business: payload.businessName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim() || 'Not provided',
        businessDescription: payload.businessDescription.trim(),
        automationGoal: payload.automationGoal.trim(),
        message: payload.message.trim() || 'None',
      }),
    });

    if (fsResponse.ok) {
      const data = (await fsResponse.json().catch(() => null)) as
        | { success?: boolean | string; message?: string }
        | null;

      if (!data || data.success === true || data.success === 'true') {
        return {
          status: 'sent',
          message:
            'Thank you. Your enquiry has been sent to DashRudhra and our team will review your workflow details shortly.',
        };
      }

      return {
        status: 'error',
        message: `Email delivery requires one-time activation on ${OWNER_EMAIL} or Vercel SMTP credentials. You can also copy your enquiry summary below or email ${OWNER_EMAIL} directly.`,
      };
    }
  } catch {
    // Fall through to clear manual fallback
  }

  return {
    status: 'error',
    message: `Could not reach the email delivery service right now. Please copy your enquiry summary below or send it directly to ${OWNER_EMAIL}.`,
  };
}
