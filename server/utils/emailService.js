const nodemailer = require('nodemailer');

// Gmail SMTP setup (use your Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'aemcafeofficial@gmail.com', // Create this Gmail
    pass: 'aemofficial123', // Use Gmail App Password
  },
});

const sendOrderConfirmation = async (order, customerEmail) => {
  const mailOptions = {
    from: '"AEM Cafe" <aemcafeofficial@gmail.com>',
    to: customerEmail,
    subject: `Order Confirmation - AEM Cafe #${order._id.slice(-8)}`,
    html: `
      <div style="font-family: Arial; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #5B7553;">☕ AEM Cafe - Order Confirmed!</h2>
        <p>Thank you for your order!</p>
        <h3>Order #${order._id.slice(-8)}</h3>
        <table style="width: 100%; border-collapse: collapse;">
          ${order.items.map(item => `
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name} x${item.quantity}</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">Rs. ${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
          `).join('')}
        </table>
        <p style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          Total: Rs. ${order.totalPrice}
        </p>
        <p style="color: #666;">Status: ${order.status}</p>
        <p style="color: #666;">We will notify you when your order is ready!</p>
        <hr>
        <p style="color: #999; font-size: 12px;">AEM Cafe - Lahore, Pakistan</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent to:', customerEmail);
  } catch (error) {
    console.error('Email error:', error);
  }
};

const sendAdminNotification = async (order, customerEmail) => {
  const mailOptions = {
    from: '"AEM Cafe System" <aemcafeofficial@gmail.com>',
    to: 'mahnoorsaleem0001@gmail.com',
    subject: `New Order #${order._id.slice(-8)} - Needs Approval`,
    html: `
      <h2>🛎️ New Order Received!</h2>
      <p><strong>Customer:</strong> ${customerEmail}</p>
      <p><strong>Order ID:</strong> ${order._id}</p>
      <p><strong>Total:</strong> Rs. ${order.totalPrice}</p>
      <p><strong>Items:</strong> ${order.items.map(i => i.name).join(', ')}</p>
      <a href="http://localhost:3000/admin/orders" style="background: #5B7553; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
        View Order
      </a>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Admin notified at mahnoorsaleem0001@gmail.com');
  } catch (error) {
    console.error('Admin email error:', error);
  }
};

module.exports = { sendOrderConfirmation, sendAdminNotification };