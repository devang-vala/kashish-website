import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import nodemailer from "nodemailer";

// util to generate QR + PDF buffer
async function generateTicketPDF(user) {
  const doc = new PDFDocument({ size: "A4", layout: "landscape" });

  // Generate QR code URL
  const qrURL = `${process.env.NEXT_PUBLIC_BASE_URL}/verify-ticket/${user.uid}`;
  const qrDataURL = await QRCode.toDataURL(qrURL);
  const qrImg = qrDataURL.replace(/^data:image\/png;base64,/, "");
  const qrBuffer = Buffer.from(qrImg, "base64");

  const chunks = [];
  doc.on("data", (chunk) => chunks.push(chunk));

  // 🎨 Background: festive Coachella / neon vibe
  const colors = ["#FF00FF", "#00FFFF", "#FCC700", "#FF69B4", "#00FF7F"];
  const bgColor = colors[Math.floor(Math.random() * colors.length)];
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(bgColor);

  // Header
  doc
    .fillColor("#000")
    .fontSize(40)
    .text("KASHISH 2025", 50, 50, { underline: true });

  // Subheader / Event info
  doc
    .fontSize(24)
    .fillColor("#111")
    .text("Freshers' Party - SVNIT", 50, 110)
    .text("Theme: Coachella 🌸", 50, 150);

  // User Info
  doc
    .fontSize(22)
    .fillColor("#111")
    .text(`Name: ${user.name}`, 50, 220)
    .text(`Email: ${user.email}`, 50, 260);

  // QR Code at bottom-right
  const qrSize = 180;
  doc.image(qrBuffer, doc.page.width - qrSize - 50, doc.page.height - qrSize - 50, {
    width: qrSize,
    height: qrSize,
  });

  // Footer
  doc
    .fontSize(16)
    .fillColor("#000")
    .text(
      "Scan after 6PM by admin to mark attendance.",
      50,
      doc.page.height - 50
    );

  doc.end();

  // Convert PDF to buffer
  const pdfBuffer = await new Promise((resolve) => {
    const result = [];
    doc.on("data", result.push.bind(result));
    doc.on("end", () => resolve(Buffer.concat(result)));
  });

  return pdfBuffer;
}

// ✅ util to send mail
async function sendTicketEmail(user, pdfBuffer) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `"Event Team" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: "Your Digital Event Ticket 🎟️",
    text: `Hello ${user.name},\n\nHere’s your event ticket for Kashish 2025. Keep it safe and show it at the venue.`,
    attachments: [
      {
        filename: "ticket.pdf",
        content: pdfBuffer,
      },
    ],
  });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, uid } = body;

    if (!name || !email || !uid)
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    const pdfBuffer = await generateTicketPDF({ name, email, uid });

    await sendTicketEmail({ name, email, uid }, pdfBuffer);

    return NextResponse.json({ success: true, message: "Ticket sent via email" });
  } catch (err) {
    console.error("Ticket error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
