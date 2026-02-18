"use client";

import { motion } from "framer-motion";
import { GoogleLogin } from "@react-oauth/google";
import Image from "next/image";
import axios from "axios";

export default function Home() {
  const handleSuccess = async (credentialResponse: any) => {
    const idToken = credentialResponse.credential;

    const res = await axios.post("/api/auth/google", {
      idToken,
      platform: "web",
    });

    console.log(res.data);
    window.location.href = "/dashboard";
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center px-6">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10 max-w-md w-full text-center"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/sllogo.png"
            alt="Logo"
            width={60}
            height={60}
            className="rounded-xl"
          />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-3">
          Welcome to Your App
        </h1>

        <p className="text-gray-300 mb-8">
          Secure login with Google across Web, Android & iOS
        </p>

        {/* Google Login Button */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => console.log("Login Failed")}
          />
        </div>

        {/* Footer */}
        <p className="text-gray-400 text-sm mt-8">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}
