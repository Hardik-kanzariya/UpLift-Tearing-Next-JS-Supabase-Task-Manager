"use client";

import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loginWithEmail = async () => {
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/dashboard");
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/callback`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <>
      {/* EMAIL */}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-4 p-3 border rounded-lg"
      />

      {/* PASSWORD */}
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full mb-6 p-3 border rounded-lg"
      />

      {/* EMAIL LOGIN BUTTON */}
      <button
        onClick={loginWithEmail}
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg disabled:opacity-60 cursor-pointer"
      >
        {loading ? "Signing in..." : "Login"}
      </button>
     <button
  onClick={() => router.push('/forgot-password')}
  className="pt-2 text-sm text-indigo-600 hover:underline cursor-pointer"
>
  Forgot password?
</button>


      {/* DIVIDER */}
      <div className="flex items-center my-4">
        <hr className="grow border-t border-gray-300" />
        <span className="mx-2 text-gray-500">or</span>
        <hr className="grow border-t border-gray-300" />
      </div>

      {/* GOOGLE LOGIN BUTTON */}
      <button
        type="button"
        onClick={loginWithGoogle}
        disabled={loading}
        className="
          w-full flex items-center justify-center gap-3
          border border-gray-300 rounded-lg
          bg-white px-4 py-3
          text-sm font-medium text-gray-700
          hover:bg-gray-50
          disabled:opacity-60 cursor-pointer
        "
      >
        <img src="/google.png" alt="Google Icon" className="w-5 h-5" />
        Continue with Google
      </button>

      {/* ERROR */}
      {error && (
        <p className="mt-3 text-sm text-red-500 text-center">
          {error}
        </p>
      )}
    </>
  );
}
