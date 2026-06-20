"use client";
import Head from "next/head";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

import {
  Check,
  CheckCheck,
  Star,
  ArrowRight,
  ShieldCheck,
  Mail,
  Lock,
  Zap,
  Target,
  TrendingUp,
  MessageCircle,
} from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Frontend Developer (Fresher)",
    message:
      "Bhai seriously helpful tha 😭 2 HRs replied within 3 days and assessment link aa gaya.",
    time: "9:42 PM",
  },
  {
    name: "Sneha Patil",
    role: "Data Analyst",
    message:
      "LinkedIn se kuch nahi ho raha tha. Yaha se directly HR ko mail kiya. Worth every rupee honestly.",
    time: "11:16 AM",
  },
  {
    name: "Karan Verma",
    role: "React Native Dev",
    message:
      "Got an interview call from a Pune startup after cold mailing from your ₹199 sheet. Thanks man!",
    time: "6:51 PM",
  },
  {
    name: "Priyanshi Desai",
    role: "UI/UX Designer",
    message:
      "The email templates included were a lifesaver. Sent to 50 HRs, got 4 direct replies. 🔥",
    time: "2:12 PM",
  },
  {
    name: "Nikhil Reddy",
    role: "Java Full Stack",
    message:
      "Took the 6000+ dataset. Already got 4 responses. Best investment for off-campus placements.",
    time: "8:20 PM",
  },
  {
    name: "Anjali Singh",
    role: "QA Tester Intern",
    message:
      "Resume bhejne ke baad HR directly connected on WhatsApp. Never knew cold emailing works this well.",
    time: "4:40 PM",
  },
];

const pricing = [
  {
    id: "A",
    title: "Starter Pack",
    originalPrice: 999,
    discountedPrice: 99,
    data: "1000+ HR Emails",
    features: [
      "Top IT Companies",
      "Verified HR Emails",
      "LinkedIn Profiles Included",
      "Company & Industry Details"
    ],
    popular: false,
  },
  {
    id: "B",
    title: "Growth Pack",
    originalPrice: 1999,
    discountedPrice: 199,
    data: "2250+ HR Emails",
    features: [
      "Everything in Starter Pack",
      "Startup + MNC Mix",
      "Better Response Chances",
      "Instant Delivery",
    ],
    popular: false,
  },
  {
    id: "C",
    title: "Advanced Pack",
    originalPrice: 3999,
    discountedPrice: 399,
    data: "4500+ HR Emails",
    features: [
      "Everything in Growth Pack",
      "Massive Database",
      "PAN India Opportunities",
      "HR + TA Contacts",
      "Recommended for Developers"
    ],
    popular: false,
  },
  {
    id: "D",
    title: "All India Premium",
    originalPrice: 4999,
    discountedPrice: 499,
    data: "6000+ HR Contacts",
    features: [
      "Everything in Advanced Pack",
      "Complete Master Database",
      "Highest Reply Rate",
      "Lifetime Access",
      "Free Email Templates",
    ],
    popular: true,
  },
];


export default function HRLandingPage() {

  const pricingRef = useRef(null);

  const [purchasedDatasets, setPurchasedDatasets] = useState([]);

  const [loadingDownloads, setLoadingDownloads] = useState(false);

  const [hasPurchasedData, setHasPurchasedData] = useState(false);

  const [email, setEmail] = useState("");

  const [discountCode, setDiscountCode] = useState("");

  const [otp, setOtp] = useState("");

  const [otpSent, setOtpSent] = useState(false);

  const [loading, setLoading] = useState(false);

  const [discountActive, setDiscountActive] = useState(false);

  const [expiresAt, setExpiresAt] = useState(null);

  const [verified, setVerified] = useState(false);

  const [paymentLoading, setPaymentLoading] = useState(false);

  const [ showDiscountInput, setShowDiscountInput] = useState(false);

  const [ downloadsMap, setDownloadsMap] = useState({});

  const [showSupportModal, setShowSupportModal] = useState(false);

  const [supportTriggered, setSupportTriggered] = useState(false);


  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });


    const getDownloadsToday = () => {

    const indiaTime =
      new Date().toLocaleString(
        "en-US",
        {
          timeZone:
            "Asia/Kolkata",
        }
      );

    const hour =
      new Date(
        indiaTime
      ).getHours();

    return (
      67 +
      (hour - 12) * 3
    );

  };

  const downloadsToday = getDownloadsToday();


  const scrollToDownloads = () => {
  document
    .getElementById(
      "downloads"
    )
    ?.scrollIntoView({
      behavior: "smooth",
    });

};

useEffect(() => {

  let timer;

  const handleScroll = () => {

    const pricingSection =
      document.getElementById(
        "pricing"
      );

    if (
      !pricingSection ||
      supportTriggered &&
      hasPurchasedData
    ) {
      return;
    }

    const rect =
      pricingSection.getBoundingClientRect();

    const inView =
      rect.top <
      window.innerHeight * 0.7;

    if (inView) {

      setSupportTriggered(
        true
      );

      timer = setTimeout(() => {

        setShowSupportModal(
          true
        );

      }, 10000);

      window.removeEventListener(
        "scroll",
        handleScroll
      );
    }
  };

  window.addEventListener(
    "scroll",
    handleScroll
  );

  return () => {

    window.removeEventListener(
      "scroll",
      handleScroll
    );

    if (timer)
      clearTimeout(timer);

  };

}, [supportTriggered]);


const applyDiscount =
  async () => {

    if (!discountCode) {

      toast.error(
        "Enter discount code"
      );

      return;
    }

    setLoading(true);

    try {

      const response =
        await fetch(
          "/api/apply-discount",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              email,
              discountCode,
            }),
          }
        );

      const result =
        await response.json();

      if (!response.ok) {

        toast.error(
          result.error
        );

        return;
      }

      setDiscountActive(true);

      setExpiresAt(
        result.student
          .expires_at
      );

      toast.success(
        "90% OFF Activated 🎉"
      );

      setShowDiscountInput(
        false
      );

      setDiscountCode("");

    } catch (err) {

      toast.error(
        "Something went wrong"
      );

    } finally {

      setLoading(false);

    }

  };


  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({
      behavior: "smooth",
    });
  };


  const sendOtp = async () => {

    if (!email) {

      toast.error(
        "Please enter your email"
      );

      return;
    }

    setLoading(true);

    try {

      /*
       * VALIDATE DISCOUNT CODE
       * ONLY IF USER ENTERED ONE
       */
      if (
        discountCode &&
        discountCode.trim() !== ""
      ) {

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
          .eq(
            "active",
            true
          )
          .single();

        if (
          error ||
          !campaign
        ) {

          toast.error(
            "Invalid discount code"
          );

          return;
        }

      }

      const response =
        await fetch(
          "/api/send-otp",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              email,

              discountCode:
                discountCode &&
                  discountCode.trim() !== ""
                  ? discountCode.toUpperCase()
                  : "NONE",
            }),
          }
        );

      const result =
        await response.json();

      if (!response.ok) {

        toast.error(
          result.error ||
          "Failed to send OTP"
        );

        return;
      }

      setOtpSent(true);

      toast.success(
        "Verification code sent"
      );

    } catch (err) {

      console.error(
        "SEND OTP ERROR:",
        err
      );

      toast.error(
        "Something went wrong"
      );

    } finally {

      setLoading(false);

    }

  };

  const verifyOtp = async () => {

    if (!otp) {
      alert("Enter OTP");
      return;
    }

    setLoading(true);

    try {

      const response = await fetch(
        "/api/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            otp,
            discountCode:
              discountCode || "NONE",
          }),
        }
      );

      const result =
        await response.json();

      const student =
        result.student;

      if (!response.ok) {

        toast.error(
          result.error ||
          "Invalid OTP"
        );

        return;
      }

      setVerified(true);

      localStorage.setItem(
        "student_email",
        student.email
      );

const { data: purchases } =
  await supabase
    .from("purchases")
    .select("*")
    .eq(
      "student_id",
      student.id
    );

      const purchasedPlans =
        purchases?.map(
          (p) => p.plan
        ) || [];

      const { data: downloads } =
        await supabase
          .from(
            "dataset_downloads"
          )
          .select("*")
          .in(
            "plan",
            purchasedPlans
          );

      const downloadsMap = {};

      downloads?.forEach(
        (download) => {

          downloadsMap[
            download.plan
          ] = download;

        }
      );

      setDownloadsMap(
        downloadsMap
      );

setPurchasedDatasets(
  purchases || []
);

setHasPurchasedData(
  purchases &&
  purchases.length > 0
);

      /*
       * DISCOUNT FLOW
       */
      if (
        student.discount_code &&
        student.discount_code !== "NONE"
      ) {

        setDiscountActive(true);

        setExpiresAt(
          student.expires_at
        );

        toast.success(
          "90% OFF Activated 🎉"
        );
      }

    } catch (err) {

      console.error(err);

      alert("Something went wrong");

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    const restoreStudent =
      async () => {

        const savedEmail =
          localStorage.getItem(
            "student_email"
          );

        if (!savedEmail) return;

        const {
          data: student,
        } = await supabase
          .from("students")
          .select("*")
          .eq(
            "email",
            savedEmail
          )
          .single();

        if (!student) return;

        setVerified(true);

        setEmail(
          student.email
        );

        /*
         * RESTORE PURCHASES
         */
        const {
          data: purchases,
        } = await supabase
          .from("purchases")
          .select("*")
          .eq(
            "student_id",
            student.id
          );

        setPurchasedDatasets(
          purchases || []
        );

        setHasPurchasedData(
          purchases &&
          purchases.length > 0
        );

        const purchasedPlans =
          purchases?.map(
            (p) => p.plan
          ) || [];

        console.log(
          "PURCHASED PLANS",
          purchasedPlans
        );

        const {
          data: downloads,
          error: downloadsError,
        } = await supabase
          .from(
            "dataset_downloads"
          )
          .select("*")
          .in(
            "plan",
            purchasedPlans
          );

        console.log(
          "DOWNLOADS",
          downloads
        );

        console.log(
          "DOWNLOAD ERROR",
          downloadsError
        );

        const map = {};

        downloads?.forEach(
          (download) => {

            map[
              download.plan
            ] = download;

          }
        );

        console.log(
          "DOWNLOADS MAP",
          map
        );

        setDownloadsMap(
          map
        );

        /*
         * RESTORE DISCOUNT
         */
        if (
          student.discount_code !==
          "NONE" &&
          student.expires_at
        ) {
          const expiry =
            new Date(
              student.expires_at
            );

          if (
            expiry.getTime() >
            Date.now()
          ) {

            setDiscountActive(
              true
            );

            setExpiresAt(
              student.expires_at
            );

          }
        }

      };

    restoreStudent();

  }, []);



  useEffect(() => {

    if (!expiresAt) return;

    const interval = setInterval(() => {

      const now = Date.now();

      const expiry =
        new Date(expiresAt).getTime();

      const diff = expiry - now;

      if (diff <= 0) {

        clearInterval(interval);

        setDiscountActive(false);

        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });

        return;
      }

      setTimeLeft({
        days: Math.floor(
          diff / (1000 * 60 * 60 * 24)
        ),

        hours: Math.floor(
          (diff / (1000 * 60 * 60)) % 24
        ),

        minutes: Math.floor(
          (diff / (1000 * 60)) % 60
        ),

        seconds: Math.floor(
          (diff / 1000) % 60
        ),
      });

    }, 1000);

    return () => clearInterval(interval);

  }, [expiresAt]);


const startPayment = async (
  plan
) => {
if (paymentLoading) return;
  try {
   setPaymentLoading(true);
    const response =
      await fetch(
        "/api/create-order",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email:
              localStorage.getItem(
                "student_email"
              ),

            plan: plan.id,
          }),
        }
      );

    const data =
      await response.json();

    if (!response.ok) {
      setPaymentLoading(false);
      toast.error(
        data.error ||
        "Failed to create order"
      );

      return;
    }

    const options = {

      key:
        process.env
          .NEXT_PUBLIC_RAZORPAY_KEY_ID,

      amount:
        data.amount * 100,

      currency: "INR",

      name:
        "HR Database",

      description:
        plan.title,

      order_id:
        data.orderId,

      prefill: {
        email:
          data.email,
      },

      handler:
        async function (
          response
        ) {

          try {

            const saveResponse =
              await fetch(
                "/api/payment-success",
                {
                  method: "POST",

                  headers: {
                    "Content-Type":
                      "application/json",
                  },

                  body: JSON.stringify({
                    email:
                      localStorage.getItem(
                        "student_email"
                      ),

                    plan: plan.id,

                    amount: data.amount,

                    razorpay_order_id:
                      response.razorpay_order_id,

                    razorpay_payment_id:
                      response.razorpay_payment_id,

                    razorpay_signature:
                      response.razorpay_signature,
                  }),
                }
              );

            const result =
              await saveResponse.json();

            if (!saveResponse.ok) {

              toast.error(
                result.error
              );

              return;
            }

            toast.success(
              "Payment Successful 🎉"
            );
            window.location.hash = "downloads";
            window.location.reload();
            
          } catch (err) {
            setPaymentLoading(false);
            console.error(err);

            toast.error(
              "Failed to save payment"
            );
          }
        },
    };

    const razorpay =
      new window.Razorpay(
        options
      );

    razorpay.open();
    setPaymentLoading(false);

  } catch (err) {
    setPaymentLoading(false);

    toast.error(
      "Failed to start payment"
    );

  }
};

  return (
<>
      <Head>

        <title>
          Verified HR Database | Brand Authority Builders
        </title>

        <meta
          property="og:title"
          content="Verified HR Database"
        />

        <meta
          property="og:description"
          content="Access verified HR contacts across India's top companies."
        />

        <meta
          property="og:image"
          content="https://www.brandauthoritybuilders.com/hr-database-og.png"
        />

        <meta
          property="og:url"
          content="https://www.brandauthoritybuilders.com/hr-database"
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          property="og:site_name"
          content="Brand Authority Builders"
        />

        <meta
          property="og:image:width"
          content="1200"
        />

        <meta
          property="og:image:height"
          content="630"
        />

        <meta
          property="og:image:type"
          content="image/png"
        />

      </Head>

    <main className="bg-[#FFFFFF] text-[#000000] overflow-hidden font-sans selection:bg-[#FF5B4D] selection:text-white">

      {/* URGENCY TICKER */}
      <div className="bg-[#FF5B4D] text-white py-2 overflow-hidden whitespace-nowrap flex items-center">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          className="flex gap-10 font-bold text-sm tracking-wide"
        >
          <span>🚨 90% OF JOB PORTAL APPLICATIONS ARE NEVER SEEN BY A HUMAN</span>
          <span>🚨 STOP GETTING GHOSTED</span>
          <span>🚨 BYPASS THE ATS ALGORITHM</span>
          <span>🚨 90% OF JOB PORTAL APPLICATIONS ARE NEVER SEEN BY A HUMAN</span>
          <span>🚨 STOP GETTING GHOSTED</span>
          <span>🚨 BYPASS THE ATS ALGORITHM</span>
        </motion.div>
      </div>

      {/* FLOATING CTA */}
      <motion.button
        initial={{ y: 0 }}
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={scrollToPricing}
        className="fixed bottom-6 right-6 z-50 bg-[#000000] text-white px-6 py-4 rounded-full shadow-2xl font-bold text-sm md:text-base flex items-center gap-2 hover:scale-105 transition-transform border-2 border-[#FF5B4D]"
      >
        <Zap size={18} className="text-[#FF5B4D] fill-current" />
        Get Dataset Now
      </motion.button>

      {/* HERO */}
      <section className="relative bg-[#FFE8E6] pt-16 pb-0 md:pt-20 md:pb-32 overflow-hidden flex flex-col items-center justify-center">

        <div
          className="absolute inset-0 opacity-[0.20] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #CCCCCC 0, #CCCCCC 1px, transparent 1px, transparent 40px)",
          }}
        />

        {/* Increased max-w to 7xl to give the side-by-side layout enough room */}
        <div className="relative max-w-7xl mx-auto px-6 w-full flex flex-col items-center">

          {/* --- TWO COLUMN LAYOUT --- */}
          <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-16 lg:gap-12">

            {/* LEFT COLUMN: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-start text-left flex-1 w-full"
            >
              <div className="inline-flex items-center space-x-2 bg-white px-5 py-2.5 rounded-full shadow-md border border-[#FF5B4D]/30 mb-8">
                <span className="text-[12px] md:text-xs font-bold tracking-[0.1em] text-[#000000] uppercase">
                  <span className="text-[#FF5B4D]">{downloadsToday} Students</span> downloaded this today
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#000000] leading-[1.1]">
                Your Resume Isn&apos;t The Problem. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5B4D] to-[#D83A2D] relative inline-block mt-2">
                  Poor Visibility Is.
                </span>
              </h1>

              <p className="mt-8 text-xl md:text-2xl text-[#666666] leading-relaxed max-w-2xl font-medium">
                Stop applying into the black hole of job portals. Get direct access to <strong className="text-[#000000]">6000+ verified hiring HRs</strong>, send a cold email, and force them to see your skills.
              </p>

              <p className="mt-8 text-sm text-[#666666] flex items-center gap-1 font-bold">
                <ShieldCheck size={16} className="text-[#2ECC71]" />
                Subsidized Student Pricing • Instant Access
              </p>
            </motion.div>

            {/* RIGHT COLUMN: Form Container */}
            <motion.div
              id="hero"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-md lg:max-w-lg shrink-0"
            >

              <div className="w-full">

                {!otpSent && !verified && (

                  <div className="bg-white rounded-[24px] border border-gray-200 p-6 shadow-lg">

                    <div className="mb-5">

                      <h3 className="text-2xl font-black text-[#000000]">
                        Verify Your Email
                      </h3>

                      <p className="text-sm text-[#6B7280] mt-2">
                        Verify your email before purchasing any dataset.
                      </p>

                    </div>

                    <div className="space-y-4">

                      <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                          setEmail(
                            e.target.value
                          )
                        }
                        placeholder="Enter your email"
                        className="w-full px-6 py-5 rounded-2xl border-2 border-black outline-none text-lg font-bold"
                      />

                      <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-4">

                        <p className="font-bold text-[#111827] text-sm">
                          Have a Discount Code?
                        </p>

                        <p className="text-xs text-[#6B7280] mt-1 mb-3">
                          Optional. Leave blank if you don&apos;t have one.
                        </p>

                        <input
                          type="text"
                          value={discountCode}
                          onChange={(e) =>
                            setDiscountCode(
                              e.target.value.toUpperCase()
                            )
                          }
                          placeholder="Enter discount code"
                          className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none font-bold"
                        />

                      </div>

                      <button
                        onClick={sendOtp}
                        disabled={loading}
                        className="w-full bg-[#FF5B4D] hover:bg-[#E54A3D] text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center"
                      >

                        {loading ? (

                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />

                        ) : (

                          "Verify Email"

                        )}

                      </button>

                      <p className="text-sm text-[#666666] font-medium text-center">
                        📩 Purchased datasets will be linked to this email.
                      </p>

                    </div>

                  </div>

                )}

                {otpSent && !verified && (

                  <div className="bg-white rounded-[24px] border border-gray-200 p-6 shadow-lg">

                    <div className="mb-5">

                      <h3 className="text-2xl font-black text-[#000000]">
                        Enter Verification Code
                      </h3>

                      <p className="text-sm text-[#6B7280] mt-2">
                        We&apos;ve sent a 6-digit code to
                        {" "}
                        <span className="font-bold">
                          {email}
                        </span>
                      </p>

                    </div>

                    <div className="space-y-4">

                      <input
                        type="text"
                        value={otp}
                        onChange={(e) =>
                          setOtp(
                            e.target.value.replace(
                              /\s/g,
                              ""
                            )
                          )
                        }
                        placeholder="Enter OTP"
                        className="w-full px-6 py-5 rounded-2xl border-2 border-black outline-none text-lg font-bold text-center tracking-[0.4em]"
                      />

                      <button
                        onClick={verifyOtp}
                        disabled={loading}
                        className="w-full bg-[#FF5B4D] hover:bg-[#E54A3D] text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center"
                      >

                        {loading ? (

                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />

                        ) : (

                          "Verify Email"

                        )}

                      </button>

                    </div>

                  </div>

                )}

                {verified && (

                  <div className="w-full bg-white p-2.5 rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-gray-100">

                    <div className="border border-gray-200 rounded-[16px] overflow-hidden flex flex-col">

                      <div className="px-4 py-4 flex items-center justify-center gap-2.5 border-b border-gray-200 bg-white">

                        <div className="bg-[#2ECC71] rounded-full p-1 shadow-sm">

                          <Check
                            size={16}
                            className="text-white stroke-[3]"
                          />

                        </div>

                        <span className="font-black text-[#000000] text-[15px] md:text-base tracking-wide uppercase">

                          {discountActive
                            ? "90% Off Activated Successfully 🎉"
                            : "Email Verified Successfully 🎉"}

                        </span>

                      </div>

                      {/* <div className="flex flex-col sm:flex-row border-b border-gray-200">

                        <div className="px-5 py-4 sm:w-[35%] bg-white border-b sm:border-b-0 sm:border-r border-gray-200">

                          <span className="text-[11px] font-black text-gray-400 uppercase tracking-[0.15em]">

                            Delivery
                            <br />
                            Details

                          </span>

                        </div>

                        <div className="px-5 py-4 sm:w-[65%] bg-[#F8FAFC]">

                          <span className="font-black text-[17px] text-[#0F172A] break-all">

                            {email}

                          </span>

                        </div>

                      </div> */}
                        <div className="px-5 py-5 border-b border-gray-200 bg-[#F8FAFC]">

                          <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.15em] mb-2">
                            Delivery Email
                          </p>

                          <p
                            title={email}
                            className="font-black text-[17px] text-[#0F172A] truncate"
                          >
                            {email}
                          </p>

                        </div>

                      <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-gray-200 bg-white">

                        <div className="px-5 py-4 sm:w-1/2 flex items-start gap-3">

                          <ShieldCheck
                            size={18}
                            className="text-gray-400 shrink-0 mt-0.5"
                          />

                          <div>

                            <p className="text-sm font-bold text-[#000000]">
                              Email Verified
                            </p>

                            <p className="text-xs text-gray-500 font-medium mt-1">
                              Identity confirmed.
                            </p>

                          </div>

                        </div>

                        <div className="px-5 py-4 sm:w-1/2 flex items-start gap-3">

                          <Zap
                            size={18}
                            className="text-gray-400 shrink-0 mt-0.5"
                          />

                          <div>

                            <p className="text-sm font-bold text-[#000000]">

                              {discountActive
                                ? "Discount Unlocked"
                                : "Ready To Purchase"}

                            </p>

                            <p className="text-xs text-gray-500 font-medium mt-1">

                              {discountActive
                                ? "Valid on all datasets."
                                : "You can purchase any dataset."}

                            </p>

                          </div>

                        </div>

                      </div>

                    </div>
                    {!discountActive && (

                      <div className="mt-4 flex flex-col items-center">

                        {!showDiscountInput ? (

                          <button
                            onClick={() =>
                              setShowDiscountInput(
                                true
                              )
                            }
                            className="text-[#FF5B4D] font-bold hover:underline text-center"
                          >
                            Have a discount code?
                          </button>

                        ) : (

                          <div className="space-y-3">

                            <input
                              type="text"
                              value={discountCode}
                              onChange={(e) =>
                                setDiscountCode(
                                  e.target.value.toUpperCase()
                                )
                              }
                              placeholder="Enter discount code"
                              className="w-full px-4 py-3 rounded-xl border border-gray-300 font-bold"
                            />

                            <button
                              onClick={applyDiscount}
                              disabled={loading}
                              className="w-full bg-[#FF5B4D] text-white py-3 rounded-xl font-bold"
                            >
                              {loading
                                ? "Applying..."
                                : "Apply Discount"}
                            </button>

                          </div>

                        )}

                      </div>

                    )}


                    <div className="mt-2.5 space-y-3">

                      <button
                        onClick={scrollToPricing}
                        className="w-full bg-[#FF5B4D] hover:bg-[#E54A3D] text-white py-4 rounded-[16px] font-black text-lg flex items-center justify-center gap-2"
                      >
                        Select Dataset
                        <ArrowRight
                          size={20}
                          strokeWidth={3}
                        />
                      </button>

                      {hasPurchasedData && (

                        <button
                          onClick={scrollToDownloads}
                          className="w-full bg-white border-2 border-[#E5E7EB] hover:border-[#FF5B4D] text-[#111827] py-4 rounded-[16px] font-black text-lg flex items-center justify-center gap-2"
                        >
                          View Purchased Datasets
                          <ArrowRight
                            size={20}
                            strokeWidth={3}
                          />
                        </button>

                      )}

                    </div>

                  </div>

                )}

              </div>

            </motion.div>

          </div>

          {/* --- BOTTOM SECTION: VIDEO --- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative w-full max-w-5xl mx-auto mt-24 group cursor-pointer"
          >
            <div className="absolute inset-0 bg-[#FF5B4D] rounded-[24px] blur-[60px] opacity-30 animate-pulse translate-y-4" />

            <div className="relative w-full aspect-video rounded-[24px] overflow-hidden shadow-2xl bg-[#000000] border-[8px] border-[#FFFFFF]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/Rxh_uSYAgBk?si=Q5ZqcQmDn-mS3gJt"
                title="YouTube video player"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          </motion.div>

        </div>
      </section>

      <div className="h-16 bg-gradient-to-b from-[#FFE8E6] to-[#FFFFFF]" />

       {/* PRICING */}
      {/* <section
        id="pricing"
        ref={pricingRef}
        className="pt-0 py-24 bg-[#FFFFFF]"
      >
        <div
          className={`${paymentLoading
              ? "pointer-events-none opacity-70"
              : ""
            }`}
        >

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#000000]">
              Steal Our HR Database
            </h2>

            <p className="mt-4 text-xl text-[#FF5B4D] font-bold">
              Subsidized Student Pricing.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {pricing.map((plan, i) => (

              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className={`relative rounded-[32px] p-8 transition-all duration-300 flex flex-col ${plan.popular
                    ? "bg-[#000000] text-white shadow-2xl shadow-black/40 scale-105 border-4 border-[#FF5B4D] z-10"
                    : "bg-white border-2 border-[#CCCCCC] text-[#000000] hover:border-[#FF5B4D]/50"
                  }`}
              >

                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#FF5B4D] text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg shadow-red-500/30 w-max">

                    <Star
                      size={14}
                      className="fill-current"
                    />

                    THE &quot;GET HIRED&quot; PACK

                  </div>
                )}

                <h3
                  className={`text-2xl font-bold mb-4 ${plan.popular
                      ? "text-white"
                      : "text-[#2C3E50]"
                    }`}
                >
                  {plan.title}
                </h3>

                <div className="mb-6">

                  {discountActive ? (

                    <div className="flex flex-col gap-2">

                      <span className="text-2xl line-through text-gray-400 font-bold">
                        ₹{plan.originalPrice}
                      </span>

                      <span className="text-5xl font-extrabold text-[#FF5B4D]">
                        ₹{plan.discountedPrice}
                      </span>

                    </div>

                  ) : (

                    <span className="text-5xl font-extrabold">
                      ₹{plan.originalPrice}
                    </span>

                  )}

                  <span
                    className={`text-sm font-bold ${plan.popular
                        ? "text-gray-400"
                        : "text-[#666666]"
                      }`}
                  >
                    {" "}
                    / lifetime
                  </span>

                </div>

                <div
                  className={`py-4 px-4 rounded-xl mb-8 font-extrabold text-center text-lg ${plan.popular
                      ? "bg-[#FF5B4D] text-white"
                      : "bg-[#FFE8E6] text-[#FF5B4D]"
                    }`}
                >
                  {plan.data}
                </div>

                <div className="space-y-4 mb-10 flex-grow">

                  {plan.features.map(
                    (feature, idx) => (

                      <div
                        key={idx}
                        className="flex items-start gap-3"
                      >

                        <Check
                          size={20}
                          className={`mt-0.5 shrink-0 ${plan.popular
                              ? "text-[#FF5B4D]"
                              : "text-[#2ECC71]"
                            }`}
                        />

                        <span
                          className={`text-base font-bold ${plan.popular
                              ? "text-gray-300"
                              : "text-[#666666]"
                            }`}
                        >
                          {feature}
                        </span>

                      </div>
                    )
                  )}

                </div>

                <button
                  disabled={paymentLoading}
                  onClick={() => {
                    if (!verified) {

                      document
                        .getElementById(
                          "hero"
                        )
                        ?.scrollIntoView({
                          behavior:
                            "smooth",
                          block:
                            "center",
                        });

                      toast.error(
                        "Please verify your email first"
                      );

                      return;
                    }

                    startPayment(
                      plan
                    );

                  }}
                  className={`w-full py-5 rounded-xl font-bold text-lg transition-colors ${plan.popular
                      ? "bg-[#FF5B4D] text-white hover:bg-[#E54A3D]"
                      : "bg-[#FFE8E6] text-[#FF5B4D] hover:bg-[#FF5B4D] hover:text-white"
                    }`}
                >
                  Buy {plan.title}
                </button>

              </motion.div>

            ))}

          </div>

        </div>

        </div>

      </section> */}
        {/* PRICING */}
      <section
        id="pricing"
        ref={pricingRef}
        className="pt-0 py-24 bg-[#FFFFFF]"
      >
        <div
          className={`${paymentLoading
              ? "pointer-events-none opacity-70"
              : ""
            }`}
        >

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-4xl md:text-5xl font-extrabold text-[#000000]">
              Steal Our HR Database
            </h2>

            <p className="mt-4 text-xl text-[#FF5B4D] font-bold">
              Subsidized Student Pricing.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {pricing.map((plan, i) => (

              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className={`relative rounded-[32px] p-8 transition-all duration-300 flex flex-col ${plan.popular
                    ? "bg-[#000000] text-white shadow-2xl shadow-black/40 scale-105 border-4 border-[#FF5B4D] z-10"
                    : "bg-white border-2 border-[#CCCCCC] text-[#000000] hover:border-[#FF5B4D]/50"
                  }`}
              >

                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#FF5B4D] text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg shadow-red-500/30 w-max">

                    <Star
                      size={14}
                      className="fill-current"
                    />

                    THE &quot;GET HIRED&quot; PACK

                  </div>
                )}

                <h3
                  className={`text-2xl font-bold mb-4 ${plan.popular
                      ? "text-white"
                      : "text-[#2C3E50]"
                    }`}
                >
                  {plan.title}
                </h3>

                <div className="mb-6">

                  {discountActive ? (

                    <div className="flex flex-col gap-2">

                      <span className="text-2xl line-through text-gray-400 font-bold">
                        ₹{plan.originalPrice}
                      </span>

                      <span className="text-5xl font-extrabold text-[#FF5B4D]">
                        ₹{plan.discountedPrice}
                      </span>

                    </div>

                  ) : (

                    <span className="text-5xl font-extrabold">
                      ₹{plan.originalPrice}
                    </span>

                  )}

                  <span
                    className={`text-sm font-bold ${plan.popular
                        ? "text-gray-400"
                        : "text-[#666666]"
                      }`}
                  >
                    {" "}
                    / lifetime
                  </span>

                </div>

                <div
                  className={`py-4 px-4 rounded-xl mb-8 font-extrabold text-center text-lg ${plan.popular
                      ? "bg-[#FF5B4D] text-white"
                      : "bg-[#FFE8E6] text-[#FF5B4D]"
                    }`}
                >
                  {plan.data}
                </div>

                <div className="space-y-4 mb-10 flex-grow">

                  {plan.features.map(
                    (feature, idx) => (

                      <div
                        key={idx}
                        className="flex items-start gap-3"
                      >

                        <Check
                          size={20}
                          className={`mt-0.5 shrink-0 ${plan.popular
                              ? "text-[#FF5B4D]"
                              : "text-[#2ECC71]"
                            }`}
                        />

                        <span
                          className={`text-base font-bold ${plan.popular
                              ? "text-gray-300"
                              : "text-[#666666]"
                            }`}
                        >
                          {feature}
                        </span>

                      </div>
                    )
                  )}

                </div>

                <button
                  disabled={paymentLoading}
                  onClick={() => {
                    if (!verified) {

                      document
                        .getElementById(
                          "hero"
                        )
                        ?.scrollIntoView({
                          behavior:
                            "smooth",
                          block:
                            "center",
                        });

                      toast.error(
                        "Please verify your email first"
                      );

                      return;
                    }

                    startPayment(
                      plan
                    );

                  }}
                  className={`w-full py-5 rounded-xl font-bold text-lg transition-colors ${plan.popular
                      ? "bg-[#FF5B4D] text-white hover:bg-[#E54A3D]"
                      : "bg-[#FFE8E6] text-[#FF5B4D] hover:bg-[#FF5B4D] hover:text-white"
                    }`}
                >
                  Buy {plan.title}
                </button>

              </motion.div>

            ))}

          </div>
        </div>

        </div>

      </section>

      {/* STEPS */}
      <section className="py-24 bg-white">

        <div className="max-w-4xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-[#000000]">
              Three steps to your first <span className="text-[#FF5B4D]">interview call.</span>
            </h2>
          </motion.div>

          <div className="relative">

            <div className="absolute left-7 top-8 bottom-8 w-0.5 bg-[#CCCCCC] md:left-1/2 md:-translate-x-0.5" />

            {[
              {
                step: "01",
                title: "Buy your dataset",
                body: "Choose a pack based on how many HRs you want to reach.",
                icon: Target,
              },
              {
                step: "02",
                title: "Personalize + send",
                body: "Use included cold email templates.",
                icon: Mail,
              },
              {
                step: "03",
                title: "Reply lands in inbox",
                body: "HR replies directly to your email.",
                icon: TrendingUp,
              },
            ].map(({ step, title, body, icon: Icon }, i) => (

              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex items-start gap-6 mb-12 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >

                <div className="relative z-10 w-14 h-14 rounded-2xl bg-[#FF5B4D] text-white flex items-center justify-center font-black text-lg shadow-lg shadow-red-200 shrink-0">
                  <Icon size={22} />
                </div>

                <div className={`bg-[#FFE8E6] rounded-3xl p-7 flex-1 ${i % 2 === 1 ? "md:text-right" : ""}`}>

                  <div className="text-xs font-black text-[#FF5B4D] tracking-widest mb-2">
                    STEP {step}
                  </div>

                  <h3 className="text-2xl font-black text-[#000000] mb-2">
                    {title}
                  </h3>

                  <p className="text-[#666666] leading-relaxed">
                    {body}
                  </p>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#FAFAFA]">

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center max-w-3xl mx-auto mb-16">

            <div className="inline-flex items-center gap-2 bg-[#DCF8C6] text-[#25D366] px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <CheckCheck size={16} />
              Verified Success Stories
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-[#000000]">
              Don&apos;t Believe Us? <br />
              Read Their WhatsApps. 👇
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {testimonials.map((item, i) => (

              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col hover:-translate-y-2 transition-transform duration-300"
              >

                <div className="flex items-center gap-3 mb-2 px-2">

                  <div className="w-10 h-10 rounded-full bg-[#2C3E50] text-white flex items-center justify-center font-bold text-sm shadow-md">
                    {item.name.charAt(0)}
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-[#000000]">
                      {item.name}
                    </h4>

                    <p className="text-xs text-[#666666]">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div className="bg-[#DCF8C6] rounded-2xl rounded-tl-none p-5 shadow-sm border border-[#25D366]/20 relative ml-4">

                  <p className="text-[15px] leading-relaxed text-[#000000] font-medium">
                    &quot;{item.message}&quot;
                  </p>

                  <div className="flex items-center justify-end gap-1 mt-3 text-[11px] text-gray-500 font-bold">
                    {item.time}
                    <CheckCheck size={16} className="text-[#34B7F1]" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
       
       {/* DATASET SECTION */}
      {purchasedDatasets.length > 0 && (

        <section
          id="downloads"
          className="py-24 bg-[#FAFAFA]"
        >

          <div className="max-w-6xl mx-auto px-6">

            <div className="text-center mb-14">

              <h2 className="text-4xl md:text-5xl font-extrabold text-[#000000]">
                Your Purchased Datasets
              </h2>

              <p className="mt-4 text-lg text-[#666666] font-medium">
                Download all datasets linked to
                {" "}
                <span className="font-bold text-black">
                  {email}
                </span>
              </p>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {purchasedDatasets.map(
                (purchase, i) => (

                  <motion.div
                    key={i}
                    whileHover={{
                      y: -6,
                    }}
                    className="bg-white border border-[#E5E7EB] rounded-[28px] p-7 shadow-sm"
                  >

                    <div className="flex items-center justify-between">

                      <div>

                        <p className="text-xs font-black tracking-[0.15em] text-[#9CA3AF] uppercase">
                          Dataset
                        </p>

                        <h3 className="mt-2 text-2xl font-black text-[#111827]">
                          {
                            downloadsMap[
                              purchase.plan
                            ]?.title ||
                            `Pack ${purchase.plan}`
                          }
                        </h3>

                      </div>

                      <div className="bg-[#ECFDF5] px-3 py-2 rounded-full">

                        <span className="text-[#059669] font-bold text-sm">
                          Purchased
                        </span>

                      </div>

                    </div>

                    <div className="mt-6">

                      <p className="text-sm text-[#6B7280] font-medium">
                        Purchased On
                      </p>

                      <p className="mt-1 font-bold text-[#111827]">
                        {new Date(
                          purchase.purchased_at
                        ).toLocaleDateString()}
                      </p>

                    </div>

                    <button
                      onClick={() => {

                        const url =
                          downloadsMap[
                            purchase.plan
                          ]?.download_url;

                        if (!url) {

                          toast.error(
                            "Download not available"
                          );

                          return;
                        }

                        window.open(
                          url,
                          "_blank"
                        );

                      }}
                      className="mt-8 w-full bg-[#FF5B4D] hover:bg-[#E54A3D] text-white py-4 rounded-2xl font-black transition-all"
                    >
                      Download Dataset
                    </button>

                  </motion.div>
                )
              )}

            </div>
          </div>
        </section>
      )}

      {/* Support Section */}
      <section
        id="support"
        className="bg-[#FF5B4D] text-white pt-16 pb-40 md:pb-16">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-2xl md:text-3xl font-black">
            Need Help?
          </h2>

          <p className="mt-2 text-white/80">
            Questions about payments, downloads, or dataset access.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

            <a
              href="https://wa.me/919359544160"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#25D366] px-5 py-3 rounded-xl font-bold hover:scale-105 transition-all"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>

            <a
              href="https://www.brandauthoritybuilders.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-bold hover:scale-105 transition-all"
            >
              <Mail size={18} />
              Contact Us
            </a>

          </div>

          <p className="mt-6 text-white/70 text-sm font-medium flex items-center justify-center gap-2">
            <Lock size={14} />
            Encrypted & Secure Checkout
          </p>

        </div>

      </section>


      {/* Support Modal */}
      {/* {showSupportModal && (

        <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center px-5">

          <div className="w-full max-w-md bg-white rounded-[32px] p-7 shadow-2xl relative">

            <button
              onClick={() =>
                setShowSupportModal(false)
              }
              className="absolute right-5 top-5 text-gray-400 text-xl"
            >
              ×
            </button>

            <div className="w-14 h-14 rounded-full bg-[#FFE8E6] flex items-center justify-center mx-auto">
              <MessageCircle
                size={28}
                className="text-[#FF5B4D]"
              />
            </div>

            <h3 className="mt-5 text-center text-2xl font-black text-[#111827]">
              Need Help Choosing?
            </h3>

            <p className="mt-3 text-center text-[#6B7280] leading-relaxed">
              Questions about datasets,
              discounts, downloads,
              or payments?
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">

              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white py-4 rounded-2xl font-bold text-center"
              >
                WhatsApp
              </a>

              <a
                href="https://www.brandauthoritybuilders.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black text-white py-4 rounded-2xl font-bold text-center"
              >
                Contact Us
              </a>

            </div>

            <p className="mt-5 text-center text-xs text-gray-400">
              Average response time: under 15 minutes
            </p>

          </div>

        </div>

      )} */}

      {showSupportModal && (

  <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center px-5">

    <div className="w-full max-w-md bg-white rounded-[32px] p-8 shadow-2xl border border-[#E5E7EB] relative">

      <button
        onClick={() =>
          setShowSupportModal(false)
        }
        className="absolute right-5 top-5 text-gray-400 hover:text-black text-xl font-bold"
      >
        ×
      </button>

      <div className="mx-auto w-14 h-14 rounded-full bg-[#FFE8E6] flex items-center justify-center">
        <MessageCircle
          size={28}
          className="text-[#FF5B4D]"
        />
      </div>

      <h3 className="mt-5 text-center text-2xl font-black text-[#111827]">
        Questions Before Purchasing?
      </h3>

      <p className="mt-3 text-center text-[#6B7280] leading-relaxed">
        Need a sample dataset?
        Unsure which pack is right for you?
        Facing payment issues?
      </p>

      <p className="mt-2 text-center text-[#6B7280] leading-relaxed">
        Our team can help before you make a purchase.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3">

        <a
          href="https://wa.me/919359544160"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FF5B4D] hover:bg-[#E54A3D] text-white py-4 rounded-2xl font-black text-center transition-all"
        >
          WhatsApp
        </a>

        <a
          href="https://www.brandauthoritybuilders.com/contact"
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-[#FF5B4D] text-[#FF5B4D] hover:bg-[#FFF3F2] py-4 rounded-2xl font-black text-center transition-all"
        >
          Contact Us
        </a>

      </div>

      <p className="mt-5 text-center text-xs font-medium text-gray-400">
        Average response time under 15 minutes
      </p>

    </div>

  </div>

)}


      {/* TIMER */}
      {discountActive && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: [1, 1.02, 1, 1.01, 1] // Smoothed out heartbeat for a premium feel
          }}
          transition={{
            opacity: { duration: 0.4, ease: "easeOut" },
            y: { type: "spring", stiffness: 250, damping: 25 },
            scale: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 1.5,
              times: [0, 0.1, 0.25, 0.35, 1],
              ease: "easeInOut"
            }
          }}
          // Mobile: Floats centered at bottom. Desktop: Floats bottom right.
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 z-50 md:w-[380px]"
        >
          {/* Premium Midnight Glass Container */}
          <div className="bg-[#161618]/85 backdrop-blur-2xl text-white rounded-[24px] border border-white/15 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.6)] p-1.5 overflow-hidden">

            {/* Inner Subtle Wrapper */}
            <div className="flex items-center justify-between bg-white/[0.03] rounded-[18px] p-3 gap-3 border border-white/[0.02]">

              {/* Left Side: Timer Details */}
              <div className="flex flex-col flex-1 pl-2">

                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#32D74B] animate-pulse shadow-[0_0_8px_rgba(50,215,75,0.6)]" />
                  <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-white/60">
                    90% Off Reserved
                  </span>
                </div>

                {/* Clean Digital Timer */}
                <div className="flex items-center gap-1.5 text-white tabular-nums tracking-tight">
                  <div className="flex flex-col items-center">
                    <span className="text-[20px] font-medium leading-none">{String(timeLeft.days).padStart(2, "0")}</span>
                    <span className="text-[7px] text-white/40 font-semibold tracking-wider mt-1.5">DAY</span>
                  </div>
                  <span className="text-white/20 text-lg leading-none font-light -mt-4">:</span>
                  <div className="flex flex-col items-center">
                    <span className="text-[20px] font-medium leading-none">{String(timeLeft.hours).padStart(2, "0")}</span>
                    <span className="text-[7px] text-white/40 font-semibold tracking-wider mt-1.5">HRS</span>
                  </div>
                  <span className="text-white/20 text-lg leading-none font-light -mt-4">:</span>
                  <div className="flex flex-col items-center">
                    <span className="text-[20px] font-medium leading-none">{String(timeLeft.minutes).padStart(2, "0")}</span>
                    <span className="text-[7px] text-white/40 font-semibold tracking-wider mt-1.5">MIN</span>
                  </div>
                  <span className="text-white/20 text-lg leading-none font-light -mt-4">:</span>
                  <div className="flex flex-col items-center">
                    <span className="text-[20px] font-medium leading-none">{String(timeLeft.seconds).padStart(2, "0")}</span>
                    <span className="text-[7px] text-white/40 font-semibold tracking-wider mt-1.5">SEC</span>
                  </div>
                </div>

              </div>

              {/* Right Side: Platinum CTA Button */}
              <button
                onClick={scrollToPricing}
                className="bg-white hover:bg-gray-100 text-black px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 shrink-0 shadow-[0_2px_15px_rgba(255,255,255,0.15)] active:scale-95"
              >
                Buy Now
              </button>

            </div>
          </div>
        </motion.div>
      )}
    </main>
    </>
  );
}