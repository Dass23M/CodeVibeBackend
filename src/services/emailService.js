const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendLeadNotification = async (lead) => {
  const mailOptions = {
    from: `"Code Vibe Website" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `New Lead: ${lead.name} - ${lead.projectType}`,
    html: `
      <h2>New Lead Received</h2>
      <p><strong>Name:</strong> ${lead.name}</p>
      <p><strong>Email:</strong> ${lead.email}</p>
      <p><strong>Phone:</strong> ${lead.phone || 'N/A'}</p>
      <p><strong>Project Type:</strong> ${lead.projectType}</p>
      <p><strong>Budget:</strong> ${lead.budgetRange}</p>
      <p><strong>Timeline:</strong> ${lead.timeline || 'N/A'}</p>
      <p><strong>Description:</strong> ${lead.description}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendLeadNotification };
