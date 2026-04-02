export const getApprovalEmailTemplate = (donorName: string, donationType: string, donationId: string) => {
  return {
    subject: 'Donation Approved - Thank You!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0;">Donation Approved ✓</h1>
          <p style="margin: 5px 0 0 0;">Thank you for your generosity!</p>
        </div>
        <div style="padding: 20px; background: #f9fafb;">
          <p>Dear <strong>${donorName}</strong>,</p>
          <p>Great news! Your <strong>${donationType}</strong> donation has been <strong>approved</strong> and verified by our team.</p>
          <div style="background: white; padding: 15px; border-left: 4px solid #10b981; margin: 20px 0;">
            <p style="margin: 0;">
              <strong>Donation ID:</strong> ${donationId}<br/>
              <strong>Type:</strong> ${donationType}<br/>
              <strong>Status:</strong> <span style="color: #10b981; font-weight: bold;">Approved</span>
            </p>
          </div>
          <p>Your donation will now be processed and allocated to help create positive impact in the community.</p>
          <p>We'll send you regular impact updates to show how your donation is making a difference.</p>
          <p>Thank you for caring!</p>
          <p style="color: #6b7280; font-size: 12px; margin-top: 30px;">
            Questions? Contact us at support@donate.app
          </p>
        </div>
      </div>
    `,
  };
};

export const getRejectionEmailTemplate = (donorName: string, donationType: string, donationId: string, reason?: string) => {
  return {
    subject: 'Donation Update - Need More Information',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0;">Donation Status Update</h1>
          <p style="margin: 5px 0 0 0;">We need to discuss your donation request</p>
        </div>
        <div style="padding: 20px; background: #f9fafb;">
          <p>Dear <strong>${donorName}</strong>,</p>
          <p>Thank you for your donation request. After review, we have some feedback:</p>
          <div style="background: white; padding: 15px; border-left: 4px solid #ef4444; margin: 20px 0;">
            <p style="margin: 0;">
              <strong>Donation ID:</strong> ${donationId}<br/>
              <strong>Type:</strong> ${donationType}<br/>
              <strong>Status:</strong> <span style="color: #ef4444; font-weight: bold;">Needs Review</span>
            </p>
          </div>
          ${reason ? `<div style="background: #fef2f2; padding: 15px; border-radius: 4px; margin: 15px 0;">
            <p style="margin: 0; color: #7f1d1d;"><strong>Feedback:</strong> ${reason}</p>
          </div>` : ''}
          <p>Please feel free to contact us to discuss your donation or provide additional information.</p>
          <p style="color: #6b7280; font-size: 12px; margin-top: 30px;">
            Questions? Contact us at support@donate.app
          </p>
        </div>
      </div>
    `,
  };
};

export const getConfirmationEmailTemplate = (donorName: string, donationType: string, donationId: string) => {
  return {
    subject: 'Donation Request Received - Under Review',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0;">Donation Request Received</h1>
          <p style="margin: 5px 0 0 0;">We're reviewing your contribution</p>
        </div>
        <div style="padding: 20px; background: #f9fafb;">
          <p>Dear <strong>${donorName}</strong>,</p>
          <p>Thank you for your generous <strong>${donationType}</strong> donation request. We've received it and our team is currently reviewing the details.</p>
          <div style="background: white; padding: 15px; border-left: 4px solid #f59e0b; margin: 20px 0;">
            <p style="margin: 0;">
              <strong>Donation ID:</strong> ${donationId}<br/>
              <strong>Type:</strong> ${donationType}<br/>
              <strong>Status:</strong> <span style="color: #f59e0b; font-weight: bold;">Under Review</span>
            </p>
          </div>
          <p>You'll receive an update within 24-48 hours once our team has reviewed your donation.</p>
          <p>Thank you for making a difference!</p>
          <p style="color: #6b7280; font-size: 12px; margin-top: 30px;">
            Questions? Contact us at support@donate.app
          </p>
        </div>
      </div>
    `,
  };
};
