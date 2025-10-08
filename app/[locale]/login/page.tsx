"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

interface FormValues {
  email: string;
  password: string;
}

export default function LogIn() {
  const router = useRouter();
  const t = useTranslations("Login");

  const [formValue, setFormValue] = useState<FormValues>({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValue((prev) => ({ ...prev, [name]: value }));
  };

  // Email 登录
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: formValue.email,
      password: formValue.password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
      return;
    }

    if (data.session) {
      router.push("/dashboard");
    }
    setIsLoading(false);
  };

  // 第三方登录
  const handleOAuthLogin = async (
    provider: "google" | "facebook" | "twitter"
  ) => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/dashboard`, // 登录成功跳转页
      },
    });
    if (error) {
      console.error(error.message);
      setError(error.message);
    }
  };

  return (
    <div className="login-container flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <div className="login-form bg-gray-800 p-8 rounded-2xl w-full max-w-md shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">{t("title")}</h2>

        <form onSubmit={handleEmailLogin}>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            {t("email")}
          </label>
          <input
            type="email"
            name="email"
            value={formValue.email}
            onChange={handleInputChange}
            className="w-full px-3 py-2 mb-4 bg-transparent border border-gray-500 rounded-md focus:border-green-500"
            required
          />

          <label className="block text-sm font-medium text-gray-300 mb-1">
            {t("password")}
          </label>
          <div className="relative mb-4">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formValue.password}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-transparent border border-gray-500 rounded-md focus:border-green-500 pr-10"
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 px-3 text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {/* <FontAwesomeIcon icon={faEye} /> */}
            </button>
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center mb-3">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-green-600 hover:bg-green-700 rounded-md text-white font-medium transition disabled:opacity-50"
          >
            {isLoading ? t("loading") : t("signIn")}
          </button>
        </form>

        <div className="my-6 text-center text-gray-400">
          {t("orContinueWith")}
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => handleOAuthLogin("google")}
            className="px-4 py-2 bg-white text-black rounded-md hover:bg-gray-100"
          >
            Google
          </button>
          <button
            onClick={() => handleOAuthLogin("facebook")}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Facebook
          </button>
          <button
            onClick={() => handleOAuthLogin("twitter")}
            className="px-4 py-2 bg-gray-200 text-black rounded-md hover:bg-gray-300"
          >
            X
          </button>
        </div>

        <p className="text-center mt-6 text-sm text-gray-400">
          <a href="/" className="underline hover:text-white">
            {t("backToHome")}
          </a>
        </p>
      </div>
    </div>
  );
}
