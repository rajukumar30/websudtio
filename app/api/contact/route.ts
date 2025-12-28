import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Email configuration - UPDATE THESE WITH YOUR EMAIL CREDENTIALS
const EMAIL_CONFIG = {
    service: "gmail", // or "smtp" for custom SMTP
    host: "smtp.gmail.com", // Update if using different service
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER || "your-email@gmail.com", // UPDATE THIS
        pass: process.env.EMAIL_PASSWORD || "your-app-password", // UPDATE THIS (use app password for Gmail)
    },
    from: process.env.EMAIL_FROM || "Aureon Web Studio <noreply@aureonweb.studio>",
    to: process.env.EMAIL_TO || "hello@aureonweb.studio", // Where to receive emails
};

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, message } = body;

        // Validate required fields
        if (!name || !email || !phone || !message) {
            return NextResponse.json(
                { error: "All fields are required" },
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

        // Email content
        const mailOptions = {
            from: EMAIL_CONFIG.from,
            to: EMAIL_CONFIG.to,
            replyTo: email,
            subject: `New Contact Form Submission from ${name}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #d4ab66;">New Contact Form Submission</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            This email was sent from the contact form on your website.
          </p>
        </div>
      `,
            text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}
      `,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        return NextResponse.json(
            { message: "Message sent successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error sending email:", error);
        return NextResponse.json(
            { error: "Failed to send message" },
            { status: 500 }
        );
    }
}
