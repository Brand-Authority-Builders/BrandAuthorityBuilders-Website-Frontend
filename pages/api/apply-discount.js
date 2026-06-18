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
      discountCode,
    } = req.body;

    if (
      !email ||
      !discountCode
    ) {

      return res.status(400).json({
        error:
          "Missing fields",
      });

    }

    const {
      data: student,
    } = await supabase
      .from("students")
      .select("*")
      .eq(
        "email",
        email
      )
      .single();

    if (!student) {

      return res.status(404).json({
        error:
          "Student not found",
      });

    }

    const {
      data: campaign,
      error: campaignError,
    } = await supabase
      .from("campaign_codes")
      .select("*")
      .eq(
        "code",
        discountCode.toUpperCase()
      )
      .eq(
        "active",
        true
      )
      .single();

    if (
      campaignError ||
      !campaign
    ) {

      return res.status(400).json({
        error:
          "Invalid discount code",
      });

    }

    if (
      student.used_discount_codes?.includes(
        discountCode.toUpperCase()
      )
    ) {

      return res.status(400).json({
        error:
          "This discount code has already been used.",
      });

    }

    const now =
      new Date();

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
          ...(student.used_discount_codes || []),
          discountCode.toUpperCase(),
        ],

      })
      .eq(
        "id",
        student.id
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

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error:
        "Something went wrong",
    });

  }

}