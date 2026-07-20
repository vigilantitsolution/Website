import nodemailer from "nodemailer";

// Retrieve SMTP settings from environment variables
const smtpHost = process.env.SMTP_HOST || "mail.vigilantitsolution.com";
const smtpPort = parseInt(process.env.SMTP_PORT || "587");
const smtpUser = process.env.SMTP_USER || "admin@vigilantitsolution.com";
const smtpPass = process.env.SMTP_PASS || "";
const smtpFrom = process.env.SMTP_FROM || "Vigilant IT Solution <admin@vigilantitsolution.com>";

// Create the transporter
const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpPort === 465, // true for 465, false for 587/25
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
  tls: {
    rejectUnauthorized: false, // Prevents self-signed SSL errors on cPanel
  },
});

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  attachments?: any[];
}

export async function sendEmail({ to, subject, html, attachments = [] }: SendEmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: smtpFrom,
      to,
      subject,
      html,
      attachments,
    });
    console.log(`[Email Sent] ID: ${info.messageId} | Recipient: ${to}`);
    return { success: true, messageId: info.messageId };
  } catch (error: any) {
    console.error(`[Email Failed] Error sending email to ${to}:`, error);
    return { success: false, error: error.message };
  }
}

// ─── TRANSACTIONAL EMAIL TEMPLATES ───

export function getWelcomeEmailHtml(name: string, plan: string, tempPassword?: string): string {
  const loginUrl = "https://www.vigilantitsolution.com/";
  const passwordSection = tempPassword
    ? `<div style="background-color: #0f172a; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin: 20px 0; font-family: monospace; font-size: 14px; color: #38bdf8;">
        <strong>Temporary Password:</strong> ${tempPassword}
       </div>
       <p style="color: #64748b; font-size: 12px;">For security, please sign in and change this temporary password in your Client Portal immediately.</p>`
    : "";

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff; color: #1a1a1a;">
      <h2 style="color: #10b981; font-size: 24px; font-weight: bold; border-bottom: 2px solid #f4f4f5; padding-bottom: 15px;">Welcome to Vigilant IT Solution</h2>
      <p>Hello <strong>${name}</strong>,</p>
      <p>Thank you for choosing <strong>Miracle OS</strong>. We are thrilled to partner with you. Your enterprise node credentials and subscription plan are active:</p>
      
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <tr style="background-color: #f8fafc;">
          <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold;">Provisioned Plan</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0;">Miracle OS — ${plan}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #e2e8f0; font-weight: bold;">Node Status</td>
          <td style="padding: 10px; border: 1px solid #e2e8f0; color: #10b981; font-weight: bold;">Active (Cloud Sovereign)</td>
        </tr>
      </table>

      ${passwordSection}

      <div style="text-align: center; margin: 30px 0;">
        <a href="${loginUrl}" style="background-color: #10b981; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block;">Access Client Portal</a>
      </div>

      <p style="color: #64748b; font-size: 13px; line-height: 1.5;">Your auto-generated paid tax invoice PDF has been attached to this email. You can view all billing history, purchase token packages, and manage support tickets inside your client dashboard.</p>
      <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 30px 0;" />
      <p style="color: #94a3b8; font-size: 11px; text-align: center;">Vigilant IT Solution Ltd | Office 19669 182-184 High Street North East Ham London E6 2JA | admin@vigilantitsolution.com</p>
    </div>
  `;
}

export function getRenewalEmailHtml(name: string, plan: string, price: number, date: string): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff; color: #1a1a1a;">
      <h2 style="color: #0284c7; font-size: 24px; font-weight: bold; border-bottom: 2px solid #f4f4f5; padding-bottom: 15px;">Upcoming Subscription Renewal</h2>
      <p>Hello <strong>${name}</strong>,</p>
      <p>This is a friendly reminder that your subscription to <strong>Miracle OS — ${plan}</strong> will automatically renew in 3 days on <strong>${date}</strong>.</p>
      
      <div style="background-color: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 15px; margin: 20px 0; color: #0369a1;">
        <strong>Amount to Bill:</strong> $${price.toLocaleString()} USD
      </div>

      <p>Your saved Stripe payment method will be charged automatically. No action is required on your part.</p>
      <p>If you need to update your payment details or change your plan, please log in to your Client Billing Dashboard.</p>
      <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 30px 0;" />
      <p style="color: #94a3b8; font-size: 11px; text-align: center;">Vigilant IT Solution Ltd | admin@vigilantitsolution.com</p>
    </div>
  `;
}

export function getPaymentFailedHtml(name: string, plan: string): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff; color: #1a1a1a;">
      <h2 style="color: #dc2626; font-size: 24px; font-weight: bold; border-bottom: 2px solid #f4f4f5; padding-bottom: 15px;">Action Required: Payment Failed</h2>
      <p>Hello <strong>${name}</strong>,</p>
      <p>We were unable to process your automatic renewal payment for <strong>Miracle OS — ${plan}</strong>.</p>
      
      <p style="color: #ef4444; font-weight: bold;">To avoid service interruption and maintain access to your sovereign cloud nodes, please update your billing details immediately.</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="https://www.vigilantitsolution.com/" style="background-color: #dc2626; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block;">Update Payment Details</a>
      </div>

      <p>If you have any questions or require assistance, please open a support ticket in your client dashboard.</p>
      <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 30px 0;" />
      <p style="color: #94a3b8; font-size: 11px; text-align: center;">Vigilant IT Solution Ltd | admin@vigilantitsolution.com</p>
    </div>
  `;
}

export function getLowTokenHtml(name: string, balance: number): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff; color: #1a1a1a;">
      <h2 style="color: #d97706; font-size: 24px; font-weight: bold; border-bottom: 2px solid #f4f4f5; padding-bottom: 15px;">Warning: Low Token Balance</h2>
      <p>Hello <strong>${name}</strong>,</p>
      <p>This is an automated notification that your Miracle OS token balance has dropped to <strong>${balance} tokens</strong>.</p>
      
      <p>Tokens are used for custom feature developments, priority support upgrades, and report generation. When your balance reaches zero, custom requests will be queued until a new token pack is purchased.</p>

      <div style="text-align: center; margin: 30px 0;">
        <a href="https://www.vigilantitsolution.com/" style="background-color: #d97706; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block;">Top Up Tokens ($500/pack)</a>
      </div>

      <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 30px 0;" />
      <p style="color: #94a3b8; font-size: 11px; text-align: center;">Vigilant IT Solution Ltd | admin@vigilantitsolution.com</p>
    </div>
  `;
}

export function getAdminLeadHtml(lead: any): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff; color: #1a1a1a;">
      <h2 style="color: #059669; font-size: 22px; font-weight: bold; border-bottom: 2px solid #f4f4f5; padding-bottom: 15px;">New Lead Qualified — CRM Alert</h2>
      <p>A new enterprise lead has qualified and submitted a purchase request:</p>
      
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <tr style="background-color: #f8fafc;"><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Name</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${lead.name}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Company</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${lead.company}</td></tr>
        <tr style="background-color: #f8fafc;"><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Phone</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${lead.phone}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Employees</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${lead.employees || "N/A"}</td></tr>
        <tr style="background-color: #f8fafc;"><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Address</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${lead.address || "N/A"}</td></tr>
        <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Plan</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${lead.plan}</td></tr>
        <tr style="background-color: #f8fafc;"><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Price</td><td style="padding: 8px; border: 1px solid #e2e8f0;">$${lead.price?.toLocaleString()} USD</td></tr>
      </table>

      <p style="font-weight: bold; color: #059669;">Action Items:</p>
      <ul>
        <li>A Stripe checkout process has been initiated for this email.</li>
        <li>Check the CRM table in your admin area to manage follow-up.</li>
        <li>One-click WhatsApp is available to dial +8801711477509 or the client's number.</li>
      </ul>
    </div>
  `;
}
