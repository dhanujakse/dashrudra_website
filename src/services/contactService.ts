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

/**
 * Submits client enquiries to VITE_CONTACT_ENDPOINT if configured,
 * or to the Vercel serverless function at /api/send-email.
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

    if (response.status === 404 || response.status === 405) {
      return {
        status: 'not-configured',
        message:
          'Your enquiry passed validation, but the live email endpoint (/api/send-email) is not active in local preview mode. Copy your enquiry summary below or submit on the deployed Vercel site.',
      };
    }

    if (!response.ok) {
      return {
        status: 'error',
        message: `Delivery failed (HTTP ${response.status}). Please try again or copy your enquiry summary below.`,
      };
    }

    return {
      status: 'sent',
      message:
        'Thank you. Your enquiry has been received and our team will review your workflow details shortly.',
    };
  } catch {
    return {
      status: 'error',
      message:
        'Unable to reach the submission server right now. Check your connection and try again.',
    };
  }
}
