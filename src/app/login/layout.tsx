import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Login Frutivethy",
  description: "Login page for Frutivethy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main className="max-w-md mx-auto py-24 px-4 flex items-center">
        {children}
      </main>
    </>
  );
}
