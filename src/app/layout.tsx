import type { Metadata } from "next";
import "@/app/globals.css";
import Header from "@/components/Header/Header";

export const metadata: Metadata = {
  title: "TravelTrucks",
  description: "Campers rental catalog",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
