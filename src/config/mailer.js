nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
  user: 'info@mysoulmate.co.in	',
  pass: 'wrxcvghkuamhikbh'
  },
    tls: {
    // do not fail on invalid certs
    rejectUnauthorized: false
  }
});
module.exports = transporter;