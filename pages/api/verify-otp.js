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

    const cleanOtp =
      otp?.trim();
      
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
      .eq("otp", cleanOtp)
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
      discountCode !== "NONE" &&
      existingStudent.used_discount_codes?.includes(
        discountCode.toUpperCase()
      )
    ) {

      return res.status(400).json({
        error:
          "This discount code has already been used.",
      });

    }

    if (
      existingStudent &&
      !existingStudentError
    ) {

      const hasActiveDiscount =

        existingStudent.discount_code !==
        "NONE" &&

        existingStudent.expires_at &&

        new Date(
          existingStudent.expires_at
        ).getTime() >
        Date.now();

      /*
       * USER ALREADY HAS
       * AN ACTIVE DISCOUNT
       */
      if (
        hasActiveDiscount &&
        discountCode !== "NONE"
      ) {

        return res.status(400).json({
          error:
            "You already have an active discount.",
        });

      }

      /*
       * APPLY NEW DISCOUNT
       * IF PROVIDED
       */
      if (
        discountCode &&
        discountCode !== "NONE"
      ) {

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
          data: updatedStudent,
          error: updateError,
        } = await supabase
            .from("students")
            .update({
              discount_code:
                discountCode.toUpperCase(),

              activated_at:
                now.toISOString(),

              expires_at:
                expiresAt.toISOString(),

              used_discount_codes: [
                ...(existingStudent.used_discount_codes ||
                  []),

                discountCode.toUpperCase(),
              ],
            })
          .eq(
            "id",
            existingStudent.id
          )
          .select()
          .single();

        if (updateError) {

          return res.status(400).json({
            error:
              updateError.message,
          });

        }

        return res.status(200).json({
          success: true,
          student:
            updatedStudent,
        });

      }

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

    const hasDiscount =
      discountCode &&
      discountCode !== "NONE";

    const expiresAt =
      hasDiscount
        ? new Date(
          now.getTime() +
          72 *
          60 *
          60 *
          1000
        )
        : null;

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
            discountCode !== "NONE"
              ? now.toISOString()
              : null,

          expires_at:
            discountCode !== "NONE"
              ? expiresAt.toISOString()
              : null,

          used_discount_codes:
            discountCode !== "NONE"
              ? [
                discountCode.toUpperCase(),
              ]
              : [],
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
      "VERIFY OTP ERROR:"
    );

    console.error(err);

    console.error(
      err?.message
    );

    console.error(
      err?.stack
    );

    return res.status(500).json({
      error:
        "Something went wrong",
    });
  }
}