import { db } from "@/lib/firebaseClient";
import { doc, getDoc, setDoc } from "firebase/firestore";
import nodemailer from "nodemailer";

// Create transporter for sending emails
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });
};

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export async function POST(req) {
  try {
    const { email, displayName, password } = await req.json();

    // Validate required fields
    if (!email || !displayName || !password) {
      return Response.json(
        { ok: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(displayName)) {
      return Response.json(
        { ok: false, message: 'Name can only contain letters and spaces' },
        { status: 400 }
      );
    }

    // Email validation pattern: u2[34]xxxDDD@svnit.ac.in (case insensitive)
    const allowedPattern = /^[ui]2[34][a-z]{2}[0-9]{3}@(?:[a-z]+\.)?svnit\.ac\.in$/i;

    // Check admin list
    const adminRef = doc(db, "admins", "email");
    const adminSnap = await getDoc(adminRef);
    const adminList = adminSnap.exists() ? adminSnap.data().list || [] : [];

    const isAllowed = allowedPattern.test(email) || adminList.includes(email);

    if (!isAllowed) {
      console.warn("Rejected email:", email);
      return Response.json(
        { ok: false, message: "Email not allowed. Only SVNIT students and authorized users can register." },
        { status: 403 }
      );
    }

    // Generate and store OTP
    const otp = generateOTP();
    const otpData = {
      otp,
      email,
      displayName,
      password, // In production, this should be hashed
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes expiration
      createdAt: Date.now()
    };

    // Store OTP in Firestore temporarily
    await setDoc(doc(db, "pending_registrations", email), otpData);

    // Send OTP email
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Verify Your Email - Kashish 2K25 Registration',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
          <div style="background: linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%); padding: 30px; border-radius: 10px; text-align: center;">
            <h1 style="color: #ffd54f; font-size: 28px; margin-bottom: 10px;">Kashish 2K25</h1>
            <h2 style="color: white; font-size: 20px; margin-bottom: 30px;">Email Verification</h2>
            
            <div style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p style="color: white; font-size: 16px; margin-bottom: 15px;">
                Hi ${displayName},
              </p>
              <p style="color: white; font-size: 16px; margin-bottom: 15px;">
                Please use the following verification code to complete your registration:
              </p>
              <div style="background: #ffd54f; color: #000; padding: 15px; border-radius: 5px; font-size: 24px; font-weight: bold; letter-spacing: 2px; margin: 20px 0;">
                ${otp}
              </div>
              <p style="color: #ccc; font-size: 14px; margin-top: 20px;">
                This code will expire in 10 minutes.
              </p>
            </div>
            
            <p style="color: #ccc; font-size: 12px; margin-top: 30px;">
              If you didn't request this verification, please ignore this email.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return Response.json(
      { ok: true, message: "OTP sent successfully." },
      { status: 200 }
    );
    
  } catch (err) {
    console.error("Error in send-otp route:", err);
    return Response.json(
      { ok: false, message: "Failed to send OTP. Please try again." },
      { status: 500 }
    );
  }
}
