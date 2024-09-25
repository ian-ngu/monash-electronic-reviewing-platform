"use client";
import Image from "next/image";
import monash_logo from "@/assets/monash_logo.png";

export default function Error() {
  return (
    <div className="flex h-[80vh] justify-center">
      <section className="flex items-center p-6">
        <div className="rounded-[30px] border border-gray-300 shadow-lg lg:w-[575px]">
          {/* Title */}
          <div className="p-10 md:px-14">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-medium text-gray-700 lg:text-2xl">
                Oops. An error occurred.
              </h1>
              <Image
                src={monash_logo}
                alt="Monash Uni Logo"
                width={40}
                height={40}
              ></Image>
            </div>
            <h1 className="text-md pt-2 text-gray-700 lg:text-lg">
              Please use your Monash account to sign in.
            </h1>
          </div>
          {/* Google sign in button */}
          <div className="flex justify-center p-5 lg:pb-5">
            <a
              className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              href="/api/auth/signin"
            >
              Back to sign In
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
