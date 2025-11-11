import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import nodemailer from "nodemailer";
import fetch from "node-fetch";

async function generateTicketPDF(user) {
  const doc = new PDFDocument({ size: [900, 2400], layout: "landscape" });

  // Generate QR code URL
  const base_url = process.env.NEXT_PUBLIC_BASE_URL || "https://www.kashish-svnit.com";
  const qrURL = `${base_url}/verify-ticket/${user.uid}`;
  const qrDataURL = await QRCode.toDataURL(qrURL);
  const qrImg = qrDataURL.replace(/^data:image\/png;base64,/, "");
  const qrBuffer = Buffer.from(qrImg, "base64");

  const bgImageUrl =
    "https://res.cloudinary.com/db2f1elyx/image/upload/v1762336058/KASHISH_Entry_Ticket_1__pages-to-jpg-0001_1_vv2bh1.jpg";

  // Fetch background image as buffer
  const bgResponse = await fetch(bgImageUrl);
  const bgBuffer = Buffer.from(await bgResponse.arrayBuffer());

  const chunks = [];
  doc.on("data", (chunk) => chunks.push(chunk));

  // Draw background image (full page)
  doc.image(bgBuffer, 0, 0, {
    width: doc.page.width,
    height: doc.page.height,
  });

  // Semi-transparent overlay for better readability
  doc
    .rect(0, 0, doc.page.width, doc.page.height)
    .fillOpacity(0.12)
    .fill("#fff")
    .fillOpacity(1);

  const diff=45;
  const nameVerticalCoord = 384;
  doc
  .fontSize(45)
  .fillColor("#eeeeee")
  .text(`${user.name.split(" ").slice(0, 2).join(" ")}`, doc.page.width - 696, nameVerticalCoord, { align: "right", width: 600 })
  .fontSize(36)
  .fillColor("#dadada")
  .text(`${user.email.split('@')[0].toUpperCase()}`, doc.page.width - 696, nameVerticalCoord + diff, { align: "right", width: 600 });

  // QR Code at bottom-right
  const qrSize = 400;
  const qrX = 72;
  const qrY = doc.page.height / 2 - qrSize / 2;
  doc.image(qrBuffer, qrX, qrY, { width: qrSize, height: qrSize });

  // doc
  //   .font("Times-Roman")
  //   .fontSize(16)
  //   .fillColor("#000")
  //   .text("Scan after 6pm (by us ,admin) to mark attendance.", 50, doc.page.height - 50);

  doc.end();

  // Convert PDF to buffer
  const pdfBuffer = await new Promise((resolve) => {
    const result = [];
    doc.on("data", result.push.bind(result));
    doc.on("end", () => resolve(Buffer.concat(result)));
  });

  return pdfBuffer;
}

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
    const { name, email, uid, mode } = body;

    if (!name || !email || !uid)
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });

    const pdfBuffer = await generateTicketPDF({ name, email, uid });

    if (mode === "download") {
      return new NextResponse(pdfBuffer, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="ticket.pdf"',
        },
      });
    }

    // mail it otherwise
    await sendTicketEmail({ name, email, uid }, pdfBuffer);

    return NextResponse.json({ success: true, message: "Ticket sent via email" });
  } 
  catch (err) {
    console.error("Ticket error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }

  
}
