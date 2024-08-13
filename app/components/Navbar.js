"use client";
import Link from "next/link";
import Image from "next/image";
import monash_logo from "@/assets/monash_logo.png";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { useState } from "react";
import SearchBar from "./SearchBar";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  // session data
  const { data: session, status } = useSession();

  const [menuOpen, setMenuOpen] = useState(false);

  // Hamburger menu handler
  const handleNav = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="w-full bg-black p-2 px-3 shadow dark:bg-slate-700">
      <nav className="m-auto flex justify-between lg:px-32">
        {/* Monash Icon */}
        <div className="flex flex-shrink-0 items-center gap-5">
          <Link href="/home">
            <Image
              src={monash_logo}
              alt="Monash Uni Logo"
              width={40}
              height={40}
            ></Image>
          </Link>

          <SearchBar />
        </div>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 whitespace-nowrap px-4 md:flex">
          <Link
            href="/clayton"
            className="text-black hover:border-b-2 dark:text-white"
          >
            Clayton
          </Link>
          <Link
            href="/caulfield"
            className="text-black hover:border-b-2 dark:text-white"
          >
            Caulfield
          </Link>
          <Link
            href="/peninsula"
            className="text-black hover:border-b-2 dark:text-white"
          >
            Peninsula
          </Link>
          <Link
            href="/parkville"
            className="text-black hover:border-b-2 dark:text-white"
          >
            Parkville
          </Link>

          {status === "loading" ? (
            <span className="text-gray-500 dark:text-gray-300">Loading...</span>
          ) : session ? (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-black hover:border-b-2 dark:text-white"
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/auth/signin"
              className="text-black hover:border-b-2 dark:text-white"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Hamburger menu icon */}
        <div
          onClick={handleNav}
          className="flex items-center px-3 text-white lg:hidden"
        >
          <AiOutlineMenu size={25} />
        </div>

        {/* Open/closes the burger menu */}
        <div
          className={
            menuOpen
              ? "fixed left-0 top-0 z-10 h-full w-[65%] bg-slate-600 p-10 shadow-md duration-500 ease-in sm:hidden"
              : "fixed left-[-100%] top-0 z-10 h-full w-[65%] p-10 duration-500 ease-in"
          }
        >
          {/* Close button for burger menu */}
          <div className="flex w-full items-center justify-end">
            <div onClick={handleNav}>
              <AiOutlineClose size={25} className="text-white" />
            </div>
          </div>

          {/* Navigation links */}
          <div className="flex flex-col gap-7 py-4 text-white">
            <Link href="/home" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/clayton" onClick={() => setMenuOpen(false)}>
              Clayton
            </Link>
            <Link href="/caulfield" onClick={() => setMenuOpen(false)}>
              Caulfield
            </Link>
            <Link href="/peninsula" onClick={() => setMenuOpen(false)}>
              Peninsulsa
            </Link>
            <Link href="/parkville" onClick={() => setMenuOpen(false)}>
              Parkville
            </Link>
            {/* Sign In/ Sign out */}
            {status === "loading" ? (
              <span className="text-gray-500 dark:text-gray-300">
                Loading...
              </span>
            ) : session ? (
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault(); // Prevent the default link behavior
                  signOut({ callbackUrl: "/" });
                }}
                className="text-black dark:text-white"
              >
                Sign Out
              </Link>
            ) : (
              <Link
                href="/auth/signin"
                onClick={() => setMenuOpen(false)}
                className="text-black dark:text-white"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}
