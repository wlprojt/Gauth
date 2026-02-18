"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { motion } from "framer-motion";

interface User {
  _id: string;
  name: string;
  email: string;
  image?: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("/api/auth/me", {
          withCredentials: true,
        });

        setUser(res.data.user);
      } catch (err) {
        router.push("/");
      }
    };

    fetchUser();
  }, [router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10 max-w-md w-full text-center"
      >
        {user.image && (
          <img
            src={user.image}
            alt="Profile"
            className="w-20 h-20 rounded-full mx-auto mb-4"
          />
        )}

        <h1 className="text-2xl font-bold text-white mb-2">
          Welcome, {user.name} 👋
        </h1>

        <p className="text-gray-300 mb-6">{user.email}</p>

        <button
          onClick={() => {
            document.cookie = "token=; Max-Age=0";
            router.push("/");
          }}
          className="bg-red-500 hover:bg-red-600 transition px-6 py-2 rounded-xl text-white"
        >
          Logout
        </button>
      </motion.div>
    </div>
  );
}
