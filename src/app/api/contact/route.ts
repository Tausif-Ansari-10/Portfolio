import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

function cleanEnvValue(value?: string) {
  return value?.trim().replace(/^['"]|['"]$/g, '') ?? '';
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      name?: string;
      email?: string;
      message?: string;
    };

    const name = payload.name?.trim() ?? '';
    const email = payload.email?.trim() ?? '';
    const message = payload.message?.trim() ?? '';

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'All fields are required.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please add a little more detail so I can understand your message.',
        },
        { status: 400 }
      );
    }

    const smtpHost = cleanEnvValue(process.env.SMTP_HOST) || 'smtp.gmail.com';
    const smtpPort = Number(cleanEnvValue(process.env.SMTP_PORT) || '587');
    const smtpUser = cleanEnvValue(process.env.SMTP_USER);
    const smtpPass = cleanEnvValue(process.env.SMTP_PASS);
    const contactEmail =
      cleanEnvValue(process.env.CONTACT_EMAIL) || 't.ansari85112@gmail.com';

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Contact email is not configured yet. Add SMTP credentials before deploying.',
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    await transporter.sendMail({
      from: `"${safeName}" <${smtpUser}>`,
      to: contactEmail,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `Website message\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; color: #0f172a; max-width: 640px; margin: auto; border: 1px solid #e2e8f0; border-radius: 16px;">
          <h2 style="color: #0891b2; margin-bottom: 20px;">New Website Inquiry</h2>
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 0 0 20px;"><strong>Email:</strong> ${safeEmail}</p>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; line-height: 1.7;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully.',
    });
  } catch (error) {
    console.error('Contact route failed:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to send the message. Please try again later.',
      },
      { status: 500 }
    );
  }
}
