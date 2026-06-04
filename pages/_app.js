import "../styles/globals.css";
import Head from "next/head";
import Script from "next/script";
import { Toaster } from "react-hot-toast";

export default function App({
  Component,
  pageProps,
}) {
  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
      </Head>

      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="beforeInteractive"
      />

      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,

          style: {
            background: "#000000",
            color: "#FFFFFF",
            border: "2px solid #FF5B4D",
            borderRadius: "16px",
            fontWeight: "600",
          },

          success: {
            iconTheme: {
              primary: "#2ECC71",
              secondary: "#FFFFFF",
            },
          },

          error: {
            iconTheme: {
              primary: "#FF5B4D",
              secondary: "#FFFFFF",
            },
          },
        }}
      />

      <Component {...pageProps} />
    </>
  );
}