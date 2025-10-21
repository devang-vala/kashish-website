import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { getApps } from "firebase-admin/app";
import { doc, getDoc, deleteDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebaseClient";

export async function POST(req) {
  try {
    const { email, otp } = await req.json();

    // Validate required fields
    if (!email || !otp) {
      return Response.json(
        { ok: false, message: "Email and OTP are required." },
        { status: 400 }
      );
    }

    // Get OTP data from pending registrations
    const pendingRef = doc(db, "pending_registrations", email);
    const pendingSnap = await getDoc(pendingRef);

    if (!pendingSnap.exists()) {
      return Response.json(
        { ok: false, message: "No pending registration found for this email." },
        { status: 404 }
      );
    }

    const pendingData = pendingSnap.data();
    const currentTime = Date.now();

    // Check if OTP has expired
    if (currentTime > pendingData.expiresAt) {
      // Clean up expired OTP
      await deleteDoc(pendingRef);
      return Response.json(
        { ok: false, message: "OTP has expired. Please request a new one." },
        { status: 400 }
      );
    }

    // Verify OTP
    if (pendingData.otp !== otp.trim()) {
      return Response.json(
        { ok: false, message: "Invalid OTP. Please try again." },
        { status: 400 }
      );
    }

    console.log(9999)

    // Check if Firebase Admin is initialized
    if (!getApps().length) {
      return Response.json(
        { ok: false, message: "Server configuration error. Please contact administrator." },
        { status: 500 }
      );
    }

    // Create Firebase Authentication user using Admin SDK
    try {
      const userRecord = await adminAuth.createUser({
        email: pendingData.email,
        password: pendingData.password,
        displayName: pendingData.displayName,
        emailVerified: true, // Mark as verified since they completed OTP verification
      });

      // Store additional user data in Firestore
      await setDoc(doc(db, "users", userRecord.uid), {
        email: pendingData.email,
        displayName: pendingData.displayName,
        createdAt: currentTime,
        registrationMethod: 'email_password',
        emailVerified: true,
      });

      // Clean up pending registration
      await deleteDoc(pendingRef);

      return Response.json(
        { 
          ok: true, 
          message: "Registration successful! You can now log in with your email and password.",
          user: {
            uid: userRecord.uid,
            email: userRecord.email,
            displayName: userRecord.displayName
          }
        },
        { status: 200 }
      );

    } catch (authError) {
      console.error("Firebase Auth error:", authError);
      
      // Handle specific error cases
      if (authError.code === 'auth/email-already-exists') {
        // Clean up pending registration since user already exists
        await deleteDoc(pendingRef);
        return Response.json(
          { ok: false, message: "An account with this email already exists. Please try logging in instead." },
          { status: 400 }
        );
      }

      return Response.json(
        { ok: false, message: "Failed to create account. Please try again." },
        { status: 500 }
      );
    }

  } catch (err) {
    console.error("Error in verify-otp route:", err);
    return Response.json(
      { ok: false, message: "An error occurred. Please try again." },
      { status: 500 }
    );
  }
}
