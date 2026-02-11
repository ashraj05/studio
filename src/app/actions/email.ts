
'use server';

import { Resend } from 'resend';

interface EmailParams {
  to: string;
  contributorName: string;
  category: string;
  outcome: string;
}

export async function sendNotificationEmails({ to, contributorName, category, outcome }: EmailParams) {
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = 'rajash0509@gmail.com';

  if (!apiKey) {
    console.warn('RESEND_API_KEY is missing. Email notification skipped. Add the key to your environment variables to enable live notifications.');
    return { success: false, error: 'Email configuration missing' };
  }

  try {
    const resend = new Resend(apiKey);

    // Send to Admin
    await resend.emails.send({
      from: 'India Accountability Lab <notifications@accountabilitylab.in>',
      to: adminEmail,
      subject: `New Idea Submission: ${category}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h1 style="color: #1a1a1a; border-bottom: 2px solid #94B3C5; padding-bottom: 10px;">New Submission Received</h1>
          <p><strong>Contributor:</strong> ${contributorName || 'Anonymous'}</p>
          <p><strong>Email:</strong> ${to}</p>
          <p><strong>Category:</strong> ${category}</p>
          <p><strong>Proposed Outcome:</strong> ${outcome}</p>
          <p style="margin-top: 20px; color: #666; font-style: italic;">Review the full proposal in the Explore section of the India Accountability Lab.</p>
        </div>
      `,
    });

    // Send Confirmation to Contributor
    await resend.emails.send({
      from: 'India Accountability Lab <no-reply@accountabilitylab.in>',
      to: to,
      subject: 'Your Submission to India Accountability Lab',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h1 style="color: #1a1a1a;">Thank you for your contribution, ${contributorName || 'Citizen'}!</h1>
          <p>Your idea regarding <strong>${category}</strong> has been received and is now live in our Knowledge Base.</p>
          <p>We believe that clarity is the first step toward accountability. Thank you for thinking deeply about India's systems.</p>
          <br/>
          <p>Best regards,</p>
          <p><strong>Ashwani Raj</strong><br/>Founder, India Accountability Lab</p>
        </div>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send emails:', error);
    return { success: false, error: 'Email delivery failed' };
  }
}
