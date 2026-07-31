import nodemailer from 'nodemailer';

// Configure email transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'kaitensolution@gmail.com',
    pass: 'avhj yjbp lqny idvm'
  }
});

// Verify transporter configuration on startup
transporter.verify(function(error, success) {
  if (error) {
    console.log('Email transporter verification failed:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Email service for form submissions
export const emailService = {
  async sendFormSubmission(type: string, data: any) {
    try {
      const formattedData = Object.entries(data)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');

      const mailOptions = {
        from: 'kaitensolution@gmail.com',
        to: 'ravindra@kaitensoftware.com',
        subject: `New Form Submission: ${type}`,
        text: `You have received a new ${type} submission:\n\n${formattedData}\n\nTimestamp: ${new Date().toISOString()}`,
        html: `
          <h2>New ${type} Submission</h2>
          <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
          <hr>
          ${Object.entries(data)
            .map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`)
            .join('')}
        `
      };

      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', info.messageId);
      return { success: true, message: 'Form submitted successfully' };
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }
};