import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./components/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Monash E-Review",
  description: "Monash Electronic Reviewing Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-white">
      <AuthProvider>
        <body className={`${inter.className} bg-white`}>
            <Navbar />
            <div className="md:mx-16 bg-white">
              {children}
            </div>
        </body>
      </AuthProvider>
    </html>
  );
}
