import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Email configuration - UPDATE THESE WITH YOUR EMAIL CREDENTIALS
const EMAIL_CONFIG = {
  service: "gmail", // or "smtp" for custom SMTP
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER || "your-email@gmail.com", // UPDATE THIS
    pass: process.env.EMAIL_PASSWORD || "your-app-password", // UPDATE THIS
  },
  from: process.env.EMAIL_FROM || "Aureon Web Studio <noreply@aureonweb.studio>",
  to: process.env.EMAIL_TO || "hello@aureonweb.studio",
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, projectType, notes } = body;

    // Validate required fields
    if (!name || !email || !phone || !date || !time || !projectType) {
      return NextResponse.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: EMAIL_CONFIG.host,
      port: EMAIL_CONFIG.port,
      secure: EMAIL_CONFIG.secure,
      auth: EMAIL_CONFIG.auth,
    });

    // Format date
    const formattedDate = new Date(date).toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // Email to agency
    const agencyMailOptions = {
      from: EMAIL_CONFIG.from,
      to: EMAIL_CONFIG.to,
      replyTo: email,
      subject: `New Call Booking: ${name} - ${formattedDate} at ${time}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #d4ab66;">New Call Booking</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px;">
            <h3 style="color: #333; margin-top: 0;">Contact Information</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            
            <h3 style="color: #333; margin-top: 20px;">Booking Details</h3>
            <p><strong>Date:</strong> ${formattedDate}</p>
            <p><strong>Time:</strong> ${time}</p>
            <p><strong>Project Type:</strong> ${projectType}</p>
            
            ${notes ? `
              <h3 style="color: #333; margin-top: 20px;">Additional Notes</h3>
              <p style="white-space: pre-wrap;">${notes}</p>
            ` : ''}
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            This email was sent from the booking form on your website.
          </p>
        </div>
      `,
    };

    // Email to client (confirmation)
    const clientMailOptions = {
      from: EMAIL_CONFIG.from,
      to: email,
      subject: `Call Booking Confirmation - ${formattedDate} at ${time}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #d4ab66;">Your Call is Booked!</h2>
          <p>Hi ${name},</p>
          <p>Thank you for booking a call with us. We're excited to discuss your project!</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Booking Details</h3>
            <p><strong>Date:</strong> ${formattedDate}</p>
            <p><strong>Time:</strong> ${time}</p>
            <p><strong>Project Type:</strong> ${projectType}</p>
          </div>
          
          <p>We'll call you on <strong>${phone}</strong> at the scheduled time.</p>
          <p>If you need to reschedule or have any questions, please reply to this email or contact us at ${EMAIL_CONFIG.to}.</p>
          
          <p>Looking forward to speaking with you!</p>
          <p><strong>Aureon Web Studio Team</strong></p>
        </div>
      `,
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(agencyMailOptions),
      transporter.sendMail(clientMailOptions),
    ]);

    return NextResponse.json(
      { message: "Booking confirmed successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing booking:", error);
    return NextResponse.json(
      { error: "Failed to confirm booking" },
      { status: 500 }
    );
  }
}
