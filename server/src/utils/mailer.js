import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

export const sendInquiryNotification = async (inquiry) => {
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    console.log('[Mailer] SMTP not configured; skipping email notification.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });

  await transporter.sendMail({
    from: `"SECUVANTA Website" <${env.smtp.user}>`,
    to: env.companyEmail,
    replyTo: inquiry.email,
    subject: `New Inquiry: ${inquiry.service} — ${inquiry.name}`,
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone || 'N/A'}`,
      `Company: ${inquiry.company || 'N/A'}`,
      `Service: ${inquiry.service}`,
      `Budget: ${inquiry.budget}`,
      `Description:\n${inquiry.description}`,
    ].join('\n'),
  });
};
