const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_PORT === '465',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendOtpEmail = async (toEmail, otpCode, userName) => {
  const mailOptions = {
    from: `"UniBordima.lk" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: 'Verify Your Email - UniBordima.lk',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; border: 1px solid #e5e7eb; border-radius: 12px;">
        <h2 style="color: #1d4ed8; margin-bottom: 8px;">UniBordima.lk</h2>
        <p style="color: #374151;">Hi <strong>${userName}</strong>,</p>
        <p style="color: #374151;">Use the OTP below to verify your email address. It expires in <strong>10 minutes</strong>.</p>
        <div style="text-align: center; margin: 32px 0;">
          <span style="font-size: 36px; font-weight: 700; letter-spacing: 12px; color: #1d4ed8; background: #eff6ff; padding: 16px 24px; border-radius: 8px;">${otpCode}</span>
        </div>
        <p style="color: #6b7280; font-size: 13px;">If you did not create an account, you can safely ignore this email.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendOtpEmail };
