import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Monash Electronic Reviewing Platform",
  description: "Monash Electronic Reviewing Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-white">
      <body className={`${inter.className} bg-white`}>
        <Navbar />
        <div className="md:mx-16 bg-white">
          {children}
        </div>
      </body>
    </html>
  );
}
