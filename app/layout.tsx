import "./globals.css";
import { AuthContextProvider } from "@/context/AuthContext";

export const metadata = {
  title: "8bot.tech",
  description: "Data platform with Supabase authentication",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0F1C2D] text-white">
        {/* Wrap your entire app here */}
        <AuthContextProvider>{children}</AuthContextProvider>
      </body>
    </html>
  );
}
