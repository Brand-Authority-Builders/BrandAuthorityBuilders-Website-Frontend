import crypto from "crypto";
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
      plan,
      amount,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (
      !email ||
      !plan ||
      !amount ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        error: "Missing fields",
      });
    }

    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id;

    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          process.env
            .RAZORPAY_KEY_SECRET
        )
        .update(body.toString())
        .digest("hex");

    if (
      expectedSignature !==
      razorpay_signature
    ) {
      return res.status(400).json({
        error:
          "Invalid payment signature",
      });
    }

    const {
      error: updateError,
    } = await supabase
      .from("students")
      .update({
        purchase_status: true,

        purchase_type: plan,

        amount_paid: amount,

        payment_id:
          razorpay_payment_id,

        order_id:
          razorpay_order_id,

        purchased_at:
          new Date().toISOString(),
      })
      .eq("email", email);

    if (updateError) {

      return res.status(400).json({
        error:
          updateError.message,
      });
    }

    return res.status(200).json({
      success: true,
    });

  } catch (err) {

    console.error(
      "PAYMENT SUCCESS ERROR:",
      err
    );

    return res.status(500).json({
      error:
        "Something went wrong",
    });
  }
}