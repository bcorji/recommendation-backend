const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3001;

// Middleware
// Enable CORS for all routes, allowing your frontend to communicate with this backend.
app.use(cors()); 
// Parse incoming request bodies in a middleware before your handlers, available under the req.body property.
app.use(bodyParser.json()); 

/**
 * @route   POST /api/send-recommendation
 * @desc    Handles sending a recommendation email
 * @access  Public
 */
app.post('/api/send-recommendation', (req, res) => {
  const { email, message } = req.body;

  // --- Input Validation ---
  if (!email || !message) {
    return res.status(400).json({ success: false, message: 'Email and message are required.' });
  }

  // A simple regex for basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format.' });
  }

  // --- Email Sending Simulation ---
  // In a real-world application, you would integrate an email service here.
  // For example, using Nodemailer, SendGrid, Mailgun, etc.
  
  console.log('--- New Recommendation Request ---');
  console.log(`Recipient Email: ${email}`);
  console.log(`Message: ${message}`);
  console.log('---------------------------------');
  
  // Simulate a successful email sending process
  // Replace this with your actual email sending logic.
  // For example, with Nodemailer:
  /*
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'your-email@gmail.com',
      pass: 'your-password'
    }
  });

  const mailOptions = {
    from: 'your-email@gmail.com',
    to: email,
    subject: 'Recommendation Request from Bekwa Undie',
    text: message
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
      res.status(500).json({ success: false, message: 'Failed to send email.' });
    } else {
      console.log('Email sent: ' + info.response);
      res.status(200).json({ success: true, message: 'Recommendation email sent successfully!' });
    }
  });
  */

  // Since we are just simulating, we'll send back a success response.
  res.status(200).json({ success: true, message: 'Recommendation email sent successfully!' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
