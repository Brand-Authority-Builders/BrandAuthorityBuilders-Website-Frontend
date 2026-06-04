import Razorpay from "razorpay";
import { supabase } from "@/lib/supabase";

const razorpay = new Razorpay({
  key_id:
    process.env.RAZORPAY_KEY_ID,

  key_secret:
    process.env.RAZORPAY_KEY_SECRET,
});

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

    const { email, plan } =
      req.body;

    if (!email || !plan) {

      return res.status(400).json({
        error: "Missing fields",
      });

    }

    const {
      data: student,
      error,
    } = await supabase
      .from("students")
      .select("*")
      .eq("email", email)
      .single();

    if (error || !student) {

      return res.status(400).json({
        error:
          "Student not found",
      });

    }

    const plans = {
      A: {
        normal: 999,
        discounted: 99,
      },

      B: {
        normal: 1999,
        discounted: 199,
      },

      C: {
        normal: 2999,
        discounted: 299,
      },

      D: {
        normal: 4999,
        discounted: 499,
      },
    };

    const amount =
      student.discount_code ===
      "NONE"
        ? plans[plan].normal
        : plans[plan].discounted;

    const order =
      await razorpay.orders.create({
        amount: amount * 100,
        currency: "INR",
        receipt:
          `${plan}_${Date.now()}`,
      });

    return res.status(200).json({
      success: true,

      orderId: order.id,

      amount,

      email,

      plan,
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error:
        "Something went wrong",
    });

  }
}