"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import monash_logo from "@/assets/monash_logo.png";
import GoogleButton from "@/app/components/GoogleButton";

export default function Login() {
  const { data: session } = useSession();

  // handles login logic
  async function handleLogin() {
    await signIn("google", { callbackUrl: "/home" });
  }

  if (session) {
    return (
      <div className="flex h-[80vh] justify-center">
        <div className="flex items-center p-6">
          <div className="rounded-[30px] border border-gray-300 shadow-lg lg:w-[575px]">
            {/* Title */}
            <div className="p-10 md:px-14">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl text-gray-700">
                  You&apos;re already signed in
                </h1>
                <Image
                  src={monash_logo}
                  alt="Monash Uni Logo"
                  width={40}
                  height={40}
                ></Image>
              </div>
              <a className="pt-2 text-lg">
                as{" "}
                <strong className="italic text-gray-700">
                  {session.user.name}
                </strong>
              </a>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-3 p-5 lg:pb-5">
              <a
                className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
                href="/"
              >
                Go Home
              </a>

              <button
                onClick={() => signOut()}
                className="flex rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    // Sign in card
    <div className="flex h-[80vh] justify-center">
      <section className="flex items-center p-6">
        <div className="rounded-[30px] border border-gray-400 shadow-lg lg:w-[575px]">
          {/* Title */}
          <div className="p-10 md:px-14">
            <div className="flex justify-between">
              <h1 className="text-3xl font-semibold text-gray-700">Sign In</h1>
              <Image
                src={monash_logo}
                alt="Monash Uni Logo"
                width={40}
                height={40}
              ></Image>
            </div>
            <h1 className="pt-2 text-lg text-gray-700">
              to Monash&apos;s best reviewing platform
            </h1>
          </div>
          {/* Google sign in button */}
          <div className="flex justify-center p-5 lg:pb-5">
            <GoogleButton onClick={handleLogin} />
          </div>
        </div>
      </section>
    </div>
  );
}
