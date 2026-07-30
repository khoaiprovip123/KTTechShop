const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

/**
 * Send email
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML content
 * @param {string} options.text - Plain text content (optional)
 */
exports.sendEmail = async (options) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `KTTechShop <${process.env.SMTP_USER}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${options.to}`);
    return { success: true };
  } catch (error) {
    console.error('❌ Error sending email:', error.message);
    throw new Error('Không thể gửi email. Vui lòng thử lại sau.');
  }
};

/**
 * Send order confirmation email
 */
exports.sendOrderConfirmation = async (order, customerEmail) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2c3e50;">Xác nhận đơn hàng</h2>
      <p>Cảm ơn quý khách đã đặt hàng tại KTTechShop!</p>
      <p><strong>Mã đơn hàng:</strong> ${order.orderNumber}</p>
      <p><strong>Tổng tiền:</strong> ${order.totalAmount.toLocaleString('vi-VN')}₫</p>
      <p><strong>Trạng thái:</strong> ${order.status}</p>
      
      <h3>Chi tiết đơn hàng:</h3>
      <ul>
        ${order.items.map(item => `
          <li>${item.productName} x ${item.quantity} - ${item.subtotal.toLocaleString('vi-VN')}₫</li>
        `).join('')}
      </ul>
      
      <p>Chúng tôi sẽ liên hệ với quý khách sớm để xác nhận đơn hàng.</p>
      <p>Trân trọng,<br/>Đội ngũ KTTechShop</p>
    </div>
  `;

  return await this.sendEmail({
    to: customerEmail,
    subject: `Xác nhận đơn hàng ${order.orderNumber}`,
    html
  });
};

/**
 * Send password reset email
 */
exports.sendPasswordReset = async (userEmail, resetUrl) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2c3e50;">Đặt lại mật khẩu</h2>
      <p>Bạn đã yêu cầu đặt lại mật khẩu cho tài khoản KTTechShop.</p>
      <p>Vui lòng click vào link bên dưới để đặt lại mật khẩu:</p>
      <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; background-color: #3498db; color: white; text-decoration: none; border-radius: 5px;">Đặt lại mật khẩu</a>
      <p>Link này sẽ hết hạn sau 10 phút.</p>
      <p>Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.</p>
      <p>Trân trọng,<br/>Đội ngũ KTTechShop</p>
    </div>
  `;

  return await this.sendEmail({
    to: userEmail,
    subject: 'Đặt lại mật khẩu KTTechShop',
    html
  });
};

/**
 * Send low stock notification to admin
 */
exports.sendLowStockNotification = async (adminEmail, product) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #e74c3c;">⚠️ Cảnh báo tồn kho thấp</h2>
      <p>Sản phẩm <strong>${product.name}</strong> (SKU: ${product.sku}) sắp hết hàng.</p>
      <p><strong>Tồn kho hiện tại:</strong> ${product.stock}</p>
      <p><strong>Mức tối thiểu:</strong> ${product.minStockLevel}</p>
      <p>Vui lòng nhập hàng bổ sung càng sớm càng tốt.</p>
      <p>Trân trọng,<br/>Hệ thống KTTechShop</p>
    </div>
  `;

  return await this.sendEmail({
    to: adminEmail,
    subject: `Cảnh báo tồn kho: ${product.name}`,
    html
  });
};
