
'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface EmailParams {
  to: string;
  contributorName: string;
  category: string;
  outcome: string;
}

export async function sendNotificationEmails({ to, contributorName, category, outcome }: EmailParams) {
  const adminEmail = 'rajash0509@gmail.com';

  try {
    // Send to Admin
    await resend.emails.send({
      from: 'India Accountability Lab <notifications@accountabilitylab.in>',
      to: adminEmail,
      subject: `New Idea Submission: ${category}`,
      html: `
        <h1>New Submission Received</h1>
        <p><strong>Contributor:</strong> ${contributorName || 'Anonymous'}</p>
        <p><strong>Email:</strong> ${to}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p><strong>Proposed Outcome:</strong> ${outcome}</p>
        <p>Review the full proposal in the Explore section.</p>
      `,
    });

    // Send Confirmation to Contributor
    await resend.emails.send({
      from: 'India Accountability Lab <no-reply@accountabilitylab.in>',
      to: to,
      subject: 'Your Submission to India Accountability Lab',
      html: `
        <h1>Thank you for your contribution, ${contributorName || 'Citizen'}!</h1>
        <p>Your idea regarding <strong>${category}</strong> has been received and is now live in our Explore section.</p>
        <p>We believe that clarity is the first step toward accountability. Thank you for thinking deeply about India's systems.</p>
        <br/>
        <p>Best regards,</p>
        <p><strong>Ashwani Raj</strong><br/>Founder, India Accountability Lab</p>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send emails:', error);
    // Even if email fails, we don't block the UI, but we log it
    return { success: false, error: 'Email delivery failed' };
  }
}
