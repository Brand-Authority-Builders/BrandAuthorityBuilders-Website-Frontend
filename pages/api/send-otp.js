import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

const resend = new Resend(
  process.env.RESEND_API_KEY_MAIN
);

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

    if (!email) {

      return res.status(400).json({
        error:
          "Email and discount code required",
      });
    }

    if (discountCode !== "NONE") {

      const {
        data: campaign,
        error,
      } = await supabase
        .from("campaign_codes")
        .select("*")
        .eq(
          "code",
          discountCode.toUpperCase()
        )
        .eq("active", true)
        .single();

      if (error || !campaign) {

        return res.status(400).json({
          error:
            "Invalid discount code",
        });
      }

    }

    const otp = Math.floor(
      100000 +
      Math.random() * 900000
    ).toString();

    const expiry = new Date(
      Date.now() +
      10 * 60 * 1000
    );

    await supabase
      .from(
        "email_verifications"
      )
      .delete()
      .eq("email", email);

    await supabase
      .from(
        "email_verifications"
      )
      .insert([
        {
          email,
          otp,
          discount_code:
            discountCode === "NONE"
              ? "NONE"
              : discountCode.toUpperCase(),
          verified: false,
          expires_at:
            expiry.toISOString(),
        },
      ]);

    const emailResponse =
      await resend.emails.send({
        from:
          "Brand Authority Builders <contact@brandauthoritybuilders.com>",
        to: email,
        subject:
          "Your Verification Code",
        html: `
          <h2>Your Verification Code</h2>
          <p>Use this code:</p>
          <h1>${otp}</h1>
          <p>Expires in 10 minutes.</p>
        `,
      });

    console.log(
      "Resend response:",
      emailResponse
    );

    return res.status(200).json({
      success: true,
    });

  } catch (err) {

    console.error(
      "SEND OTP ERROR:",
      err
    );

    return res.status(500).json({
      error:
        "Something went wrong",
    });
  }
}