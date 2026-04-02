import emailjs from '@emailjs/browser';

export const initEmailJS = () => {
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  if (publicKey) {
    emailjs.init(publicKey);
  }
};

export interface EmailData {
  to_email: string;
  to_name: string;
  donation_type: string;
  status: string;
  admin_note?: string;
  donation_id: string;
}

export const sendDonationStatusEmail = async (data: EmailData) => {
  try {
    if (!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || !process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID) {
      console.log('[v0] EmailJS not configured, skipping email');
      return;
    }

    const response = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      {
        to_email: data.to_email,
        to_name: data.to_name,
        donation_type: data.donation_type,
        status: data.status === 'approved' ? 'Approved ✓' : 'Rejected ✗',
        admin_note: data.admin_note || 'Thank you for your donation request.',
        donation_id: data.donation_id,
        status_message: data.status === 'approved' 
          ? 'Your donation has been approved and will be processed soon.'
          : 'Unfortunately, your donation request has been declined. Please check the note below.',
      }
    );

    console.log('[v0] Email sent successfully:', response);
    return response;
  } catch (error) {
    console.error('[v0] Failed to send email:', error);
    throw error;
  }
};
