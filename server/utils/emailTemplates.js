// All HTML email templates for CampusConnect

const baseTemplate = (content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 30px auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .header { background: #1a1a2e; padding: 24px 32px; text-align: center; }
    .header h1 { color: #fff; margin: 0; font-size: 24px; letter-spacing: 1px; }
    .header span { color: #e94560; }
    .body { padding: 32px; color: #333; line-height: 1.7; }
    .body h2 { color: #1a1a2e; margin-top: 0; }
    .btn { display: inline-block; background: #e94560; color: #fff; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: bold; margin: 16px 0; }
    .info-box { background: #f8f9fa; border-left: 4px solid #e94560; padding: 16px 20px; border-radius: 0 6px 6px 0; margin: 16px 0; }
    .info-box p { margin: 4px 0; font-size: 14px; }
    .info-box strong { color: #1a1a2e; }
    .footer { background: #f8f9fa; padding: 16px 32px; text-align: center; font-size: 12px; color: #888; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Campus<span>Connect</span></h1>
    </div>
    <div class="body">${content}</div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} CampusConnect · Sports Events Platform<br/>
      This is an automated email. Please do not reply.
    </div>
  </div>
</body>
</html>
`;

// ── Auth ─────────────────────────────────────────────────────────────────────

const welcomeEmail = (userName) =>
  baseTemplate(`
    <h2>Welcome to CampusConnect! 🎉</h2>
    <p>Hi <strong>${userName}</strong>,</p>
    <p>You've successfully registered on CampusConnect — the platform for college sports events and contests.</p>
    <p>Start browsing events, register for contests, and represent your college!</p>
  `);

const organizerApprovedEmail = (organizerName, collegeName) =>
  baseTemplate(`
    <h2>Your Organizer Account is Approved! ✅</h2>
    <p>Hi <strong>${organizerName}</strong>,</p>
    <p>Great news! Your organizer registration for <strong>${collegeName}</strong> has been approved by the CampusConnect admin.</p>
    <p>You can now log in and start creating sports events for students across India.</p>
  `);

const organizerRejectedEmail = (organizerName, reason) =>
  baseTemplate(`
    <h2>Organizer Application Update</h2>
    <p>Hi <strong>${organizerName}</strong>,</p>
    <p>Unfortunately, your organizer application has been reviewed and was not approved at this time.</p>
    <div class="info-box"><p><strong>Reason:</strong> ${reason || "Please contact support for more details."}</p></div>
    <p>You may re-apply after addressing the issue, or contact support for assistance.</p>
  `);

// ── Events ───────────────────────────────────────────────────────────────────

const newEventNotificationEmail = (userName, event) =>
  baseTemplate(`
    <h2>New Event: ${event.title} 🏆</h2>
    <p>Hi <strong>${userName}</strong>,</p>
    <p>A new sports event has just been published on CampusConnect!</p>
    <div class="info-box">
      <p><strong>Event:</strong> ${event.title}</p>
      <p><strong>Category:</strong> ${event.category}</p>
      <p><strong>Venue:</strong> ${event.venue.name}, ${event.venue.city}</p>
      <p><strong>Date:</strong> ${new Date(event.startDate).toDateString()}</p>
      <p><strong>Registration Fee:</strong> ${event.isFree ? "Free" : "₹" + event.registrationFee}</p>
      <p><strong>Last Date to Register:</strong> ${new Date(event.registrationDeadline).toDateString()}</p>
    </div>
    <p>Log in to CampusConnect to register before seats fill up!</p>
  `);
 
const eventApprovedEmail = (organizerName, event) =>
  baseTemplate(`
    <h2>Event Approved! ✅</h2>
    <p>Hi <strong>${organizerName}</strong>,</p>
    <p>Your event <strong>${event.title}</strong> has been approved by the CampusConnect admin.</p>
    <p>You can now go to your dashboard and <strong>Publish</strong> the event to make it visible to students.</p>
  `);
 
const eventRejectedEmail = (organizerName, event, reason) =>
  baseTemplate(`
    <h2>Event Review Update</h2>
    <p>Hi <strong>${organizerName}</strong>,</p>
    <p>Your event application for <strong>${event.title}</strong> was reviewed and not approved at this time.</p>
    <div class="info-box"><p><strong>Reason:</strong> ${reason || "Does not meet platform guidelines."}</p></div>
    <p>You can edit the event details based on the feedback and resubmit for approval.</p>
  `);

// ── Registration ─────────────────────────────────────────────────────────────

const registrationConfirmationEmail = (userName, event, ticketId, registrationType, teamName) =>
  baseTemplate(`
    <h2>Registration Confirmed! 🎟️</h2>
    <p>Hi <strong>${userName}</strong>,</p>
    <p>Your registration for the following event has been confirmed.</p>
    <div class="info-box">
      <p><strong>Event:</strong> ${event.title}</p>
      <p><strong>Category:</strong> ${event.category}</p>
      <p><strong>Venue:</strong> ${event.venue.name}, ${event.venue.city}</p>
      <p><strong>Date:</strong> ${new Date(event.startDate).toDateString()}</p>
      <p><strong>Registration Type:</strong> ${registrationType === "team" ? "Team — " + teamName : "Solo"}</p>
      <p><strong>Ticket ID:</strong> <span style="font-family:monospace;font-size:16px;color:#e94560">${ticketId}</span></p>
    </div>
    <p>Please keep your Ticket ID safe. You'll need it at the venue for check-in.</p>
    <p>All the best! 🏅</p>
  `);

const paymentReceiptEmail = (userName, event, amount, razorpayPaymentId) =>
  baseTemplate(`
    <h2>Payment Successful 💳</h2>
    <p>Hi <strong>${userName}</strong>,</p>
    <p>Your payment for the event registration has been received successfully.</p>
    <div class="info-box">
      <p><strong>Event:</strong> ${event.title}</p>
      <p><strong>Amount Paid:</strong> ₹${amount}</p>
      <p><strong>Payment ID:</strong> <span style="font-family:monospace">${razorpayPaymentId}</span></p>
      <p><strong>Date:</strong> ${new Date().toDateString()}</p>
    </div>
    <p>Your registration will be confirmed shortly. Keep this email as your payment receipt.</p>
  `);

const registrationCancelledEmail = (userName, event) =>
  baseTemplate(`
    <h2>Registration Cancelled</h2>
    <p>Hi <strong>${userName}</strong>,</p>
    <p>Your registration for <strong>${event.title}</strong> has been cancelled.</p>
    <p>If you paid a registration fee and are eligible for a refund, it will be processed within 5–7 business days.</p>
  `);

// ── Results ──────────────────────────────────────────────────────────────────

const resultDeclaredEmail = (userName, event, position, positionLabel, reward) =>
  baseTemplate(`
    <h2>Results Declared: ${event.title} 🏆</h2>
    <p>Hi <strong>${userName}</strong>,</p>
    <p>The results for <strong>${event.title}</strong> have been officially declared!</p>
    ${
      position
        ? `<div class="info-box">
        <p><strong>Your Position:</strong> ${positionLabel || "#" + position}</p>
        ${reward ? `<p><strong>Prize:</strong> ${reward}</p>` : ""}
      </div>
      <p>Congratulations on your achievement! 🎉</p>`
        : `<p>Log in to CampusConnect to view the full results.</p>`
    }
  `);

module.exports = {
  welcomeEmail,
  organizerApprovedEmail,
  organizerRejectedEmail,
  newEventNotificationEmail,
  registrationConfirmationEmail,
  paymentReceiptEmail,
  registrationCancelledEmail,
  resultDeclaredEmail,
  eventApprovedEmail,
  eventRejectedEmail,
};