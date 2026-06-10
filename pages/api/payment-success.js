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

    /*
     * VERIFY RAZORPAY SIGNATURE
     */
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

    /*
     * FIND STUDENT
     */
    const {
      data: student,
      error: studentError,
    } = await supabase
      .from("students")
      .select("id,email")
      .eq("email", email)
      .single();

    if (
      studentError ||
      !student
    ) {

      return res.status(404).json({
        error:
          "Student not found",
      });
    }

    /*
     * PREVENT DUPLICATE PAYMENTS
     */
    const {
      data: existingPurchase,
    } = await supabase
      .from("purchases")
      .select("id")
      .eq(
        "payment_id",
        razorpay_payment_id
      )
      .single();

    if (existingPurchase) {

      return res.status(200).json({
        success: true,
        message:
          "Purchase already recorded",
      });
    }

    /*
     * CREATE PURCHASE
     */
    const {
      data: purchase,
      error: purchaseError,
    } = await supabase
      .from("purchases")
      .insert([
        {
          student_id:
            student.id,

          plan,

          amount_paid:
            amount,

          payment_id:
            razorpay_payment_id,

          order_id:
            razorpay_order_id,

          purchased_at:
            new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (purchaseError) {

      console.error(
        "PURCHASE INSERT ERROR:",
        purchaseError
      );

      return res.status(400).json({
        error:
          purchaseError.message,
      });
    }

    console.log(
      "PURCHASE SAVED:",
      purchase.id
    );

    return res.status(200).json({
      success: true,
      purchase,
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