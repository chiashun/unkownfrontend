"use client";

import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [state, dispatch] = useContext(AuthContext);
  const router = useRouter(); // ✅ for navigation in Next.js

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    router.push("/en/login"); // redirect after logout (optional)
  };

  const handleLogin = () => {
    router.push("/en/login"); // redirect to login page
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-[#0F1C2D] border-b border-[#1DBF73]/30">
      <h1
        onClick={() => router.push("/en")}
        className="text-[#1DBF73] font-bold text-xl cursor-pointer"
      >
        8bot
      </h1>

      {state.isAuthenticated ? (
        <div className="flex gap-3 items-center">
          <p className="text-[#CADCE6] text-sm">
            {state.user?.email || "User"}
          </p>
          <button
            onClick={handleLogout}
            className="bg-[#1DBF73] px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <button
          onClick={handleLogin}
          className="bg-[#1DBF73] px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Login
        </button>
      )}
    </nav>
  );
}
