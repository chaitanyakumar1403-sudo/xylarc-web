import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { companyContacts } from '@/content/brand';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, companyType, projectType, scale, message, honeypot } = body;

    // Honeypot spam check
    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Form submitted successfully.' });
    }

    // Required fields validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid business email address.' },
        { status: 400 }
      );
    }

    // Intelligent product routing based on inquiry project type
    let defaultRecipient: string = companyContacts.products.callmedex.email;
    if (projectType && typeof projectType === 'string') {
      const lower = projectType.toLowerCase();
      if (lower.includes('kriya') || lower.includes('whatsapp')) {
        defaultRecipient = companyContacts.products.kriyaAI.email;
      } else if (lower.includes('callmedex') || lower.includes('health')) {
        defaultRecipient = companyContacts.products.callmedex.email;
      }
    }

    const recipientEmail = process.env.CONTACT_NOTIFICATION_EMAIL || defaultRecipient;
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    // Console logging
    console.log('----------------------------------------------------');
    console.log('📥 NEW XYLARC CONSULTATION REQUEST RECEIVED');
    console.log(`Time: ${timestamp}`);
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Company: ${company || 'N/A'}`);
    console.log(`Phone: ${phone || 'N/A'}`);
    console.log(`Company Type: ${companyType || 'N/A'}`);
    console.log(`Project Type: ${projectType || 'N/A'}`);
    console.log(`Scale: ${scale || 'N/A'}`);
    console.log(`Message:\n${message}`);
    console.log('----------------------------------------------------');

    let emailSent = false;

    // Option A: Send via Resend API if API Key configured
    if (process.env.RESEND_API_KEY) {
      try {
        const sendEmail = async (targetEmail: string) => {
          return await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            },
            body: JSON.stringify({
              from: process.env.RESEND_FROM_EMAIL || 'Xylarc Leads <onboarding@resend.dev>',
              to: [targetEmail],
              subject: `[New Lead] Consultation Request from ${name} (${company || 'Individual'})`,
              html: generateEmailHTML({ name, email, company, phone, companyType, projectType, scale, message, timestamp }),
            }),
          });
        };

        let resendRes = await sendEmail(recipientEmail);

        if (resendRes.ok) {
          emailSent = true;
          console.log(`✅ Sent email notification via Resend API to ${recipientEmail}`);
        } else {
          const errData = await resendRes.json();
          console.warn('⚠️ Primary email dispatch response:', errData);

          // If unverified domain restriction, try account owner fallback email
          if (errData?.message?.includes('only send testing emails to your own email address')) {
            const ownerEmail = 'chaitanyakumarmanda14@gmail.com';
            console.log(`🔄 Retrying dispatch to Resend account owner email: ${ownerEmail}`);
            resendRes = await sendEmail(ownerEmail);
            if (resendRes.ok) {
              emailSent = true;
              console.log(`✅ Sent fallback email notification via Resend API to ${ownerEmail}`);
            }
          }
        }
      } catch (err) {
        console.error('⚠️ Resend API fetch error:', err);
      }
    }

    // Option B: Send via SMTP (Nodemailer) if SMTP_HOST configured
    if (!emailSent && process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || `"Xylarc AI" <${process.env.SMTP_USER}>`,
          to: recipientEmail,
          replyTo: email,
          subject: `[New Lead] Consultation Request from ${name} (${company || 'Individual'})`,
          html: generateEmailHTML({ name, email, company, phone, companyType, projectType, scale, message, timestamp }),
        });

        emailSent = true;
        console.log(`✅ Sent email notification via SMTP to ${recipientEmail}`);
      } catch (err) {
        console.error('⚠️ SMTP email dispatch error:', err);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you. Your consultation request has been received. A Xylarc engineer will contact you shortly.',
      emailNotified: emailSent,
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error processing request.' },
      { status: 500 }
    );
  }
}

function generateEmailHTML(data: {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  companyType?: string;
  projectType?: string;
  scale?: string;
  message: string;
  timestamp: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #080c14; color: #f1f5f9; padding: 20px; }
          .card { background-color: #0f172a; border: 1px solid #1e293b; border-radius: 12px; max-width: 600px; margin: 0 auto; padding: 30px; }
          .header { border-bottom: 1px solid #334155; padding-bottom: 15px; margin-bottom: 20px; }
          .title { color: #38bdf8; font-size: 20px; font-weight: bold; margin: 0; }
          .meta { font-size: 13px; color: #94a3b8; margin-top: 5px; }
          .field { margin-bottom: 15px; }
          .label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; font-weight: 600; }
          .value { font-size: 15px; color: #e2e8f0; word-break: break-word; }
          .highlight { color: #38bdf8; font-weight: 600; }
          .message-box { background-color: #1e293b; border-radius: 8px; padding: 15px; border-left: 4px solid #38bdf8; margin-top: 20px; }
          .footer { font-size: 12px; color: #64748b; margin-top: 30px; text-align: center; border-top: 1px solid #334155; padding-top: 15px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <h1 class="title">⚡ New Consultation Lead Received</h1>
            <div class="meta">Received on ${data.timestamp} IST</div>
          </div>

          <div class="field">
            <div class="label">Client Name</div>
            <div class="value highlight">${data.name}</div>
          </div>

          <div class="field">
            <div class="label">Email Address</div>
            <div class="value"><a href="mailto:${data.email}" style="color: #38bdf8; text-decoration: none;">${data.email}</a></div>
          </div>

          <div class="field">
            <div class="label">Company / Organization</div>
            <div class="value">${data.company || 'Not Provided'}</div>
          </div>

          <div class="field">
            <div class="label">Phone Number</div>
            <div class="value">${data.phone || 'Not Provided'}</div>
          </div>

          <div class="field">
            <div class="label">Organization Type</div>
            <div class="value">${data.companyType || 'Not Specified'}</div>
          </div>

          <div class="field">
            <div class="label">Project Interest</div>
            <div class="value">${data.projectType || 'Not Specified'}</div>
          </div>

          <div class="field">
            <div class="label">Scale / Budget Tier</div>
            <div class="value">${data.scale || 'Not Specified'}</div>
          </div>

          <div class="message-box">
            <div class="label">Message / Operational Requirement</div>
            <div class="value" style="white-space: pre-wrap;">${data.message}</div>
          </div>

          <div class="footer">
            Xylarc AI Lead Dispatcher System • Visakhapatnam, Andhra Pradesh, India
          </div>
        </div>
      </body>
    </html>
  `;
}
