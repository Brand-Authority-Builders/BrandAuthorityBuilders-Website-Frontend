import { supabase } from "@/lib/supabase";

export default async function handler(
  req,
  res
) {

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {

    const {
      email,
      otp,
      discountCode,
    } = req.body;

    if (
      !email ||
      !otp ||
      !discountCode
    ) {
      return res.status(400).json({
        error: "Missing fields",
      });
    }

    const {
      data: verification,
      error: verificationError,
    } = await supabase
      .from(
        "email_verifications"
      )
      .select("*")
      .eq("email", email)
      .eq("otp", otp)
      .eq(
        "discount_code",
        discountCode.toUpperCase()
      )
      .eq(
        "verified",
        false
      )
      .single();

    if (
      verificationError ||
      !verification
    ) {
      return res.status(400).json({
        error: "Invalid OTP",
      });
    }

    const otpExpiry =
      new Date(
        verification.expires_at
      );

    if (
      otpExpiry.getTime() <
      Date.now()
    ) {
      return res.status(400).json({
        error: "OTP expired",
      });
    }

    await supabase
      .from(
        "email_verifications"
      )
      .update({
        verified: true,
      })
      .eq(
        "id",
        verification.id
      );

    /*
     * CHECK IF STUDENT ALREADY EXISTS
     */
    const {
      data: existingStudent,
      error: existingStudentError,
    } = await supabase
      .from("students")
      .select("*")
      .eq("email", email)
      .single();

    if (
      existingStudent &&
      !existingStudentError
    ) {

      return res.status(200).json({
        success: true,
        student:
          existingStudent,
      });
    }

    /*
     * CREATE NEW STUDENT
     */
    const now = new Date();

    const expiresAt =
      new Date(
        now.getTime() +
        72 *
          60 *
          60 *
          1000
      );

    const {
      data: student,
      error: studentError,
    } = await supabase
      .from("students")
      .insert([
        {
          email,

          discount_code:
            discountCode
              ? discountCode.toUpperCase()
              : "NONE",

          activated_at:
            now.toISOString(),

          expires_at:
            expiresAt.toISOString(),
        },
      ])
      .select()
      .single();

    if (studentError) {

      return res.status(400).json({
        error:
          studentError.message,
      });
    }

    return res.status(200).json({
      success: true,
      student,
    });

  } catch (err) {

    console.error(
      "VERIFY OTP ERROR:",
      err
    );

    return res.status(500).json({
      error:
        "Something went wrong",
    });
  }
}