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
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      </head>
      <AuthProvider>
        <body className={`${inter.className} bg-white`}>
          <Navbar />
          <div className="bg-white">{children}</div>
        </body>
      </AuthProvider>
    </html>
  );
}
