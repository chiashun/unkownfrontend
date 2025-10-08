"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Dashboard() {
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
  }, []);

  return (
    <div className="p-6 text-white">
      {session ? (
        <p className="text-black">✅ Logged in as {session.user.email}</p>
      ) : (
        <p>❌ Not logged in</p>
      )}
    </div>
  );
}
