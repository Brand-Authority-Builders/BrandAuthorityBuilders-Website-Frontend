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
        error: "Email is required",
      });
    }

    /*
     * OPTIONAL DISCOUNT CODE
     */
    const finalDiscountCode =
      discountCode?.trim()
        ? discountCode.toUpperCase()
        : "NONE";

    /*
     * VALIDATE DISCOUNT CODE
     * ONLY IF PROVIDED
     */
    if (
      finalDiscountCode !== "NONE"
    ) {

      const {
        data: campaign,
        error,
      } = await supabase
        .from("campaign_codes")
        .select("*")
        .eq(
          "code",
          finalDiscountCode
        )
        .eq(
          "active",
          true
        )
        .single();

      if (
        error ||
        !campaign
      ) {

        return res.status(400).json({
          error:
            "Invalid discount code",
        });
      }

    }

    /*
     * GENERATE OTP
     */
    const otp = Math.floor(
      100000 +
      Math.random() * 900000
    ).toString();

    const expiry = new Date(
      Date.now() +
      10 * 60 * 1000
    );

    /*
     * REMOVE OLD OTPS
     */
    await supabase
      .from(
        "email_verifications"
      )
      .delete()
      .eq(
        "email",
        email
      );

    /*
     * SAVE NEW OTP
     */
    const {
      error: otpError,
    } = await supabase
      .from(
        "email_verifications"
      )
      .insert([
        {
          email,

          otp,

          discount_code:
            finalDiscountCode,

          verified:
            false,

          expires_at:
            expiry.toISOString(),
        },
      ]);

    if (otpError) {

      console.error(
        "OTP INSERT ERROR:",
        otpError
      );

      return res.status(400).json({
        error:
          otpError.message,
      });
    }

    /*
     * SEND EMAIL
     */
    const emailResponse =
      await resend.emails.send({
        from:
          "Brand Authority Builders <contact@brandauthoritybuilders.com>",

        to: email,

        subject:
          "Your Verification Code",

        html: `<div style="
  font-family:Arial,sans-serif;
  background:#F8FAFC;
  padding:40px 20px;
">

  <div style="
    max-width:600px;
    margin:0 auto;
    background:#FFFFFF;
    border:1px solid #E5E7EB;
    border-radius:24px;
    overflow:hidden;
    box-shadow:0 10px 30px rgba(0,0,0,0.06);
  ">

    <!-- Header -->
    <div style="
      background:#FFF5F4;
      padding:28px;
      text-align:center;
      border-bottom:1px solid #FFE1DD;
    ">

      <img
        src="https://www.brandauthoritybuilders.com/images/brand-logo.png"
        alt="Brand Authority Builders"
        style="
          height:48px;
          margin-bottom:18px;
          display:block;
          margin-left:auto;
          margin-right:auto;
        "
      />

      <h1 style="
        margin:0;
        color:#111827;
        font-size:24px;
        font-weight:900;
        line-height:1.3;
      ">
        One Step Closer To Your Dream Job 🚀
      </h1>

    </div>

    <!-- Body -->
    <div style="padding:36px">

      <p style="
        margin:0;
        font-size:16px;
        color:#4B5563;
        text-align:center;
        line-height:1.7;
      ">
        Verify your email to unlock access to our verified HR & recruiter database and start reaching hiring decision-makers directly.
      </p>

      <!-- OTP Card -->
      <div style="
        margin:32px 0;
        padding:24px;
        background:#FFF5F4;
        border:1px solid #FFD4CF;
        border-radius:20px;
        text-align:center;
      ">

        <p style="
          margin:0 0 12px;
          font-size:12px;
          font-weight:700;
          color:#6B7280;
          letter-spacing:1px;
          text-transform:uppercase;
        ">
          Verification Code
        </p>

        <div style="
          font-size:36px;
          font-weight:900;
          color:#FF5B4D;
          letter-spacing:4px;
          white-space:nowrap;
        ">
          ${otp}
        </div>

      </div>

      <!-- Value Section -->
      <div style="
        background:#F9FAFB;
        border:1px solid #E5E7EB;
        border-radius:16px;
        padding:20px;
      ">

        <p style="
          margin:0 0 12px;
          font-size:14px;
          font-weight:800;
          color:#111827;
        ">
          What happens next?
        </p>

        <ul style="
          margin:0;
          padding-left:18px;
          color:#6B7280;
          font-size:14px;
          line-height:1.8;
        ">
          <li>Verify your email</li>
          <li>Select your preferred dataset</li>
          <li>Get instant access after purchase</li>
          <li>Start reaching recruiters & HR professionals directly</li>
        </ul>

      </div>

      <!-- Expiry -->
      <p style="
        margin-top:28px;
        font-size:14px;
        color:#6B7280;
        text-align:center;
      ">
        This verification code expires in
        <strong>10 minutes</strong>.
      </p>

      <!-- Footer -->
      <div style="
        margin-top:28px;
        padding-top:20px;
        border-top:1px solid #E5E7EB;
        text-align:center;
      ">

        <p style="
          margin:0;
          font-size:13px;
          color:#9CA3AF;
        ">
          Trusted by students across India.
        </p>

        <p style="
          margin:8px 0 0;
          font-size:12px;
          color:#9CA3AF;
        ">
          If you did not request this email, you can safely ignore it.
        </p>

      </div>

    </div>

  </div>

</div>`,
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