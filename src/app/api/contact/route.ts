import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, trackingNumber, message } = body;

    // Validate
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Configure Nodemailer (Using Gmail SMTP)
    // To make this work, the user needs to provide their Gmail App Password in .env
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.CONTACT_EMAIL_USER || 'aburayhan.bpi@gmail.com', // Must match the sender
        pass: process.env.CONTACT_EMAIL_APP_PASSWORD, // Must be an App Password, not normal password
      },
    });

    // The email content to send to the admin (aburayhan.bpi@gmail.com)
    const mailOptions = {
      from: process.env.CONTACT_EMAIL_USER || 'aburayhan.bpi@gmail.com',
      to: 'aburayhan.bpi@gmail.com', // Sends safely directly to you
      replyTo: email, // If you hit "Reply", it goes to the customer
      subject: `New Support Request from ${name} (ParcelKothay)`,
      html: `
        <div style="font-family: Arial, sans-serif; max-w-lg; padding: 20px; border: 1px solid #E2E8F0; border-radius: 10px;">
          <h2 style="color: #06B6D4;">New Support Ticket</h2>
          <p><strong>Customer Name:</strong> ${name}</p>
          <p><strong>Customer Email:</strong> ${email}</p>
          <p><strong>Tracking Number:</strong> ${trackingNumber || 'Not provided'}</p>
          <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
          <h3 style="color: #0F172A;">Message:</h3>
          <p style="white-space: pre-wrap; color: #334155; line-height: 1.6;">${message}</p>
        </div>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: "Email sent successfully!" });

  } catch (error) {
    console.error("Failed to send email:", error);
    // Return a soft error if they haven't set up the .env yet
    return NextResponse.json(
      { success: false, message: "Failed to send message. Please ensure the email server is configured." },
      { status: 500 }
    );
  }
}
