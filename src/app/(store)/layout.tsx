import Footer from "@/components/footer";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frutivethy",
  description: "La mejor tienda de productos liofilizados",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />

      <main className="min-h-screen mt-16">{children}</main>
      <Footer />
    </>
  );
}
