const nodemailer = require("nodemailer");

// Create transporter once
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false, // true for port 465, false for 587
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
};

/**
 * Send a single email
 * @param {Object} options - { to, subject, html, text }
 */
const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || "CampusConnect <noreply@campusconnect.in>",
      to,
      subject,
      html,
      text: text || "Please view this email in an HTML-capable client.",
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${to} — Message ID: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`❌ Email failed to ${to}: ${error.message}`);
    // Non-fatal: don't throw — log and continue
    return { success: false, error: error.message };
  }
};

/**
 * Send bulk emails (one by one with delay to avoid spam limits)
 * @param {Array} recipients - [{ to, subject, html }]
 */
const sendBulkEmails = async (recipients) => {
  const results = [];
  for (const recipient of recipients) {
    const result = await sendEmail(recipient);
    results.push({ to: recipient.to, ...result });
    // 100ms delay between emails
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  const successCount = results.filter((r) => r.success).length;
  console.log(`📧 Bulk email: ${successCount}/${results.length} sent successfully`);
  return results;
};

module.exports = { sendEmail, sendBulkEmails };