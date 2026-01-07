import type { Metadata } from "next";
import { DM_Mono } from "next/font/google";
import "./globals.css";
import CartProvider from "@/providers/cart-context";

const dmmono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
});


export const metadata: Metadata = {
  title: "Yeezy Clone",
  description: "Yeezy Clone E-commerce Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"
      suppressHydrationWarning>
      <body
        className={`${dmmono.className} antialiased`}
      >
        <CartProvider>
           {children}
        </CartProvider>


       
      </body>
    </html>
  );
}
