"use client";

import { useEffect, useContext } from "react";
import { supabase } from "@/lib/supabaseClient";
import { AuthContext } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  const [state, dispatch] = useContext(AuthContext);

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: {
            user: data.session.user,
            token: data.session.access_token,
          },
        });
      }
    };

    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: {
            user: session.user,
            token: session.access_token,
          },
        });
      } else {
        dispatch({ type: "LOGOUT" });
      }
    });

    return () => listener.subscription.unsubscribe();
  }, [dispatch]);

  return (
    <main className="min-h-screen bg-[#0F1C2D] text-white">
      <Navbar />
      <div className="flex flex-col justify-center items-center h-[80vh]">
        {state.isAuthenticated ? (
          <p>Welcome, {state.user?.email}</p>
        ) : (
          <button
            onClick={() =>
              supabase.auth.signInWithOAuth({ provider: "google" })
            }
            className="bg-[#1DBF73] px-6 py-3 rounded-md hover:bg-green-700"
          >
            Sign in with Google
          </button>
        )}
      </div>
    </main>
  );
}
